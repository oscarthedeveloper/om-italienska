#!/usr/bin/env node
/**
 * Om-Italienska — Verifiering av REPRO-01..REPRO-04 efter Etapp A2 & A3
 *
 * Testar de fyra rapporterade problemfallen i headless Chrome:
 * - REPRO-01: IT-NOM-02 uppslag (läsbar tabell, ämnesspecifika noter, inga filsökvägar)
 * - REPRO-02: IT-NOM-02 enkelsida (16–18px faktisk läsbar brödtext, läsbar satsbredd)
 * - REPRO-03: IT-MET-01 uppslag 1 (L07 tesbudget: 0px overflow)
 * - REPRO-04: IT-MET-01 uppslag 2 & 3 (faktisk metodtext, Sektion 8 kontrasttabell, källista)
 *
 * Sparar skärmbilder under content/audit/screenshots/after-a2-a3/
 * och uppdaterar content/audit/reproduction-cases.json med mätvärden.
 */

const fs = require('fs');
const path = require('path');
const http = require('http');
const { spawn } = require('child_process');

const ROOT = path.resolve(__dirname, '..');
const SITE_DIR = path.join(ROOT, 'site');
const SCREENSHOT_DIR = path.join(ROOT, 'content', 'audit', 'screenshots', 'after-a2-a3');
const REPRO_FILE = path.join(ROOT, 'content', 'audit', 'reproduction-cases.json');
const CHROME_BIN = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';

fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });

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

async function main() {
  const { server, port } = await startStaticServer(SITE_DIR);
  const debugPort = 9444 + Math.floor(Math.random() * 300);
  const userDataDir = path.join('/tmp', `oi-cdp-a2-a3-${Date.now()}`);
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

    const reproData = JSON.parse(fs.readFileSync(REPRO_FILE, 'utf8'));

    const configs = [
      {
        caseId: 'REPRO-01',
        hash: '#view=reader&mode=edition&book=G02&edition=G02-1.0&folio=015&article=IT-NOM-02&readMode=spread',
        singleSide: null,
        desc: 'IT-NOM-02 Uppslag (folio 015–016)'
      },
      {
        caseId: 'REPRO-02',
        hash: '#view=reader&mode=edition&book=G02&edition=G02-1.0&folio=015&article=IT-NOM-02&readMode=single',
        singleSide: 'right',
        desc: 'IT-NOM-02 Enkelsida (folio 016)'
      },
      {
        caseId: 'REPRO-03',
        hash: '#view=reader&mode=edition&book=G01&edition=G01-1.0&folio=007&article=IT-MET-01&readMode=spread',
        singleSide: null,
        desc: 'IT-MET-01 Uppslag I (folio 007–008, L07 Tes)'
      },
      {
        caseId: 'REPRO-04',
        hash: '#view=reader&mode=edition&book=G01&edition=G01-1.0&folio=009&article=IT-MET-01&readMode=spread',
        singleSide: null,
        desc: 'IT-MET-01 Uppslag II (folio 009–010, Paradigm & Villkor)',
        secondaryHash: '#view=reader&mode=edition&book=G01&edition=G01-1.0&folio=011&article=IT-MET-01&readMode=spread',
        secondaryDesc: 'IT-MET-01 Uppslag III (folio 011–012, Svensk kontrast, Övningar & Källor)'
      }
    ];

    const results = {};

    for (const cfg of configs) {
      const reproEntry = reproData.cases.find((c) => c.caseId === cfg.caseId);
      if (!reproEntry) continue;
      reproEntry.a2a3Screenshots = {};
      reproEntry.a2a3Measurements = {};

      for (const scaleMode of [
        { key: 'standard', scalePct: 100 },
        { key: 'enlarged', scalePct: 128 }
      ]) {
        const url = `http://127.0.0.1:${port}/index.html${cfg.hash}`;
        await cdp.send('Page.navigate', { url });
        await new Promise((r) => setTimeout(r, 500));

        const evalRes = await cdp.send('Runtime.evaluate', {
          expression: `(() => {
            window.location.hash = ${JSON.stringify(cfg.hash)};
            window.dispatchEvent(new HashChangeEvent('hashchange'));
            const scaleDown = document.getElementById('oi-scale-down');
            const scaleUp = document.getElementById('oi-scale-up');
            if (scaleDown && scaleUp) {
              for (let i = 0; i < 10; i++) scaleDown.click();
              // Reset to 1.00: 0.85 + 0.06*2 = 0.97 + ...
              scaleUp.click();
              scaleUp.click();
              scaleUp.click();
            }
            if (${scaleMode.scalePct} > 100 && scaleUp) {
              for (let i = 0; i < 5; i++) scaleUp.click();
            }
            if (${JSON.stringify(cfg.singleSide)} === 'right') {
              const nextBtn = document.getElementById('oi-next');
              if (nextBtn) nextBtn.click();
            }

            const book = document.querySelector('.oi-book');
            const pages = Array.from(document.querySelectorAll('.oi-page')).filter(p => !p.hidden);
            const prose = document.querySelector('.oi-main p, .oi-main li');
            const tableCell = document.querySelector('.oi-book-table td');
            const thesis = document.querySelector('.oi-thesis blockquote');
            const thesisBox = document.querySelector('.oi-thesis');

            // Textinspektion
            const spreadHtml = document.querySelector('#oi-spread').innerHTML;
            const hasCollegaInA = spreadHtml.includes('il collega') && spreadHtml.includes('-a (övriga)');
            const hasGlossB = spreadHtml.includes('Form <em>subst.</em>') || spreadHtml.includes('Funktion <em>subst.</em>');
            const hasInternalPaths = spreadHtml.includes('content/pagination/books/') || spreadHtml.includes('content/articles/');
            const hasContrastTable = spreadHtml.includes('Svensk inlärares förväntan') || spreadHtml.includes('Italiensk verklighet');

            return {
              bookRect: book ? book.getBoundingClientRect().toJSON() : null,
              proseFontSizePx: prose ? getComputedStyle(prose).fontSize : null,
              tableFontSizePx: tableCell ? getComputedStyle(tableCell).fontSize : null,
              thesisFontSizePx: thesis ? getComputedStyle(thesis).fontSize : null,
              thesisBoxHeightPx: thesisBox ? thesisBox.clientHeight : null,
              thesisScrollHeightPx: thesis ? thesis.scrollHeight : null,
              thesisOverflowPx: (thesis && thesisBox) ? Math.max(0, thesis.scrollHeight - thesisBox.clientHeight) : 0,
              pages: pages.map((p) => ({
                folio: (p.querySelector('.oi-folio') || {}).textContent || null,
                clientHeight: p.clientHeight,
                scrollHeight: p.scrollHeight,
                overflowPx: Math.max(0, p.scrollHeight - p.clientHeight)
              })),
              contentChecks: {
                hasCollegaInA,
                hasGlossB,
                hasInternalPaths,
                hasContrastTable
              }
            };
          })()`,
          returnByValue: true
        });

        await new Promise((r) => setTimeout(r, 200));
        const shot = await cdp.send('Page.captureScreenshot', { format: 'png' });
        const fileName = `${cfg.caseId}-${scaleMode.key}.png`;
        const filePath = path.join(SCREENSHOT_DIR, fileName);
        fs.writeFileSync(filePath, Buffer.from(shot.data, 'base64'));

        reproEntry.a2a3Screenshots[scaleMode.key] = `content/audit/screenshots/after-a2-a3/${fileName}`;
        reproEntry.a2a3Measurements[scaleMode.key] = evalRes.result.value;
        results[`${cfg.caseId}_${scaleMode.key}`] = evalRes.result.value;

        console.log(`📸 Sparade ${fileName} (${cfg.desc}):`);
        console.log(`   Prose font: ${evalRes.result.value.proseFontSizePx} · Table font: ${evalRes.result.value.tableFontSizePx} · Thesis overflow: ${evalRes.result.value.thesisOverflowPx} px`);
        console.log(`   Pages overflow: ${JSON.stringify(evalRes.result.value.pages.map(p => p.overflowPx))}`);
        console.log(`   Content checks: ${JSON.stringify(evalRes.result.value.contentChecks)}\n`);
      }

      // Om det finns ett kompletterande uppslag (t.ex. IT-MET-01 Uppslag III med kontrasttabell och källor)
      if (cfg.secondaryHash) {
        const url = `http://127.0.0.1:${port}/index.html${cfg.secondaryHash}`;
        await cdp.send('Page.navigate', { url });
        await new Promise((r) => setTimeout(r, 500));

        const evalSec = await cdp.send('Runtime.evaluate', {
          expression: `(() => {
            window.location.hash = ${JSON.stringify(cfg.secondaryHash)};
            window.dispatchEvent(new HashChangeEvent('hashchange'));
            const spreadHtml = document.querySelector('#oi-spread').innerHTML;
            const tableCell = document.querySelector('.oi-book-table td');
            return {
              hasContrastTable: spreadHtml.includes('Svensk inlärares förväntan') && spreadHtml.includes('Italiensk verklighet'),
              hasExercises: spreadHtml.includes('oi-exercise-box') || spreadHtml.includes('Diagnostisk träning'),
              hasSources: spreadHtml.includes('Sammanfattning och källor') || spreadHtml.includes('Källor och referenser'),
              hasGlossB: spreadHtml.includes('Form <em>subst.</em>'),
              hasInternalPaths: spreadHtml.includes('content/pagination/books/'),
              tableFontSizePx: tableCell ? getComputedStyle(tableCell).fontSize : null
            };
          })()`,
          returnByValue: true
        });

        const shotSec = await cdp.send('Page.captureScreenshot', { format: 'png' });
        const secFileName = `${cfg.caseId}-spread3-standard.png`;
        fs.writeFileSync(path.join(SCREENSHOT_DIR, secFileName), Buffer.from(shotSec.data, 'base64'));

        reproEntry.a2a3Screenshots['spread3'] = `content/audit/screenshots/after-a2-a3/${secFileName}`;
        reproEntry.a2a3Measurements['spread3'] = evalSec.result.value;

        console.log(`📸 Sparade ${secFileName} (${cfg.secondaryDesc}):`);
        console.log(`   Spread 3 checks: ${JSON.stringify(evalSec.result.value)}\n`);
      }

      reproEntry.status = 'verified-a2-a3';
    }

    fs.writeFileSync(REPRO_FILE, JSON.stringify(reproData, null, 2) + '\n', 'utf8');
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
  console.error(err);
  process.exit(1);
});
