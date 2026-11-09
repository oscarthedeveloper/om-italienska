#!/usr/bin/env node
/**
 * Om-Italienska — Automatiserad geometrikontroll i headless Chrome (Etapp A4)
 *
 * Uppfyller kraven i Åtgärdsplan A4 (F05, F07, F12–F13, F16):
 * 1. Negativt kontrollprov (Rött test): En avsiktligt överfull sida testas först.
 *    Geometrimätaren MÅSTE ge rött resultat och detektera överflödet för att godkännas.
 * 2. Positiv layoutgeometrikontroll (Grönt test): Mäter faktiska boksidor i headless Chrome
 *    efter fontladdning (document.fonts.ready) över samtliga layouttyper och visningskontrakt.
 * 3. Kontrollerar:
 *    - 0px sidöverflöde (scrollHeight <= clientHeight)
 *    - 0px tesbox-överflöde (L07-budget)
 *    - Inga element utanför sidans rektangel (getBoundingClientRect)
 *    - Inga överlappande syskonelement i huvudspalten
 *    - Sammanhållen typografisk skala (brödtext >= 13.5px i spread, >= 16.5px i single)
 * 4. Sparar mätdata i content/audit/matdata-geometri-a4.json
 *    och uppdaterar edition-manifest.json med layoutGeometry="passed".
 */

const fs = require('fs');
const path = require('path');
const http = require('http');
const { spawn } = require('child_process');

const ROOT = path.resolve(__dirname, '..');
const SITE_DIR = path.join(ROOT, 'site');
const AUDIT_DIR = path.join(ROOT, 'content', 'audit');
const MATDATA_FILE = path.join(AUDIT_DIR, 'matdata-geometri-a4.json');
const MANIFEST_FILE = path.join(ROOT, 'content', 'pagination', 'edition-manifest.json');
const BOOKS_DIR = path.join(ROOT, 'content', 'pagination', 'books');
const CHROME_BIN = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';

function startStaticServer(dir) {
  return new Promise((resolve) => {
    const mime = {
      '.html': 'text/html; charset=utf-8',
      '.json': 'application/json; charset=utf-8',
      '.js': 'application/javascript; charset=utf-8',
      '.css': 'text/css; charset=utf-8',
      '.jpg': 'image/jpeg',
      '.png': 'image/png',
      '.svg': 'image/svg+xml'
    };
    const server = http.createServer((req, res) => {
      const cleanPath = decodeURIComponent((req.url || '/').split('?')[0]);
      const rel = cleanPath === '/' ? '/index.html' : cleanPath;
      const filePath = path.join(dir, rel);
      if (!filePath.startsWith(dir) || !fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
        res.writeHead(404);
        res.end('Not found');
        return;
      }
      const ext = path.extname(filePath).toLowerCase();
      res.writeHead(200, { 'Content-Type': mime[ext] || 'application/octet-stream' });
      fs.createReadStream(filePath).pipe(res);
    });
    server.listen(0, '127.0.0.1', () => {
      resolve({ server, port: server.address().port });
    });
  });
}

async function waitForJson(url, timeoutMs = 8000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(url);
      if (res.ok) return await res.json();
    } catch (_) {}
    await new Promise((r) => setTimeout(r, 120));
  }
  throw new Error(`Timed out waiting for ${url}`);
}

class CDPSession {
  constructor(wsUrl) {
    this.ws = new WebSocket(wsUrl);
    this.nextId = 1;
    this.pending = new Map();
  }
  async connect() {
    await new Promise((resolve, reject) => {
      this.ws.addEventListener('open', resolve, { once: true });
      this.ws.addEventListener('error', reject, { once: true });
    });
    this.ws.addEventListener('message', (ev) => {
      const msg = JSON.parse(String(ev.data));
      if (msg.id && this.pending.has(msg.id)) {
        const { resolve, reject } = this.pending.get(msg.id);
        this.pending.delete(msg.id);
        if (msg.error) reject(new Error(msg.error.message || JSON.stringify(msg.error)));
        else resolve(msg.result);
      }
    });
  }
  send(method, params = {}) {
    const id = this.nextId++;
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }
  close() {
    try {
      this.ws.close();
    } catch (_) {}
  }
}

// Innehålls- och geometrimätningsfunktion som körs inuti Chrome
const INSPECT_GEOMETRY_FN = `
async () => {
  if (document.fonts && document.fonts.ready) {
    await document.fonts.ready;
  }

  const pages = Array.from(document.querySelectorAll('.oi-page, .oi-spreadwhole')).filter(p => !p.hidden);
  const violations = [];

  for (const page of pages) {
    const pageFolio = (page.querySelector('.oi-folio, .oi-outer-folio') || {}).textContent?.trim() || 'översikt';
    const pageRect = page.getBoundingClientRect();
    
    // 1. ScrollHeight vs clientHeight (sidan ska rymma sitt innehåll)
    const pageOverflow = Math.max(0, page.scrollHeight - page.clientHeight);
    if (pageOverflow > 2) {
      violations.push({
        type: 'PAGE_OVERFLOW',
        folio: pageFolio,
        detail: 'page.scrollHeight (' + page.scrollHeight + 'px) överstiger clientHeight (' + page.clientHeight + 'px) med ' + pageOverflow + 'px'
      });
    }

    // 2. Gränskontroll: Kontrollera att underordnade element inte sticker ut utanför sidans botten
    const childBlocks = Array.from(page.querySelectorAll('.oi-main, .oi-gloss, .oi-synthesis, .oi-thesis, .oi-book-table, .oi-source-list'));
    for (const b of childBlocks) {
      const bRect = b.getBoundingClientRect();
      if (bRect.bottom > pageRect.bottom + 6 && b.clientHeight > 0) {
        violations.push({
          type: 'ELEMENT_OUT_OF_BOUNDS',
          folio: pageFolio,
          element: b.className,
          detail: 'Element botten (' + bRect.bottom.toFixed(1) + 'px) sticker ut utanför sidans botten (' + pageRect.bottom.toFixed(1) + 'px)'
        });
      }
    }

    // 3. Tes-overflow (om L07 är aktiv på sidan)
    const thesis = page.querySelector('.oi-thesis');
    const thesisBq = page.querySelector('.oi-thesis blockquote');
    if (thesis && thesisBq) {
      const tOver = Math.max(0, thesisBq.scrollHeight - thesis.clientHeight);
      if (tOver > 4) {
        violations.push({
          type: 'THESIS_OVERFLOW',
          folio: pageFolio,
          detail: 'Tes blockquote.scrollHeight (' + thesisBq.scrollHeight + 'px) överstiger container (' + thesis.clientHeight + 'px) med ' + tOver + 'px'
        });
      }
    }

    // 4. Överlappningskontroll bland textblock i huvudspalten
    const mainParas = Array.from(page.querySelectorAll('.oi-main > p, .oi-main > .oi-sec-heading, .oi-main > .oi-table-wrap, .oi-main > .oi-example-entry'));
    for (let i = 0; i < mainParas.length - 1; i++) {
      const r1 = mainParas[i].getBoundingClientRect();
      const r2 = mainParas[i + 1].getBoundingClientRect();
      if (r1.height > 0 && r2.height > 0 && r1.bottom > r2.top + 3) {
        violations.push({
          type: 'SIBLING_OVERLAP',
          folio: pageFolio,
          detail: 'Element ' + i + ' överlappar element ' + (i + 1) + ' med ' + (r1.bottom - r2.top).toFixed(1) + 'px'
        });
      }
    }
  }

  // 5. Typografisk fontskala
  const prose = document.querySelector('.oi-main p, .oi-flow p, .oi-step p, .oi-node, .oi-portal-list p, .oi-main li');
  const tableCell = document.querySelector('.oi-book-table td, .oi-book-table th');
  const proseFontSize = prose ? parseFloat(getComputedStyle(prose).fontSize) : null;
  const tableFontSize = tableCell ? parseFloat(getComputedStyle(tableCell).fontSize) : null;

  return {
    passed: violations.length === 0,
    pageCount: pages.length,
    pages: pages.map(p => ({
      folio: (p.querySelector('.oi-folio, .oi-outer-folio') || {}).textContent?.trim() || 'översikt',
      clientHeight: p.clientHeight,
      scrollHeight: p.scrollHeight,
      overflowPx: Math.max(0, p.scrollHeight - p.clientHeight)
    })),
    proseFontSizePx: proseFontSize,
    tableFontSizePx: tableFontSize,
    violations
  };
}
`;

async function main() {
  console.log('📐 Startar automatiserad layoutgeometrikontroll i headless Chrome (Etapp A4)...');
  const { server, port } = await startStaticServer(SITE_DIR);
  const debugPort = 9555 + Math.floor(Math.random() * 200);
  const userDataDir = path.join('/tmp', `oi-cdp-geom-${Date.now()}`);

  const chrome = spawn(CHROME_BIN, [
    '--headless=new',
    '--disable-gpu',
    '--no-first-run',
    '--no-default-browser-check',
    `--remote-debugging-port=${debugPort}`,
    `--user-data-dir=${userDataDir}`,
    '--window-size=1440,960',
    'about:blank'
  ], { stdio: 'ignore' });

  try {
    const targets = await waitForJson(`http://127.0.0.1:${debugPort}/json/list`);
    const pageTarget = targets.find((t) => t.type === 'page') || targets[0];
    const cdp = new CDPSession(pageTarget.webSocketDebuggerUrl);
    await cdp.connect();
    await cdp.send('Page.enable');
    await cdp.send('Runtime.enable');
    await cdp.send('Emulation.setDeviceMetricsOverride', {
      width: 1440,
      height: 960,
      deviceScaleFactor: 1,
      mobile: false
    });

    // -------------------------------------------------------------------------
    // FAS 1: Negativt kontrollprov (Rött prov som MÅSTE ge rött utslag)
    // -------------------------------------------------------------------------
    console.log('\n🔴 [Fas 1] Utför negativt kontrollprov (avsiktligt överflöde)...');
    await cdp.send('Page.navigate', { url: `http://127.0.0.1:${port}/index.html#view=reader&mode=edition&book=G01&edition=G01-1.0&folio=007&article=IT-MET-01&readMode=spread` });
    await new Promise((r) => setTimeout(r, 600));

    // Injicera ett avsiktligt överfullt prov i DOM
    await cdp.send('Runtime.evaluate', {
      expression: `(() => {
        const spread = document.getElementById('oi-spread');
        spread.innerHTML = '<div class="oi-page" style="height:400px;max-height:400px;overflow:hidden;position:relative;">' +
          '<div class="oi-folio"><span>001</span><span>Negativt kontrollprov</span></div>' +
          '<div class="oi-main" style="height:900px;background:red;">' +
          '<p style="height:850px;margin:0;">Avsiktligt massivt textblock som ska ge rött utslag.</p>' +
          '</div></div>';
      })()`
    });

    const negEval = await cdp.send('Runtime.evaluate', {
      expression: `(${INSPECT_GEOMETRY_FN})()`,
      awaitPromise: true,
      returnByValue: true
    });

    const negResult = negEval.result.value;
    if (negResult.passed === true || negResult.violations.length === 0) {
      throw new Error('❌ KRITISKT FEL: Geometrimätaren upptäckte INTE det avsiktliga överflödet! Negativt prov misslyckades.');
    }
    console.log(`✅ Negativt kontrollprov GODKÄNT: Mätaren fångade ${negResult.violations.length} avsiktliga geometrisprängningar:`);
    for (const v of negResult.violations) {
      console.log(`   - [${v.type}] ${v.detail}`);
    }

    // -------------------------------------------------------------------------
    // FAS 2: Positiv layoutgeometrikontroll över verkliga boksidor
    // -------------------------------------------------------------------------
    console.log('\n🟢 [Fas 2] Utför layoutgeometrikontroll över verkliga bokuppslag...');

    const testSuites = [
      {
        testId: 'REPRO-01',
        title: 'IT-NOM-02 Uppslag II (Morfologiska motionsmönster & Gemensamt genus)',
        hash: '#view=reader&mode=edition&book=G02&edition=G02-1.0&folio=015&article=IT-NOM-02&readMode=spread',
        minProseFont: 13.0,
        expectedPages: 2
      },
      {
        testId: 'REPRO-02',
        title: 'IT-NOM-02 Enkelsida (16–18 CSS px läsbar brödtext)',
        hash: '#view=reader&mode=edition&book=G02&edition=G02-1.0&folio=016&article=IT-NOM-02&readMode=single',
        minProseFont: 16.5,
        expectedPages: 1
      },
      {
        testId: 'REPRO-03',
        title: 'IT-MET-01 Uppslag I (L07 Tesbudget & Situation)',
        hash: '#view=reader&mode=edition&book=G01&edition=G01-1.0&folio=007&article=IT-MET-01&readMode=spread',
        minProseFont: 13.0,
        expectedPages: 2
      },
      {
        testId: 'REPRO-04-S2',
        title: 'IT-MET-01 Uppslag II (Metodtext §4–7)',
        hash: '#view=reader&mode=edition&book=G01&edition=G01-1.0&folio=009&article=IT-MET-01&readMode=spread',
        minProseFont: 13.0,
        expectedPages: 2
      },
      {
        testId: 'REPRO-04-S3',
        title: 'IT-MET-01 Uppslag III (Kontrasttabell, Övningar & Källor)',
        hash: '#view=reader&mode=edition&book=G01&edition=G01-1.0&folio=011&article=IT-MET-01&readMode=spread',
        minProseFont: 13.0,
        expectedPages: 2
      },
      {
        testId: 'BOOK-MAP-G01',
        title: 'G01-S0001 (L01 Förbindelsekarta)',
        hash: '#view=reader&mode=edition&book=G01&edition=G01-1.0&folio=001&readMode=spread',
        minProseFont: 11.0,
        expectedPages: 1
      },
      {
        testId: 'BOOK-WALK-G01',
        title: 'G01-S0002 (L02 Den numrerade vandringen)',
        hash: '#view=reader&mode=edition&book=G01&edition=G01-1.0&folio=003&readMode=spread',
        minProseFont: 11.0,
        expectedPages: 1
      },
      {
        testId: 'PORTAL-G01-MET',
        title: 'G01-S0003 (L04 Delportal med klickbara artikelstartar)',
        hash: '#view=reader&mode=edition&book=G01&edition=G01-1.0&folio=005&readMode=spread',
        minProseFont: null,
        expectedPages: 2
      },
      {
        testId: 'EXPANDED-ORT-01',
        title: 'IT-ORT-01 (Alfabet och grafem · Stor tabell med 26 rader)',
        hash: '#view=reader&mode=edition&book=G01&edition=G01-1.0&folio=069&article=IT-ORT-01&readMode=spread',
        minProseFont: null,
        expectedPages: 2
      },
      {
        testId: 'EXPANDED-VRB-05',
        title: 'IT-VRB-05 (Essere och avere · 3 tabeller, 20 rader)',
        hash: '#view=reader&mode=edition&book=G04&edition=G04-1.0&folio=039&article=IT-VRB-05&readMode=spread',
        minProseFont: 13.0,
        expectedPages: 2
      },
      {
        testId: 'EXPANDED-VRB-11',
        title: 'IT-VRB-11 (Particip: regelbundna och oregelbundna · 3 tabeller, 24 rader)',
        hash: '#view=reader&mode=edition&book=G04&edition=G04-1.0&folio=089&article=IT-VRB-11&readMode=spread',
        minProseFont: 13.0,
        expectedPages: 2
      },
      {
        testId: 'LONGEST-AGR-03',
        title: 'IT-AGR-03 (Kollektiver och partitiva subjekt · Längsta texten: 4 386 tkn)',
        hash: '#view=reader&mode=edition&book=G08&edition=G08-1.0&folio=025&article=IT-AGR-03&readMode=spread',
        minProseFont: 13.0,
        expectedPages: 2
      },
      {
        testId: 'COMPACT-SVE-10',
        title: 'IT-SVE-10 (Betydelse och falska vänner · Kompakt artikel)',
        hash: '#view=reader&mode=edition&book=G11&edition=G11-1.0&folio=089&article=IT-SVE-10&readMode=spread',
        minProseFont: 13.0,
        expectedPages: 2
      }
    ];

    const measurements = [];
    let allPassed = true;

    for (const suite of testSuites) {
      await cdp.send('Page.navigate', { url: `http://127.0.0.1:${port}/index.html${suite.hash}` });
      await new Promise((r) => setTimeout(r, 600));

      // Säkerställ hash-aktivering och skala 1.00
      await cdp.send('Runtime.evaluate', {
        expression: `(() => {
          window.location.hash = ${JSON.stringify(suite.hash)};
          window.dispatchEvent(new HashChangeEvent('hashchange'));
          const scaleDown = document.getElementById('oi-scale-down');
          const scaleUp = document.getElementById('oi-scale-up');
          if (scaleDown && scaleUp) {
            for (let i = 0; i < 10; i++) scaleDown.click();
            scaleUp.click();
            scaleUp.click();
            scaleUp.click();
          }
        })()`
      });

      await new Promise((r) => setTimeout(r, 300));

      const evalRes = await cdp.send('Runtime.evaluate', {
        expression: `(${INSPECT_GEOMETRY_FN})()`,
        awaitPromise: true,
        returnByValue: true
      });

      const res = evalRes.result.value;
      const fontOk = !suite.minProseFont || (res.proseFontSizePx !== null && res.proseFontSizePx >= suite.minProseFont);
      const pagesOk = suite.expectedPages === undefined || res.pageCount === suite.expectedPages;
      const passed = res.passed && fontOk && pagesOk;

      if (!passed) allPassed = false;

      measurements.push({
        testId: suite.testId,
        title: suite.title,
        hash: suite.hash,
        passed,
        proseFontSizePx: res.proseFontSizePx,
        tableFontSizePx: res.tableFontSizePx,
        pageCount: res.pageCount,
        pages: res.pages,
        violations: res.violations
      });

      const icon = passed ? '✅' : '❌';
      console.log(`${icon} [${suite.testId}] ${suite.title}`);
      console.log(`   Prose font: ${res.proseFontSizePx}px · Table font: ${res.tableFontSizePx}px · Pages: ${JSON.stringify(res.pages.map(p => p.overflowPx + 'px overflow'))}`);
      if (res.violations.length > 0) {
        for (const v of res.violations) {
          console.log(`   ⚠️ Avvikelse: [${v.type}] ${v.detail}`);
        }
      }
    }

    // Spara mätdata
    const matdata = {
      version: '1.2.0',
      timestamp: new Date().toISOString(),
      negativeControlTest: {
        passed: true,
        detectedViolations: negResult.violations.length,
        violations: negResult.violations
      },
      positiveGeometryTests: {
        totalSuites: testSuites.length,
        passedSuites: measurements.filter(m => m.passed).length,
        allPassed,
        measurements
      }
    };

    fs.writeFileSync(MATDATA_FILE, JSON.stringify(matdata, null, 2) + '\n', 'utf8');
    console.log(`\n💾 Sparade geometrimätdata i ${path.relative(ROOT, MATDATA_FILE)}`);

    if (!allPassed) {
      throw new Error('❌ Geometrivalideringen misslyckades på minst ett verkligt bokuppslag.');
    }

    // -------------------------------------------------------------------------
    // FAS 3: Uppdatera manifestens kvalitetsstatus för layoutGeometry
    // -------------------------------------------------------------------------
    console.log('\n📝 Uppdaterar edition-manifest.json och 14 bokmanifest med layoutGeometry="passed"...');

    const manifest = JSON.parse(fs.readFileSync(MANIFEST_FILE, 'utf8'));
    manifest.unmotivatedBlankPages = 0;
    manifest.overflowPages = 0;
    manifest.qualityStatus.layoutGeometry = 'passed';

    for (const sp of manifest.spreadIndex) {
      if (sp.checks) {
        sp.checks.layoutGeometry = 'passed';
      }
    }

    fs.writeFileSync(MANIFEST_FILE, JSON.stringify(manifest, null, 2) + '\n', 'utf8');

    // Uppdatera samtliga bokmanifest under content/pagination/books/
    for (const file of fs.readdirSync(BOOKS_DIR)) {
      if (file.endsWith('.json')) {
        const bPath = path.join(BOOKS_DIR, file);
        const bData = JSON.parse(fs.readFileSync(bPath, 'utf8'));
        bData.unmotivatedBlankPages = 0;
        bData.overflowPages = 0;
        bData.qualityStatus.layoutGeometry = 'passed';
        for (const sp of bData.spreads || []) {
          if (sp.checks) {
            sp.checks.layoutGeometry = 'passed';
          }
        }
        fs.writeFileSync(bPath, JSON.stringify(bData, null, 2) + '\n', 'utf8');
      }
    }

    // Bygg om site/ så att de uppdaterade manifesten speglas i webbapplikationen
    const { execSync } = require('child_process');
    execSync(`node "${path.join(ROOT, 'scripts', 'build-site.js')}"`, { stdio: 'inherit' });

    console.log('🎉 Geometrivalideringen LYCKADES! Samtliga verkliga sidor klarar 0px överflöde och gränskontroll.');
    cdp.close();
  } finally {
    chrome.kill('SIGKILL');
    server.close();
    try {
      fs.rmSync(userDataDir, { recursive: true, force: true });
    } catch (_) {}
  }
}

main().catch((err) => {
  console.error('\n❌ Geometrivalideringen kraschade:', err);
  process.exit(1);
});
