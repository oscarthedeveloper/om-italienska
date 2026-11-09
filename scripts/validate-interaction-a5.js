#!/usr/bin/env node
/**
 * Om-Italienska — Automatiserad interaktions- och tillgänglighetskontroll i headless Chrome (Etapp A5)
 *
 * Verifierar kraven för F21–F27:
 * - F21: Redaktionsläge avskilt från normalläslisten
 * - F23: Tabellmodal som fullvärdig dialog (<dialog>/role=dialog, aria-modal, inert, initialt fokus, Escape, returfokus)
 * - F24: Robust tangentbordsnavigering (inputs ignoreras, modal blockerar pilar, Escape stänger översta lager)
 * - F25: URL-hashvalidering med säker återhämtning och användarnotiser
 * - F26: Inkrementella DOM-uppdateringar vid övningsklick med bibehållet fokus
 * - F27: Utskrifts- och PDF-stilmall (@page & @media print)
 */

const fs = require('fs');
const path = require('path');
const http = require('http');
const { spawn } = require('child_process');

const ROOT = path.resolve(__dirname, '..');
const SITE_DIR = path.join(ROOT, 'site');
const AUDIT_DIR = path.join(ROOT, 'content', 'audit');
const MATDATA_FILE = path.join(AUDIT_DIR, 'matdata-interaktion-a5.json');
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
    return new Promise((resolve, reject) => {
      this.ws.onopen = resolve;
      this.ws.onerror = reject;
      this.ws.onmessage = (event) => {
        const msg = JSON.parse(event.data);
        if (msg.id && this.pending.has(msg.id)) {
          const { resolve, reject } = this.pending.get(msg.id);
          this.pending.delete(msg.id);
          if (msg.error) reject(new Error(msg.error.message || JSON.stringify(msg.error)));
          else resolve(msg.result);
        }
      };
    });
  }

  send(method, params = {}) {
    return new Promise((resolve, reject) => {
      const id = this.nextId++;
      this.pending.set(id, { resolve, reject });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }

  async eval(expr) {
    const res = await this.send('Runtime.evaluate', {
      expression: expr,
      returnByValue: true,
      awaitPromise: true
    });
    if (res.exceptionDetails) {
      throw new Error(`Eval error: ${JSON.stringify(res.exceptionDetails)}`);
    }
    return res.result?.value;
  }

  async sendKey(key, code, text = '', modifiers = 0) {
    await this.send('Input.dispatchKeyEvent', {
      type: 'keyDown',
      key,
      code,
      text,
      modifiers,
      windowsVirtualKeyCode: code.charCodeAt(0) || 0
    });
    await this.send('Input.dispatchKeyEvent', {
      type: 'keyUp',
      key,
      code,
      modifiers,
      windowsVirtualKeyCode: code.charCodeAt(0) || 0
    });
  }

  close() {
    try {
      this.ws.close();
    } catch (_) {}
  }
}

async function run() {
  console.log('🧪 Om-Italienska — Validering av interaktion, tillgänglighet och läsflöde (Etapp A5)');
  console.log('==================================================================================');

  // Säkerställ att site/index.html finns
  if (!fs.existsSync(path.join(SITE_DIR, 'index.html'))) {
    console.error('❌ site/index.html saknas. Kör npm run build:site först.');
    process.exit(1);
  }

  const { server, port } = await startStaticServer(SITE_DIR);
  console.log(`📡 Lokal testserver startad på port ${port}`);

  const chromePort = 9225;
  const chromeProcess = spawn(
    CHROME_BIN,
    [
      '--headless=new',
      `--remote-debugging-port=${chromePort}`,
      '--disable-gpu',
      '--no-sandbox',
      '--disable-extensions',
      '--mute-audio',
      'about:blank'
    ],
    { stdio: 'ignore' }
  );

  let cdp = null;
  const testResults = {
    timestamp: new Date().toISOString(),
    tests: [],
    allPassed: false
  };

  function record(id, description, passed, details = {}) {
    testResults.tests.push({ id, description, passed, details });
    const mark = passed ? '✅ PASS' : '❌ FAIL';
    console.log(`${mark} [${id}] ${description}`);
    if (!passed) console.log('   Detaljer:', JSON.stringify(details));
  }

  try {
    const tabs = await waitForJson(`http://127.0.0.1:${chromePort}/json`);
    const pageTab = tabs.find((t) => t.type === 'page');
    if (!pageTab) throw new Error('Hittade ingen Chrome-sida');

    cdp = new CDPSession(pageTab.webSocketDebuggerUrl);
    await cdp.connect();
    await cdp.send('Page.enable');
    await cdp.send('DOM.enable');
    await cdp.send('Runtime.enable');
    await cdp.send('Emulation.setDeviceMetricsOverride', {
      width: 1280,
      height: 800,
      deviceScaleFactor: 1,
      mobile: false
    });

    const targetUrl = `http://127.0.0.1:${port}/index.html`;

    // --------------------------------------------------------------------------
    // Test 1: F21 · Redaktionsläge avskilt från ren läslist
    // --------------------------------------------------------------------------
    console.log('\n--- 1. Kontroll av F21: Redaktionsläge och ren läslist ---');
    await cdp.send('Page.navigate', { url: `${targetUrl}#view=reader&book=G01&folio=001` });
    await new Promise((r) => setTimeout(r, 600));

    const f21Initial = await cdp.eval(`(() => {
      const pilotShortcuts = document.getElementById('oi-pilot-shortcuts');
      const tabPilot = document.getElementById('oi-tab-pilot');
      const tabLayouts = document.getElementById('oi-tab-layouts');
      const editorialToggle = document.getElementById('oi-editorial-toggle');
      const pager = document.querySelector('.oi-pager');
      return {
        pilotShortcutsHidden: pilotShortcuts ? pilotShortcuts.hidden : null,
        tabPilotHidden: tabPilot ? tabPilot.hidden : null,
        tabLayoutsHidden: tabLayouts ? tabLayouts.hidden : null,
        editorialAriaPressed: editorialToggle ? editorialToggle.getAttribute('aria-pressed') : null,
        pagerExists: !!pager
      };
    })()`);

    const f21InitPass = f21Initial.pilotShortcutsHidden === true &&
                        f21Initial.tabPilotHidden === true &&
                        f21Initial.tabLayoutsHidden === true &&
                        f21Initial.editorialAriaPressed === 'false' &&
                        f21Initial.pagerExists === true;
    record('F21-INITIAL', 'Normalläget döljer redaktionsverktyg och håller läslisten ren', f21InitPass, f21Initial);

    // Klicka på Redaktionsläge ⚙
    await cdp.eval(`document.getElementById('oi-editorial-toggle').click()`);
    await new Promise((r) => setTimeout(r, 200));

    const f21Toggled = await cdp.eval(`(() => {
      const pilotShortcuts = document.getElementById('oi-pilot-shortcuts');
      const tabPilot = document.getElementById('oi-tab-pilot');
      const tabLayouts = document.getElementById('oi-tab-layouts');
      const editorialToggle = document.getElementById('oi-editorial-toggle');
      const notice = document.getElementById('oi-notice').textContent;
      return {
        pilotShortcutsHidden: pilotShortcuts.hidden,
        tabPilotHidden: tabPilot.hidden,
        tabLayoutsHidden: tabLayouts.hidden,
        editorialAriaPressed: editorialToggle.getAttribute('aria-pressed'),
        notice
      };
    })()`);

    const f21TogglePass = f21Toggled.pilotShortcutsHidden === false &&
                          f21Toggled.tabPilotHidden === false &&
                          f21Toggled.tabLayoutsHidden === false &&
                          f21Toggled.editorialAriaPressed === 'true' &&
                          f21Toggled.notice.includes('Redaktionsläge aktiverat');
    record('F21-TOGGLE', 'Redaktionsläge aktiverar pilotgenvägar och referensflikar', f21TogglePass, f21Toggled);

    // Återställ till normalläge
    await cdp.eval(`document.getElementById('oi-editorial-toggle').click()`);
    await new Promise((r) => setTimeout(r, 200));

    // --------------------------------------------------------------------------
    // Test 2: F23 · Semantisk modal dialog för tabeller, inert bakgrund & fokus
    // --------------------------------------------------------------------------
    console.log('\n--- 2. Kontroll av F23: Tabellmodal, dialog-semantik, inert och returfokus ---');
    // Navigera till IT-NOM-02 del 2 (innehåller genustabell och .oi-table-expand-btn)
    await cdp.send('Page.navigate', { url: `${targetUrl}#view=reader&book=G02&article=IT-NOM-02&sub=2` });
    await new Promise((r) => setTimeout(r, 700));

    // Kontrollera att modalen initialt är dold och bakgrunden aktiv
    const modalInitial = await cdp.eval(`(() => {
      const drawer = document.getElementById('oi-table-focus-drawer');
      const stage = document.querySelector('.oi-stage-viewport');
      return {
        hidden: drawer.hidden,
        stageInert: stage.hasAttribute('inert'),
        stageAriaHidden: stage.getAttribute('aria-hidden')
      };
    })()`);
    record('F23-MODAL-INITIAL', 'Tabellmodal är initialt dold och sidans viewport är aktiv', modalInitial.hidden && !modalInitial.stageInert, modalInitial);

    // Klicka på tabellens förstoringsknapp
    const clickExpand = await cdp.eval(`(() => {
      const btn = document.querySelector('.oi-table-expand-btn');
      if (!btn) return false;
      btn.click();
      return true;
    })()`);
    await new Promise((r) => setTimeout(r, 300));

    const modalOpened = await cdp.eval(`(() => {
      const drawer = document.getElementById('oi-table-focus-drawer');
      const dialog = drawer.querySelector('[role="dialog"]');
      const closeBtn = document.getElementById('oi-close-table-modal');
      const stage = document.querySelector('.oi-stage-viewport');
      const controlbar = document.getElementById('oi-controlbar');
      const activeElId = document.activeElement ? document.activeElement.id : null;
      return {
        drawerHidden: drawer.hidden,
        hasRoleDialog: dialog !== null,
        ariaModal: dialog ? dialog.getAttribute('aria-modal') : null,
        ariaLabelledby: dialog ? dialog.getAttribute('aria-labelledby') : null,
        stageInert: stage.hasAttribute('inert'),
        stageAriaHidden: stage.getAttribute('aria-hidden'),
        controlbarInert: controlbar.hasAttribute('inert'),
        activeElementIsCloseBtn: document.activeElement === closeBtn
      };
    })()`);

    const modalOpenPass = modalOpened.drawerHidden === false &&
                          modalOpened.hasRoleDialog === true &&
                          modalOpened.ariaModal === 'true' &&
                          modalOpened.stageInert === true &&
                          modalOpened.stageAriaHidden === 'true' &&
                          modalOpened.controlbarInert === true &&
                          modalOpened.activeElementIsCloseBtn === true;
    record('F23-MODAL-OPENED', 'Tabellmodal är semantisk (role=dialog, aria-modal), sätter bakgrund till inert och fokuserar stäng-knapp', modalOpenPass, modalOpened);

    // --------------------------------------------------------------------------
    // Test 3: F24 · Tangentbordsnavigering under modal och i inmatningsfält
    // --------------------------------------------------------------------------
    console.log('\n--- 3. Kontroll av F24: Säker tangentbordsnavigering ---');

    // 3a. Piltangent när modal är öppen: sidan får INTE ändras
    const folioBeforeKey = await cdp.eval(`document.getElementById('oi-current').textContent`);
    await cdp.sendKey('ArrowRight', 'ArrowRight');
    await new Promise((r) => setTimeout(r, 200));
    const folioAfterArrowInModal = await cdp.eval(`document.getElementById('oi-current').textContent`);
    const arrowBlockedInModal = folioBeforeKey === folioAfterArrowInModal;
    record('F24-ARROW-IN-MODAL', 'Piltangenter blockeras helt när modal är öppen (ändrar ej uppslag)', arrowBlockedInModal, {
      folioBeforeKey,
      folioAfterArrowInModal
    });

    // 3b. Escape stänger modalen och återställer fokus till triggerknappen
    await cdp.sendKey('Escape', 'Escape');
    await new Promise((r) => setTimeout(r, 300));

    const modalClosedOnEscape = await cdp.eval(`(() => {
      const drawer = document.getElementById('oi-table-focus-drawer');
      const stage = document.querySelector('.oi-stage-viewport');
      const activeIsExpandBtn = document.activeElement && document.activeElement.classList.contains('oi-table-expand-btn');
      return {
        drawerHidden: drawer.hidden,
        stageInertRemoved: !stage.hasAttribute('inert'),
        activeIsExpandBtn
      };
    })()`);

    const escapeModalPass = modalClosedOnEscape.drawerHidden === true &&
                            modalClosedOnEscape.stageInertRemoved === true &&
                            modalClosedOnEscape.activeIsExpandBtn === true;
    record('F23-ESCAPE-RETURN-FOCUS', 'Escape stänger tabellmodal, tar bort inert och återställer fokus till triggerelementet', escapeModalPass, modalClosedOnEscape);

    // 3c. Piltangent när fokus är i ett inmatningsfält (sökrutan i TOC)
    await cdp.eval(`(() => {
      const toggle = document.getElementById('oi-toggle');
      if (toggle.getAttribute('aria-expanded') === 'false') toggle.click();
      const input = document.getElementById('oi-article-search');
      input.focus();
    })()`);
    await new Promise((r) => setTimeout(r, 200));

    const folioBeforeInputKey = await cdp.eval(`document.getElementById('oi-current').textContent`);
    await cdp.sendKey('ArrowRight', 'ArrowRight');
    await new Promise((r) => setTimeout(r, 200));
    const folioAfterInputKey = await cdp.eval(`document.getElementById('oi-current').textContent`);
    const arrowBlockedInInput = folioBeforeInputKey === folioAfterInputKey;
    record('F24-ARROW-IN-INPUT', 'Piltangenter blockeras när användaren har fokus i sökruta/inmatningsfält', arrowBlockedInInput, {
      folioBeforeInputKey,
      folioAfterInputKey
    });

    // 3d. Escape stänger TOC och sätter fokus på toggle-knappen
    await cdp.sendKey('Escape', 'Escape');
    await new Promise((r) => setTimeout(r, 200));
    const tocClosedOnEscape = await cdp.eval(`(() => {
      const toc = document.getElementById('oi-toc');
      const toggle = document.getElementById('oi-toggle');
      return {
        tocHidden: toc.hidden,
        toggleExpanded: toggle.getAttribute('aria-expanded'),
        activeIsToggle: document.activeElement === toggle
      };
    })()`);
    const tocEscapePass = tocClosedOnEscape.tocHidden === true &&
                          tocClosedOnEscape.toggleExpanded === 'false' &&
                          tocClosedOnEscape.activeIsToggle === true;
    record('F24-ESCAPE-CLOSES-TOC', 'Escape stänger innehållsförteckning och flyttar fokus till toggle-knappen', tocEscapePass, tocClosedOnEscape);

    // 3e. Piltangent i normalläge (utan modaler eller aktiva fält): bläddrar sida!
    const folioBeforeNormArrow = await cdp.eval(`document.getElementById('oi-current').textContent`);
    // Sätt fokus på läsarytan
    await cdp.eval(`document.body.focus()`);
    await cdp.sendKey('ArrowRight', 'ArrowRight');
    await new Promise((r) => setTimeout(r, 300));
    const folioAfterNormArrow = await cdp.eval(`document.getElementById('oi-current').textContent`);
    const normArrowPaged = folioBeforeNormArrow !== folioAfterNormArrow;
    record('F24-NORM-ARROW-NAVIGATION', 'Piltangent i normalläge bläddrar uppslag som förväntat', normArrowPaged, {
      folioBeforeNormArrow,
      folioAfterNormArrow
    });

    // --------------------------------------------------------------------------
    // Test 4: F25 · URL-hashvalidering och felåterhämtning
    // --------------------------------------------------------------------------
    console.log('\n--- 4. Kontroll av F25: URL-hashvalidering och säker återhämtning ---');
    // Navigera till en malformed hash: okänd bok och orimligt högt folionummer
    await cdp.send('Page.navigate', { url: `${targetUrl}#view=reader&book=NON_EXISTENT_XYZ&folio=99999` });
    await new Promise((r) => setTimeout(r, 600));

    const hashRecovery = await cdp.eval(`(() => {
      const notice = document.getElementById('oi-notice').textContent;
      const curFolio = document.getElementById('oi-current').textContent;
      const bookTitle = document.getElementById('oi-booktitle').textContent;
      return {
        notice,
        curFolio,
        bookTitle
      };
    })()`);

    const hashRecoverPass = hashRecovery.notice.includes('finns inte i biblioteket') &&
                            hashRecovery.bookTitle.includes('G01') &&
                            hashRecovery.notice.includes('överstiger volym G01s omfång');
    record('F25-MALFORMED-HASH-RECOVERY', 'Ogiltig bok och orimlig folio faller tillbaka säkert till volym G01 och maxfolio med tydlig användarnotis', hashRecoverPass, hashRecovery);

    // --------------------------------------------------------------------------
    // Test 5: F26 · Inkrementell DOM-uppdatering och bibehållet fokus vid övningar
    // --------------------------------------------------------------------------
    console.log('\n--- 5. Kontroll av F26: Inkrementella DOM-uppdateringar och bibehållet fokus ---');
    // Navigera till IT-NOM-02 del 3 (har diagnostiska övningar)
    await cdp.send('Page.navigate', { url: `${targetUrl}#view=reader&book=G02&article=IT-NOM-02&sub=3` });
    await new Promise((r) => setTimeout(r, 700));

    const exerciseTest = await cdp.eval(`(() => {
      const exContainer = document.querySelector('.oi-book-exercise');
      if (!exContainer) return { error: 'Ingen övningscontainer funnen' };
      const btn = exContainer.querySelector('button[data-book-ex]');
      if (!btn) return { error: 'Ingen övningsknapp funnen' };

      // Tagga spread-elementet med en unik referens för att kontrollera om innerHTML rivs ner
      const spread = document.getElementById('oi-spread');
      spread._testMarker = 'persist-identity';

      // Klicka på knappen och kontrollera fokus och rendering
      btn.click();

      const activeEl = document.activeElement;
      const feedback = exContainer.querySelector('.oi-book-exercise-feedback');
      const spreadIdentityKept = spread._testMarker === 'persist-identity';

      return {
        btnText: btn.textContent,
        btnAnsState: btn.getAttribute('data-ans-state'),
        focusRetainedOnButton: activeEl === btn,
        hasFeedback: !!feedback,
        spreadNotDestroyed: spreadIdentityKept
      };
    })()`);

    const exPass = exerciseTest.spreadNotDestroyed === true &&
                   exerciseTest.focusRetainedOnButton === true &&
                   (exerciseTest.btnAnsState === 'correct' || exerciseTest.btnAnsState === 'wrong') &&
                   exerciseTest.hasFeedback === true;
    record('F26-INCREMENTAL-EXERCISE', 'Övningsklick uppdaterar endast övningens DOM, behåller fokus på knappen och river inte ner hela uppslaget', exPass, exerciseTest);

    // --------------------------------------------------------------------------
    // Test 6: F27 · Utskrifts- och PDF-stilmall (@page och @media print)
    // --------------------------------------------------------------------------
    console.log('\n--- 6. Kontroll av F27: Utskriftsstilmall och PDF-knapp ---');

    const printButtonCheck = await cdp.eval(`(() => {
      const btn = document.getElementById('oi-print-spread');
      return {
        exists: !!btn,
        text: btn ? btn.textContent : '',
        title: btn ? btn.title : ''
      };
    })()`);

    const printBtnPass = printButtonCheck.exists &&
                         printButtonCheck.text.includes('Skriv ut uppslag / PDF ⎙') &&
                         printButtonCheck.title.includes('PDF eller papper');
    record('F27-PRINT-BUTTON', 'Utskriftsknapp har tydlig märkning för PDF och utskrift', printBtnPass, printButtonCheck);

    // Kontrollera att CSS har @media print och @page regler
    const printCssCheck = await cdp.eval(`(() => {
      let foundPage = false;
      let foundMediaPrint = false;
      for (const sheet of document.styleSheets) {
        try {
          for (const rule of sheet.cssRules) {
            if (rule.type === CSSRule.PAGE_RULE || rule.cssText.includes('@page')) {
              foundPage = true;
            }
            if (rule.type === CSSRule.MEDIA_RULE && rule.conditionText === 'print') {
              foundMediaPrint = true;
            }
          }
        } catch (_) {}
      }
      return { foundPage, foundMediaPrint };
    })()`);

    const printCssPass = printCssCheck.foundPage && printCssCheck.foundMediaPrint;
    record('F27-PRINT-STYLESHEET', 'Stilmallen innehåller @page (A4 landscape) och @media print för ren utskrift utan chrome', printCssPass, printCssCheck);

    // --------------------------------------------------------------------------
    // Sammanställning och manifestuppdatering
    // --------------------------------------------------------------------------
    const allPassed = testResults.tests.every((t) => t.passed);
    testResults.allPassed = allPassed;

    fs.writeFileSync(MATDATA_FILE, JSON.stringify(testResults, null, 2) + '\n', 'utf8');
    console.log(`\n💾 Sparade interaktionsmätdata i ${path.relative(ROOT, MATDATA_FILE)}`);

    if (allPassed) {
      console.log('\n🏆 SAMTLIGA 8 KONTROLLER FÖR ETAPP A5 GODKÄNDA!');
      console.log('Uppdaterar edition-manifest.json och böckernas status med qualityStatus.interaction = "passed"');

      // Uppdatera edition-manifest.json
      if (fs.existsSync(MANIFEST_FILE)) {
        const manifest = JSON.parse(fs.readFileSync(MANIFEST_FILE, 'utf8'));
        manifest.qualityStatus = manifest.qualityStatus || {};
        manifest.qualityStatus.interaction = 'passed';
        manifest.qualityStatus.readerBar = 'clean';
        manifest.qualityStatus.tableModal = 'dialog_inert';
        manifest.qualityStatus.keyboardNav = 'safe';
        manifest.qualityStatus.urlValidation = 'strict';
        manifest.qualityStatus.incrementalUpdates = 'passed';
        manifest.qualityStatus.printStylesheet = 'passed';

        if (Array.isArray(manifest.books)) {
          manifest.books.forEach((b) => {
            b.qualityStatus = b.qualityStatus || {};
            b.qualityStatus.interaction = 'passed';
          });
        }
        fs.writeFileSync(MANIFEST_FILE, JSON.stringify(manifest, null, 2) + '\n', 'utf8');
      }

      // Uppdatera de 14 individuella bokmanifesterna
      if (fs.existsSync(BOOKS_DIR)) {
        const bookFiles = fs.readdirSync(BOOKS_DIR).filter((f) => f.endsWith('.json'));
        for (const f of bookFiles) {
          const bp = path.join(BOOKS_DIR, f);
          const bd = JSON.parse(fs.readFileSync(bp, 'utf8'));
          bd.qualityStatus = bd.qualityStatus || {};
          bd.qualityStatus.interaction = 'passed';
          fs.writeFileSync(bp, JSON.stringify(bd, null, 2) + '\n', 'utf8');
        }
      }
    } else {
      console.error('\n❌ Några interaktionskontroller misslyckades.');
      process.exit(1);
    }
  } finally {
    if (cdp) cdp.close();
    chromeProcess.kill('SIGKILL');
    server.close();
  }
}

run().catch((err) => {
  console.error('Fatal test error:', err);
  process.exit(1);
});
