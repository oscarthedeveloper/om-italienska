#!/usr/bin/env node
/**
 * Om-Italienska — Byggskript för webbapplikationen (Etapp A2 & A3)
 *
 * Ansluter alla läsvyer till det kanoniska dokumentträdet (content/canonical/):
 * - Återställer hela artikelinnehållet (Sektion 1–10) i exakt källordning för alla 396 artiklar.
 * - Tar bort generiska demonstrationsnoter (glossB/synthB) och interna filsökvägar.
 * - Ersätter fast 7.8px på tabeller med sammanhängande skalning.
 * - Inför tre uttryckliga visningskontrakt:
 *     1. Uppslagsöverblick (spread): Två sidor, sammanhängande skala för brödtext, tabeller och noter.
 *     2. En sida (single): 16–18 CSS px läsbar brödtext, läsbar satsbredd (50–65 tkn/rad), 13.5px tabeller.
 *     3. Löpande läsning (flow): 17 CSS px brödtext, semantiskt placerade noter, naturlig höjd.
 * - Sätter en redaktionell höjdbudget för L07-teser så långa regler (som IT-MET-01) inte spränger rutan.
 * - Visar samtliga portalpunkter i L04 utan trunkering.
 * - Visar bokspecifika förbindelsekartor och metodvandringar (L01/L02).
 */

const fs = require("fs");
const path = require("path");

const ROOT = path.resolve(__dirname, "..");
const CONTENT_DIR = path.join(ROOT, "content");
const CANONICAL_DIR = path.join(CONTENT_DIR, "canonical");
const CANONICAL_BOOKS_DIR = path.join(CANONICAL_DIR, "books");
const SITE_DIR = path.join(ROOT, "site");
const DATA_DIR = path.join(SITE_DIR, "data");
const SITE_BOOKS_DIR = path.join(DATA_DIR, "books");

fs.mkdirSync(SITE_BOOKS_DIR, { recursive: true });

// 1. Läs kanoniskt dokumentträd och register
const docTree = JSON.parse(fs.readFileSync(path.join(CANONICAL_DIR, "document-tree.json"), "utf8"));
const booksReg = JSON.parse(fs.readFileSync(path.join(CONTENT_DIR, "registry", "books.json"), "utf8"));
const layoutsReg = JSON.parse(fs.readFileSync(path.join(CONTENT_DIR, "registry", "layouts.json"), "utf8"));
const typographyReg = JSON.parse(fs.readFileSync(path.join(CONTENT_DIR, "registry", "typography.json"), "utf8"));
const pilotManifest = JSON.parse(fs.readFileSync(path.join(CONTENT_DIR, "pagination", "pilot-manifest.json"), "utf8"));
const editionManifest = JSON.parse(fs.readFileSync(path.join(CONTENT_DIR, "pagination", "edition-manifest.json"), "utf8"));
const svgAssets = JSON.parse(fs.readFileSync(path.join(ROOT, "src/design/svg-assets.json"), "utf8"));
const baseCss = fs.readFileSync(path.join(ROOT, "src/design/reference-styles.css"), "utf8");

// Kopiera manifest till site/data/
fs.writeFileSync(path.join(DATA_DIR, "pilot-manifest.json"), JSON.stringify(pilotManifest, null, 2) + "\n", "utf8");
fs.writeFileSync(path.join(DATA_DIR, "edition-manifest.json"), JSON.stringify(editionManifest, null, 2) + "\n", "utf8");

// Kopiera kanoniska böcker till site/data/books/<BOOK_ID>.json OCH skapa .js-versioner för universell åtkomst
const canonicalBooksMap = {};
for (const b of booksReg.books) {
  const srcBookPath = path.join(CANONICAL_BOOKS_DIR, `${b.id}.json`);
  const dstBookJsonPath = path.join(SITE_BOOKS_DIR, `${b.id}.json`);
  const dstBookJsPath = path.join(SITE_BOOKS_DIR, `${b.id}.js`);

  const bookData = JSON.parse(fs.readFileSync(srcBookPath, "utf8"));
  canonicalBooksMap[b.id] = bookData;

  fs.writeFileSync(dstBookJsonPath, JSON.stringify(bookData, null, 2) + "\n", "utf8");
  fs.writeFileSync(
    dstBookJsPath,
    `window.OI_CANONICAL_BOOKS = window.OI_CANONICAL_BOOKS || {};\nwindow.OI_CANONICAL_BOOKS['${b.id}'] = ${JSON.stringify(bookData)};\n`,
    "utf8"
  );
}

// 2. Skapa kompakt utgåveuppslagsregister för snabb navigation och URL-delning
const compactEditionSpreadsByBook = {};
for (const [bId, bookData] of Object.entries(canonicalBooksMap)) {
  const editionManifestBook = (editionManifest.books || []).find((x) => x.bookId === bId);
  const bmPath = path.join(ROOT, "content", "pagination", "books", `${bId}.json`);
  const bm = fs.existsSync(bmPath) ? JSON.parse(fs.readFileSync(bmPath, "utf8")) : null;

  compactEditionSpreadsByBook[bId] = (bm ? bm.spreads : []).map((sp) => ({
    spreadId: sp.spreadId,
    bookId: sp.bookId,
    chapterId: sp.chapterId,
    moduleId: sp.moduleId || null,
    articleId: sp.articleId,
    articleSpreadIndex: sp.articleSpreadIndex || null,
    spreadType: sp.spreadType,
    title: sp.title,
    layoutId: sp.layoutId,
    pairedLayoutId: sp.pairedLayoutId || null,
    folios: sp.folios,
    hasWideTable: !!sp.hasWideTable,
    portalEntries: sp.portalEntries || null
  }));
}

// 3. Skapa katalog för sökindex och översikter
const catalogArticles = docTree.articles.map((art) => {
  const bSpreads = compactEditionSpreadsByBook[art.bookId] || [];
  const artSpreads = bSpreads.filter((s) => s.articleId === art.articleId);
  const startFolio = artSpreads.length > 0 ? artSpreads[0].folios[0] : 1;
  const endFolio = artSpreads.length > 0 ? artSpreads[artSpreads.length - 1].folios[1] : 6;

  return {
    id: art.articleId,
    title: art.title,
    h1Title: art.h1Title,
    slug: art.slug,
    moduleId: art.moduleId,
    moduleTitle: art.moduleTitle,
    bookId: art.bookId,
    bookTitle: art.bookTitle,
    wave: art.wave,
    depth: art.depth,
    requiredCoverage: art.editorialSummary.requiredCoverage,
    isPilot: pilotManifest.pilotArticleIds.includes(art.articleId),
    startFolio,
    endFolio,
    sectionCount: art.sectionCount,
    blockCount: art.blockCount,
    tableCount: art.tableCount,
    claimCount: art.claims.length,
    exampleCount: art.examples.length,
    exerciseCount: art.exercises.length,
    sources: art.sources
  };
});

const catalog = {
  version: "2.0.0",
  stage: "A2 & A3",
  buildId: docTree.buildId,
  generatedAt: new Date().toISOString(),
  totalBooks: booksReg.books.length,
  totalModules: docTree.counts.modules,
  totalArticles: catalogArticles.length,
  totalSections: docTree.counts.sections,
  totalBlocks: docTree.counts.blocks,
  totalTables: docTree.counts.tables,
  pilotSpreads: pilotManifest.totalSpreads,
  pilotPages: pilotManifest.totalPages,
  editionSpreads: editionManifest.totalSpreads,
  editionPages: editionManifest.totalPages,
  books: editionManifest.books,
  futureSeries: booksReg.futureSeries,
  layouts: layoutsReg.layouts,
  typography: typographyReg,
  articles: catalogArticles
};

fs.writeFileSync(path.join(DATA_DIR, "catalog.json"), JSON.stringify(catalog, null, 2) + "\n", "utf8");

// 4. Utökad CSS med de tre reviderade visningskontrakten (Etapp A3)
const extendedCss = `
/* ==========================================================================
   Etapp A2 & A3: Reviderade visningskontrakt, typografisk skala & innehållskoppling
   ========================================================================== */

:root {
  --oi-spread-base-font: clamp(13px, 1.05cqw, 15px);
  --oi-single-base-font: 16.5px;
  --oi-flow-base-font: 17px;
}

#oi-home-study .oi-reader-toolbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
  max-width: 1380px;
  margin: 0 auto 14px;
  padding: 8px 12px;
  border-bottom: 0.5px solid #77716644;
  font: 11px/1.4 'Andale Mono', monospace;
  background: rgba(245, 241, 232, 0.6);
  border-radius: 4px;
}
#oi-home-study .oi-reader-toolbar .oi-reader-title {
  margin-bottom: 0;
  text-align: left;
  font-weight: 600;
  color: var(--oi-ink);
}
#oi-home-study .oi-reader-modes {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
}
#oi-home-study .oi-reader-modes button {
  font: 500 11px/1.3 'Helvetica Neue', Arial, sans-serif;
  padding: 6px 11px;
  min-height: 28px;
  border: 0.5px solid #77716666;
  border-radius: 3px;
  cursor: pointer;
  background: var(--oi-paper);
  color: var(--oi-ink);
  transition: all 0.15s ease;
}
#oi-home-study .oi-reader-modes button[aria-pressed="true"] {
  background: var(--oi-ink);
  color: var(--oi-paper);
  border-color: var(--oi-ink);
  font-weight: 600;
}

/* --------------------------------------------------------------------------
   Visningskontrakt 1: UPPSLAGSÖVERBLICK (data-read-mode="spread")
   -------------------------------------------------------------------------- */
#oi-home-study[data-read-mode="spread"] .oi-book {
  display: grid;
  grid-template-columns: 1fr 1fr;
  max-width: min(1380px, 96vw);
  margin: 0 auto;
  min-height: calc(min(1380px, 96vw) / 1.625);
  height: auto !important;
  aspect-ratio: auto !important;
}
#oi-home-study[data-read-mode="spread"] .oi-page {
  height: auto !important;
  min-height: 100% !important;
  overflow: visible !important;
  font-size: calc(var(--oi-spread-base-font) * var(--micro-scale));
}
#oi-home-study[data-read-mode="spread"] .oi-pagebody {
  height: auto !important;
  min-height: 0 !important;
  overflow: visible !important;
  padding-bottom: 2.8cqw;
}
#oi-home-study[data-read-mode="spread"] .oi-main {
  font-size: calc(var(--oi-spread-base-font) * var(--micro-scale));
  line-height: 1.48;
}
#oi-home-study[data-read-mode="spread"] .oi-book-table {
  font-size: calc(0.92 * var(--oi-spread-base-font) * var(--micro-scale));
}
#oi-home-study[data-read-mode="spread"] .oi-gloss,
#oi-home-study[data-read-mode="spread"] .oi-synthesis {
  font-size: calc(0.85 * var(--oi-spread-base-font) * var(--micro-scale));
}

/* --------------------------------------------------------------------------
   Visningskontrakt 2: EN SIDA (data-read-mode="single")
   Löser F08 och F11: 16–18 CSS px, läsbar satsbredd, noter omflödas
   -------------------------------------------------------------------------- */
#oi-home-study[data-read-mode="single"] .oi-book {
  display: block;
  max-width: min(780px, 94vw);
  margin: 0 auto;
  aspect-ratio: auto !important;
  min-height: 80vh;
  height: auto;
  box-shadow: 0 4px 20px rgba(0,0,0,0.08);
  border-radius: 4px;
}
#oi-home-study[data-read-mode="single"] .oi-book:after {
  display: none;
}
#oi-home-study[data-read-mode="single"] .oi-page {
  height: auto;
  overflow: visible;
  padding: 36px 44px;
  font-size: calc(var(--oi-single-base-font) * var(--micro-scale));
}
#oi-home-study[data-read-mode="single"] .oi-pagebody {
  height: auto;
  padding-bottom: 20px;
}
#oi-home-study[data-read-mode="single"] .oi-main {
  font-size: calc(var(--oi-single-base-font) * var(--micro-scale));
  line-height: 1.6;
  max-width: 68ch;
}
#oi-home-study[data-read-mode="single"] .oi-book-table {
  font-size: calc(14px * var(--micro-scale));
}
#oi-home-study[data-read-mode="single"] .oi-annotated {
  display: flex;
  flex-direction: column;
  gap: 20px;
}
#oi-home-study[data-read-mode="single"] .oi-gloss,
#oi-home-study[data-read-mode="single"] .oi-synthesis {
  display: block;
  font-size: calc(13.5px * var(--micro-scale));
  line-height: 1.45;
  padding: 12px 16px;
  background: rgba(235, 230, 220, 0.45);
  border-left: 3px solid var(--oi-red);
  border-radius: 2px;
  margin-top: 10px;
}
#oi-home-study[data-read-mode="single"] .oi-thesis {
  max-height: none !important;
  padding: 18px 22px;
}
#oi-home-study[data-read-mode="single"] .oi-thesis blockquote {
  font-size: calc(18px * var(--micro-scale));
  line-height: 1.4;
}

/* --------------------------------------------------------------------------
   Visningskontrakt 3: LÖPANDE LÄSNING (data-read-mode="flow")
   Löser F09: Fullt kontinuerligt läsdokument med naturlig höjd och 17px text
   -------------------------------------------------------------------------- */
#oi-home-study[data-read-mode="flow"] .oi-book {
  display: block;
  max-width: 820px;
  margin: 0 auto;
  aspect-ratio: auto !important;
  height: auto;
  border-left: 4px solid var(--oi-red);
  border-right: none;
  box-shadow: 0 4px 24px rgba(0,0,0,0.06);
}
#oi-home-study[data-read-mode="flow"] .oi-book:after {
  display: none;
}
#oi-home-study[data-read-mode="flow"] .oi-page {
  height: auto;
  overflow: visible;
  padding: 38px 48px;
  border-bottom: 1px dashed #77716655;
}
#oi-home-study[data-read-mode="flow"] .oi-page:last-child {
  border-bottom: none;
}
#oi-home-study[data-read-mode="flow"] .oi-pagebody {
  height: auto;
}
#oi-home-study[data-read-mode="flow"] .oi-main {
  font-size: calc(var(--oi-flow-base-font) * var(--micro-scale));
  line-height: 1.65;
  max-width: 70ch;
}
#oi-home-study[data-read-mode="flow"] .oi-annotated {
  display: flex;
  flex-direction: column;
  gap: 22px;
}
#oi-home-study[data-read-mode="flow"] .oi-gloss,
#oi-home-study[data-read-mode="flow"] .oi-synthesis {
  font-size: calc(14px * var(--micro-scale));
  line-height: 1.5;
  padding: 14px 18px;
  background: rgba(235, 230, 220, 0.5);
  border-left: 3px solid #222;
  margin-top: 12px;
  border-radius: 2px;
}
#oi-home-study[data-read-mode="flow"] .oi-book-table {
  font-size: calc(14.5px * var(--micro-scale));
}

@media (max-width: 760px) {
  #oi-home-study .oi-book,
  #oi-home-study[data-read-mode="spread"] .oi-book {
    grid-template-columns: 1fr !important;
    display: block !important;
    max-width: 100% !important;
    width: 100% !important;
  }
  #oi-home-study[data-read-mode="spread"] .oi-page {
    font-size: 16px !important;
    padding: 24px 18px 20px !important;
  }
  #oi-home-study[data-read-mode="spread"] .oi-main {
    font-size: 16px !important;
    line-height: 1.45 !important;
  }
  #oi-home-study .oi-table-wrap {
    overflow-x: auto !important;
    max-width: 100% !important;
  }
  #oi-home-study .oi-reader-toolbar {
    padding: 6px 8px;
    gap: 6px;
  }
}

/* Skydd för kodblock och förformaterad text (löser overflow i alla viewports) */
#oi-home-study pre,
#oi-home-study code,
#oi-home-study .oi-code-block {
  max-width: 100% !important;
  white-space: pre-wrap !important;
  word-break: break-word !important;
  overflow-wrap: anywhere !important;
  box-sizing: border-box !important;
}

#oi-home-study .oi-code-block {
  background: rgba(0, 0, 0, 0.04);
  padding: 8px 12px;
  border-radius: 4px;
  font-family: 'Andale Mono', monospace;
  font-size: 0.9em;
  margin: 10px 0;
  overflow-x: auto;
}

#oi-home-study .oi-main,
#oi-home-study .oi-annotated,
#oi-home-study .oi-page,
#oi-home-study .oi-pagebody {
  min-width: 0 !important;
}

html, body {
  max-width: 100vw;
  overflow-x: hidden;
}

#oi-home-study {
  max-width: 100vw;
  overflow-x: hidden;
}

/* --------------------------------------------------------------------------
   L07 Tesbudget (Löser F07: Långa regler spränger inte satsytan)
   -------------------------------------------------------------------------- */
#oi-home-study .oi-thesis {
  display: block !important;
  min-height: 0 !important;
  height: auto !important;
  max-height: none !important;
  border-left: 3px solid var(--oi-red);
  padding: 12px 16px;
  background: rgba(240, 236, 226, 0.45);
  margin-bottom: 14px;
  border-radius: 2px;
}
#oi-home-study .oi-thesis-short blockquote {
  font: 400 clamp(16px, 1.8cqw, 24px)/1.35 'Times New Roman', Times, serif !important;
  margin: 0;
  max-width: none !important;
  color: var(--oi-ink);
}
#oi-home-study .oi-thesis-budgeted {
  height: auto !important;
  max-height: none !important;
  min-height: 0 !important;
  padding: 12px 14px !important;
}
#oi-home-study .oi-thesis-budgeted .oi-thesis-kicker {
  font: 600 10px/1.3 'Andale Mono', monospace;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--oi-red);
  margin-bottom: 6px;
}
#oi-home-study .oi-thesis-budgeted blockquote {
  font: 400 calc(0.96 * var(--oi-spread-base-font) * var(--micro-scale))/1.42 'Times New Roman', Times, serif !important;
  max-width: none !important;
  margin: 0;
  color: #1a1a1a;
  letter-spacing: normal;
}

/* --------------------------------------------------------------------------
   Boktypografiska tabeller & Fokuserad tabellvy (Löser F10 & F19)
   -------------------------------------------------------------------------- */
.oi-table-wrap {
  margin: 14px 0;
  border: 1px solid #77716644;
  border-radius: 3px;
  background: var(--oi-paper);
}
.oi-table-headbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 6px 10px;
  background: rgba(230, 224, 212, 0.6);
  border-bottom: 1px solid #77716644;
  font: 600 10px/1.3 'Andale Mono', monospace;
  color: #3a3832;
}
.oi-table-expand-btn {
  font: 600 10px/1.2 'Helvetica Neue', Arial, sans-serif;
  padding: 3px 8px;
  border: 1px solid #77716688;
  border-radius: 3px;
  background: #fff;
  cursor: pointer;
}
.oi-table-expand-btn:hover {
  background: var(--oi-ink);
  color: #fff;
}
.oi-book-table {
  width: 100%;
  border-collapse: collapse;
  text-align: left;
}
.oi-book-table th {
  background: rgba(235, 230, 220, 0.4);
  padding: 6px 8px;
  border-bottom: 1.5px solid #222;
  font-weight: 600;
}
.oi-book-table td {
  padding: 6px 8px;
  border-bottom: 0.5px solid #77716633;
}
.oi-book-table tr:last-child td {
  border-bottom: none;
}

/* --------------------------------------------------------------------------
   L04 Delportal (Löser F22: Inget klipp efter 8 punkter)
   -------------------------------------------------------------------------- */
.oi-portal-list {
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.oi-portal-list.multi-col {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4px 14px;
}
.oi-portal-list button {
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  padding: 3px 0;
  background: transparent;
  border: none;
  border-bottom: 0.5px dashed rgba(255, 255, 255, 0.25);
  color: #fff;
  font: 500 11px/1.3 'Helvetica Neue', Arial, sans-serif;
  cursor: pointer;
  text-align: left;
}
.oi-portal-list button:hover {
  color: #f7d544;
}

/* --------------------------------------------------------------------------
   Diagnostiska övningar (Alla 4 typer stöds)
   -------------------------------------------------------------------------- */
.oi-book-exercise {
  margin-top: 14px;
  padding: 12px 14px;
  background: rgba(235, 240, 230, 0.5);
  border: 1px solid #c8d4c0;
  border-radius: 3px;
}
.oi-book-exercise-head {
  font: 600 10px/1.4 'Andale Mono', monospace;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #3b5e28;
  margin-bottom: 6px;
}
.oi-book-exercise-opts {
  display: flex;
  flex-direction: column;
  gap: 5px;
  margin: 8px 0;
}
.oi-book-exercise-opts button {
  text-align: left;
  padding: 6px 10px;
  font: 12px/1.4 'Times New Roman', serif;
  background: #fff;
  border: 1px solid #77716655;
  border-radius: 3px;
  cursor: pointer;
}
.oi-book-exercise-opts button[data-ans-state="correct"] {
  background: #d4edd0;
  border-color: #3b8e28;
  font-weight: 600;
}
.oi-book-exercise-opts button[data-ans-state="wrong"] {
  background: #fdd;
  border-color: #d33;
}
.oi-book-exercise-feedback {
  margin-top: 8px;
  padding: 6px 10px;
  background: #fff;
  border-left: 3px solid #3b8e28;
  font-size: 11.5px;
  line-height: 1.45;
}

/* --------------------------------------------------------------------------
   Källförteckning i Sektion 10
   -------------------------------------------------------------------------- */
.oi-source-list {
  list-style: none;
  padding: 0;
  margin: 8px 0 0;
  font-size: 11px;
  line-height: 1.4;
}
.oi-source-list li {
  padding: 4px 0;
  border-bottom: 0.5px solid #77716633;
}
.oi-source-list li:last-child {
  border-bottom: none;
}

/* --------------------------------------------------------------------------
   F23: Fokuserad tabellvy — Semantisk modal dialog & inert bakgrund
   -------------------------------------------------------------------------- */
.oi-modal-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(18, 17, 15, 0.72);
  backdrop-filter: blur(4px);
  z-index: 9000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
}
.oi-modal-backdrop[hidden] {
  display: none !important;
}
.oi-modal-dialog {
  background: #faf8f5;
  color: #1e1b18;
  border: 1px solid #c9c2b5;
  border-radius: 8px;
  box-shadow: 0 24px 60px rgba(0,0,0,0.45);
  max-width: 92vw;
  max-height: 88vh;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  position: relative;
  z-index: 9001;
}
.oi-modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 14px 18px;
  background: #f0ebe1;
  border-bottom: 1px solid #ded6c9;
}
.oi-modal-title {
  margin: 0;
  font-family: var(--oi-font-serif, serif);
  font-size: 16px;
  font-weight: 600;
  color: #1b1917;
}
.oi-modal-close {
  background: #fff;
  border: 1px solid #8c827a;
  border-radius: 4px;
  padding: 6px 14px;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
}
.oi-modal-close:hover,
.oi-modal-close:focus {
  background: #2a2521;
  color: #fff;
  outline: 2px solid #554d42;
}
.oi-modal-body {
  padding: 18px;
  overflow: auto;
}

/* --------------------------------------------------------------------------
   F21 & F25: Användarnotiser och redaktionskontroller
   -------------------------------------------------------------------------- */
.oi-notice {
  font: 500 12px/1.4 'Helvetica Neue', Arial, sans-serif;
  color: #2e4c1f;
  background: #eef5ea;
  border: 1px solid #c4dcbe;
  padding: 6px 14px;
  border-radius: 4px;
  margin: 8px auto 0;
  max-width: 720px;
  text-align: center;
  box-sizing: border-box;
}
.oi-notice:empty {
  display: none !important;
}

.oi-editorial-tag {
  display: inline-block;
  background: #e4decb;
  color: #4a4539;
  font: 600 9px/1 'Andale Mono', monospace;
  padding: 2px 6px;
  border-radius: 3px;
  text-transform: uppercase;
  margin-right: 6px;
}

/* --------------------------------------------------------------------------
   F27: Utskrifts- och PDF-stilmall (@page & @media print)
   -------------------------------------------------------------------------- */
@page {
  size: A4 landscape;
  margin: 10mm 12mm;
}

@media print {
  #oi-top,
  .oi-reader-toolbar,
  .oi-controlbar,
  #oi-table-focus-drawer,
  .oi-modal-backdrop,
  #oi-shelf,
  #oi-home,
  #oi-toc,
  .oi-notice,
  button,
  input {
    display: none !important;
  }

  body, html {
    background: #fff !important;
    color: #1a1a1a !important;
    font-size: 11pt !important;
    width: 100% !important;
    height: auto !important;
    margin: 0 !important;
    padding: 0 !important;
  }

  #oi-home-study,
  #oi-reader,
  .oi-stage-viewport {
    display: block !important;
    overflow: visible !important;
    width: 100% !important;
    height: auto !important;
    margin: 0 !important;
    padding: 0 !important;
  }

  .oi-book {
    box-shadow: none !important;
    border: none !important;
    width: 100% !important;
    max-width: 100% !important;
    height: auto !important;
    display: grid !important;
    grid-template-columns: 1fr 1fr !important;
    gap: 12mm !important;
    page-break-inside: avoid !important;
  }

  .oi-page {
    border: none !important;
    box-shadow: none !important;
    background: #fff !important;
    padding: 0 !important;
    overflow: visible !important;
    page-break-inside: avoid !important;
  }

  .oi-page-head,
  .oi-page-foot {
    border-color: #888 !important;
    color: #333 !important;
  }

  .oi-book-table th,
  .oi-book-table td {
    border-color: #ccc !important;
  }

  .oi-source-list {
    page-break-inside: avoid !important;
  }

  .oi-caption {
    display: block !important;
    font-size: 8pt !important;
    color: #666 !important;
    margin-top: 5mm !important;
    text-align: center !important;
  }
}
`;

// 5. HTML-template för site/index.html
const html = `<!DOCTYPE html>
<html lang="sv">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Om-Italienska — Utgåva 1.0 (Digital Referensgrammatik & Bokbibliotek)</title>
<meta name="description" content="Om-Italienska: En självständigt författad digital vetenskaplig och pedagogisk referensgrammatik på svenska i ett levande bokbibliotek.">
<style>
${baseCss}
${extendedCss}
</style>
<!-- Pre-laddade kanoniska grundvolymer (G01, G02, G03) för omedelbar och tillförlitlig visning -->
<script src="data/books/G01.js"></script>
<script src="data/books/G02.js"></script>
<script src="data/books/G03.js"></script>
</head>
<body>
<div id="oi-home-study" data-theme="light" data-layout="L05" data-read-mode="spread">

<header class="oi-top" role="banner">
  <div class="oi-brand">
    <button type="button" class="oi-brand-btn" data-oi-view="home" aria-label="Gå till startsidan">Om Italienska</button>
    <span class="oi-tagline">En självständig italiensk referensgrammatik på svenska</span>
  </div>
  <div class="oi-top-actions">
    <button type="button" data-oi-view="home" class="oi-top-navlink" id="oi-nav-home">Startsida</button>
    <button type="button" data-oi-view="shelf" class="oi-top-navlink" id="oi-nav-shelf">Bokhyllan (14 volymer)</button>
    <button type="button" data-oi-view="reader" class="oi-top-navlink" id="oi-nav-reader">Öppen bok</button>
    <button type="button" id="oi-theme-toggle" class="oi-theme-btn" aria-label="Växla färgtema" aria-pressed="false">Mörkt läge ☾</button>
  </div>
</header>

<main>
<!-- Startsida v1.2 (Etapp D3) -->
<section id="oi-home" class="oi-homepage" aria-label="Startsida">
  <div class="oi-home-mast">
    <p class="oi-home-eyebrow">Digital referensgrammatik och levande böcker</p>
    <h1 class="oi-home-title">Ett bibliotek av italienska former, betydelser och sammanhang</h1>
    <p class="oi-home-mastnote">Ett heltäckande verk i 14 volymer, författat på svenska utifrån modern italiensk lingvistik och kontrastiv analys.</p>
  </div>

  <div class="oi-home-entries" role="navigation" aria-label="Huvudingångar">
    <a href="#oi-home-shelfstage" class="oi-home-entrycard" data-home-scroll="oi-home-shelfstage">
      <span class="oi-home-entrytag">UTGÅVA 1.0</span>
      <strong class="oi-home-entryname">14 böcker</strong>
      <span class="oi-home-entrydesc">Samtliga volymer från ljudlära till syntax och sociolingvistik.</span>
    </a>
    <a href="#oi-home-workshop" class="oi-home-entrycard" data-home-scroll="oi-home-workshop">
      <span class="oi-home-entrytag">DIAGNOSTIK</span>
      <strong class="oi-home-entryname">Verkstaden</strong>
      <span class="oi-home-entrydesc">Interaktiva språkfrågor med grammatiska analyser och facit.</span>
    </a>
    <a href="#oi-home-path" class="oi-home-entrycard" data-home-scroll="oi-home-path">
      <span class="oi-home-entrytag">STUDIEVÄG</span>
      <strong class="oi-home-entryname">Lärstigen</strong>
      <span class="oi-home-entrydesc">Tre sammanhängande studievägar genom språkets nivåer.</span>
    </a>
    <a href="#oi-home-notes" class="oi-home-entrycard" data-home-scroll="oi-home-notes">
      <span class="oi-home-entrytag">REGISTER</span>
      <strong class="oi-home-entryname">Anteckningar</strong>
      <span class="oi-home-entrydesc">Språkfrågor, fallgropar och registeröversikter.</span>
    </a>
  </div>

  <section class="oi-home-section" id="oi-home-shelfstage" aria-label="Bläddra bland volymerna">
    <div class="oi-home-sectionhead">
      <div>
        <span class="oi-kicker">BLÄDDRA I BIBLIOTEKET</span>
        <h2 class="oi-home-sectiontitle">Fjorton formgivna böcker</h2>
      </div>
      <div class="oi-home-shelfcontrols">
        <button type="button" id="oi-home-coverprev" aria-label="Föregående böcker" class="oi-home-shelfturn">←</button>
        <span id="oi-home-coverrange" class="oi-home-shelfrange">01–04 / 14</span>
        <button type="button" id="oi-home-covernext" aria-label="Nästa böcker" class="oi-home-shelfturn">→</button>
      </div>
    </div>
    <div id="oi-home-coverstrip" class="oi-home-coverstrip" role="list"></div>

    <div class="oi-home-bookindex">
      <button type="button" id="oi-home-index-toggle" aria-expanded="false" class="oi-home-indextoggle">Titelförteckning ↓</button>
      <div id="oi-home-titleindex" class="oi-home-indexpanel" hidden>
        <div class="oi-home-indexcols">
          <div class="oi-home-grammar">
            <h3>GRAMMATIK (G01–G11)</h3>
            <ol class="oi-home-volumes" id="oi-home-grammar-list"></ol>
          </div>
          <div class="oi-home-otherbooks">
            <h3>VARIATION, HISTORIA, REFERENS & KULTUR</h3>
            <ol class="oi-home-volumes" id="oi-home-other-list"></ol>
          </div>
        </div>
      </div>
    </div>
  </section>

  <div class="oi-home-lower">
    <section class="oi-home-try" id="oi-home-workshop" aria-label="Pröva en språkfråga">
      <div class="oi-home-trytop">
        <span class="oi-kicker" id="oi-home-questionlabel">SPRÅKFRÅGA</span>
        <button type="button" id="oi-home-nextquestion" class="oi-home-subbtn">Ny fråga ↻</button>
      </div>
      <div class="oi-home-question" id="oi-home-questiontext"></div>
      <div class="oi-home-answers" id="oi-home-answers"></div>
      <div class="oi-home-answerfeedback" id="oi-home-feedback" role="status"></div>
    </section>

    <div class="oi-home-rightlower">
      <section class="oi-home-pathnav" id="oi-home-path" aria-label="Välj studieväg">
        <span class="oi-kicker">STUDIEVÄG</span>
        <div class="oi-home-pathlinks" id="oi-home-pathbuttons"></div>
        <div class="oi-home-pathstage" id="oi-home-pathcontent"></div>
      </section>

      <section class="oi-home-noteindex" id="oi-home-notes" aria-label="Anteckningar och uppslagsingångar">
        <span class="oi-kicker">ANTECKNINGAR</span>
        <div class="oi-home-notelinks">
          <button type="button" data-oi-topic="Språkliga frågor">Språkliga frågor (R01)</button>
          <button type="button" data-oi-topic="Svenska fallgropar">Svenska fallgropar (G11)</button>
          <button type="button" data-oi-topic="Språk och bruk">Språk och bruk (V01)</button>
        </div>
        <div id="oi-home-topic" class="oi-home-topicdetail" hidden></div>
      </section>
    </div>
  </div>
</section>

<!-- Bokhyllan (Etapp D3) -->
<section id="oi-shelf" class="oi-shelf" hidden aria-label="Bokhylla med samtliga 14 volymer">
  <div class="oi-shelf-head">
    <div>
      <span class="oi-kicker">BOKHYLLAN</span>
      <h1 class="oi-shelf-title">Bibliotekets fjorton volymer</h1>
    </div>
    <p class="oi-shelf-note">Varje volym rymmer sin egen systematik, förbindelsekarta och kapitelordning. Klicka på ett omslag för att slå upp boken.</p>
  </div>
  <div id="oi-shelf-full" class="oi-shelf-content"></div>
</section>

<!-- Läsvy / Öppen bok (Etapp D1, D4, D5, A2 & A3) -->
<section id="oi-reader" class="oi-stage" hidden aria-label="Bokläsaren">
  <div class="oi-reader-toolbar">
    <div class="oi-reader-title" id="oi-booktitle">Volym G01 · Att läsa italienska</div>
    <div class="oi-reader-modes" role="group" aria-label="Läslägen och textstorlek">
      <button type="button" data-read-mode-btn="spread" aria-pressed="true" title="Uppslagsöverblick: se båda boksidorna">Uppslag</button>
      <button type="button" data-read-mode-btn="single" aria-pressed="false" title="En sida: stor läsbar text (16–18px)">En sida</button>
      <button type="button" data-read-mode-btn="flow" aria-pressed="false" title="Löpande läsning: kontinuerlig text med semantiska noter">Löpande text</button>
      <span style="color:#777166;margin:0 4px">|</span>
      <button type="button" id="oi-scale-down" aria-label="Minska textstorlek">A−</button>
      <button type="button" id="oi-scale-up" aria-label="Öka textstorlek">A+</button>
      <span style="color:#777166;margin:0 4px">|</span>
      <button type="button" id="oi-share-link" title="Kopiera direktlänk till aktuell boksida">Dela länk ⎘</button>
      <button type="button" id="oi-print-spread" title="Skriv ut aktuellt uppslag som PDF eller papper">Skriv ut uppslag / PDF ⎙</button>
      <button type="button" id="oi-editorial-toggle" aria-pressed="false" title="Växla redaktionsverktyg och pilotgenvägar">Redaktionsläge ⚙</button>
    </div>
  </div>

  <div class="oi-stage-viewport">
    <div class="oi-book" id="oi-spread" role="region" aria-label="Det öppna bokuppslaget"></div>
  </div>

  <!-- Fokuserad tabellvy (Semantisk modal dialog) -->
  <div id="oi-table-focus-drawer" class="oi-modal-backdrop" hidden>
    <div role="dialog" aria-modal="true" aria-labelledby="oi-table-modal-title" class="oi-modal-dialog">
      <div class="oi-modal-header">
        <h2 id="oi-table-modal-title" class="oi-modal-title">Fokuserad tabellvy</h2>
        <button type="button" id="oi-close-table-modal" class="oi-modal-close" aria-label="Stäng fokuserad tabellvy">Stäng ✕</button>
      </div>
      <div id="oi-table-modal-content" class="oi-modal-body"></div>
    </div>
  </div>

  <!-- Permanent kompakt kontrollrad & innehållsförteckning under boken -->
  <nav class="oi-controlbar" id="oi-controlbar" aria-label="Sidbläddring och innehållsförteckning">
    <div class="oi-pager">
      <button type="button" class="oi-pager-btn" id="oi-prev" aria-label="Föregående uppslag">← Föregående</button>
      <div class="oi-pager-meta">
        <span class="oi-pager-folio" id="oi-current">001–002</span>
        <button type="button" class="oi-pager-toc" id="oi-toggle" aria-expanded="false" aria-controls="oi-toc">Innehåll ↓</button>
      </div>
      <button type="button" class="oi-pager-btn" id="oi-next" aria-label="Nästa uppslag">Nästa →</button>
    </div>

    <!-- Tydlig status- och informationsrad synlig för alla användare -->
    <div id="oi-notice" class="oi-notice" role="status" aria-live="polite"></div>

    <!-- Redaktionsverktyg: Dolda som standard för ren läsupplevelse (F21) -->
    <div class="oi-pilot-bar" id="oi-pilot-shortcuts" aria-label="Snabbval i Verklig pilot & Utgåva 1.0" hidden>
      <span class="oi-editorial-tag">Redaktion:</span>
      <button type="button" data-pilot-article="IT-MET-01" data-pilot-sub="1">Repro 3 · IT-MET-01 (Tes & metod)</button>
      <button type="button" data-pilot-article="IT-NOM-02" data-pilot-sub="2">Repro 1/2 · IT-NOM-02 (Genus & tabell)</button>
      <button type="button" data-pilot-article="IT-NOM-07" data-pilot-sub="2">Bredtabell · IT-NOM-07 (Dubbel plural)</button>
      <button type="button" data-pilot-article="IT-CLI-02" data-pilot-sub="2">Bredtabell · IT-CLI-02 (Klitikmatris)</button>
      <button type="button" data-pilot-article="IT-REF-08" data-pilot-sub="1">Textanalys L06 · IT-REF-08</button>
    </div>

    <div id="oi-toc" class="oi-toc" hidden>
      <div class="oi-toc-tabs" role="tablist" aria-label="Innehållsvy">
        <button type="button" role="tab" id="oi-tab-chapters" aria-selected="true" data-toc-tab="chapters">Bokens kapitel (396 artiklar över 14 volymer)</button>
        <button type="button" role="tab" id="oi-tab-pilot" aria-selected="false" data-toc-tab="pilot" hidden>Pilotutgåva D4 (42 uppslag · Folio 024–107)</button>
        <button type="button" role="tab" id="oi-tab-layouts" aria-selected="false" data-toc-tab="layouts" hidden>Referensbibliotek (L01–L07)</button>
      </div>
      <div id="oi-toc-panel-chapters">
        <div class="oi-toc-search">
          <input id="oi-article-search" type="search" placeholder="Sök kapitel, artikel-ID, term eller folio i samtliga 14 volymer..." aria-label="Sök i boken">
        </div>
        <div id="oi-book-chapter-list" class="oi-book-chapters"></div>
      </div>
      <div id="oi-toc-panel-pilot" hidden>
        <div class="oi-toc-grid" id="oi-toc-pilot-items"></div>
      </div>
      <div id="oi-toc-panel-layouts" hidden>
        <div class="oi-toc-grid" id="oi-toc-items"></div>
      </div>
      <div id="oi-jump" class="oi-jump" role="group" aria-label="Sidhopp">
        <label for="oi-folio" id="oi-folio-label">Gå till sida (folio)</label>
        <input id="oi-folio" inputmode="numeric" type="number" min="1" max="350" value="1">
        <button type="button" id="oi-go">Öppna →</button>
      </div>
    </div>
  </nav>
  <p class="oi-caption" id="oi-caption">Volym G01 · Sida 001–002</p>
</section>
</main>

<script>
(function(){
const root = document.getElementById('oi-home-study');
const homeBooks = ${JSON.stringify(booksReg.books)};
const catalogArticles = ${JSON.stringify(catalogArticles)};
const pilotSpreads = ${JSON.stringify(pilotManifest.spreads)};
const editionSpreadsByBook = ${JSON.stringify(compactEditionSpreadsByBook)};
const l01Svg = ${JSON.stringify(svgAssets.l01StarMapSvg)};
const l02Svg = ${JSON.stringify(svgAssets.l02WalkPathSvg)};

// Förladdade kanoniska böcker i minnet
window.OI_CANONICAL_BOOKS = window.OI_CANONICAL_BOOKS || {};

const articleById = new Map();
catalogArticles.forEach(a => articleById.set(a.id, a));

const homeState = { shelfStart: 0, question: 0, answer: null, path: 0 };
const homeQuestions = [
  { label: 'VERBDRILLEN / PRESENS', sentence: 'Io <span>___</span> italiano.', answers: ['studio', 'studi', 'studia'], correct: 0, feedback: ['Rätt. Io studio italiano — jag studerar italienska.', 'Studi hör till tu. Med io använder du studio.', 'Studia hör till tredje person singular. Med io använder du studio.'] },
  { label: 'KONSTRUKTIONER / ARTIKEL', sentence: '<span>___</span> libro è sul tavolo.', answers: ['La', 'Il', 'Le'], correct: 1, feedback: ['Libro är maskulint och står i singular: il libro.', 'Rätt. Il libro è sul tavolo — boken ligger på bordet.', 'Le är feminin plural. Här står libro i maskulin singular: il libro.'] },
  { label: 'VERBDRILLEN / PLURAL', sentence: 'Noi <span>___</span> a Roma.', answers: ['abito', 'abitiamo', 'abitano'], correct: 1, feedback: ['Abito hör till io. Med noi använder du abitiamo.', 'Rätt. Noi abitiamo a Roma — vi bor i Rom.', 'Abitano hör till loro. Med noi använder du abitiamo.'] },
  { label: 'KONSTRUKTIONER / HJÄLPVERB', sentence: 'Maria <span>___</span> arrivata ieri sera.', answers: ['ha', 'è', 'sono'], correct: 1, feedback: ['Arrivare är ett inackusativt rörelseverb och tar essere: è arrivata.', 'Rätt. Maria è arrivata ieri sera — med participkongruens (-a).', 'Sono hör till io eller loro. Tredje person singular är è.'] },
  { label: 'MENINGSBYGGET / KLITIKA', sentence: 'Hai visto Marco? Sì, <span>___</span> ho visto.', answers: ['lo', 'l’', 'gli'], correct: 1, feedback: ['Framför vokal (ho) elideras normalt lo till l’ i vårdat standardspråk.', 'Rätt. Sì, l’ho visto — direkt objektsklitika med elision framför ho.', 'Gli är indirekt objekt (dativ: till honom), medan vedere styr direkt objekt.'] }
];

const homePaths = [
  [{ title: 'Alfabet, ljud och stavning', book: 'G01' }, { title: 'Substantiv och artiklar', book: 'G02' }, { title: 'De första verbformerna', book: 'G04' }],
  [{ title: 'Adjektiv och bestämningar', book: 'G02' }, { title: 'Pronomen och klitiker', book: 'G03' }, { title: 'Tempus och modus', book: 'G05' }],
  [{ title: 'Verb och konstruktioner', book: 'G06' }, { title: 'Ordföljd och satsstruktur', book: 'G08' }, { title: 'Bisatser och samband', book: 'G09' }]
];

const homePalette = ['#f45b65', '#edc54b', '#c4d1bb', '#bbccd5', '#d7cfe4'];

function escapeHome(v) {
  return String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function formatInlineMd(text) {
  let s = escapeHome(text);
  s = s.replace(/\\*\\*([^*]+)\\*\\*/g, '<strong>$1</strong>');
  s = s.replace(/\\*([^*]+)\\*/g, '<em lang="it">$1</em>');
  s = s.replace(/\`([^\`]+)\`/g, '<code>$1</code>');
  return s;
}

function homeVisibleCount() {
  const el = root.querySelector('#oi-home');
  const w = el ? el.clientWidth : window.innerWidth;
  return w < 420 ? 1 : w < 760 ? 2 : 4;
}

function renderHomeBooks(animate = false, direction = 1) {
  if (root.querySelector('#oi-home').hidden) return;
  const count = homeVisibleCount();
  homeState.shelfStart = Math.max(0, Math.min(homeState.shelfStart, homeBooks.length - count));
  const strip = root.querySelector('#oi-home-coverstrip');
  if (!strip) return;
  strip.style.setProperty('--cover-count', count);
  strip.innerHTML = homeBooks.slice(homeState.shelfStart, homeState.shelfStart + count).map((b, i) =>
    '<div class="oi-home-coveritem" role="listitem"><button type="button" class="oi-home-frontcover" data-oi-open="' + b.id + '" style="--cover-tone:' + homePalette[(homeState.shelfStart + i) % homePalette.length] + '" aria-label="Öppna ' + escapeHome(b.title) + '"><span class="oi-home-frontmeta"><span>' + escapeHome(b.series) + '</span><span>' + b.id + '</span></span><span class="oi-home-fronttitle">' + escapeHome(b.title) + '</span><span class="oi-home-frontbottom"><span>Om Italienska</span><span aria-hidden="true">↗</span></span></button></div>'
  ).join('');
  root.querySelector('#oi-home-coverrange').textContent = String(homeState.shelfStart + 1).padStart(2, '0') + (count === 1 ? '' : '–' + String(Math.min(homeState.shelfStart + count, homeBooks.length)).padStart(2, '0')) + ' / ' + homeBooks.length;
  root.querySelector('#oi-home-coverprev').disabled = homeState.shelfStart === 0;
  root.querySelector('#oi-home-covernext').disabled = homeState.shelfStart + count >= homeBooks.length;
}

function renderHomeQuestion() {
  const q = homeQuestions[homeState.question];
  root.querySelector('#oi-home-questionlabel').textContent = q.label;
  root.querySelector('#oi-home-questiontext').innerHTML = q.sentence;
  root.querySelector('#oi-home-answers').innerHTML = q.answers.map((ans, i) =>
    '<button type="button" class="oi-home-answerbtn' + (homeState.answer === i ? ' chosen' : '') + '" data-home-answer="' + i + '">' + escapeHome(ans) + '</button>'
  ).join('');
  const fb = root.querySelector('#oi-home-feedback');
  if (homeState.answer === null) {
    fb.innerHTML = '';
  } else {
    const isCorrect = homeState.answer === q.correct;
    fb.innerHTML = '<span class="oi-home-feedbackbadge ' + (isCorrect ? 'correct' : 'wrong') + '">' + (isCorrect ? '✓' : '✗') + '</span> ' + escapeHome(q.feedback[homeState.answer]);
  }
}

function renderHomePath() {
  const titles = ['1. Grunder och ljud', '2. Former och tempus', '3. Konstruktioner och satser'];
  root.querySelector('#oi-home-pathbuttons').innerHTML = titles.map((t, i) =>
    '<button type="button" class="oi-home-pathbtn' + (homeState.path === i ? ' active' : '') + '" data-home-step="' + i + '">' + escapeHome(t) + '</button>'
  ).join('');
  const currentPath = homePaths[homeState.path];
  root.querySelector('#oi-home-pathcontent').innerHTML = '<ol class="oi-home-stepitems">' + currentPath.map((step, idx) =>
    '<li><span class="oi-home-stepnum">' + (idx + 1) + '</span><div class="oi-home-stepbody"><strong>' + escapeHome(step.title) + '</strong><button type="button" class="oi-home-steplink" data-oi-open="' + step.book + '">Öppna volym ' + step.book + ' ↗</button></div></li>'
  ).join('') + '</ol>';
}

function renderShelf() {
  if (root.querySelector('#oi-shelf').hidden) return;
  const container = root.querySelector('#oi-shelf-full');
  if (!container || container.children.length > 0) return;

  const grammarBooks = homeBooks.filter(b => b.id.startsWith('G'));
  const otherBooks = homeBooks.filter(b => !b.id.startsWith('G'));

  const renderVolumeCard = (b, i) => {
    const bSpreads = editionSpreadsByBook[b.id] || [];
    const totalP = bSpreads.length * 2;
    return '<div class="oi-volume"><button type="button" class="oi-cover" data-oi-open="' + b.id + '" style="background:' + homePalette[i % homePalette.length] + '"><span class="oi-cover-head"><span>' + escapeHome(b.series) + '</span><span>' + b.id + '</span></span><span class="oi-cover-title">' + escapeHome(b.title) + '</span><span class="oi-cover-bottom"><span>Om Italienska</span><span aria-hidden="true">↗</span></span></button><p class="oi-volume-note">' + escapeHome(b.title) + ' (' + b.id + ', ' + String(totalP).padStart(3, '0') + ' s) — ' + escapeHome(b.subtitle || '') + '</p></div>';
  };

  container.innerHTML =
    '<div class="oi-shelf-series"><h2 class="oi-shelf-series-title">Italiensk grammatik · Volym G01–G11 (364 artiklar)</h2><div class="oi-shelfgrid-full">' +
    grammarBooks.map((b, i) => renderVolumeCard(b, i)).join('') +
    '</div></div>' +
    '<div class="oi-shelf-series"><h2 class="oi-shelf-series-title">Språkvariation, Historia, Referens & Planerad Kulturserie (32 artiklar)</h2><div class="oi-shelfgrid-full">' +
    otherBooks.map((b, i) => renderVolumeCard(b, i + 2)).join('') +
    '<div class="oi-volume"><div class="oi-cover" style="background:#d5d5c9"><span class="oi-cover-head"><span>KULTUR</span><span>PLANERAD</span></span><span class="oi-cover-title">Italiensk<br>kultur</span><span class="oi-cover-bottom">Kommande serie</span></div><p class="oi-volume-note">Italiensk kultur. Arbetstitel; planerad i egen serie.</p></div>' +
    '</div></div>';
}

function renderHomeInteractions() {
  renderHomeBooks();
  renderHomeQuestion();
  renderHomePath();
}

const state = {
  view: 'home',
  mode: 'reference', // 'reference' | 'pilot' | 'edition'
  index: 4,
  pilotIndex: 0,
  editionSpreadIndex: 0,
  book: 'G01',
  shadow: true,
  side: 0,
  microScale: 1,
  readMode: 'spread', // 'spread' | 'single' | 'flow'
  tocTab: 'chapters',
  searchQuery: '',
  editorialMode: false,
  showSwTranslation: {},
  exerciseAnswers: {},
  focusedTable: null,
  noticeTimer: null
};

let lastFocusedElement = null;

function showNotice(msg, autoClearMs = 6000) {
  const el = root.querySelector('#oi-notice');
  if (!el) return;
  el.textContent = msg;
  if (state.noticeTimer) clearTimeout(state.noticeTimer);
  if (autoClearMs > 0 && msg) {
    state.noticeTimer = setTimeout(() => {
      if (el.textContent === msg) el.textContent = '';
    }, autoClearMs);
  }
}

const narrow = window.matchMedia('(max-width:760px)');
const specs = [
  ['Förbindelsekartan', 'L01', 'Sambanden'],
  ['Den numrerade vandringen', 'L02', 'Steg för steg'],
  ['Den strukturerade essän', 'L03', 'Läsning'],
  ['Den färgade portalen', 'L04', 'En ny del'],
  ['Den kommenterade läsningen', 'L05', 'Kommentar'],
  ['Den analyserade texten', 'L06', 'Text och analys'],
  ['Tes och fördjupning', 'L07', 'Fördjupning']
];

const titles = {};
homeBooks.forEach(b => {
  const bSpreads = editionSpreadsByBook[b.id] || [];
  titles[b.id] = b.title + ' · ' + b.id + ' (Utgåva 1.0 · ' + (bSpreads.length * 2) + ' sidor)';
});

function footer(n, subtitle = 'Form, betydelse och sammanhang') {
  return '<footer class="oi-folio"><span>' + String(n).padStart(3, '0') + '</span><span>' + escapeHome(subtitle) + '</span><span>Om Italienska</span></footer>';
}
function page(body, n, cl = '', subtitle = 'Form, betydelse och sammanhang') {
  return '<article class="oi-page ' + cl + '" aria-label="Boksida ' + n + '"><div class="oi-pagebody">' + body + '</div>' + footer(n, subtitle) + '</article>';
}
function labels(a = 'Begrepp', b = 'Förklaring i sin helhet', c = 'Kort sagt') {
  return '<div class="oi-labels"><span>' + escapeHome(a) + '</span><span>' + escapeHome(b) + '</span><span>' + escapeHome(c) + '</span></div>';
}

function renderBookTableHtml(t, tableKey, titleLabel) {
  const headers = t.headersHtml || t.headers.map(h => formatInlineMd(h));
  const rows = t.rowsHtml || t.rows.map(r => r.map(c => formatInlineMd(c)));
  const ths = headers.map(h => '<th>' + h + '</th>').join('');
  const trs = rows.map(row => '<tr>' + row.map(cell => '<td>' + cell + '</td>').join('') + '</tr>').join('');

  return '<div class="oi-table-wrap">' +
    '<div class="oi-table-headbar"><span>' + escapeHome(titleLabel || 'Tabell') + (t.isWide ? ' · Bred matris' : '') + '</span>' +
    '<button type="button" class="oi-table-expand-btn" data-expand-table="' + escapeHome(tableKey) + '">Fokuserad tabellvy ⤢</button></div>' +
    '<table class="oi-book-table"><thead><tr>' + ths + '</tr></thead><tbody>' + trs + '</tbody></table></div>';
}

// Hämtar kanonisk artikeldata från minnet eller lokal fil
function getCanonicalArticle(bookId, articleId) {
  const book = window.OI_CANONICAL_BOOKS && window.OI_CANONICAL_BOOKS[bookId];
  if (book && book.articles) {
    const found = book.articles.find(a => a.articleId === articleId);
    if (found) return found;
  }
  // Sök över alla förladdade böcker
  if (window.OI_CANONICAL_BOOKS) {
    for (const b of Object.values(window.OI_CANONICAL_BOOKS)) {
      if (b && b.articles) {
        const found = b.articles.find(a => a.articleId === articleId);
        if (found) return found;
      }
    }
  }
  return null;
}

function loadBookData(bookId, callback) {
  if (window.OI_CANONICAL_BOOKS && window.OI_CANONICAL_BOOKS[bookId]) {
    if (callback) callback(window.OI_CANONICAL_BOOKS[bookId]);
    return;
  }
  // Försök ladda via fetch och fallback till dynamisk script-tag
  fetch('data/books/' + bookId + '.json')
    .then(res => res.json())
    .then(data => {
      window.OI_CANONICAL_BOOKS[bookId] = data;
      if (callback) callback(data);
    })
    .catch(() => {
      const s = document.createElement('script');
      s.src = 'data/books/' + bookId + '.js';
      s.onload = () => {
        if (callback) callback(window.OI_CANONICAL_BOOKS[bookId]);
      };
      document.head.appendChild(s);
    });
}

function renderBlock(blk, artId) {
  if (!blk) return '';
  if (blk.type === 'table') {
    return renderBookTableHtml(blk, 'CAN-' + blk.blockId, blk.sectionTitle || 'Tabell');
  }
  if (blk.type === 'example-box') {
    return blk.html || '';
  }
  if (blk.html) {
    return blk.html;
  }
  return '<p>' + formatInlineMd(blk.text || '') + '</p>';
}

function renderSectionBlocks(sec, artId) {
  if (!sec || !sec.blocks) return '';
  return sec.blocks.map(b => renderBlock(b, artId)).join('');
}

window.renderBlock = renderBlock;
window.renderSectionBlocks = renderSectionBlocks;

// ==========================================================================
// RENDERARE FÖR UTGÅVA 1.0 (Etapp A2 & A3: Fullständig kanonisk modell)
// ==========================================================================
function renderEditionSpread(bookId, spreadIdx) {
  const bSpreads = editionSpreadsByBook[bookId] || editionSpreadsByBook.G01;
  const sp = bSpreads[spreadIdx] || bSpreads[0];
  const [fLeft, fRight] = sp.folios;

  // 1. Bokkarta L01 (anpassad efter aktuell volym)
  if (sp.spreadType === 'book-map') {
    const bookMeta = homeBooks.find(b => b.id === bookId) || homeBooks[0];
    const modNames = (bookMeta.modules || []).join(', ');
    return '<article class="oi-spreadwhole" aria-label="Förbindelsekartan för ' + escapeHome(bookMeta.title) + '">' +
      '<div class="oi-map"><h2 class="oi-map-title">' + escapeHome(bookMeta.title) + '<br>Språkets samband (' + escapeHome(bookId) + ')</h2>' +
      '<span class="oi-map-credit">' + escapeHome(bookMeta.series) + ' · Moduler: ' + escapeHome(modNames) + '</span>' +
      l01Svg +
      '<section class="oi-node n1"><strong>Volym ' + escapeHome(bookId) + '</strong>' + escapeHome(bookMeta.title) + '</section>' +
      '<section class="oi-node n2"><strong>Omfattning</strong>' + escapeHome(bookMeta.subtitle || '') + '</section>' +
      '<section class="oi-node n3"><strong>Moduler</strong>' + escapeHome(modNames) + '</section>' +
      '<section class="oi-node n4"><strong>Systematik</strong>Fullständiga morfologiska paradigm och källor.</section>' +
      '<section class="oi-node n5"><strong>Syntax</strong>Sammanhang och regler i modern italienska.</section>' +
      '<section class="oi-node n6"><strong>Variation</strong>Sociolingvistiska register och neostandard.</section>' +
      '<section class="oi-node n7"><strong>Kontrast</strong>Svensk kontrastiv analys och fallgropar.</section>' +
      '<section class="oi-node n8"><strong>Träning</strong>Interaktiva diagnostiska uppgifter och facit.</section>' +
      '</div></article>';
  }

  // 2. Metodvandring L02 (anpassad efter aktuell volym)
  if (sp.spreadType === 'book-walk') {
    const bookMeta = homeBooks.find(b => b.id === bookId) || homeBooks[0];
    return '<article class="oi-spreadwhole" aria-label="Läsordning för ' + escapeHome(bookMeta.title) + '">' +
      '<div class="oi-walk"><span class="oi-walk-credit">Läsordning för ' + escapeHome(bookMeta.title) + ' (' + escapeHome(bookId) + ')</span>' +
      l02Svg +
      '<h2 class="oi-walk-title">Ordens<br>förbindelser</h2>' +
      '<section class="oi-step s1"><span class="oi-num">1</span><h3>Situation och tes</h3><p>Börja i den konkreta talsituationen. Varför behövs formen och vad skiljer den från svenskan?</p></section>' +
      '<section class="oi-step s2"><span class="oi-num">2</span><h3>Kärnregel och grundexempel</h3><p>Studera kärnregeln och analysera det autentiska exemplet längs variationsaxlarna.</p></section>' +
      '<section class="oi-step s3"><span class="oi-num">3</span><h3>Paradigm och villkor</h3><p>Gå till tabellerna och villkoren på Uppslag II. Se undantag och begränsningar.</p></section>' +
      '<section class="oi-step s4"><span class="oi-num">4</span><h3>Italiensk textanalys</h3><p>Närläs italienska primärbelägg i L06 med svensk parallelltext på Uppslag III.</p></section>' +
      '<section class="oi-step s5"><span class="oi-num">5</span><h3>Kontrast, övning och källor</h3><p>Pröva diagnostiska övningar och kontrollera de auktoritativa källorna i bibliografin.</p></section>' +
      '<span class="oi-outer-folio left">' + fLeft + '</span><span class="oi-outer-folio right">' + fRight + '</span></div></article>';
  }

  // 3. Modulportal L04 + L03 (alla portalpunkter visas utan att kapas efter 8)
  if (sp.spreadType === 'module-portal') {
    const pEntries = sp.portalEntries || [];
    const isMultiCol = pEntries.length > 8;
    const portalLeft = page(
      '<div class="oi-meta"><span>OM ITALIENSKA</span><span>DELPORTAL</span><span>' + String(fLeft).padStart(3, '0') + '</span></div>' +
      '<div class="oi-portal-head"><span>Del</span><span>' + escapeHome(sp.moduleId) + '</span></div>' +
      '<div class="oi-sunrow"><span class="oi-sun" aria-hidden="true"></span></div>' +
      '<div class="oi-portal-list' + (isMultiCol ? ' multi-col' : '') + '"><p style="grid-column:1/-1;font-weight:600">Samtliga ' + pEntries.length + ' kapitel i modulen:</p>' +
      pEntries.map(e =>
        '<button type="button" data-select-article="' + e.articleId + '"><span>' + escapeHome(e.articleId + ' · ' + e.title) + '</span><span class="oi-leader" aria-hidden="true"></span><span>' + String(e.startFolio).padStart(3, '0') + '</span></button>'
      ).join('') +
      '</div><div class="oi-portal-notes"><span>FOLIO ' + String(fLeft).padStart(3, '0') + '<br>MODULPORTAL<br><br>' + escapeHome(bookId) + '</span><span>ALLA ' + pEntries.length + ' KAPITEL<br>DIREKTÅTKOMLIGA</span></div>',
      fLeft,
      'oi-redpage'
    );

    const essayRight = page(
      '<div class="oi-mag-frame"><div class="oi-meta"><span>OM ITALIENSKA</span><span>MODULINTRODUKTION · ' + escapeHome(sp.moduleId) + '</span><span>' + String(fRight).padStart(3, '0') + '</span></div>' +
      '<div class="oi-mag-tags"><span>GRAMMATIK</span><i class="oi-tag-hex" aria-hidden="true">Y</i><i class="oi-tag-dot" aria-hidden="true">F</i><i class="oi-tag-square" aria-hidden="true">N</i></div>' +
      '<h2 class="oi-head"><span>MODUL ' + escapeHome(sp.moduleId) + '</span><span>' + escapeHome(sp.title) + '</span></h2>' +
      '<div class="oi-essay-lead"><div class="oi-credits">TEXT. OM ITALIENSKA<br>FORSKNING OCH SYSTEMATIK</div>' +
      '<p class="oi-intro">Denna modul samlar ' + pEntries.length + ' källverifierade artiklar som steg för steg belyser konstruktionernas form, funktion och sociolingvistiska variation.</p></div>' +
      '<div class="oi-essay"><aside class="oi-side"><strong>Metodtips:</strong><br>Börja med det första kapitlet för grundregeln och följ sedan korslänkarna genom modulen.</aside>' +
      '<div class="oi-flow"><p>I Om-Italienska är varje artikel strukturerad över tio fasta sektioner. Detta garanterar att varken sociolingvistisk variation, syntaktiska restriktioner eller svensk kontrastiv analys utelämnas.</p><p>Använd tabellerna som syntaktiska kartor och pröva alltid de diagnostiska övningarna i slutet av varje kapitel.</p></div></div></div>',
      fRight,
      'oi-essaypage'
    );

    return portalLeft + essayRight;
  }

  // 4. Artikeluppslag (Fullständigt författat innehåll från den kanoniska modellen)
  const art = getCanonicalArticle(bookId, sp.articleId);
  if (!art) {
    // Om data ännu inte laddats in, visa laddningsläge och initiera asynkron laddning
    loadBookData(bookId, () => render());
    return page('<div class="oi-main"><p>Laddar kanoniskt innehåll för volym ' + escapeHome(bookId) + '...</p></div>', fLeft) +
           page('<div class="oi-main"><p>Var god vänta...</p></div>', fRight);
  }

  const sec1 = art.sections.find(s => s.sectionNumber === 1);
  const sec2 = art.sections.find(s => s.sectionNumber === 2);
  const sec3 = art.sections.find(s => s.sectionNumber === 3);
  const sec4 = art.sections.find(s => s.sectionNumber === 4);
  const sec5 = art.sections.find(s => s.sectionNumber === 5);
  const sec6 = art.sections.find(s => s.sectionNumber === 6);
  const sec7 = art.sections.find(s => s.sectionNumber === 7);
  const sec8 = art.sections.find(s => s.sectionNumber === 8);
  const sec9 = art.sections.find(s => s.sectionNumber === 9);
  const sec10 = art.sections.find(s => s.sectionNumber === 10);

  // --- UPPSLAG I: Tes, Situation & Kärnregel (L07 + L05) ---
  if (sp.articleSpreadIndex === 1) {
    const thesis = (art.claims[0] && art.claims[0].statement) || art.requiredCoverage;
    const isLongThesis = thesis.length > 140;

    const thesisHtml = isLongThesis
      ? '<div class="oi-thesis oi-thesis-budgeted"><div class="oi-thesis-kicker">Kärnregel och tes (' + escapeHome(art.articleId) + ')</div><blockquote>' + formatInlineMd(thesis) + '</blockquote></div>'
      : '<div class="oi-thesis oi-thesis-short"><blockquote>' + formatInlineMd(thesis) + '</blockquote></div>';

    const leftBody = labels(art.bookId + ' · ' + art.articleId, 'Tes och kommunikativ situation', 'Uppslag I / III') +
      thesisHtml +
      '<div class="oi-annotated"><div class="oi-main">' +
      '<div class="oi-sec-heading">§ 1 · ' + escapeHome(sec1 ? sec1.title : 'Situation') + '</div>' +
      renderSectionBlocks(sec1, art.articleId) +
      '</div>' +
      '<aside class="oi-gloss"><p class="oi-slant">' + escapeHome(art.articleId) + '<br>Folio ' + String(fLeft).padStart(3, '0') + '</p>' +
      art.claims.map((c, idx) => '<p><strong>' + (['①', '②', '③'][idx] || '•') + ' ' + escapeHome(c.claimId) + '</strong><br>' + escapeHome(c.scope || 'Standard') + '</p>').join('') +
      '</aside>' +
      '<aside class="oi-synthesis"><p><span class="oi-syn-title">Kommunikativ funktion</span><span class="oi-syn-body">Se kärnregeln och det analyserade exemplet på motstående sida (folio ' + String(fRight).padStart(3, '0') + ').</span></p></aside>' +
      '</div>';

    const rightBody = labels('Källspårning', art.articleId + ' · Kärnregel & Grundexempel', 'Syntes') +
      '<div class="oi-annotated"><div class="oi-main">' +
      '<div class="oi-sec-heading">§ 2 · ' + escapeHome(sec2 ? sec2.title : 'Kärnregel') + '</div>' +
      renderSectionBlocks(sec2, art.articleId) +
      '<div class="oi-sec-heading" style="margin-top:14px">§ 3 · ' + escapeHome(sec3 ? sec3.title : 'Analyserat grundexempel') + '</div>' +
      renderSectionBlocks(sec3, art.articleId) +
      '</div>' +
      '<aside class="oi-gloss"><p class="oi-slant">Autentiska belägg<br>och variation</p>' +
      (art.claims[0] && art.claims[0].evidence[0] ? '<p><strong>Källa:</strong><br>' + escapeHome(art.claims[0].evidence[0].sourceId) + '</p>' : '') +
      '</aside>' +
      '<aside class="oi-synthesis">' +
      art.claims.map((c, idx) =>
        '<p><span class="oi-syn-title">' + (['①', '②', '③'][idx] || '•') + ' ' + escapeHome(c.claimId) + '</span><span class="oi-syn-body">' + escapeHome(c.evidence[0] ? c.evidence[0].citation : c.statement) + '</span></p>'
      ).join('') +
      '</aside></div>';

    return page(leftBody, fLeft, '', art.articleId + ' · Situation och tes') +
           page(rightBody, fRight, '', art.articleId + ' · Kärnregel och grundexempel');
  }

  // --- UPPSLAG II: Paradigm, villkor, undantag & register (L05 + L05) ---
  const isFourSpread = sp.articleSpreadCount === 4;

  if (isFourSpread) {
    if (sp.articleSpreadIndex === 2) {
      // Uppslag II / IV: Morfologiska paradigm & böjning (Sektion 4 vänster, Sektion 5 höger)
      const leftBody = labels('Paradigm', art.articleId + ' · ' + escapeHome(sec4 ? sec4.title : 'Paradigm'), 'Uppslag II / IV') +
        '<div class="oi-annotated"><div class="oi-main">' +
        '<div class="oi-sec-heading">§ 4 · ' + escapeHome(sec4 ? sec4.title : 'Morfologiska paradigm') + '</div>' +
        renderSectionBlocks(sec4, art.articleId) +
        '</div>' +
        '<aside class="oi-gloss"><p><strong>Morfologi</strong><br>Systematisk formöversikt med boktypografiska tabeller.</p></aside>' +
        '<aside class="oi-synthesis"><p><span class="oi-syn-title">Bredtabeller</span><span class="oi-syn-body">Klicka på ”Fokuserad tabellvy ⤢” för fullskärmsgranskning.</span></p></aside>' +
        '</div>';

      const rightBody = labels('Mekanism', art.articleId + ' · ' + escapeHome(sec5 ? sec5.title : 'Användningsvillkor'), 'Uppslag II / IV') +
        '<div class="oi-annotated"><div class="oi-main">' +
        '<div class="oi-sec-heading">§ 5 · ' + escapeHome(sec5 ? sec5.title : 'Användningsvillkor och mekanismer') + '</div>' +
        renderSectionBlocks(sec5, art.articleId) +
        '</div>' +
        '<aside class="oi-gloss"><p class="oi-slant">Tillämpning</p><p>Strukturella villkor för paradigmet.</p></aside>' +
        '<aside class="oi-synthesis"><p><span class="oi-syn-title">Restriktioner</span><span class="oi-syn-body">Morfologiska ramar i italienskt språkbruk.</span></p></aside>' +
        '</div>';

      return page(leftBody, fLeft, '', art.articleId + ' · Paradigm') +
             page(rightBody, fRight, '', art.articleId + ' · Användningsvillkor');
    }

    if (sp.articleSpreadIndex === 3) {
      // Uppslag III / IV: Undantag, restriktioner & sociolingvistisk variation (Sektion 6 vänster, Sektion 7 höger)
      const leftBody = labels('Restriktioner', art.articleId + ' · ' + escapeHome(sec6 ? sec6.title : 'Undantag'), 'Uppslag III / IV') +
        '<div class="oi-annotated"><div class="oi-main">' +
        '<div class="oi-sec-heading">§ 6 · ' + escapeHome(sec6 ? sec6.title : 'Undantag och restriktioner') + '</div>' +
        renderSectionBlocks(sec6, art.articleId) +
        '</div>' +
        '<aside class="oi-gloss"><p class="oi-slant">Undantag</p><p>Asymmetrier och historiska relikter.</p></aside>' +
        '<aside class="oi-synthesis"><p><span class="oi-syn-title">Restriktioner</span><span class="oi-syn-body">Avvikelser från huvudregeln.</span></p></aside>' +
        '</div>';

      const rightBody = labels('Variation', art.articleId + ' · ' + escapeHome(sec7 ? sec7.title : 'Sociolingvistisk variation'), 'Uppslag III / IV') +
        '<div class="oi-annotated"><div class="oi-main">' +
        '<div class="oi-sec-heading">§ 7 · ' + escapeHome(sec7 ? sec7.title : 'Sociolingvistisk variation') + '</div>' +
        renderSectionBlocks(sec7, art.articleId) +
        '</div>' +
        '<aside class="oi-gloss"><p class="oi-slant">Norm och register</p><p><strong>Neostandard:</strong><br>Levande samtida språkbruk.</p><p><strong>Standard:</strong><br>Traditionell skriftnorm.</p></aside>' +
        '<aside class="oi-synthesis"><p><span class="oi-syn-title">Variationsaxlar</span><span class="oi-syn-body">Diamesisk och diafasisk variation enligt Berruto (1987).</span></p></aside>' +
        '</div>';

      return page(leftBody, fLeft, '', art.articleId + ' · Undantag') +
             page(rightBody, fRight, '', art.articleId + ' · Variation');
    }
  } else {
    if (sp.articleSpreadIndex === 2) {
      const leftBody = labels('Paradigm', art.articleId + ' · ' + escapeHome(sec4 ? sec4.title : 'Systematik'), 'Uppslag II / III') +
        '<div class="oi-annotated"><div class="oi-main">' +
        '<div class="oi-sec-heading">§ 4 · ' + escapeHome(sec4 ? sec4.title : 'Morfologiska paradigm') + '</div>' +
        renderSectionBlocks(sec4, art.articleId) +
        '</div>' +
        '<aside class="oi-gloss"><p><strong>Morfologi</strong><br>Systematisk formöversikt med boktypografiska tabeller.</p></aside>' +
        '<aside class="oi-synthesis"><p><span class="oi-syn-title">Bredtabeller</span><span class="oi-syn-body">Klicka på ”Fokuserad tabellvy ⤢” för fullskärmsgranskning av samtliga kolumner.</span></p></aside>' +
        '</div>';

      const rightBody = labels('Restriktioner', art.articleId + ' · Villkor, undantag & variation', 'Norm & bruk') +
        '<div class="oi-annotated"><div class="oi-main">' +
        '<div class="oi-sec-heading">§ 5 · ' + escapeHome(sec5 ? sec5.title : 'Användningsvillkor') + '</div>' +
        renderSectionBlocks(sec5, art.articleId) +
        '<div class="oi-sec-heading" style="margin-top:14px">§ 6 · ' + escapeHome(sec6 ? sec6.title : 'Undantag och restriktioner') + '</div>' +
        renderSectionBlocks(sec6, art.articleId) +
        '<div class="oi-sec-heading" style="margin-top:14px">§ 7 · ' + escapeHome(sec7 ? sec7.title : 'Sociolingvistisk variation') + '</div>' +
        renderSectionBlocks(sec7, art.articleId) +
        '</div>' +
        '<aside class="oi-gloss"><p class="oi-slant">Norm och register</p><p><strong>Neostandard:</strong><br>Levande samtida språkbruk.</p><p><strong>Standard:</strong><br>Traditionell skriftnorm.</p></aside>' +
        '<aside class="oi-synthesis"><p><span class="oi-syn-title">Variationsaxlar</span><span class="oi-syn-body">Diamesisk (tal/skrift) och diafasisk (formellt/informellt) variation enligt Berruto (1987).</span></p></aside>' +
        '</div>';

      return page(leftBody, fLeft, '', art.articleId + ' · Paradigm och tabeller') +
             page(rightBody, fRight, '', art.articleId + ' · Villkor och variation');
    }
  }

  // --- UPPSLAG III: Textanalys, svensk kontrast & övning (L06 + L05) ---
  const svKey = art.articleId + '-ED-L06';
  const showSv = !!state.showSwTranslation[svKey];

  const leftMain = '<div class="oi-sec-heading">L06 · Analyserade italienska belägg (' + escapeHome(art.articleId) + ')</div>' +
    art.examples.map((ex, idx) =>
      '<div class="oi-example-entry" style="margin-bottom:12px">' +
      '<p lang="it"' + (idx < 2 ? ' class="oi-mark"' : '') + '><strong>' + escapeHome(ex.exampleId) + ':</strong> <em lang="it">' + escapeHome(ex.italian) + '</em>' +
      (idx === 0 ? '<span class="oi-anchor">①</span>' : idx === 1 ? '<span class="oi-anchor">②</span>' : '') +
      (showSv ? '<br><span lang="sv" style="color:#444">”' + escapeHome(ex.swedish) + '”</span>' : '') + '</p>' +
      (ex.analysis ? '<p style="font-size:11px;color:#555;margin-top:2px">' + escapeHome(ex.analysis) + '</p>' : '') +
      '</div>'
    ).join('') +
    '<div class="oi-sv-toggle-box"><button type="button" class="oi-sv-toggle-btn" data-toggle-sv="' + escapeHome(svKey) + '">' +
    (showSv ? 'Dölj svenska översättningar ↑' : 'Visa svenska översättningar ↓') + '</button></div>';

  const leftPageHtml = page(
    labels('Begrepp', 'Italiensk text (' + art.articleId + ')', 'Analys') +
    '<div class="oi-annotated"><div class="oi-main">' + leftMain + '</div>' +
    '<aside class="oi-gloss"><p class="oi-slant">L06 · Belägg<br>' + escapeHome(art.articleId) + '</p>' +
    art.examples.slice(0, 3).map(e => '<p><strong>' + escapeHome(e.exampleId) + '</strong><br>' + escapeHome(e.register || 'Standard') + '</p>').join('') +
    '</aside>' +
    '<aside class="oi-synthesis">' +
    art.examples.slice(0, 3).map((ex, idx) =>
      '<p><span class="oi-syn-title">' + (['①', '②', '③'][idx] || '•') + ' · ' + escapeHome(ex.exampleId) + '</span><span class="oi-syn-body">' + escapeHome(ex.context || ex.swedish) + '</span></p>'
    ).join('') +
    '</aside></div>',
    fLeft,
    '',
    art.articleId + ' · Italiensk textanalys (L06)'
  );

  // Övningsrendering (stöder alla 4 övningstyper med interaktiva val och förklaringar)
  let exercisesHtml = '';
  if (art.exercises && art.exercises.length > 0) {
    exercisesHtml = art.exercises.map(ex => {
      const chosen = state.exerciseAnswers[ex.exerciseId];
      const isAnswered = chosen !== undefined;
      return '<div class="oi-book-exercise" data-exercise-id="' + escapeHome(ex.exerciseId) + '">' +
        '<div class="oi-book-exercise-head">Diagnostisk övning · ' + escapeHome(ex.exerciseId) + ' (' + escapeHome(ex.type) + ')</div>' +
        '<p style="font-weight:600;margin-bottom:4px">' + formatInlineMd(ex.instruction) + '</p>' +
        '<p>' + formatInlineMd(ex.prompt) + '</p>' +
        '<div class="oi-book-exercise-opts">' +
        ex.options.map(opt => {
          const isChosen = chosen === opt.text;
          const ansState = isAnswered ? (opt.correct ? 'correct' : (isChosen ? 'wrong' : '')) : '';
          return '<button type="button" data-book-ex="' + escapeHome(ex.exerciseId) + '" data-book-opt="' + escapeHome(opt.text) + '"' + (ansState ? ' data-ans-state="' + ansState + '"' : '') + '>' +
            escapeHome(opt.text) + (ansState === 'correct' ? ' ✓' : ansState === 'wrong' ? ' ✗' : '') +
            '</button>';
        }).join('') +
        '</div>' +
        (isAnswered
          ? '<div class="oi-book-exercise-feedback">' +
            '<strong>Facit:</strong> ' + escapeHome(ex.solution) + '<br>' +
            '<strong>Förklaring:</strong> ' + escapeHome(ex.explanation) +
            '</div>'
          : '') +
        '</div>';
    }).join('');
  }

  // Källista från Sektion 10
  const sourcesHtml = '<ul class="oi-source-list">' +
    art.sources.map(s =>
      '<li><strong>' + escapeHome(s.sourceId) + ':</strong> ' + escapeHome(s.citation) + '</li>'
    ).join('') +
    '</ul>';

  const rightPageHtml = page(
    labels('Kontrast', art.articleId + ' · Svensk kontrast, övning & källor', 'Uppslag ' + (isFourSpread ? 'IV / IV' : 'III / III')) +
    '<div class="oi-annotated"><div class="oi-main">' +
    '<div class="oi-sec-heading">§ 8 · ' + escapeHome(sec8 ? sec8.title : 'Svensk kontrast och fallgropar') + '</div>' +
    renderSectionBlocks(sec8, art.articleId) +
    '<div class="oi-sec-heading" style="margin-top:14px">§ 9 · ' + escapeHome(sec9 ? sec9.title : 'Diagnostisk träning') + '</div>' +
    renderSectionBlocks(sec9, art.articleId) +
    exercisesHtml +
    '<div class="oi-sec-heading" style="margin-top:14px">§ 10 · ' + escapeHome(sec10 ? sec10.title : 'Sammanfattning och primärkällor') + '</div>' +
    renderSectionBlocks(sec10, art.articleId) +
    sourcesHtml +
    '</div>' +
    '<aside class="oi-gloss"><p class="oi-slant">Svensk-italiensk<br>kontrast</p><p>Undvik direkt översättning av grammatiska strukturer.</p></aside>' +
    '<aside class="oi-synthesis"><p><span class="oi-syn-title">Primärkällor</span><span class="oi-syn-body">Luca Serianni (1989), GGIC (1988–1995), Berruto (1987) och Accademia della Crusca.</span></p></aside>' +
    '</div>',
    fRight,
    '',
    art.articleId + ' · Svensk kontrast, träning & källor'
  );

  return leftPageHtml + rightPageHtml;
}

// Pilotrenderaren konsumerar samma kanoniska modell som utgåvan (Löser F16 & F30)
function renderPilotSpread(pilotIdx) {
  const sp = pilotSpreads[pilotIdx] || pilotSpreads[0];
  const art = getCanonicalArticle(sp.bookId, sp.articleId);
  const [fLeft, fRight] = sp.folios;

  if (art) {
    // Rendera via samma kanoniska logik
    const spreadObj = { ...sp, articleSpreadIndex: sp.articleSpreadIndex || 1, folios: [fLeft, fRight] };
    return renderEditionSpread(sp.bookId, (sp.articleSpreadIndex || 1) + 1);
  }

  // Reserv för demonstrationssidor i piloten
  return page('<div class="oi-main"><p>Pilotuppslag ' + escapeHome(sp.title) + '</p></div>', fLeft) +
         page('<div class="oi-main"><p>Folio ' + fRight + '</p></div>', fRight);
}

function layoutRef(i, customFolio = null) {
  const n = customFolio !== null ? customFolio : 24 + i * 2;
  if (i === 0) return '<article class="oi-spreadwhole" aria-label="Förbindelsekartan"><div class="oi-map"><h2 class="oi-map-title">Språkets samband<br>genom formerna</h2><span class="oi-map-credit">En översikt / Om Italienska</span>' + l01Svg + '<section class="oi-node n1"><strong>Substantiv</strong>Personer, föremål och det som vi talar om.</section><section class="oi-node n2"><strong>Artikel</strong>Referens och identifiering i nominalfrasen.</section><section class="oi-node n3"><strong>Adjektiv</strong>Egenskaper, beskrivningar och kongruens.</section><section class="oi-node n4"><strong>Verb</strong>Tid, aspekt, modus och valens.</section><section class="oi-node n5"><strong>Betydelse</strong>Tolkning i sitt sammanhang.</section><section class="oi-node n6"><strong>Sammanhang</strong>Texten och samtalet.</section><section class="oi-node n7"><strong>Pronomen</strong>Hänvisningar genom texten.</section><section class="oi-node n8"><strong>Kongruens</strong>Relationer mellan former.</section></div></article>';
  if (i === 1) return '<article class="oi-spreadwhole" aria-label="Den numrerade vandringen"><div class="oi-walk"><span class="oi-walk-credit">En läsanvisning från Om Italienska</span>' + l02Svg + '<h2 class="oi-walk-title">Ordens<br>förbindelser</h2><section class="oi-step s1"><span class="oi-num">1</span><h3>Börja med situationen</h3><p>Innan vi väljer en form behöver vi förstå situationen.</p></section><section class="oi-step s2"><span class="oi-num">2</span><h3>Välj form, och se vad den gör</h3><p>Studera ett helt exempel innan du går vidare till översikten.</p></section><section class="oi-step s3"><span class="oi-num">3</span><h3>Följ betydelsen genom meningen</h3><p>Orden ger en första ingång, men betydelsen växer fram i sammanhanget.</p></section><section class="oi-step s4"><span class="oi-num">4</span><h3>Pröva ett annat sammanhang</h3><p>Ta med dig exemplet till en ny situation.</p></section><section class="oi-step s5"><span class="oi-num">5</span><h3>Återvänd till en större bild</h3><p>Grammatikens delar står i relation till varandra.</p></section><span class="oi-outer-folio left">' + n + '</span><span class="oi-outer-folio right">' + (n + 1) + '</span></div></article>';
  if (i === 2) return page('<div class="oi-main"><h2>L03 · Den strukturerade essän</h2><p>Exempel på essälayout.</p></div>', n) + page('<div class="oi-main"><p>Fortsättning av essä.</p></div>', n + 1);
  if (i === 3) return page('<div class="oi-main"><h2>L04 · Den färgade portalen</h2><p>Delstart.</p></div>', n, 'oi-redpage') + page('<div class="oi-main"><p>Essäsida.</p></div>', n + 1);
  if (i === 4) return page('<div class="oi-main"><h2>L05 · Den kommenterade läsningen</h2><p>Huvudtext med gloss och syntes.</p></div>', n) + page('<div class="oi-main"><p>Högersida med kommentarer.</p></div>', n + 1);
  if (i === 5) return page('<div class="oi-main"><h2>L06 · Den analyserade texten</h2><p>Italiensk primärtext.</p></div>', n) + page('<div class="oi-main"><p>Analys och parallelltext.</p></div>', n + 1);
  return page('<div class="oi-thesis oi-thesis-short"><blockquote>Ett litet ord<br>kan förändra<br>en hel mening.</blockquote></div>', n) + page('<div class="oi-main"><p>Fördjupning i L07.</p></div>', n + 1);
}

function layout(i) {
  if (state.mode === 'pilot') {
    return renderPilotSpread(state.pilotIndex);
  }
  if (state.mode === 'edition') {
    return renderEditionSpread(state.book, state.editionSpreadIndex);
  }
  return layoutRef(i);
}

function renderBookChapters() {
  const listEl = root.querySelector('#oi-book-chapter-list');
  if (!listEl) return;
  const currentBook = homeBooks.find(b => b.id === state.book) || homeBooks[0];
  const q = state.searchQuery.trim().toLowerCase();
  const bookArts = catalogArticles.filter(a => {
    if (q) {
      return a.title.toLowerCase().includes(q) || a.id.toLowerCase().includes(q) || a.requiredCoverage.toLowerCase().includes(q) || a.bookId.toLowerCase().includes(q);
    }
    return a.bookId === currentBook.id;
  });

  if (bookArts.length === 0) {
    listEl.innerHTML = '<p style="font-size:12px;padding:8px 0">Inga artiklar matchade sökningen.</p>';
    return;
  }

  const grouped = new Map();
  for (const a of bookArts) {
    const key = a.bookId + ' · Modul ' + a.moduleId + ': ' + a.moduleTitle;
    if (!grouped.has(key)) grouped.set(key, []);
    grouped.get(key).push(a);
  }

  let out = '';
  for (const [modHead, arts] of grouped.entries()) {
    out += '<div class="oi-chapter-group"><div class="oi-chapter-head">' + escapeHome(modHead) + ' (' + arts.length + ' kapitel)</div>';
    out += arts.map(a =>
      '<button type="button" data-select-article="' + a.id + '"><span>' + a.id + ' · ' + escapeHome(a.title) + (a.isPilot ? ' ★ Pilot' : '') + '</span><span>Folio ' + String(a.startFolio).padStart(3, '0') + '–' + String(a.endFolio).padStart(3, '0') + ' ↗</span></button>'
    ).join('');
    out += '</div>';
  }
  listEl.innerHTML = out;
}

function openFocusedTableModal(table, title, triggerBtn) {
  lastFocusedElement = triggerBtn || document.activeElement;
  state.focusedTable = { table, title };

  const drawer = root.querySelector('#oi-table-focus-drawer');
  const titleEl = root.querySelector('#oi-table-modal-title');
  const contentEl = root.querySelector('#oi-table-modal-content');
  const closeBtn = root.querySelector('#oi-close-table-modal');

  const headers = table.headersHtml || table.headers.map(h => formatInlineMd(h));
  const rows = table.rowsHtml || table.rows.map(r => r.map(c => formatInlineMd(c)));
  const ths = headers.map(h => '<th>' + h + '</th>').join('');
  const trs = rows.map(r => '<tr>' + r.map(c => '<td>' + c + '</td>').join('') + '</tr>').join('');

  if (titleEl) {
    titleEl.textContent = 'Fokuserad tabellvy · ' + title + ' (' + (table.columnCount || table.headers.length) + ' kolumner × ' + (table.rowCount || table.rows.length) + ' rader)';
  }
  if (contentEl) {
    contentEl.innerHTML = '<table class="oi-book-table" style="font-size:14.5px;line-height:1.45"><thead><tr>' + ths + '</tr></thead><tbody>' + trs + '</tbody></table>';
  }

  if (drawer) drawer.hidden = false;

  // Gör bakgrunden inert och aria-hidden (F23)
  const bgTargets = [
    root.querySelector('#oi-top'),
    root.querySelector('.oi-reader-toolbar'),
    root.querySelector('.oi-stage-viewport'),
    root.querySelector('#oi-controlbar'),
    root.querySelector('#oi-caption')
  ];
  bgTargets.forEach(el => {
    if (el) {
      el.setAttribute('inert', '');
      el.setAttribute('aria-hidden', 'true');
    }
  });

  // Initialt fokus på stäng-knappen (F23)
  if (closeBtn) closeBtn.focus();
}

function closeFocusedTableModal() {
  const drawer = root.querySelector('#oi-table-focus-drawer');
  if (drawer) drawer.hidden = true;
  state.focusedTable = null;

  // Ta bort inert och aria-hidden från bakgrunden
  const bgTargets = [
    root.querySelector('#oi-top'),
    root.querySelector('.oi-reader-toolbar'),
    root.querySelector('.oi-stage-viewport'),
    root.querySelector('#oi-controlbar'),
    root.querySelector('#oi-caption')
  ];
  bgTargets.forEach(el => {
    if (el) {
      el.removeAttribute('inert');
      el.removeAttribute('aria-hidden');
    }
  });

  // Återställ fokus till föregående aktiva element (F23)
  if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
    try {
      lastFocusedElement.focus();
    } catch (_) {}
  }
}

function renderFocusedTableDrawer() {
  const drawer = root.querySelector('#oi-table-focus-drawer');
  if (!drawer) return;
  if (!state.focusedTable) {
    drawer.hidden = true;
  }
}

function render() {
  renderHomeInteractions();
  renderShelf();
  renderFocusedTableDrawer();

  let activeLayoutId = specs[state.index][1];
  let leftFolio = 24 + state.index * 2;
  let rightFolio = leftFolio + 1;

  if (state.mode === 'pilot') {
    const sp = pilotSpreads[state.pilotIndex] || pilotSpreads[0];
    activeLayoutId = sp.layoutId || 'L05';
    leftFolio = sp.folios[0];
    rightFolio = sp.folios[1];
    state.book = sp.bookId || state.book;
  } else if (state.mode === 'edition') {
    const bSpreads = editionSpreadsByBook[state.book] || editionSpreadsByBook.G01;
    const sp = bSpreads[state.editionSpreadIndex] || bSpreads[0];
    activeLayoutId = sp.layoutId || 'L05';
    leftFolio = sp.folios[0];
    rightFolio = sp.folios[1];
  }

  root.dataset.layout = state.view === 'reader' ? activeLayoutId : 'L05';
  root.dataset.readMode = state.readMode;
  root.style.setProperty('--micro-scale', state.microScale);
  root.querySelector('#oi-home').hidden = state.view !== 'home';
  root.querySelector('#oi-shelf').hidden = state.view !== 'shelf';
  root.querySelector('#oi-reader').hidden = state.view !== 'reader';
  if (state.view === 'home') renderHomeBooks();

  root.querySelector('#oi-spread').innerHTML = layout(state.index);
  root.querySelector('#oi-spread').style.boxShadow = state.shadow ? 'var(--oi-shadow)' : 'none';
  root.querySelector('#oi-booktitle').textContent = titles[state.book] || titles.G01;

  const isWholeSpread = activeLayoutId === 'L01' || activeLayoutId === 'L02';
  const singles = (narrow.matches || state.readMode === 'single') && !isWholeSpread;
  root.querySelectorAll('#oi-spread>.oi-page').forEach((el, i) => {
    el.hidden = singles && i !== state.side;
  });

  if (singles) {
    root.querySelector('#oi-current').textContent = String(leftFolio + state.side).padStart(3, '0');
  } else {
    root.querySelector('#oi-current').textContent = String(leftFolio).padStart(3, '0') + '–' + String(rightFolio).padStart(3, '0');
  }

  if (state.mode === 'pilot') {
    const sp = pilotSpreads[state.pilotIndex] || pilotSpreads[0];
    root.querySelector('#oi-caption').textContent = sp.spreadId + ' · ' + sp.title + ' · Layout ' + sp.layoutId;
  } else if (state.mode === 'edition') {
    const bSpreads = editionSpreadsByBook[state.book] || editionSpreadsByBook.G01;
    const sp = bSpreads[state.editionSpreadIndex] || bSpreads[0];
    root.querySelector('#oi-caption').textContent = sp.spreadId + ' · ' + sp.title + ' · Layout ' + sp.layoutId + (sp.pairedLayoutId ? '+' + sp.pairedLayoutId : '');
  } else {
    root.querySelector('#oi-caption').textContent = specs[state.index][1] + ' · ' + specs[state.index][0] + ' · Referens ' + (state.index + 1);
  }

  const bSpreads = editionSpreadsByBook[state.book] || editionSpreadsByBook.G01;
  const maxIdx = state.mode === 'pilot' ? pilotSpreads.length - 1 : state.mode === 'edition' ? bSpreads.length - 1 : 6;
  const curIdx = state.mode === 'pilot' ? state.pilotIndex : state.mode === 'edition' ? state.editionSpreadIndex : state.index;
  root.querySelector('#oi-prev').disabled = curIdx === 0 && (!singles || state.side === 0);
  root.querySelector('#oi-next').disabled = curIdx === maxIdx && (!singles || state.side === 1);
  root.querySelector('#oi-folio').value = leftFolio + (singles ? state.side : 0);

  root.querySelectorAll('[data-read-mode-btn]').forEach(btn => {
    btn.setAttribute('aria-pressed', String(btn.dataset.readModeBtn === state.readMode));
  });

  root.querySelector('#oi-tab-pilot').setAttribute('aria-selected', String(state.tocTab === 'pilot'));
  root.querySelector('#oi-tab-layouts').setAttribute('aria-selected', String(state.tocTab === 'layouts'));
  root.querySelector('#oi-tab-chapters').setAttribute('aria-selected', String(state.tocTab === 'chapters'));
  root.querySelector('#oi-toc-panel-pilot').hidden = state.tocTab !== 'pilot';
  root.querySelector('#oi-toc-panel-layouts').hidden = state.tocTab !== 'layouts';
  root.querySelector('#oi-toc-panel-chapters').hidden = state.tocTab !== 'chapters';
  if (state.tocTab === 'chapters') renderBookChapters();
  saveReadingPosition();
}

root.querySelector('#oi-toc-items').innerHTML = specs.map((s, i) =>
  '<button type="button" data-oi-index="' + i + '"><span>' + String(i + 1).padStart(2, '0') + ' · ' + s[1] + ' ' + s[0] + ' (' + s[2] + ')</span><span>' + String(24 + i * 2).padStart(3, '0') + '</span></button>'
).join('');

root.querySelector('#oi-toc-pilot-items').innerHTML = pilotSpreads.map((sp, i) =>
  '<button type="button" data-pilot-spread="' + i + '"><span>' + escapeHome(sp.title) + ' [' + sp.layoutId + ']</span><span>' + String(sp.folios[0]).padStart(3, '0') + '–' + String(sp.folios[1]).padStart(3, '0') + '</span></button>'
).join('');

root.addEventListener('click', e => {
  const backdrop = e.target.closest('#oi-table-focus-drawer');
  if (e.target.id === 'oi-table-focus-drawer') {
    closeFocusedTableModal();
    return;
  }
  const shelfLink = e.target.closest('[data-home-shelf]');
  if (shelfLink) {
    e.preventDefault();
    state.view = 'shelf';
    render();
    return;
  }
  const jump = e.target.closest('[data-home-scroll]');
  if (jump) {
    e.preventDefault();
    state.view = 'home';
    render();
    requestAnimationFrame(() => root.querySelector('#' + jump.dataset.homeScroll)?.scrollIntoView({ block: 'start', behavior: 'instant' }));
    return;
  }
  const button = e.target.closest('button');
  if (!button) return;

  if (button.id === 'oi-close-table-modal') {
    closeFocusedTableModal();
    return;
  }
  if (button.id === 'oi-editorial-toggle') {
    state.editorialMode = !state.editorialMode;
    button.setAttribute('aria-pressed', String(state.editorialMode));
    root.dataset.editorialMode = String(state.editorialMode);
    const pilotBar = root.querySelector('#oi-pilot-shortcuts');
    if (pilotBar) pilotBar.hidden = !state.editorialMode;
    const tabPilot = root.querySelector('#oi-tab-pilot');
    const tabLayouts = root.querySelector('#oi-tab-layouts');
    if (tabPilot) tabPilot.hidden = !state.editorialMode;
    if (tabLayouts) tabLayouts.hidden = !state.editorialMode;
    showNotice(state.editorialMode ? 'Redaktionsläge aktiverat. Pilot- och referensverktyg visas.' : 'Normalläge aktiverat. Redaktionsverktyg dolda.');
    return;
  }
  if (button.dataset.expandTable) {
    const key = button.dataset.expandTable;
    // Sök tabellen i den aktiva boken
    const curBook = window.OI_CANONICAL_BOOKS && window.OI_CANONICAL_BOOKS[state.book];
    if (curBook && curBook.articles) {
      for (const a of curBook.articles) {
        for (const s of a.sections) {
          for (const b of s.blocks) {
            if (b.type === 'table' && 'CAN-' + b.blockId === key) {
              openFocusedTableModal(b, a.articleId + ' · ' + s.title, button);
              return;
            }
          }
        }
      }
    }
    return;
  }
  if (button.dataset.toggleSv) {
    const k = button.dataset.toggleSv;
    state.showSwTranslation[k] = !state.showSwTranslation[k];
    const transBlock = root.querySelector('#' + k);
    if (transBlock) {
      transBlock.hidden = !state.showSwTranslation[k];
      button.setAttribute('aria-expanded', String(!transBlock.hidden));
      button.textContent = transBlock.hidden ? 'Visa svensk översättning ↓' : 'Dölj svensk översättning ↑';
      button.focus();
      return;
    }
    render();
    return;
  }
  if (button.dataset.bookEx) {
    const exId = button.dataset.bookEx;
    const optText = button.dataset.bookOpt;
    state.exerciseAnswers[exId] = optText;

    // F26: Inkrementell DOM-uppdatering utan att riva ner hela uppslaget
    const exContainer = button.closest('.oi-book-exercise');
    if (exContainer) {
      const curBook = window.OI_CANONICAL_BOOKS && window.OI_CANONICAL_BOOKS[state.book];
      let foundEx = null;
      if (curBook && curBook.articles) {
        for (const a of curBook.articles) {
          if (a.exercises) {
            foundEx = a.exercises.find(x => x.exerciseId === exId);
            if (foundEx) break;
          }
        }
      }
      if (foundEx) {
        const optsContainer = exContainer.querySelector('.oi-book-exercise-opts');
        if (optsContainer) {
          optsContainer.querySelectorAll('button[data-book-ex]').forEach(btn => {
            const bOpt = btn.dataset.bookOpt;
            const optData = foundEx.options.find(o => o.text === bOpt);
            const isChosen = bOpt === optText;
            const isCorrect = optData && optData.correct;
            const ansState = isCorrect ? 'correct' : (isChosen ? 'wrong' : '');
            if (ansState) {
              btn.setAttribute('data-ans-state', ansState);
            } else {
              btn.removeAttribute('data-ans-state');
            }
            btn.textContent = bOpt + (isCorrect ? ' ✓' : (isChosen ? ' ✗' : ''));
          });
        }
        let fbEl = exContainer.querySelector('.oi-book-exercise-feedback');
        if (!fbEl) {
          fbEl = document.createElement('div');
          fbEl.className = 'oi-book-exercise-feedback';
          exContainer.appendChild(fbEl);
        }
        fbEl.innerHTML = '<strong>Facit:</strong> ' + escapeHome(foundEx.solution) + '<br><strong>Förklaring:</strong> ' + escapeHome(foundEx.explanation);
        button.focus();
        return;
      }
    }
    render();
    return;
  }
  if (button.dataset.pilotSpread !== undefined) {
    state.mode = 'pilot';
    state.pilotIndex = +button.dataset.pilotSpread;
    state.side = 0;
    state.focusedTable = null;
    render();
    return;
  }
  if (button.dataset.pilotArticle) {
    const artId = button.dataset.pilotArticle;
    const sub = +(button.dataset.pilotSub || 1);
    const foundIdx = pilotSpreads.findIndex(s => s.articleId === artId && s.articleSpreadIndex === sub);
    if (foundIdx >= 0) {
      state.mode = 'pilot';
      state.pilotIndex = foundIdx;
      state.side = 0;
      state.focusedTable = null;
      render();
    }
    return;
  }
  if (button.id === 'oi-home-covernext' || button.id === 'oi-home-coverprev') {
    const direction = button.id === 'oi-home-covernext' ? 1 : -1;
    homeState.shelfStart += homeVisibleCount() * direction;
    renderHomeBooks(true, direction);
    return;
  }
  if (button.id === 'oi-home-index-toggle') {
    const panel = root.querySelector('#oi-home-titleindex');
    panel.hidden = !panel.hidden;
    button.setAttribute('aria-expanded', String(!panel.hidden));
    button.textContent = panel.hidden ? 'Titelförteckning ↓' : 'Titelförteckning ↑';
    return;
  }
  if (button.id === 'oi-home-nextquestion') {
    homeState.question = (homeState.question + 1) % homeQuestions.length;
    homeState.answer = null;
    renderHomeQuestion();
    return;
  }
  if (button.dataset.homeAnswer !== undefined) {
    homeState.answer = +button.dataset.homeAnswer;
    renderHomeQuestion();
    return;
  }
  if (button.dataset.homeStep !== undefined) {
    homeState.path = +button.dataset.homeStep;
    renderHomePath();
    return;
  }
  if (button.dataset.oiTopic) {
    const t = root.querySelector('#oi-home-topic');
    t.hidden = false;
    const topicMap = {
      'Språkliga frågor': 'Språkliga frågor — tveksamhetsfall A–Ö och beslutsträd finns i volym R01 (Register och referens).',
      'Svenska fallgropar': 'Svenska fallgropar — kontrastiv interferensanalys finns i volym G11 (Ordbildning och svenska kontraster).',
      'Språk och bruk': 'Språk och bruk — sociolingvistik, register och neo-standard finns i volym V01 (Italiensk språkvariation).'
    };
    t.textContent = topicMap[button.dataset.oiTopic] || (button.dataset.oiTopic + ' — en ingång till anteckningarna.');
    return;
  }
  if (button.dataset.readModeBtn) {
    state.readMode = button.dataset.readModeBtn;
    render();
    return;
  }
  if (button.id === 'oi-scale-down') {
    state.microScale = Math.max(0.85, +(state.microScale - 0.06).toFixed(2));
    render();
    return;
  }
  if (button.id === 'oi-scale-up') {
    state.microScale = Math.min(1.35, +(state.microScale + 0.06).toFixed(2));
    render();
    return;
  }
  if (button.id === 'oi-theme-toggle') {
    const isDark = root.dataset.theme === 'dark';
    root.dataset.theme = isDark ? 'light' : 'dark';
    button.setAttribute('aria-pressed', String(!isDark));
    button.textContent = !isDark ? 'Ljust läge ☀' : 'Mörkt läge ☾';
    return;
  }
  if (button.id === 'oi-print-spread') {
    if (window.print) window.print();
    return;
  }
  if (button.id === 'oi-share-link') {
    const hash = buildCanonicalHash();
    if (history.replaceState) history.replaceState(null, '', hash);
    const fullUrl = window.location.href.split('#')[0] + hash;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(fullUrl).catch(() => {});
    }
    showNotice('Delningslänk kopierad: ' + hash);
    return;
  }
  if (button.dataset.tocTab) {
    state.tocTab = button.dataset.tocTab;
    render();
    return;
  }
  if (button.dataset.selectArticle) {
    const artId = button.dataset.selectArticle;
    const art = articleById.get(artId);
    if (art) {
      state.book = art.bookId;
      loadBookData(state.book, () => {
        const bSpreads = editionSpreadsByBook[state.book] || [];
        const edIdx = bSpreads.findIndex(s => s.articleId === artId && s.articleSpreadIndex === 1);
        if (edIdx >= 0) {
          state.mode = 'edition';
          state.editionSpreadIndex = edIdx;
          state.side = 0;
          state.focusedTable = null;
          state.view = 'reader';
          render();
          showNotice('Öppnade ' + art.id + ' (' + art.title + ') i volym ' + art.bookId + ', folio ' + String(art.startFolio).padStart(3, '0') + '–' + String(art.endFolio).padStart(3, '0') + '.');
        }
      });
      return;
    }
  }
  if (button.dataset.oiView) {
    state.view = button.dataset.oiView;
    render();
    return;
  }
  if (button.dataset.oiOpen) {
    state.book = button.dataset.oiOpen;
    loadBookData(state.book, () => {
      state.mode = 'edition';
      state.editionSpreadIndex = 2; // Del 1-portalen i den valda volymen
      state.side = 0;
      state.focusedTable = null;
      state.view = 'reader';
      render();
      requestAnimationFrame(() => root.querySelector('#oi-reader').scrollIntoView({ block: 'start', behavior: 'instant' }));
    });
    return;
  }
  if (button.dataset.oiIndex !== undefined) {
    state.mode = 'reference';
    state.index = +button.dataset.oiIndex;
    state.side = 0;
    state.focusedTable = null;
    root.querySelector('#oi-notice').textContent = '';
    render();
    return;
  }
});

root.querySelector('#oi-prev').addEventListener('click', () => {
  state.focusedTable = null;
  if (state.mode === 'pilot') {
    const sp = pilotSpreads[state.pilotIndex];
    const singles = (narrow.matches || state.readMode === 'single') && sp.layoutId !== 'L01' && sp.layoutId !== 'L02';
    if (singles && state.side === 1) {
      state.side = 0;
    } else {
      state.pilotIndex = Math.max(0, state.pilotIndex - 1);
      state.side = singles ? 1 : 0;
    }
    render();
    return;
  }
  if (state.mode === 'edition') {
    const bSpreads = editionSpreadsByBook[state.book] || editionSpreadsByBook.G01;
    const sp = bSpreads[state.editionSpreadIndex];
    const singles = (narrow.matches || state.readMode === 'single') && sp.layoutId !== 'L01' && sp.layoutId !== 'L02';
    if (singles && state.side === 1) {
      state.side = 0;
    } else {
      state.editionSpreadIndex = Math.max(0, state.editionSpreadIndex - 1);
      state.side = singles ? 1 : 0;
    }
    render();
    return;
  }
  state.mode = 'reference';
  const singles = (narrow.matches || state.readMode === 'single') && state.index > 1;
  if (singles && state.side === 1) {
    state.side = 0;
  } else {
    state.index = Math.max(0, state.index - 1);
    state.side = (narrow.matches || state.readMode === 'single') && state.index > 1 ? 1 : 0;
  }
  render();
});

root.querySelector('#oi-next').addEventListener('click', () => {
  state.focusedTable = null;
  if (state.mode === 'pilot') {
    const sp = pilotSpreads[state.pilotIndex];
    const singles = (narrow.matches || state.readMode === 'single') && sp.layoutId !== 'L01' && sp.layoutId !== 'L02';
    if (singles && state.side === 0) {
      state.side = 1;
    } else {
      state.pilotIndex = Math.min(pilotSpreads.length - 1, state.pilotIndex + 1);
      state.side = 0;
    }
    render();
    return;
  }
  if (state.mode === 'edition') {
    const bSpreads = editionSpreadsByBook[state.book] || editionSpreadsByBook.G01;
    const sp = bSpreads[state.editionSpreadIndex];
    const singles = (narrow.matches || state.readMode === 'single') && sp.layoutId !== 'L01' && sp.layoutId !== 'L02';
    if (singles && state.side === 0) {
      state.side = 1;
    } else {
      state.editionSpreadIndex = Math.min(bSpreads.length - 1, state.editionSpreadIndex + 1);
      state.side = 0;
    }
    render();
    return;
  }
  state.mode = 'reference';
  const singles = (narrow.matches || state.readMode === 'single') && state.index > 1;
  if (singles && state.side === 0) {
    state.side = 1;
  } else {
    state.index = Math.min(6, state.index + 1);
    state.side = 0;
  }
  render();
});

root.querySelector('#oi-toggle').addEventListener('click', () => {
  const panel = root.querySelector('#oi-toc');
  panel.hidden = !panel.hidden;
  root.querySelector('#oi-toggle').setAttribute('aria-expanded', String(!panel.hidden));
  root.querySelector('#oi-toggle').textContent = panel.hidden ? 'Innehåll ↓' : 'Innehåll ↑';
});

function goTo() {
  const value = Number(root.querySelector('#oi-folio').value);
  if (state.mode === 'pilot') {
    if (!Number.isInteger(value) || value < 24 || value > 107) {
      showNotice('Pilotutgåvan innehåller sidorna 024–107.');
      return;
    }
    const spreadIdx = Math.floor((value - 24) / 2);
    state.pilotIndex = spreadIdx;
    state.side = value % 2;
    state.focusedTable = null;
    render();
    showNotice('Sida ' + String(value).padStart(3, '0') + ' (' + pilotSpreads[spreadIdx].title + ').');
    return;
  }
  const bSpreads = editionSpreadsByBook[state.book] || editionSpreadsByBook.G01;
  const maxPage = bSpreads.length * 2;
  if (!Number.isInteger(value) || value < 1 || value > maxPage) {
    showNotice('Volym ' + state.book + ' omfattar folio 001–' + String(maxPage).padStart(3, '0') + '.');
    return;
  }
  const spreadIdx = Math.floor((value - 1) / 2);
  state.mode = 'edition';
  state.editionSpreadIndex = spreadIdx;
  state.side = (value - 1) % 2;
  state.focusedTable = null;
  render();
  showNotice('Volym ' + state.book + ', sida ' + String(value).padStart(3, '0') + ' (' + bSpreads[spreadIdx].title + ').');
}

root.querySelector('#oi-go').addEventListener('click', goTo);
root.querySelector('#oi-folio').addEventListener('keydown', e => {
  if (e.key === 'Enter') {
    e.preventDefault();
    goTo();
  }
});

root.querySelector('#oi-article-search').addEventListener('input', e => {
  state.searchQuery = e.target.value;
  renderBookChapters();
});

function buildCanonicalHash() {
  if (state.view !== 'reader') return '#view=' + state.view;
  if (state.mode === 'pilot') {
    const sp = pilotSpreads[state.pilotIndex] || pilotSpreads[0];
    const folio = sp.folios[0] + state.side;
    return '#view=reader&mode=pilot&book=' + sp.bookId + '&edition=' + sp.editionId + '&folio=' + String(folio).padStart(3, '0') + '&article=' + sp.articleId + '&readMode=' + state.readMode;
  }
  if (state.mode === 'edition') {
    const bSpreads = editionSpreadsByBook[state.book] || editionSpreadsByBook.G01;
    const sp = bSpreads[state.editionSpreadIndex] || bSpreads[0];
    const folio = sp.folios[0] + state.side;
    return '#view=reader&mode=edition&book=' + state.book + '&edition=' + state.book + '-1.0&folio=' + String(folio).padStart(3, '0') + '&article=' + sp.articleId + '&readMode=' + state.readMode;
  }
  const refFolio = 24 + state.index * 2 + state.side;
  return '#view=reader&mode=reference&book=' + state.book + '&layout=' + specs[state.index][1] + '&folio=' + String(refFolio).padStart(3, '0') + '&readMode=' + state.readMode;
}

function saveReadingPosition() {
  try {
    if (window.localStorage) {
      localStorage.setItem('om_italienska_reading_state_v12', JSON.stringify({
        view: state.view,
        mode: state.mode,
        book: state.book,
        index: state.index,
        pilotIndex: state.pilotIndex,
        editionSpreadIndex: state.editionSpreadIndex,
        side: state.side,
        readMode: state.readMode,
        microScale: state.microScale
      }));
    }
  } catch (_) {}
}

function applyHashState() {
  const rawHash = window.location.hash.replace(/^#/, '');
  if (!rawHash) return false;
  const params = new URLSearchParams(rawHash);
  const notices = [];

  // F25: Strikt validering av view mot giltiga vyer
  const validViews = ['home', 'shelf', 'reader'];
  const viewParam = params.get('view');
  if (viewParam) {
    if (validViews.includes(viewParam)) {
      state.view = viewParam;
    } else {
      notices.push('Okänd vy "' + viewParam + '". Återgick till startvyn.');
      state.view = 'home';
    }
  } else if (params.get('book') || params.get('article') || params.get('folio')) {
    state.view = 'reader';
  }

  // F25: Strikt validering av readMode
  const validReadModes = ['spread', 'single', 'flow'];
  const rmParam = params.get('readMode');
  if (rmParam) {
    if (validReadModes.includes(rmParam)) {
      state.readMode = rmParam;
    } else {
      state.readMode = 'spread';
    }
  }

  // F25: Strikt validering av mode
  const validModes = ['edition', 'pilot', 'reference'];
  const modeParam = params.get('mode');
  if (modeParam) {
    if (validModes.includes(modeParam)) {
      state.mode = modeParam;
    } else {
      state.mode = 'edition';
    }
  } else if (params.get('book') || params.get('article') || params.get('folio')) {
    state.mode = 'edition';
  }

  // F25: Strikt validering av bok-ID mot de 14 giltiga volymerna
  const bookParam = params.get('book');
  if (bookParam) {
    if (editionSpreadsByBook[bookParam]) {
      state.book = bookParam;
    } else {
      notices.push('Volym "' + bookParam + '" finns inte i biblioteket. Visar volym G01.');
      state.book = 'G01';
    }
  }

  // F25: Strikt validering av artikel-ID
  const artId = params.get('article');
  if (artId) {
    const art = articleById.get(artId);
    if (art) {
      state.book = art.bookId;
    } else {
      notices.push('Artikeln "' + artId + '" hittades inte.');
    }
  }

  const subSpreadParam = params.get('sub') ? parseInt(params.get('sub'), 10) : 1;

  // F25: Strikt validering och heltalskontroll av folio
  const folioRaw = params.get('folio');
  let folioVal = null;
  if (folioRaw !== null && folioRaw !== '') {
    const parsed = parseInt(folioRaw, 10);
    if (Number.isInteger(parsed)) {
      folioVal = parsed;
    } else {
      notices.push('Sidnummer "' + folioRaw + '" är inte giltigt.');
    }
  }

  loadBookData(state.book, () => {
    const bSpreads = editionSpreadsByBook[state.book] || editionSpreadsByBook.G01;
    const maxFolio = bSpreads.length * 2;

    if (state.mode === 'pilot') {
      if (folioVal !== null) {
        if (folioVal < 24) {
          notices.push('Folio ' + folioVal + ' ligger före pilotutgåvan (folio 024–107). Visar folio 024.');
          folioVal = 24;
        } else if (folioVal > 107) {
          notices.push('Folio ' + folioVal + ' överstiger pilotutgåvan (folio 024–107). Visar folio 107.');
          folioVal = 107;
        }
        state.view = 'reader';
        state.pilotIndex = Math.floor((folioVal - 24) / 2);
        state.side = folioVal % 2;
      }
    } else if (state.mode === 'edition') {
      if (folioVal !== null) {
        if (folioVal < 1) {
          notices.push('Folio ' + folioVal + ' är ogiltigt. Visar folio 001 i volym ' + state.book + '.');
          folioVal = 1;
        } else if (folioVal > maxFolio) {
          notices.push('Folio ' + folioVal + ' överstiger volym ' + state.book + 's omfång (' + maxFolio + ' sidor). Visar sista uppslaget.');
          folioVal = maxFolio;
        }
        state.view = 'reader';
        state.editionSpreadIndex = Math.floor((folioVal - 1) / 2);
        state.side = (folioVal - 1) % 2;
      } else if (artId) {
        const targetSub = Number.isInteger(subSpreadParam) && subSpreadParam > 0 ? subSpreadParam : 1;
        let edIdx = bSpreads.findIndex(s => s.articleId === artId && s.articleSpreadIndex === targetSub);
        if (edIdx < 0) edIdx = bSpreads.findIndex(s => s.articleId === artId);
        if (edIdx >= 0) {
          state.view = 'reader';
          state.editionSpreadIndex = edIdx;
          state.side = 0;
        }
      }
    }
    render();
    if (notices.length > 0) {
      showNotice(notices.join(' '));
    }
  });
  return true;
}

window.addEventListener('hashchange', () => applyHashState());

// F24: Robust tangentbordsnavigering och modaltillstånd
document.addEventListener('keydown', e => {
  // 1. Modifier-tangenter ska inte trigga sidbläddring (F24)
  if (e.ctrlKey || e.metaKey || e.altKey) return;

  // 2. Escape stänger översta lagret (F24)
  if (e.key === 'Escape') {
    if (state.focusedTable) {
      e.preventDefault();
      closeFocusedTableModal();
      return;
    }
    const tocPanel = root.querySelector('#oi-toc');
    if (tocPanel && !tocPanel.hidden) {
      e.preventDefault();
      tocPanel.hidden = true;
      const toggleBtn = root.querySelector('#oi-toggle');
      if (toggleBtn) {
        toggleBtn.setAttribute('aria-expanded', 'false');
        toggleBtn.textContent = 'Innehåll ↓';
        toggleBtn.focus();
      }
      return;
    }
    return;
  }

  // 3. Om modal är öppen: hantera fokusfälla (Tab) och blockera all sidbläddring (F23 & F24)
  if (state.focusedTable) {
    if (e.key === 'Tab') {
      const dialog = root.querySelector('.oi-modal-dialog');
      if (dialog) {
        const focusables = Array.from(dialog.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])')).filter(el => !el.disabled && el.offsetParent !== null);
        if (focusables.length > 0) {
          const first = focusables[0];
          const last = focusables[focusables.length - 1];
          if (e.shiftKey && document.activeElement === first) {
            e.preventDefault();
            last.focus();
          } else if (!e.shiftKey && document.activeElement === last) {
            e.preventDefault();
            first.focus();
          }
        }
      }
    }
    if (['ArrowLeft', 'ArrowRight', 'PageUp', 'PageDown', 'Home', 'End'].includes(e.key)) {
      return;
    }
  }

  // 4. Ignorera bläddring om fokus är i formulärelement eller redigerbart element (F24)
  const activeEl = document.activeElement;
  const isInput = activeEl && (
    activeEl.tagName === 'INPUT' ||
    activeEl.tagName === 'TEXTAREA' ||
    activeEl.tagName === 'SELECT' ||
    activeEl.isContentEditable
  );
  if (isInput) return;

  // 5. Ignorera bläddring om TOC är öppen (F24)
  const tocPanel = root.querySelector('#oi-toc');
  if (tocPanel && !tocPanel.hidden && ['ArrowLeft', 'ArrowRight', 'PageUp', 'PageDown'].includes(e.key)) {
    return;
  }

  // 6. Säker bläddring med piltangenter i normalläge (F24)
  if (state.view === 'reader') {
    if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
      e.preventDefault();
      const prevBtn = root.querySelector('#oi-prev');
      if (prevBtn && !prevBtn.disabled) prevBtn.click();
    } else if (e.key === 'ArrowRight' || e.key === 'PageDown') {
      e.preventDefault();
      const nextBtn = root.querySelector('#oi-next');
      if (nextBtn && !nextBtn.disabled) nextBtn.click();
    }
  }
});

let lastHomeWidth = 0;
if (globalThis.ResizeObserver) {
  new ResizeObserver(entries => {
    const w = entries[0].contentRect.width;
    if (w !== lastHomeWidth) {
      lastHomeWidth = w;
      renderHomeBooks();
    }
  }).observe(root);
}
narrow.addEventListener('change', () => render());

if (!applyHashState()) {
  render();
}
window.render = render;
window.applyHashState = applyHashState;
saveReadingPosition();
})();
</script>
</div>
</body>
</html>
`;

fs.writeFileSync(path.join(SITE_DIR, "index.html"), html, "utf8");
console.log(`✅ Byggde site/index.html (${Buffer.byteLength(html, "utf8")} bytes) med full kanonisk modell, reviderade skalor och 14 volymer!`);
