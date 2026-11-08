#!/usr/bin/env node
/**
 * Om-Italienska — Byggskript för bokvärlden (Etapp D0–D5)
 * Genererar site/index.html, site/data/catalog.json, site/data/pilot-manifest.json
 * och site/data/edition-manifest.json (+ site/data/books/*.json) utifrån:
 * - content/registry/books.json (14 volymer + planerad kulturserie)
 * - content/registry/layouts.json (L01–L07 + SHA-256 referenser)
 * - content/registry/typography.json (Sättningsspecifikation v1.1)
 * - content/registry/articles.json (396 validerade artiklar över 31 moduler)
 * - content/pagination/pilot-manifest.json (Etapp D4: 42 pilotuppslag / 84 sidor)
 * - content/pagination/edition-manifest.json (Etapp D5: Slutligt sidmanus — 1 247 uppslag / 2 494 boksidor över 14 volymer)
 * - src/design/reference-styles.css & src/design/svg-assets.json
 */

const fs = require("fs");
const path = require("path");

const ROOT = path.resolve(__dirname, "..");
const SITE_DIR = path.join(ROOT, "site");
const DATA_DIR = path.join(SITE_DIR, "data");
const SITE_BOOKS_DIR = path.join(DATA_DIR, "books");

fs.mkdirSync(SITE_BOOKS_DIR, { recursive: true });

// 1. Läs in kanoniska register, pilotmanifest (D4) och utgåvemanifest (D5)
const booksReg = JSON.parse(fs.readFileSync(path.join(ROOT, "content/registry/books.json"), "utf8"));
const layoutsReg = JSON.parse(fs.readFileSync(path.join(ROOT, "content/registry/layouts.json"), "utf8"));
const typographyReg = JSON.parse(fs.readFileSync(path.join(ROOT, "content/registry/typography.json"), "utf8"));
const articlesReg = JSON.parse(fs.readFileSync(path.join(ROOT, "content/registry/articles.json"), "utf8"));
const pilotManifest = JSON.parse(fs.readFileSync(path.join(ROOT, "content/pagination/pilot-manifest.json"), "utf8"));
const editionManifest = JSON.parse(fs.readFileSync(path.join(ROOT, "content/pagination/edition-manifest.json"), "utf8"));
const svgAssets = JSON.parse(fs.readFileSync(path.join(ROOT, "src/design/svg-assets.json"), "utf8"));
const baseCss = fs.readFileSync(path.join(ROOT, "src/design/reference-styles.css"), "utf8");

// Kopiera manifest till site/data/
fs.writeFileSync(path.join(DATA_DIR, "pilot-manifest.json"), JSON.stringify(pilotManifest, null, 2) + "\n", "utf8");
fs.writeFileSync(path.join(DATA_DIR, "edition-manifest.json"), JSON.stringify(editionManifest, null, 2) + "\n", "utf8");

const bookManifestsById = new Map();
for (const b of booksReg.books) {
  const srcBookPath = path.join(ROOT, "content/pagination/books", `${b.id}.json`);
  const dstBookPath = path.join(SITE_BOOKS_DIR, `${b.id}.json`);
  const bm = JSON.parse(fs.readFileSync(srcBookPath, "utf8"));
  fs.writeFileSync(dstBookPath, JSON.stringify(bm, null, 2) + "\n", "utf8");
  bookManifestsById.set(b.id, bm);
}

// 2. Läs in claims, examples och exercises per modul
const claimsByArticle = new Map();
const examplesByArticle = new Map();
const exercisesByArticle = new Map();

for (const mod of articlesReg.modules) {
  const mId = mod.id;
  const cFile = path.join(ROOT, "content/claims", `${mId}.json`);
  const eFile = path.join(ROOT, "content/examples", `${mId}.json`);
  const xFile = path.join(ROOT, "content/exercises", `${mId}.json`);

  if (fs.existsSync(cFile)) {
    const cData = JSON.parse(fs.readFileSync(cFile, "utf8")).claims || [];
    for (const c of cData) {
      if (!claimsByArticle.has(c.articleId)) claimsByArticle.set(c.articleId, []);
      claimsByArticle.get(c.articleId).push(c);
    }
  }
  if (fs.existsSync(eFile)) {
    const eData = JSON.parse(fs.readFileSync(eFile, "utf8")).examples || [];
    for (const e of eData) {
      if (!examplesByArticle.has(e.articleId)) examplesByArticle.set(e.articleId, []);
      examplesByArticle.get(e.articleId).push(e);
    }
  }
  if (fs.existsSync(xFile)) {
    const xData = JSON.parse(fs.readFileSync(xFile, "utf8")).exercises || [];
    for (const x of xData) {
      if (!exercisesByArticle.has(x.articleId)) exercisesByArticle.set(x.articleId, []);
      exercisesByArticle.get(x.articleId).push(x);
    }
  }
}

// 3. Bygg kompakt artikelkatalog med startfolio ur D5-utgåvan, tabeller och övningar för alla 396 artiklar
const moduleToBook = new Map();
for (const b of booksReg.books) {
  for (const mId of b.modules) {
    moduleToBook.set(mId, b.id);
  }
}

const PILOT_IDS = new Set(pilotManifest.pilotArticleIds);

// Map articleId -> { startFolio, spreadIds, table, sec4Title, sec8Text }
const articleEditionMeta = new Map();
for (const [bId, bm] of bookManifestsById.entries()) {
  for (const sp of bm.spreads) {
    if (sp.articleSpreadIndex === 1) {
      articleEditionMeta.set(sp.articleId, {
        bookId: bId,
        startFolio: sp.folios[0],
        endFolio: sp.folios[0] + 5,
        spreadIds: [sp.spreadId],
        table: null,
        sec4Title: "Paradigm och mönster",
        sec8Text: ""
      });
    } else if (sp.articleSpreadIndex === 2 && articleEditionMeta.has(sp.articleId)) {
      const m = articleEditionMeta.get(sp.articleId);
      m.spreadIds.push(sp.spreadId);
      for (const blk of sp.blocks || []) {
        if (!m.table && blk.tables && blk.tables.length > 0) {
          m.table = blk.tables[0];
          m.sec4Title = blk.sectionTitle;
        }
      }
    } else if (sp.articleSpreadIndex === 3 && articleEditionMeta.has(sp.articleId)) {
      const m = articleEditionMeta.get(sp.articleId);
      m.spreadIds.push(sp.spreadId);
      const b9 = (sp.blocks || []).find((b) => b.role === "swedish-contrast");
      if (b9 && b9.paragraphs && b9.paragraphs[0]) {
        m.sec8Text = b9.paragraphs[0];
      }
    }
  }
}

const catalogArticles = articlesReg.articles.map((art) => {
  const bookId = moduleToBook.get(art.moduleId) || "G01";
  const edMeta = articleEditionMeta.get(art.id) || { startFolio: 1, endFolio: 6, spreadIds: [], table: null, sec4Title: "Paradigm", sec8Text: "" };
  const claims = (claimsByArticle.get(art.id) || []).slice(0, 3).map((c) => ({
    id: c.claimId || c.id,
    text: c.statement || c.rule || c.text || "",
    source: c.sourceId || (c.sources && c.sources[0] && c.sources[0].sourceId) || (c.sources && c.sources[0]) || ""
  }));
  const examples = (examplesByArticle.get(art.id) || []).slice(0, 3).map((e) => ({
    id: e.exampleId || e.id,
    it: e.italian || e.sentence || "",
    sv: e.swedish || e.translation || "",
    note: e.analysis || e.grammarNote || e.note || e.context || ""
  }));
  const rawEx = (exercisesByArticle.get(art.id) || [])[0];
  const exercise = rawEx && rawEx.items && rawEx.items[0] ? {
    id: rawEx.id,
    title: rawEx.title || "Diagnostik",
    prompt: rawEx.items[0].prompt,
    options: rawEx.items[0].options || [rawEx.items[0].answer, "Alternativ B", "Alternativ C"],
    answer: rawEx.items[0].answer,
    explanation: rawEx.items[0].explanation || ""
  } : null;

  return {
    id: art.id,
    title: art.title,
    slug: art.slug,
    moduleId: art.moduleId,
    moduleTitle: art.moduleTitle,
    bookId,
    wave: art.wave,
    requiredCoverage: art.requiredCoverage,
    isPilot: PILOT_IDS.has(art.id),
    startFolio: edMeta.startFolio,
    endFolio: edMeta.endFolio,
    spreadIds: edMeta.spreadIds,
    table: edMeta.table,
    sec4Title: edMeta.sec4Title,
    sec8Text: edMeta.sec8Text,
    claims,
    examples,
    exercise
  };
});

// Kompakt men komplett bokuppslagsregister för alla 14 böcker (1 247 uppslag / 2 494 sidor)
const compactEditionSpreadsByBook = {};
for (const [bId, bm] of bookManifestsById.entries()) {
  compactEditionSpreadsByBook[bId] = bm.spreads.map((sp) => ({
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

const catalog = {
  version: "1.2",
  stage: "D5",
  generatedAt: new Date().toISOString(),
  totalBooks: booksReg.books.length,
  totalModules: articlesReg.modules.length,
  totalArticles: catalogArticles.length,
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

// 4. Utökade CSS-regler för läslägen, boktypografiska tabeller (Etapp D4–D5), L06 svensk parallelltext & interaktiva bokövningar
const extendedCss = `
/* Utökningar för Etapp D1–D5: Läslägen, Bokhylla, Boktypografiska tabeller, L06 Textanalys & Komplett 14-volymsutgåva */
#oi-home-study .oi-reader-toolbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
  max-width: 1040px;
  margin: 0 auto 14px;
  padding: 6px 0;
  border-bottom: 0.5px solid #77716644;
  font: 10px/1.4 'Andale Mono', monospace;
}
#oi-home-study .oi-reader-toolbar .oi-reader-title {
  margin-bottom: 0;
  text-align: left;
}
#oi-home-study .oi-reader-modes {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
}
#oi-home-study .oi-reader-modes button {
  font: 10px/1.3 'Helvetica Neue', Arial, sans-serif;
  padding: 5px 9px;
  min-height: 28px;
  border: 0.5px solid #77716666;
}
#oi-home-study .oi-reader-modes button[aria-pressed="true"] {
  background: var(--oi-ink);
  color: var(--oi-paper);
  border-color: var(--oi-ink);
}
#oi-home-study[data-read-mode="single"] .oi-book {
  grid-template-columns: 1fr;
  max-width: 560px;
  margin: 0 auto;
  aspect-ratio: 0.8125 !important;
}
#oi-home-study[data-read-mode="single"] .oi-book:after {
  display: none;
}
#oi-home-study[data-read-mode="flow"] .oi-book {
  grid-template-columns: 1fr;
  max-width: 760px;
  margin: 0 auto;
  aspect-ratio: auto !important;
  border-left: 3px solid var(--oi-red);
  border-right: 0;
}
#oi-home-study[data-read-mode="flow"] .oi-book:after {
  display: none;
}
#oi-home-study[data-read-mode="flow"] .oi-page {
  padding: 28px 32px;
}
#oi-home-study[data-read-mode="flow"] .oi-annotated {
  display: flex;
  flex-direction: column;
  gap: 18px;
}
#oi-home-study[data-read-mode="flow"] .oi-main {
  font: 400 calc(15px * var(--micro-scale))/1.58 'Times New Roman', Times, serif;
  text-align: left;
}
#oi-home-study[data-read-mode="flow"] .oi-gloss,
#oi-home-study[data-read-mode="flow"] .oi-synthesis {
  font-size: calc(13px * var(--micro-scale));
  line-height: 1.45;
  padding-top: 10px;
  border-top: 0.5px solid #77716644;
}
#oi-home-study[data-read-mode="flow"] .oi-labels {
  display: flex;
  gap: 8px;
  font-size: 10px;
  margin-bottom: 16px;
}
#oi-home-study .oi-shelf-series {
  margin-top: 28px;
}
#oi-home-study .oi-shelf-series-title {
  font: 600 11px/1.4 'Andale Mono', monospace;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: #5b554c;
  border-bottom: 1px solid #222220;
  padding-bottom: 6px;
  margin-bottom: 18px;
}
#oi-home-study .oi-shelfgrid-full {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(210px, 1fr));
  gap: 24px;
  border-bottom: 2px solid #7775;
  padding-bottom: 24px;
}
#oi-home-study .oi-toc-tabs {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  border-bottom: 0.5px solid #77716644;
  padding-bottom: 8px;
  margin-bottom: 10px;
}
#oi-home-study .oi-toc-tabs button {
  font: 600 11px/1.3 'Helvetica Neue', Arial, sans-serif;
  padding: 5px 10px;
  min-height: 28px;
}
#oi-home-study .oi-toc-tabs button[aria-selected="true"] {
  background: var(--oi-ink);
  color: var(--oi-paper);
}
#oi-home-study .oi-toc-search {
  display: flex;
  gap: 8px;
  margin-bottom: 10px;
}
#oi-home-study .oi-toc-search input {
  flex: 1;
  border: 1px solid #77716688;
  background: var(--oi-paper);
  padding: 6px 10px;
  font: 12px/1.4 'Helvetica Neue', Arial, sans-serif;
}
#oi-home-study .oi-book-chapters {
  max-height: 340px;
  overflow-y: auto;
  padding-right: 4px;
}
#oi-home-study .oi-chapter-group {
  margin-bottom: 12px;
}
#oi-home-study .oi-chapter-head {
  font: 600 10px/1.4 'Andale Mono', monospace;
  color: var(--oi-red);
  text-transform: uppercase;
  letter-spacing: 0.06em;
  padding: 4px 0;
  border-bottom: 0.5px solid #77716644;
}

/* Etapp D4–D5: Boktypografiska tabeller & fokuserad tabellvy */
#oi-home-study .oi-table-wrap {
  margin: 8px 0 10px;
  overflow-x: auto;
  border-top: 1px solid #222220;
  border-bottom: 1px solid #222220;
  padding: 4px 0;
}
#oi-home-study .oi-table-headbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 6px;
  margin-bottom: 4px;
  font: 600 7.2px/1.2 'Helvetica Neue', Arial, sans-serif;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--oi-red);
}
#oi-home-study .oi-table-expand-btn {
  font: 500 7px/1.1 'Andale Mono', monospace;
  padding: 2px 5px;
  border: 0.5px solid var(--oi-red);
  color: var(--oi-red);
  background: transparent;
  cursor: pointer;
}
#oi-home-study .oi-book-table {
  width: 100%;
  border-collapse: collapse;
  font: 400 calc(7.8px * var(--micro-scale))/1.28 'Times New Roman', Times, serif;
  text-align: left;
}
#oi-home-study[data-read-mode="flow"] .oi-book-table {
  font-size: calc(13px * var(--micro-scale));
  line-height: 1.45;
}
#oi-home-study .oi-book-table th {
  font: 600 calc(7.2px * var(--micro-scale))/1.2 'Helvetica Neue', Arial, sans-serif;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  padding: 3px 4px;
  border-bottom: 0.6px solid #222220;
  color: #222220;
  background: #f5f2e9;
}
#oi-home-study[data-read-mode="flow"] .oi-book-table th {
  font-size: calc(11.5px * var(--micro-scale));
  padding: 6px 8px;
}
#oi-home-study .oi-book-table td {
  padding: 2.5px 4px;
  border-bottom: 0.4px solid #77716633;
  vertical-align: top;
}
#oi-home-study[data-read-mode="flow"] .oi-book-table td {
  padding: 6px 8px;
}
#oi-home-study .oi-sec-heading {
  font: 700 calc(8.4px * var(--micro-scale))/1.25 'Helvetica Neue', Arial, sans-serif;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--oi-red);
  margin: 7px 0 3px;
  border-bottom: 0.4px solid #d1382c55;
  padding-bottom: 1px;
}
#oi-home-study[data-read-mode="flow"] .oi-sec-heading {
  font-size: calc(13px * var(--micro-scale));
  margin: 14px 0 6px;
}
#oi-home-study .oi-sv-toggle-box {
  margin: 6px 0;
  padding: 5px 7px;
  border-left: 1.5px solid var(--oi-red);
  background: #f7f4ec;
}
#oi-home-study .oi-sv-toggle-btn {
  font: 600 7.2px/1.2 'Helvetica Neue', Arial, sans-serif;
  color: var(--oi-red);
  border: 0.5px solid var(--oi-red);
  padding: 2px 6px;
  background: #fff;
  cursor: pointer;
}
#oi-home-study .oi-book-exercise {
  margin-top: 6px;
  padding: 6px 7px;
  border: 0.6px solid #22222066;
  background: #f8f5ed;
}
#oi-home-study .oi-book-exercise-head {
  font: 700 7.2px/1.2 'Andale Mono', monospace;
  text-transform: uppercase;
  color: var(--oi-red);
  margin-bottom: 3px;
}
#oi-home-study .oi-book-exercise-opts {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
  margin-top: 4px;
}
#oi-home-study .oi-book-exercise-opts button {
  font: 500 7.5px/1.2 'Helvetica Neue', Arial, sans-serif;
  padding: 2px 6px;
  border: 0.5px solid #22222088;
  background: #fff;
}
#oi-home-study .oi-book-exercise-opts button[data-ans-state="correct"] {
  background: #1f5c34;
  color: #fff;
  border-color: #1f5c34;
}
#oi-home-study .oi-book-exercise-opts button[data-ans-state="wrong"] {
  background: #b52b20;
  color: #fff;
  border-color: #b52b20;
}
#oi-home-study .oi-table-modal {
  max-width: 1040px;
  margin: 10px auto;
  padding: 16px 20px;
  background: #fff;
  border: 1px solid #222220;
  box-shadow: 0 12px 30px rgba(0,0,0,0.14);
}
#oi-home-study .oi-table-modal .oi-book-table {
  font-size: 13px;
  line-height: 1.45;
}
#oi-home-study .oi-table-modal .oi-book-table th {
  font-size: 11.5px;
  padding: 6px 8px;
}
#oi-home-study .oi-table-modal .oi-book-table td {
  padding: 6px 8px;
}
#oi-home-study .oi-pilot-bar {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  justify-content: center;
  max-width: 1040px;
  margin: 6px auto 0;
  padding-top: 6px;
  border-top: 0.5px dashed #77716655;
}
#oi-home-study .oi-pilot-bar button {
  font: 500 9.5px/1.2 'Andale Mono', monospace;
  padding: 4px 7px;
  border: 0.5px solid #77716666;
  background: #f4f0e6;
}
#oi-home-study .oi-pilot-bar button[aria-current="true"] {
  background: var(--oi-red);
  color: #fff;
  border-color: var(--oi-red);
}

/* Utbyggnad D7: Dedikerad mörk läspalett (Designplan §7) & Utskrifts-/PDF-utgåva (Designplan §8) */
#oi-home-study[data-theme="dark"] {
  --oi-bg: #141311;
  --oi-paper: #1e1d1a;
  --oi-ink: #ece7dd;
  --oi-muted: #aba498;
  --oi-red: #f2685c;
  --oi-rule: #ece7dd33;
  background: #141311;
  color: #ece7dd;
}
#oi-home-study[data-theme="dark"] .oi-page {
  background: #1e1d1a;
  color: #ece7dd;
}
#oi-home-study[data-theme="dark"] .oi-book-table th {
  background: #282622;
  color: #ece7dd;
  border-bottom-color: #ece7dd66;
}
#oi-home-study[data-theme="dark"] .oi-book-table td {
  border-bottom-color: #ece7dd22;
}
#oi-home-study[data-theme="dark"] .oi-sv-toggle-box,
#oi-home-study[data-theme="dark"] .oi-book-exercise,
#oi-home-study[data-theme="dark"] .oi-table-modal {
  background: #252420;
  color: #ece7dd;
  border-color: #ece7dd44;
}
#oi-home-study[data-theme="dark"] .oi-pilot-bar button {
  background: #252420;
  color: #ece7dd;
}
@media print {
  #oi-home-study .oi-top,
  #oi-home-study .oi-reader-toolbar,
  #oi-home-study .oi-controlbar,
  #oi-home-study .oi-shortcuts,
  #oi-home-study .oi-pilot-bar,
  #oi-home-study #oi-toc {
    display: none !important;
  }
  #oi-home-study .oi-book {
    box-shadow: none !important;
    max-width: 100% !important;
    border: 0.5pt solid #000 !important;
  }
}
`;

// 5. Sammanställ HTML-dokumentet
const html = `<!doctype html>
<html lang="sv">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Om Italienska — Bokhylla, Innehållsöversikt och Öppen Bok (v1.2 · Etapp D5 Utgåva 1.0)</title>
<style>
html, body { margin: 0; padding: 0; background: #f8f5ed; color: #222220; }
${baseCss}
${extendedCss}
</style>
</head>
<body>
<div id="oi-home-study" lang="sv" data-layout="L05" data-read-mode="spread" aria-label="Om Italienska, bokhylla och bokuppslag">
<header class="oi-top">
  <button class="oi-brand" type="button" data-oi-view="home">Om Italienska</button>
  <nav class="oi-top-actions" aria-label="Huvudnavigation">
    <button type="button" data-oi-view="shelf">Bokhyllan</button>
    <a href="#oi-home-path" data-home-scroll="oi-home-path">Lärstigen</a>
    <a href="#oi-home-workshop" data-home-scroll="oi-home-workshop">Verkstaden</a>
    <a href="#oi-home-notes" class="oi-home-topnav-minor" data-home-scroll="oi-home-notes">Anteckningar</a>
    <button type="button" data-oi-view="reader">Öppen bok</button>
  </nav>
</header>

<section id="oi-home" class="oi-homepage" aria-label="Startsida">
  <div class="oi-home-mast">
    <div>
      <p class="oi-home-eyebrow">INNEHÅLL / SV—IT</p>
      <h1>Om Italienska</h1>
    </div>
    <span class="oi-home-mastnote">Grammatik<br>Språkvariation<br>Kultur</span>
  </div>

  <nav class="oi-home-entries" aria-label="Webbplatsens fyra delar">
    <a href="#bokhyllan" data-home-shelf="true"><span>01</span><strong>Bokhyllan</strong><span aria-hidden="true">↗</span></a>
    <a href="#oi-home-path" data-home-scroll="oi-home-path"><span>02</span><strong>Lärstigen</strong><span aria-hidden="true">↗</span></a>
    <a href="#oi-home-workshop" data-home-scroll="oi-home-workshop"><span>03</span><strong>Verkstaden</strong><span aria-hidden="true">↗</span></a>
    <a href="#oi-home-notes" data-home-scroll="oi-home-notes"><span>04</span><strong>Anteckningar</strong><span aria-hidden="true">↗</span></a>
  </nav>

  <section id="oi-home-books" class="oi-home-section" aria-labelledby="oi-home-books-title">
    <div class="oi-home-sectionhead">
      <h2 id="oi-home-books-title"><span>I /</span> Bokhyllan</h2>
      <button type="button" data-oi-view="shelf">Till bokhyllan ↗</button>
    </div>
    <div class="oi-home-shelfstage">
      <div id="oi-home-coverstrip" class="oi-home-coverstrip" role="list" aria-label="Bokvolymer"></div>
      <div class="oi-home-shelfcontrols">
        <button type="button" id="oi-home-index-toggle" aria-expanded="false" aria-controls="oi-home-titleindex">Titelförteckning ↓</button>
        <div class="oi-home-shelfturn">
          <span id="oi-home-coverrange" aria-live="polite">01–04 / 14</span>
          <button type="button" id="oi-home-coverprev" aria-label="Föregående böcker">←</button>
          <button type="button" id="oi-home-covernext" aria-label="Nästa böcker">→</button>
        </div>
      </div>
    </div>

    <div id="oi-home-titleindex" class="oi-home-bookindex" hidden>
      <div class="oi-home-grammar">
        <h3>Italiensk grammatik</h3>
        <ol class="oi-home-volumes">
          <li><button type="button" data-oi-open="G01"><span>01</span><span>Att läsa italienska</span><span aria-hidden="true">↗</span></button></li>
          <li><button type="button" data-oi-open="G02"><span>02</span><span>Ordens former</span><span aria-hidden="true">↗</span></button></li>
          <li><button type="button" data-oi-open="G03"><span>03</span><span>Pronomen och små hänvisningar</span><span aria-hidden="true">↗</span></button></li>
          <li><button type="button" data-oi-open="G04"><span>04</span><span>Verbens former</span><span aria-hidden="true">↗</span></button></li>
          <li><button type="button" data-oi-open="G05"><span>05</span><span>Tid, aspekt och modus</span><span aria-hidden="true">↗</span></button></li>
          <li><button type="button" data-oi-open="G06"><span>06</span><span>Verb och konstruktioner</span><span aria-hidden="true">↗</span></button></li>
          <li><button type="button" data-oi-open="G07"><span>07</span><span>Prepositioner och adverb</span><span aria-hidden="true">↗</span></button></li>
          <li><button type="button" data-oi-open="G08"><span>08</span><span>Att bygga en mening</span><span aria-hidden="true">↗</span></button></li>
          <li><button type="button" data-oi-open="G09"><span>09</span><span>Satser som möts</span><span aria-hidden="true">↗</span></button></li>
          <li><button type="button" data-oi-open="G10"><span>10</span><span>Betydelse och samtal</span><span aria-hidden="true">↗</span></button></li>
          <li><button type="button" data-oi-open="G11"><span>11</span><span>Ordbildning och svenska kontraster</span><span aria-hidden="true">↗</span></button></li>
        </ol>
      </div>
      <div class="oi-home-otherbooks">
        <button type="button" data-oi-open="V01"><span>V /</span><span>Italiensk språkvariation</span><span aria-hidden="true">↗</span></button>
        <button type="button" data-oi-open="H01"><span>H /</span><span>Italienska genom tiden</span><span aria-hidden="true">↗</span></button>
        <button type="button" data-oi-open="R01"><span>R /</span><span>Register och referens</span><span aria-hidden="true">↗</span></button>
        <div class="oi-home-coming"><span>K /</span><span>Italiensk kultur <small>Planerad serie</small></span></div>
      </div>
    </div>
  </section>

  <div class="oi-home-lower">
    <section id="oi-home-workshop" class="oi-home-section" aria-labelledby="oi-home-workshop-title">
      <div class="oi-home-sectionhead"><h2 id="oi-home-workshop-title"><span>II /</span> Verkstaden</h2></div>
      <div class="oi-home-try" aria-label="Prova en övning">
        <div class="oi-home-trytop">
          <span id="oi-home-questionlabel">VERBDRILLEN / PRESENS</span>
          <button type="button" id="oi-home-nextquestion">Nästa fråga →</button>
        </div>
        <p id="oi-home-question" class="oi-home-question" lang="it">Io <span>___</span> italiano.</p>
        <div id="oi-home-answers" class="oi-home-answers" aria-label="Svarsalternativ"></div>
        <p id="oi-home-answerfeedback" class="oi-home-answerfeedback" role="status">Välj den form som passar.</p>
      </div>

      <div class="oi-home-tools">
        <details><summary data-workshop-tool="0">Verbdrillen <span>Verbformer</span></summary><p>Presens · Dåtid · Framtid · Modus — klicka för att ladda verbfrågor ovan.</p></details>
        <details><summary data-workshop-tool="3">Konstruktionsdrillen <span>Val och rektion</span></summary><p>Artiklar · Pronomen · Hjälpverb · Prepositioner — klicka för att öva hjälpverb och rektion.</p></details>
        <details><summary data-workshop-tool="4">Meningsbygget <span>Syntax</span></summary><p>Ordföljd · Klitiker · Bisatser — klicka för att öva klitikaplacering och dislokation.</p></details>
        <details><summary data-workshop-tool="1">Tabellpusslet <span>Böjning</span></summary><p>Artiklar · Adjektiv · Verb — klicka för att öva artikel- och nominalparadigm.</p></details>
        <details><summary data-workshop-tool="2">Glosdrillen <span>Ord och uttryck</span></summary><p>Tematiska ordlistor · Konstruktioner · Uttryck — klicka för att växla övning.</p></details>
        <details><summary data-workshop-tool="0">Repetition <span>Öva igen</span></summary><p>Återkom till tidigare övningar ur verkets 778 diagnostiska uppgifter.</p></details>
      </div>
    </section>

    <div class="oi-home-rightlower">
      <section id="oi-home-path" class="oi-home-section" aria-labelledby="oi-home-path-title">
        <div class="oi-home-sectionhead"><h2 id="oi-home-path-title"><span>III /</span> Lärstigen</h2></div>
        <div class="oi-home-pathnav" aria-label="Välj del av lärstigen">
          <button type="button" data-home-step="0" aria-pressed="true">01 <span>Grunder</span></button>
          <button type="button" data-home-step="1" aria-pressed="false">02 <span>Former</span></button>
          <button type="button" data-home-step="2" aria-pressed="false">03 <span>Meningar</span></button>
        </div>
        <div id="oi-home-pathlinks" class="oi-home-pathlinks" aria-live="polite"></div>
      </section>

      <section id="oi-home-notes" class="oi-home-section" aria-labelledby="oi-home-notes-title">
        <div class="oi-home-sectionhead"><h2 id="oi-home-notes-title"><span>IV /</span> Anteckningar</h2></div>
        <div class="oi-home-noteindex">
          <button type="button" data-oi-topic="Språkliga frågor">Språkliga frågor</button>
          <span aria-hidden="true">/</span>
          <button type="button" data-oi-topic="Svenska fallgropar">Svenska fallgropar</button>
          <span aria-hidden="true">/</span>
          <button type="button" data-oi-topic="Språk och bruk">Språk och bruk</button>
        </div>
        <p class="oi-home-topic" id="oi-home-topic" role="status" hidden></p>
      </section>
    </div>
  </div>

  <footer class="oi-home-footer">
    <span>Om Italienska</span>
    <span>Grammatik på svenska</span>
    <span>SV / IT</span>
  </footer>
</section>

<section id="oi-shelf" class="oi-shelf" hidden aria-label="Bokhyllan">
  <div class="oi-kicker">Om Italienska / Biblioteket</div>
  <h1 class="oi-shelf-title">Bokhyllan</h1>
  <p>Språk, variation, historia och referens. Öppna en volym ur serien.</p>
  <div id="oi-shelf-containers"></div>
  <p class="oi-shelf-note">14 volymer över 31 moduler och 396 validerade artiklar (1 247 uppslag / 2 494 numrerade boksidor i Utgåva 1.0). Serien Italiensk kultur planeras separat.</p>
</section>

<section id="oi-reader" class="oi-stage" hidden aria-label="Den öppna boken">
  <div class="oi-reader-toolbar">
    <div id="oi-booktitle" class="oi-reader-title">Pronomen och små hänvisningar · G03</div>
    <div class="oi-reader-modes" role="group" aria-label="Läslägen och visning">
      <button type="button" data-read-mode-btn="spread" aria-pressed="true">Uppslag</button>
      <button type="button" data-read-mode-btn="single" aria-pressed="false">En sida</button>
      <button type="button" data-read-mode-btn="flow" aria-pressed="false">Löpande läsning</button>
      <button type="button" id="oi-scale-down" aria-label="Minska textstorlek">A−</button>
      <button type="button" id="oi-scale-up" aria-label="Öka textstorlek">A+</button>
      <button type="button" id="oi-theme-toggle" aria-pressed="false" aria-label="Växla mörkt läsläge">Mörkt läge ☾</button>
      <button type="button" id="oi-print-spread" aria-label="Skriv ut eller spara som PDF">Utskrift / PDF ⎙</button>
      <button type="button" id="oi-share-link" aria-label="Kopiera delningslänk till aktuell boksida">Dela länk 🔗</button>
    </div>
  </div>

  <div id="oi-table-focus-drawer" class="oi-table-modal" hidden aria-label="Fokuserad tabellvy"></div>
  <div id="oi-spread" class="oi-book"></div>

  <nav aria-label="Bläddring och innehåll under boken">
    <div class="oi-controlbar">
      <button type="button" id="oi-prev" aria-label="Föregående uppslag">← Föregående</button>
      <button type="button" id="oi-toggle" aria-expanded="false" aria-controls="oi-toc">Innehåll ↓</button>
      <span id="oi-current" class="oi-current" aria-live="polite">032–033</span>
      <button type="button" id="oi-next" aria-label="Nästa uppslag">Nästa →</button>
    </div>
    <div class="oi-shortcuts" id="oi-shortcuts">
      <button type="button" data-oi-index="0">L01 · Karta</button>
      <button type="button" data-oi-index="1">L02 · Steg</button>
      <button type="button" data-oi-index="2">L03 · Essä</button>
      <button type="button" data-oi-index="3">L04 · Portal</button>
      <button type="button" data-oi-index="4">L05 · Kommentar</button>
      <button type="button" data-oi-index="5">L06 · Textanalys</button>
      <button type="button" data-oi-index="6">L07 · Tes</button>
    </div>
    <div class="oi-pilot-bar" id="oi-pilot-shortcuts" aria-label="Snabbval i Verklig pilot (Etapp D4) & Utgåva 1.0 (Etapp D5)">
      <button type="button" data-pilot-article="IT-FON-04" data-pilot-sub="1">D4 Pilot · IT-FON-04 (Gemination)</button>
      <button type="button" data-pilot-article="IT-NOM-07" data-pilot-sub="2">Bredtabell · IT-NOM-07 (Dubbel plural)</button>
      <button type="button" data-pilot-article="IT-CLI-02" data-pilot-sub="2">Bredtabell · IT-CLI-02 (Klitikmatris)</button>
      <button type="button" data-pilot-article="IT-MOD-07" data-pilot-sub="1">L07 Tes · IT-MOD-07 (Congiuntivo)</button>
      <button type="button" data-pilot-article="IT-SYN-07" data-pilot-sub="2">Syntax · IT-SYN-07 (Vänsterdislokation)</button>
      <button type="button" data-pilot-article="IT-REF-08" data-pilot-sub="1">L06 Textprov · IT-REF-08 (6 genrer)</button>
    </div>
    <div id="oi-toc" class="oi-toc" hidden>
      <div class="oi-toc-tabs" role="tablist" aria-label="Innehållsvy">
        <button type="button" role="tab" id="oi-tab-chapters" aria-selected="true" data-toc-tab="chapters">Bokens sidmanus D5 (14 böcker · 1 247 uppslag · 2 494 sidor)</button>
        <button type="button" role="tab" id="oi-tab-pilot" aria-selected="false" data-toc-tab="pilot">Pilotutgåva D4 (42 uppslag · Folio 024–107)</button>
        <button type="button" role="tab" id="oi-tab-layouts" aria-selected="false" data-toc-tab="layouts">Referensbibliotek (L01–L07)</button>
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
        <input id="oi-folio" inputmode="numeric" type="number" min="1" max="348" value="32">
        <button type="button" id="oi-go">Öppna →</button>
      </div>
      <div id="oi-notice" class="oi-notice" role="status" aria-live="polite"></div>
    </div>
  </nav>
  <p class="oi-caption" id="oi-caption">L05 · Den kommenterade läsningen · Referens 5</p>
</section>

<script>
(function(){
const root = document.getElementById('oi-home-study');
const homeBooks = ${JSON.stringify(booksReg.books)};
const catalogArticles = ${JSON.stringify(catalogArticles)};
const pilotSpreads = ${JSON.stringify(pilotManifest.spreads)};
const editionSpreadsByBook = ${JSON.stringify(compactEditionSpreadsByBook)};
const l01Svg = ${JSON.stringify(svgAssets.l01StarMapSvg)};
const l02Svg = ${JSON.stringify(svgAssets.l02WalkPathSvg)};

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
  if (animate && !window.matchMedia('(prefers-reduced-motion: reduce)').matches && strip.animate) {
    strip.animate([{ transform: 'translateX(' + (direction * 18) + 'px)', opacity: 0.55 }, { transform: 'translateX(0)', opacity: 1 }], { duration: 240, easing: 'cubic-bezier(.2,.8,.2,1)' });
  }
}

function renderHomeQuestion() {
  const q = homeQuestions[homeState.question];
  root.querySelector('#oi-home-questionlabel').textContent = q.label;
  root.querySelector('#oi-home-question').innerHTML = q.sentence;
  root.querySelector('#oi-home-answers').innerHTML = q.answers.map((a, i) =>
    '<button type="button" data-home-answer="' + i + '" lang="it" aria-pressed="' + (homeState.answer === i) + '"' + (homeState.answer === i ? ' data-result="' + (i === q.correct ? 'correct' : 'incorrect') + '"' : '') + '>' + escapeHome(a) + '</button>'
  ).join('');
  root.querySelector('#oi-home-answerfeedback').textContent = homeState.answer === null ? 'Välj den form som passar.' : q.feedback[homeState.answer];
}

function renderHomePath() {
  root.querySelectorAll('[data-home-step]').forEach(b => b.setAttribute('aria-pressed', String(+b.dataset.homeStep === homeState.path)));
  root.querySelector('#oi-home-pathlinks').innerHTML = homePaths[homeState.path].map(x =>
    '<button type="button" data-oi-open="' + x.book + '"><span>' + escapeHome(x.title) + '</span><span aria-hidden="true">↗</span></button>'
  ).join('');
}

function renderShelf() {
  const container = root.querySelector('#oi-shelf-containers');
  if (!container) return;
  const grammarBooks = homeBooks.filter(b => b.series === 'Grammatik');
  const otherBooks = homeBooks.filter(b => b.series !== 'Grammatik');

  const renderVolumeCard = (b, idx) => {
    const tone = homePalette[idx % homePalette.length];
    const bSpreads = editionSpreadsByBook[b.id] || [];
    const totalP = bSpreads.length * 2;
    return '<div class="oi-volume"><button type="button" class="oi-cover" style="background:' + tone + '" data-oi-open="' + b.id + '" aria-label="Öppna ' + escapeHome(b.title) + '"><span class="oi-cover-head"><span>' + escapeHome(b.series.toUpperCase()) + '</span><span>' + b.id + '</span></span><span class="oi-cover-title">' + escapeHome(b.title) + '</span><span class="oi-cover-bottom">' + b.validatedArticles + ' kapitel · ' + totalP + ' sidor →</span></button><p class="oi-volume-note"><strong>Moduler: ' + b.modules.join(', ') + '</strong> (' + bSpreads.length + ' uppslag, folio 001–' + String(totalP).padStart(3, '0') + ') — ' + escapeHome(b.subtitle || '') + '</p></div>';
  };

  container.innerHTML =
    '<div class="oi-shelf-series"><h2 class="oi-shelf-series-title">Italiensk grammatik · Volym G01–G11 (364 artiklar · 2 292 boksidor)</h2><div class="oi-shelfgrid-full">' +
    grammarBooks.map((b, i) => renderVolumeCard(b, i)).join('') +
    '</div></div>' +
    '<div class="oi-shelf-series"><h2 class="oi-shelf-series-title">Språkvariation, Historia, Referens & Planerad Kulturserie (32 artiklar · 202 boksidor)</h2><div class="oi-shelfgrid-full">' +
    otherBooks.map((b, i) => renderVolumeCard(b, i + 2)).join('') +
    '<div class="oi-volume"><div class="oi-cover" style="background:#d5d5c9"><span class="oi-cover-head"><span>KULTUR</span><span>PLANERAD</span></span><span class="oi-cover-title">Italiensk<br>kultur</span><span class="oi-cover-bottom">Kommande serie</span></div><p class="oi-volume-note">Italiensk kultur. Arbetstitel; innehållet planeras i egen redaktionell serie utanför de 396 grammatikartiklarna.</p></div>' +
    '</div></div>';
}

function renderHomeInteractions() {
  renderHomeBooks();
  renderHomeQuestion();
  renderHomePath();
}

const state = {
  view: 'home',
  mode: 'reference', // 'reference' (L01-L07 formprov) | 'pilot' (42 uppslag D4) | 'edition' (1 247 uppslag D5 per bok)
  index: 4,
  pilotIndex: 15,
  editionSpreadIndex: 0,
  book: 'G03',
  shadow: true,
  side: 0,
  microScale: 1,
  readMode: 'spread',
  tocTab: 'chapters',
  selectedArticleId: null,
  searchQuery: '',
  showSwTranslation: {},
  exerciseAnswers: {},
  focusedTable: null
};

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

const mainA = \`<p>När vi lär oss ett språk är det ofta de stora orden som först drar till sig uppmärksamheten. Vi samlar substantiv och verb, skriver upp deras betydelser och försöker göra dem till våra egna. Men mellan dessa ord finns andra, mycket mindre, som hjälper oss att förstå hur uttrycken hänger samman. De ger form åt det som ska sägas.</p>
<p class="oi-mark">Ett litet ord kan förändra hur vi uppfattar en hel mening. Därför behöver vi läsa både formen och sammanhanget, och ge de små skillnaderna den tid som de kräver.<span class="oi-anchor">①</span></p>
<p>Vi kan börja med en enkel situation. Någon kommer in i ett rum och ser en bok på bordet. Personen vill berätta vad som finns där och säger: <em lang="it">Un libro è sul tavolo.</em> På svenska kan meningen återges med ”En bok ligger på bordet”. Boken presenteras som något som ännu inte har pekats ut närmare i just det här samtalet.</p>
<p>Senare talar samma personer om boken som de nu båda känner till. Frågan gäller var den har hamnat. Svaret kan då vara <em lang="it">Il libro è sul tavolo</em> — ”Boken ligger på bordet”. Det är fortfarande en bok och fortfarande samma bord. Skillnaden ligger i hur talaren låter den andre identifiera det som omtalas.</p>
<p>Sådana exempel behöver läsas med ett sammanhang omkring sig. En ensam mening är en utgångspunkt för analysen, men den visar inte allt som har sagts tidigare eller vad deltagarna kan se. Därför står situation, form och tolkning nära varandra i den här boken.</p>
<p class="oi-mark">Förklaringen blir tydligare när vi jämför två fullständiga användningar. Vi stannar upp vid det som förändras och låter det som är gemensamt ligga kvar i bakgrunden.<span class="oi-anchor">②</span></p>
<p>På följande sidor utvecklas bilden med fler exempel, användningsvillkor och särskilda konstruktioner. Den korta sammanfattningen i marginalen hjälper läsaren att orientera sig. Den ersätter inte huvudtextens preciseringar.</p>\`;

const mainB = \`<p class="oi-mark">Det som är känt i ett samtal behöver inte vara känt i ett annat. Den som skriver eller talar gör därför hela tiden val som hjälper mottagaren att följa med i texten.<span class="oi-anchor">①</span></p>
<p>Vi tänker oss att någon håller fram två böcker. Den ena är en grammatik, den andra en roman. När personen säger ”boken” behöver vi fler ledtrådar för att veta vilken som avses. En rörelse, en tidigare mening eller en beskrivning kan ge den information som behövs. Språket samspelar med situationen.</p>
<p>Detta betyder också att vi måste vara försiktiga med mycket korta översättningsregler. Ett italienskt uttryck och ett svenskt uttryck kan passa i samma situation utan att deras delar fungerar likadant i alla andra sammanhang. Jämförelsen är ett redskap för förståelse, inte en ersättning för den italienska beskrivningen.</p>
<p>En grammatisk genomgång behöver därför flera lager. Vi börjar med en tydlig användning och förklarar de former som förekommer där. Sedan jämför vi med närliggande fall och visar vilka villkor som styr valet. Till sist undersöker vi begränsningar, betydelseskillnader och det som inte låter sig fångas av den första översikten.</p>
<p>Den som läser kan röra sig mellan dessa lager. Ibland räcker det att hitta en form i en tabell. Vid andra tillfällen behöver man följa ett längre resonemang eller återvända till exemplens sammanhang. Boken ska ge utrymme för båda sätten att arbeta.</p>
<p class="oi-mark">En regel är mest användbar när läsaren också får veta var den gäller, vad den skiljer ut och när ett annat mönster behöver tas med i bilden.<span class="oi-anchor">②</span></p>
<p>I marginalen samlas utvalda begrepp och korta läsanvisningar. De är knutna till texten intill. När ett uttryck markeras kan läsaren följa sambandet mellan huvudförklaring, exempel och kommentar utan att lämna uppslaget.</p>
<p>Härifrån går vi vidare till fler konstruktioner. Målet är att kunna se de små dragen i en större helhet, och att förstå varför två till synes likartade meningar kan användas på olika sätt.</p>\`;

const glossA = \`<aside class="oi-gloss"><p class="oi-slant">Läs först<br>helheten.<br>Återvänd<br>sedan hit.</p><p class="oi-side-quote">”Små ord ger form åt ett större sammanhang.”</p><p><strong>Referens</strong><br>Det som ett uttryck syftar på i ett sammanhang.</p><p><strong>Identifiera</strong><br>Förstå vilken person, sak eller företeelse som avses.</p><p><strong>Kontext</strong><br>Situationen och den omgivande texten.</p></aside>\`;
const glossB = \`<aside class="oi-gloss"><p><strong>Form</strong> <em>subst.</em><br>Hur ett språkligt uttryck är uppbyggt.</p><p><strong>Funktion</strong> <em>subst.</em><br>Vad uttrycket gör i sin konstruktion.</p><p><strong>Betydelse</strong><br>Det som uttrycks och tolkas i ett sammanhang.</p><p class="oi-side-quote">”En huvudregel behöver sina användningsvillkor.”</p><p><strong>Precisering</strong><br>En avgränsning som gör beskrivningen mer träffsäker.</p></aside>\`;
const synthA = \`<aside class="oi-synthesis"><p><span class="oi-syn-body">Läs meningen i sitt sammanhang. Ett litet ord kan bära en skillnad som är lätt att förbise.</span><span class="oi-syn-body">Se både <span class="oi-redline">formen och funktionen</span> innan du går vidare.</span></p><p><span class="oi-syn-title">① · Vad förändras?</span><span class="oi-syn-body">Orden omkring kan vara desamma. Det som förändras är hur vi presenterar eller identifierar det vi talar om.</span><span class="oi-syn-body">Jämför två hela situationer, inte bara två lösa ord.</span></p><p><span class="oi-syn-title">② · En större bild</span><span class="oi-syn-body">Huvudtexten rymmer resonemanget. Marginalen hjälper oss att stanna upp vid en viktig skillnad.</span><span class="oi-syn-body">Fler användningar och begränsningar behandlas i fördjupningen.</span></p></aside>\`;
const synthB = \`<aside class="oi-synthesis"><p><span class="oi-syn-title">Samma ord, nytt sammanhang</span><span class="oi-syn-body">Mottagaren behöver kunna följa vem eller vad uttrycket syftar på.</span><span class="oi-syn-body">Samtalet, texten och situationen hjälper till.</span></p><p><span class="oi-syn-title">① · Läs hela exemplet</span><span class="oi-syn-body">En översättning ger en ingång. Den fullständiga förklaringen visar när uttrycket kan användas.</span><span class="oi-syn-body">En form är inte alltid en <span class="oi-redline">färdig översättningsregel</span>.</span></p><p><span class="oi-syn-title">② · Fortsätt undersöka</span><span class="oi-syn-body">Jämför närliggande fall. Se vilka villkor som ligger bakom skillnaden.</span><span class="oi-syn-body">Återvänd till huvudtexten när sammanfattningen behöver utvecklas.</span></p></aside>\`;

const annotationA = labels() + '<div class="oi-annotated"><div class="oi-main">' + mainA + '</div>' + glossA + synthA + '</div>';
const annotationB = labels() + '<div class="oi-annotated"><div class="oi-main">' + mainB + '</div>' + glossB + synthB + '</div>';

const italianText = \`<p lang="it">La mattina apro la finestra e guardo la strada. Il quartiere è ancora tranquillo. Qualcuno passa con una borsa della spesa, una bicicletta si ferma davanti al bar e dalla cucina arriva il profumo del caffè. Sul tavolo c'è il libro che ho lasciato aperto la sera prima.</p><p lang="it" class="oi-mark">Ogni giorno leggo qualche pagina. Non cerco di capire subito ogni parola: prima ascolto il ritmo delle frasi e provo a seguire il filo del racconto.<span class="oi-anchor">①</span></p><p lang="it">Quando incontro un'espressione nuova, la scrivo sul quaderno insieme alla frase in cui l'ho trovata. Le parole isolate mi aiutano a ricordare una forma, ma un esempio intero mi dice qualcosa di più. Mi mostra chi parla, a chi si rivolge e che cosa vuole raccontare.</p><p lang="it">Dopo colazione esco. Ho un appuntamento in centro, ma parto un po' prima per fare una passeggiata. Nella piazza vicino alla stazione una signora legge il giornale. Due amici parlano davanti a una vetrina. Mi fermo per qualche minuto, poi continuo verso il ponte.</p><p lang="it">Durante il tragitto ripenso alla pagina che ho letto. Una frase mi è rimasta in mente. Era breve, ma conteneva una piccola differenza che non avevo notato prima. Torno a cercarla quando rientro a casa e la confronto con un altro esempio.</p><p lang="it" class="oi-mark">Così lo studio continua anche fuori dal libro: nelle conversazioni, nelle domande e nei piccoli tentativi di dire qualcosa con parole nuove.<span class="oi-anchor">②</span></p><p lang="it">La sera riapro il quaderno. Rileggo quello che ho scritto e aggiungo una domanda. Non è necessario trovare subito tutte le risposte. Domani ci sarà un'altra pagina da leggere, un altro esempio da confrontare e un'altra occasione per ascoltare.</p>\`;

const textAnalysis = labels('Begrepp', 'Italiensk text', 'Analys') + '<div class="oi-annotated"><div class="oi-main">' + italianText + '</div><aside class="oi-gloss"><p><strong>Il quartiere</strong><br>Kvarteret, stadsdelen.</p><p><strong>Il filo</strong><br>Tråden; här berättelsens sammanhang.</p><p><strong>Il tragitto</strong><br>Vägen eller sträckan som man färdas.</p><p class="oi-side-quote">”Läs först texten som en helhet.”</p></aside><aside class="oi-synthesis"><p><span class="oi-syn-title">Läsning i två steg</span><span class="oi-syn-body">Följ först förloppet. Läs sedan igen och undersök de utvalda uttrycken.</span></p><p><span class="oi-syn-title">① · En vana</span><span class="oi-syn-body"><em lang="it">Ogni giorno</em> — varje dag.</span><span class="oi-syn-body">Uttrycket ger sammanhang åt det som berättaren brukar göra.</span></p><p><span class="oi-syn-title">② · Utanför boken</span><span class="oi-syn-body">Språket återkommer i andra situationer. Textens exempel blir något att pröva och jämföra.</span></p></aside></div>';

function magazine(n, continued = false, customHead = null, customIntro = null) {
  const pieces = (continued ? mainB : mainA).match(/<p[\\s\\S]*?<\\/p>/g);
  const selected = (continued ? [0, 1, 2] : [0, 2, 3]).map(i => pieces[i]).join('').replaceAll(' class="oi-mark"', '').replace(/<span class="oi-anchor">[\\s\\S]*?<\\/span>/g, '');
  return page(
    '<div class="oi-mag-frame"><div class="oi-meta"><span>OM ITALIENSKA</span><span>' + escapeHome(customHead || 'FORM OCH FUNKTION') + '</span><span>' + String(n).padStart(3, '0') + '</span></div>' +
    (continued
      ? '<div class="oi-mag-cont">' + escapeHome(customHead || 'FORTSÄTTNING / ATT LÄSA NOGGRANT') + '</div><blockquote class="oi-mag-quote">”' + escapeHome(customIntro || 'Det vi först passerar förbi kan vara just det vi behöver förstå.') + '”</blockquote>'
      : '<div class="oi-mag-tags"><span>GRAMMATIK</span><i class="oi-tag-hex" aria-hidden="true">Y</i><i class="oi-tag-dot" aria-hidden="true">F</i><i class="oi-tag-square" aria-hidden="true">N</i></div><h2 class="oi-head"><span>NÄR FORM</span><span>BLIR BETYDELSE</span></h2><div class="oi-essay-lead"><div class="oi-credits">TEXT. OM ITALIENSKA<br>FORM. EN LÄSANVISNING</div><p class="oi-intro">' + escapeHome(customIntro || 'Att läsa noggrant är också att se det som bara tar liten plats. En form kan öppna för en större fråga.') + '</p></div>'
    ) +
    '<div class="oi-essay"><aside class="oi-side"><strong>Om läsningen:<br><em>Uppmärksamhet</em></strong>Läs en hel mening. Stanna vid en detalj. Jämför med en annan användning. Återvänd sedan till det sammanhang där du började.</aside><div class="oi-flow">' + selected + '</div></div></div>',
    n,
    'oi-essaypage'
  );
}

function portal(n, customTitle = 'Ord', entries = null) {
  const links = entries
    ? entries.slice(0, 8).map(e => [e.articleId + ' · ' + e.title, e.articleId, String(e.startFolio).padStart(3, '0'), true])
    : [
        ['Form och funktion (L01)', 0, '024', false],
        ['Steg för steg (L02)', 1, '026', false],
        ['När form blir betydelse (L03)', 2, '028', false],
        ['Små hänvisningar (L05)', 4, '032', false],
        ['En text att undersöka (L06)', 5, '034', false],
        ['Det lilla och det stora (L07)', 6, '036', false]
      ];
  return page(
    '<div class="oi-meta"><span>OM ITALIENSKA</span><span>DELPORTAL</span><span>' + String(n).padStart(3, '0') + '</span></div><div class="oi-portal-head"><span>Del</span><span>' + escapeHome(customTitle) + '</span></div><div class="oi-sunrow"><span class="oi-sun" aria-hidden="true"></span></div><div class="oi-portal-list"><p>Kapitel i den här delen</p>' +
    links.map(x =>
      x[3]
        ? '<button type="button" data-select-article="' + x[1] + '"><span>' + escapeHome(x[0]) + '</span><span class="oi-leader" aria-hidden="true"></span><span>' + x[2] + '</span></button>'
        : '<button type="button" data-oi-index="' + x[1] + '"><span>' + escapeHome(x[0]) + '</span><span class="oi-leader" aria-hidden="true"></span><span>' + x[2] + '</span></button>'
    ).join('') +
    '</div><div class="oi-portal-notes"><span>FOLIO ' + String(n).padStart(3, '0') + '<br>MODULPORTAL<br><br>UTGÅVA 1.0</span><span>DIREKTHOPP<br>TILL KAPITEL<br><br>INGEN TVÅNGSBLÄDDRING</span></div>',
    n,
    'oi-redpage'
  );
}

function renderBookTableHtml(t, tableKey, titleLabel) {
  const ths = t.headers.map(h => '<th>' + formatInlineMd(h) + '</th>').join('');
  const trs = t.rows.map(row => '<tr>' + row.map(cell => '<td>' + formatInlineMd(cell) + '</td>').join('') + '</tr>').join('');
  return '<div class="oi-table-wrap">' +
    '<div class="oi-table-headbar"><span>' + escapeHome(titleLabel || 'Tabell') + (t.isWide ? ' · Bred matris' : '') + '</span>' +
    '<button type="button" class="oi-table-expand-btn" data-expand-table="' + escapeHome(tableKey) + '">Fokuserad tabellvy ⤢</button></div>' +
    '<table class="oi-book-table"><thead><tr>' + ths + '</tr></thead><tbody>' + trs + '</tbody></table></div>';
}

function renderBlockHtml(block) {
  let htmlOut = '<div class="oi-sec-heading">§ ' + block.sectionNumber + ' · ' + escapeHome(block.sectionTitle) + '</div>';

  if (block.paragraphs && block.paragraphs.length) {
    htmlOut += block.paragraphs.slice(0, 6).map((p, idx) => {
      const clean = p.replace(/^>+\\s*/gm, '').replace(/^#+\\s*/gm, '');
      const isMarked = idx === 0 && (block.role === 'core-rule' || block.role === 'exceptions-and-restrictions');
      return '<p' + (isMarked ? ' class="oi-mark"' : '') + '>' + formatInlineMd(clean) + (isMarked ? '<span class="oi-anchor">①</span>' : '') + '</p>';
    }).join('');
  }

  if (block.tables && block.tables.length) {
    htmlOut += block.tables.map((t, idx) =>
      renderBookTableHtml(t, block.blockId + '-T' + idx, block.sectionTitle)
    ).join('');
  }

  if (block.exercises && block.exercises.length) {
    const ex = block.exercises[0];
    if (ex && ex.items && ex.items[0]) {
      const item = ex.items[0];
      const exKey = ex.id;
      const chosen = state.exerciseAnswers[exKey];
      const opts = item.options || [item.answer, 'Alternativ B', 'Alternativ C'];
      htmlOut += '<div class="oi-book-exercise">' +
        '<div class="oi-book-exercise-head">Bokövning · ' + escapeHome(ex.id) + ' (' + escapeHome(ex.title || 'Diagnostik') + ')</div>' +
        '<p>' + formatInlineMd(item.prompt) + '</p>' +
        '<div class="oi-book-exercise-opts">' +
        opts.map(opt => {
          const isChosen = chosen === opt;
          const isCorrect = opt === item.answer;
          const ansState = isChosen ? (isCorrect ? 'correct' : 'wrong') : '';
          return '<button type="button" data-book-ex="' + escapeHome(exKey) + '" data-book-opt="' + escapeHome(opt) + '" data-book-ans="' + escapeHome(item.answer) + '"' + (ansState ? ' data-ans-state="' + ansState + '"' : '') + '>' + escapeHome(opt) + '</button>';
        }).join('') +
        '</div>' +
        (chosen ? '<p style="margin-top:4px;font-weight:600">' + (chosen === item.answer ? '✓ Rätt svar: ' : '✗ Rätt form är ' + escapeHome(item.answer) + ': ') + escapeHome(item.explanation || '') + '</p>' : '') +
        '</div>';
    }
  }

  return htmlOut;
}

function renderPilotSpread(spreadIndex) {
  const sp = pilotSpreads[spreadIndex] || pilotSpreads[0];
  const [fLeft, fRight] = sp.folios;

  if (sp.articleId === 'OVERVIEW-L01') return layoutRef(0, fLeft);
  if (sp.articleId === 'OVERVIEW-L02') return layoutRef(1, fLeft);
  if (sp.articleId === 'OVERVIEW-L04') return portal(fLeft) + magazine(fRight, true);

  if (sp.articleId === 'IT-REF-08' && (sp.articleSpreadIndex === 1 || sp.articleSpreadIndex === 2)) {
    const extBlock = sp.blocks.find(b => b.extendedTexts);
    const texts = (extBlock && extBlock.extendedTexts) || [];
    const renderExtPage = (txtObj, folioNum) => {
      if (!txtObj) return page(annotationA, folioNum, '', sp.title);
      const showSv = !!state.showSwTranslation[txtObj.id];
      const mainHtml = '<div class="oi-sec-heading">' + escapeHome(txtObj.id + ' · ' + txtObj.genre) + '</div>' +
        txtObj.italian.split('\\n').filter(Boolean).map((para, idx) =>
          '<p lang="it"' + (idx === 0 ? ' class="oi-mark"' : '') + '>' + escapeHome(para) + '</p>'
        ).join('') +
        '<div class="oi-sv-toggle-box"><button type="button" class="oi-sv-toggle-btn" data-toggle-sv="' + escapeHome(txtObj.id) + '">' +
        (showSv ? 'Dölj svensk översättning ↑' : 'Visa svensk översättning ↓') + '</button>' +
        (showSv ? '<p style="margin-top:5px"><strong>Svensk parallelltext:</strong> ' + escapeHome(txtObj.swedish) + '</p>' : '') +
        '</div>';
      const glossHtml = '<aside class="oi-gloss"><p class="oi-slant">L06 · Text &<br>genreanalys</p>' +
        txtObj.glosses.map(g => '<p><strong lang="it">' + escapeHome(g.term) + '</strong><br>' + escapeHome(g.def) + '</p>').join('') +
        '</aside>';
      const synthHtml = '<aside class="oi-synthesis">' +
        txtObj.annotations.map(a => '<p><span class="oi-syn-title">' + escapeHome(a.anchor + ' · ' + a.title) + '</span><span class="oi-syn-body">' + escapeHome(a.text) + '</span></p>').join('') +
        '</aside>';
      return page(labels('Begrepp & glosor', 'Italiensk primärtext (' + txtObj.id + ')', 'Morfosyntaktisk analys') + '<div class="oi-annotated"><div class="oi-main">' + mainHtml + '</div>' + glossHtml + synthHtml + '</div>', folioNum, '', txtObj.genre);
    };
    return renderExtPage(texts[0], fLeft) + renderExtPage(texts[1], fRight);
  }

  if (sp.articleSpreadIndex === 1) {
    const b1 = sp.blocks[0];
    const b2 = sp.blocks[1];
    const b3 = sp.blocks[2];
    const leftBody = labels(sp.bookId + ' · ' + sp.articleId, 'Tes och kommunikativ situation', 'Uppslag I / III') +
      '<div class="oi-thesis"><blockquote>' + escapeHome(sp.thesis || sp.title) + '</blockquote></div>' +
      '<div style="margin-top:10px;font:400 calc(9.2px * var(--micro-scale))/1.35 Times New Roman,serif">' +
      (b1 ? renderBlockHtml(b1) : '') + '</div>';

    const glossHtml = '<aside class="oi-gloss"><p class="oi-slant">' + escapeHome(sp.articleId) + '<br>Folio ' + String(fLeft).padStart(3, '0') + '–' + String(fRight).padStart(3, '0') + '</p>' +
      (sp.marginalLinks || []).map(m => '<p><strong>' + escapeHome(m.anchor + ' ' + m.claimId) + '</strong><br>' + escapeHome((m.sources || []).join(', ')) + '</p>').join('') +
      '</aside>';

    const synthHtml = '<aside class="oi-synthesis">' +
      (sp.marginalLinks || []).map(m => '<p><span class="oi-syn-title">' + escapeHome(m.anchor + ' · Verifierat påstående') + '</span><span class="oi-syn-body">' + escapeHome(m.statement) + '</span></p>').join('') +
      '</aside>';

    const rightBody = labels('Källspårning', sp.articleId + ' · Kärnregel & Grundexempel', 'Syntes') +
      '<div class="oi-annotated"><div class="oi-main">' +
      (b2 ? renderBlockHtml(b2) : '') +
      (b3 ? renderBlockHtml(b3) : '') +
      '</div>' + glossHtml + synthHtml + '</div>';

    return page(leftBody, fLeft, '', sp.pages[0].subtitle) + page(rightBody, fRight, '', sp.pages[1].subtitle);
  }

  if (sp.articleSpreadIndex === 2) {
    const b4 = sp.blocks[0];
    const b5 = sp.blocks[1];
    const b6 = sp.blocks[2];
    const b7 = sp.blocks[3];

    const leftBody = labels('Paradigm', sp.articleId + ' · Tabeller och mekanism', 'Uppslag II / III') +
      '<div class="oi-annotated"><div class="oi-main">' +
      (b4 ? renderBlockHtml(b4) : '') +
      (b5 ? renderBlockHtml(b5) : '') +
      '</div>' +
      '<aside class="oi-gloss"><p><strong>Tabellsättning</strong><br>Alla rader och kolumner återges oavkortade.</p><p class="oi-side-quote">”Klicka på Fokuserad tabellvy ⤢ för fullbredd.”</p></aside>' +
      '<aside class="oi-synthesis"><p><span class="oi-syn-title">Morfologisk kontroll</span><span class="oi-syn-body">Sektion 4 och 5 fastställer böjningsmönster och fonologiska/syntaktiska villkor.</span></p></aside></div>';

    const rightBody = labels('Restriktioner', sp.articleId + ' · Särskilda regler & variation', 'Norm & bruk') +
      '<div class="oi-annotated"><div class="oi-main">' +
      (b6 ? renderBlockHtml(b6) : '') +
      (b7 ? renderBlockHtml(b7) : '') +
      '</div>' +
      '<aside class="oi-gloss"><p><strong>Undantag</strong><br>Nödvändiga avgränsningar placeras i huvudspalten nära regeln.</p></aside>' +
      '<aside class="oi-synthesis"><p><span class="oi-syn-title">Register och geografi</span><span class="oi-syn-body">Sektion 6 och 7 preciserar när konstruktionen är obligatorisk, valfri eller regionalt begränsad.</span></p></aside></div>';

    return page(leftBody, fLeft, '', sp.pages[0].subtitle) + page(rightBody, fRight, '', sp.pages[1].subtitle);
  }

  const b8Ex = sp.blocks[0];
  const b9Sv = sp.blocks[1];
  const b10Exr = sp.blocks[2];
  const b11Sum = sp.blocks[3];
  const exList = (b8Ex && b8Ex.examples) || [];
  const svKey = sp.articleId + '-L06';
  const showSv = !!state.showSwTranslation[svKey];

  const leftMain = '<div class="oi-sec-heading">L06 · Analyserade italienska belägg (' + escapeHome(sp.articleId) + ')</div>' +
    exList.map((ex, idx) =>
      '<p lang="it"' + (idx < 2 ? ' class="oi-mark"' : '') + '><strong>' + escapeHome(ex.id) + ':</strong> <em lang="it">' + escapeHome(ex.italian) + '</em>' +
      (idx === 0 ? '<span class="oi-anchor">①</span>' : idx === 1 ? '<span class="oi-anchor">②</span>' : '') +
      (showSv ? '<br><span lang="sv" style="color:#444">”' + escapeHome(ex.swedish) + '”</span>' : '') + '</p>'
    ).join('') +
    '<div class="oi-sv-toggle-box"><button type="button" class="oi-sv-toggle-btn" data-toggle-sv="' + escapeHome(svKey) + '">' +
    (showSv ? 'Dölj svenska översättningar ↑' : 'Visa svenska översättningar ↓') + '</button></div>';

  const leftGloss = '<aside class="oi-gloss"><p class="oi-slant">L06 · Italiensk<br>primärtext</p>' +
    exList.slice(0, 3).map(ex => '<p><strong>' + escapeHome(ex.id) + '</strong><br>' + escapeHome(ex.register || 'Standard') + '</p>').join('') +
    '</aside>';

  const leftSynth = '<aside class="oi-synthesis">' +
    exList.slice(0, 3).map((ex, idx) => '<p><span class="oi-syn-title">' + (['①', '②', '③'][idx] || '•') + ' · ' + escapeHome(ex.id) + '</span><span class="oi-syn-body">' + escapeHome(ex.note || ex.swedish) + '</span></p>').join('') +
    '</aside>';

  const leftPageHtml = page(
    labels('Begrepp', 'Italiensk text (' + sp.articleId + ')', 'Analys') +
    '<div class="oi-annotated"><div class="oi-main">' + leftMain + '</div>' + leftGloss + leftSynth + '</div>',
    fLeft,
    '',
    sp.pages[0].subtitle
  );

  const rightPageHtml = page(
    labels('Kontrast', sp.articleId + ' · Svensk kontrast, övning & källor', 'Uppslag III / III') +
    '<div class="oi-annotated"><div class="oi-main">' +
    (b9Sv ? renderBlockHtml(b9Sv) : '') +
    (b10Exr ? renderBlockHtml(b10Exr) : '') +
    (b11Sum ? renderBlockHtml(b11Sum) : '') +
    '</div>' + glossB + synthB + '</div>',
    fRight,
    '',
    sp.pages[1].subtitle
  );

  return leftPageHtml + rightPageHtml;
}

// Renderare för Utgåva 1.0 (Etapp D5: 1 247 uppslag över samtliga 14 volymer och 396 artiklar)
function renderEditionSpread(bookId, spreadIdx) {
  const bSpreads = editionSpreadsByBook[bookId] || editionSpreadsByBook.G03;
  const sp = bSpreads[spreadIdx] || bSpreads[0];
  const [fLeft, fRight] = sp.folios;

  // Om artikeln även finns i det fullständiga pilotmanifestet (12 piloter + IT-REF-08), använd dess rika blockdata med lokala folion
  const pilotMatchIdx = pilotSpreads.findIndex(
    p => p.articleId === sp.articleId && p.articleSpreadIndex === sp.articleSpreadIndex
  );
  if (pilotMatchIdx >= 0) {
    return renderPilotSpread(pilotMatchIdx);
  }

  if (sp.spreadType === 'book-map') {
    return layoutRef(0, fLeft);
  }
  if (sp.spreadType === 'book-walk') {
    return layoutRef(1, fLeft);
  }
  if (sp.spreadType === 'module-portal') {
    return portal(fLeft, sp.moduleId, sp.portalEntries) +
      magazine(fRight, true, sp.moduleId + ' · MODULINTRODUKTION', sp.title);
  }

  const art = articleById.get(sp.articleId);
  if (!art) return page(annotationA, fLeft) + page(annotationB, fRight);

  // Uppslag I (L07 Tes + L05 Kärnregler)
  if (sp.articleSpreadIndex === 1) {
    const thesis = (art.claims[0] && art.claims[0].text) || art.requiredCoverage;
    const leftBody = labels(art.bookId + ' · ' + art.id, 'Tes och kommunikativ situation', 'Uppslag I / III') +
      '<div class="oi-thesis"><blockquote>' + escapeHome(thesis) + '</blockquote></div>' +
      '<div style="margin-top:10px;font:400 calc(9.2px * var(--micro-scale))/1.35 Times New Roman,serif">' +
      '<div class="oi-sec-heading">§ 1 · Situation och omfattning (' + escapeHome(art.moduleTitle) + ')</div>' +
      '<p><strong>' + escapeHome(art.title) + ':</strong> ' + escapeHome(art.requiredCoverage) + '</p></div>';

    const claimsHtml = art.claims.map((c, idx) =>
      '<p class="oi-mark">' + escapeHome(c.text) + '<span class="oi-anchor">' + (['①', '②', '③'][idx] || '①') + '</span></p>'
    ).join('');

    const rightBody = labels('Källspårning', art.id + ' · Kärnregel & Grundexempel', 'Syntes') +
      '<div class="oi-annotated"><div class="oi-main">' +
      '<div class="oi-sec-heading">§ 2–3 · Kärnregel och analyserat grundexempel</div>' +
      claimsHtml +
      (art.examples[0] ? '<p><em lang="it">' + escapeHome(art.examples[0].it) + '</em> — ”' + escapeHome(art.examples[0].sv) + '”. ' + escapeHome(art.examples[0].note) + '</p>' : '') +
      '</div>' +
      '<aside class="oi-gloss"><p class="oi-slant">' + art.id + '<br>Folio ' + String(fLeft).padStart(3, '0') + '–' + String(fRight).padStart(3, '0') + '</p>' +
      art.claims.map((c, idx) => '<p><strong>' + (['①', '②', '③'][idx] || '•') + ' ' + escapeHome(c.id) + '</strong><br>' + escapeHome(c.source) + '</p>').join('') +
      '</aside>' +
      '<aside class="oi-synthesis"><p><span class="oi-syn-title">Uppslag I av III</span><span class="oi-syn-body">Fortsätt till nästa uppslag (folio ' + String(fLeft + 2).padStart(3, '0') + '–' + String(fRight + 2).padStart(3, '0') + ') för fullständiga tabeller och undantag.</span></p></aside></div>';

    return page(leftBody, fLeft, '', art.id + ' · Situation och tes') + page(rightBody, fRight, '', art.id + ' · Kärnregel');
  }

  // Uppslag II (L05 med boktypografisk tabell)
  if (sp.articleSpreadIndex === 2) {
    const tblHtml = art.table
      ? renderBookTableHtml(art.table, 'ED-' + art.id + '-T0', art.sec4Title || art.title)
      : '<p>Fullständig systematisk genomgång av ' + escapeHome(art.requiredCoverage) + '.</p>';
    const leftBody = labels('Paradigm', art.id + ' · ' + (art.sec4Title || 'Systematik'), 'Uppslag II / III') +
      '<div class="oi-annotated"><div class="oi-main">' +
      '<div class="oi-sec-heading">§ 4–5 · ' + escapeHome(art.sec4Title || 'Paradigm och användningsvillkor') + '</div>' +
      tblHtml +
      '</div>' +
      '<aside class="oi-gloss"><p><strong>Tabellsättning</strong><br>Boktypografisk tabell ur ' + art.id + '.mdx.</p></aside>' +
      '<aside class="oi-synthesis"><p><span class="oi-syn-title">Morfosyntaktisk matris</span><span class="oi-syn-body">Använd ”Fokuserad tabellvy ⤢” för förstorad granskning av samtliga kolumner.</span></p></aside></div>';

    const rightBody = labels('Restriktioner', art.id + ' · Särskilda regler & variation', 'Norm & bruk') +
      '<div class="oi-annotated"><div class="oi-main">' +
      '<div class="oi-sec-heading">§ 6–7 · Restriktioner och registervariation</div>' +
      art.claims.slice(1).map(c => '<p class="oi-mark">' + escapeHome(c.text) + '</p>').join('') +
      '<p>Samtliga tio sektioner är lagrade i <code>content/pagination/books/' + art.bookId + '.json</code> och <code>content/articles/' + art.moduleId + '/' + art.id + '.mdx</code>.</p>' +
      '</div>' + glossB + synthB + '</div>';

    return page(leftBody, fLeft, '', art.id + ' · Paradigm & tabell') + page(rightBody, fRight, '', art.id + ' · Villkor & variation');
  }

  // Uppslag III (Vänster L06 Textanalys; Höger L05 Svensk kontrast & Interaktiv bokövning)
  const svKey = art.id + '-ED-L06';
  const showSv = !!state.showSwTranslation[svKey];
  const leftMain = '<div class="oi-sec-heading">L06 · Analyserade italienska belägg (' + escapeHome(art.id) + ')</div>' +
    art.examples.map((ex, idx) =>
      '<p lang="it"' + (idx < 2 ? ' class="oi-mark"' : '') + '><strong>' + escapeHome(ex.id) + ':</strong> <em lang="it">' + escapeHome(ex.it) + '</em>' +
      (idx === 0 ? '<span class="oi-anchor">①</span>' : idx === 1 ? '<span class="oi-anchor">②</span>' : '') +
      (showSv ? '<br><span lang="sv" style="color:#444">”' + escapeHome(ex.sv) + '”</span>' : '') + '</p>'
    ).join('') +
    '<div class="oi-sv-toggle-box"><button type="button" class="oi-sv-toggle-btn" data-toggle-sv="' + escapeHome(svKey) + '">' +
    (showSv ? 'Dölj svenska översättningar ↑' : 'Visa svenska översättningar ↓') + '</button></div>';

  const leftPageHtml = page(
    labels('Begrepp', 'Italiensk text (' + art.id + ')', 'Analys') +
    '<div class="oi-annotated"><div class="oi-main">' + leftMain + '</div>' +
    '<aside class="oi-gloss"><p class="oi-slant">L06 · Belägg<br>' + art.id + '</p></aside>' +
    '<aside class="oi-synthesis">' +
    art.examples.map((ex, idx) => '<p><span class="oi-syn-title">' + (['①', '②', '③'][idx] || '•') + ' · ' + escapeHome(ex.id) + '</span><span class="oi-syn-body">' + escapeHome(ex.note || ex.sv) + '</span></p>').join('') +
    '</aside></div>',
    fLeft,
    '',
    art.id + ' · Italiensk text (L06)'
  );

  let exrHtml = '';
  if (art.exercise) {
    const ex = art.exercise;
    const chosen = state.exerciseAnswers[ex.id];
    exrHtml = '<div class="oi-book-exercise">' +
      '<div class="oi-book-exercise-head">Bokövning · ' + escapeHome(ex.id) + ' (' + escapeHome(ex.title) + ')</div>' +
      '<p>' + formatInlineMd(ex.prompt) + '</p>' +
      '<div class="oi-book-exercise-opts">' +
      ex.options.map(opt => {
        const isChosen = chosen === opt;
        const isCorrect = opt === ex.answer;
        const ansState = isChosen ? (isCorrect ? 'correct' : 'wrong') : '';
        return '<button type="button" data-book-ex="' + escapeHome(ex.id) + '" data-book-opt="' + escapeHome(opt) + '" data-book-ans="' + escapeHome(ex.answer) + '"' + (ansState ? ' data-ans-state="' + ansState + '"' : '') + '>' + escapeHome(opt) + '</button>';
      }).join('') +
      '</div>' +
      (chosen ? '<p style="margin-top:4px;font-weight:600">' + (chosen === ex.answer ? '✓ Rätt svar: ' : '✗ Rätt form är ' + escapeHome(ex.answer) + ': ') + escapeHome(ex.explanation) + '</p>' : '') +
      '</div>';
  }

  const rightPageHtml = page(
    labels('Kontrast', art.id + ' · Svensk kontrast, övning & källor', 'Uppslag III / III') +
    '<div class="oi-annotated"><div class="oi-main">' +
    '<div class="oi-sec-heading">§ 8 · Svensk kontrast och fallgropar</div>' +
    '<p>' + formatInlineMd(art.sec8Text || ('Kontrastiv analys mellan svenska och italienska för ' + art.title + '.')) + '</p>' +
    '<div class="oi-sec-heading">§ 9–10 · Diagnostisk träning och källor</div>' +
    exrHtml +
    '</div>' + glossB + synthB + '</div>',
    fRight,
    '',
    art.id + ' · Svensk kontrast & träning'
  );

  return leftPageHtml + rightPageHtml;
}

function layoutRef(i, customFolio = null) {
  const n = customFolio !== null ? customFolio : 24 + i * 2;
  if (i === 0) return '<article class="oi-spreadwhole" aria-label="Förbindelsekartan"><div class="oi-map"><h2 class="oi-map-title">Språkets samband<br>genom formerna</h2><span class="oi-map-credit">En översikt / Om Italienska</span>' + l01Svg + '<section class="oi-node n1"><strong>Substantiv</strong>Personer, föremål och det som vi talar om.</section><section class="oi-node n2"><strong>Artikel</strong>Referens och identifiering i nominalfrasen.</section><section class="oi-node n3"><strong>Adjektiv</strong>Egenskaper, beskrivningar och kongruens. Form och position bidrar till uttryckets betydelse.</section><section class="oi-node n4"><strong>Verb</strong>Händelser och tillstånd; tid, aspekt och modus. En ingång till meningens struktur och de relationer som hålls samman där.</section><section class="oi-node n5"><strong>Betydelse</strong>Det som framträder när vi ser formen i sitt sammanhang. Jämför uttryck och följ hur tolkningen förändras.</section><section class="oi-node n6"><strong>Sammanhang</strong>Texten och samtalet omkring uttrycket. Det som har sagts, det som är synligt och det som läsaren redan vet.</section><section class="oi-node n7"><strong>Pronomen</strong>Små ord som hjälper oss att följa personer och referenter genom texten.</section><section class="oi-node n8"><strong>Kongruens</strong>Relationer mellan former. En del av hur orden fungerar tillsammans.</section></div></article>';
  if (i === 1) return '<article class="oi-spreadwhole" aria-label="Den numrerade vandringen"><div class="oi-walk"><span class="oi-walk-credit">En läsanvisning från Om Italienska</span>' + l02Svg + '<h2 class="oi-walk-title">Ordens<br>förbindelser</h2><section class="oi-step s1"><span class="oi-num">1</span><h3>Börja med situationen: Vem talar?</h3><p>Innan vi väljer en form behöver vi förstå situationen. Vem säger något, vem lyssnar och vad är redan känt? Det som ser självklart ut i en ensam mening kan behöva preciseras när meningen får ett sammanhang. Därför börjar vi i en konkret användning och låter frågan bli tydlig. Vi ser vad uttrycket pekar på och vilken uppgift det har i just den här situationen.</p></section><section class="oi-step s2"><span class="oi-num">2</span><h3>Välj form, och se vad den gör</h3><p>Studera ett helt exempel innan du går vidare till översikten. Jämför med en annan användning där bara en detalj har förändrats. Då blir skillnaden lättare att urskilja. En tabell hjälper dig att hitta en form, medan förklaringen visar när den kan användas. De två delarna hör ihop och behöver läsas i relation till varandra. Återvänd till sammanhanget när du vill förstå varför ett visst val fungerar.</p></section><section class="oi-step s3"><span class="oi-num">3</span><h3>Följ betydelsen genom meningen</h3><p>Orden ger en första ingång, men betydelsen växer fram när vi ser hur de används tillsammans. Ett uttryck kan föra in något nytt, peka tillbaka på det som redan har nämnts eller lyfta fram en kontrast. Vi läser hela meningen, ser tillbaka på situationen och jämför med ett närliggande fall. På så sätt kan formen bli en väg till förståelse.</p></section><section class="oi-step s4"><span class="oi-num">4</span><h3>Pröva ett annat sammanhang</h3><p>Ta med dig exemplet till en ny situation. Vad kan vara oförändrat? Vad behöver sägas på ett annat sätt? Jämförelsen hjälper oss att se villkoren bakom språkvalet. Vi kan stanna upp vid ett litet ord och sedan gå tillbaka till helheten. Där visar sig också de frågor som en kort sammanfattning inte kan besvara på egen hand. Fördjupningen ger fler användningar och de avgränsningar som behövs.</p></section><section class="oi-step s5"><span class="oi-num">5</span><h3>Återvänd till en större bild</h3><p>Grammatikens delar står i relation till varandra. En artikel hör till en nominalfras, en form får sin funktion i en konstruktion och ett språkval behöver ett sammanhang. Vi växlar därför mellan detalj och helhet. Den större bilden gör de små dragen begripliga. Nästa exempel blir en möjlighet att pröva vad vi har sett och att formulera en ny fråga. Läsningen kan fortsätta åt flera håll, men varje steg börjar i något konkret som går att undersöka.</p></section><span class="oi-outer-folio left">' + n + '</span><span class="oi-outer-folio right">' + (n + 1) + '</span></div></article>';
  if (i === 2) return magazine(n) + magazine(n + 1, true);
  if (i === 3) return portal(n) + magazine(n + 1, true);
  if (i === 4) return page(annotationA, n) + page(annotationB, n + 1);
  if (i === 5) return page(textAnalysis, n) + page(annotationB, n + 1);
  return page(labels('Läsanvisning', 'Form och betydelse', 'Kort sagt') + '<div class="oi-thesis"><blockquote>Ett litet ord<br>kan förändra<br>hur vi ser på<br>en hel mening,<br>på vem som<br>talar och på<br>vad som redan<br>är känt.</blockquote></div>', n) + page(annotationB, n + 1);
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
  const currentBook = homeBooks.find(b => b.id === state.book) || homeBooks[2];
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

function renderFocusedTableDrawer() {
  const drawer = root.querySelector('#oi-table-focus-drawer');
  if (!drawer) return;
  if (!state.focusedTable) {
    drawer.hidden = true;
    drawer.innerHTML = '';
    return;
  }
  const { table, title } = state.focusedTable;
  const ths = table.headers.map(h => '<th>' + formatInlineMd(h) + '</th>').join('');
  const trs = table.rows.map(r => '<tr>' + r.map(c => '<td>' + formatInlineMd(c) + '</td>').join('') + '</tr>').join('');
  drawer.hidden = false;
  drawer.innerHTML = '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px">' +
    '<strong>Fokuserad tabellvy · ' + escapeHome(title) + ' (' + table.columnCount + ' kolumner × ' + table.rowCount + ' rader)</strong>' +
    '<button type="button" id="oi-close-table-modal" style="padding:4px 10px;border:1px solid #222">Stäng ✕</button></div>' +
    '<table class="oi-book-table"><thead><tr>' + ths + '</tr></thead><tbody>' + trs + '</tbody></table>';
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
    const bSpreads = editionSpreadsByBook[state.book] || editionSpreadsByBook.G03;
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
  root.querySelector('#oi-booktitle').textContent = titles[state.book] || titles.G03;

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
    const bSpreads = editionSpreadsByBook[state.book] || editionSpreadsByBook.G03;
    const sp = bSpreads[state.editionSpreadIndex] || bSpreads[0];
    root.querySelector('#oi-caption').textContent = sp.spreadId + ' · ' + sp.title + ' · Layout ' + sp.layoutId + (sp.pairedLayoutId ? '+' + sp.pairedLayoutId : '');
  } else {
    root.querySelector('#oi-caption').textContent = specs[state.index][1] + ' · ' + specs[state.index][0] + ' · Referens ' + (state.index + 1) + (state.index === 5 ? ' (samma grundlayout som referens 5)' : '');
  }

  const bSpreads = editionSpreadsByBook[state.book] || editionSpreadsByBook.G03;
  const maxIdx = state.mode === 'pilot' ? pilotSpreads.length - 1 : state.mode === 'edition' ? bSpreads.length - 1 : 6;
  const curIdx = state.mode === 'pilot' ? state.pilotIndex : state.mode === 'edition' ? state.editionSpreadIndex : state.index;
  root.querySelector('#oi-prev').disabled = curIdx === 0 && (!singles || state.side === 0);
  root.querySelector('#oi-next').disabled = curIdx === maxIdx && (!singles || state.side === 1);
  root.querySelector('#oi-folio').value = leftFolio + (singles ? state.side : 0);
  root.querySelector('#oi-prev').setAttribute('aria-label', singles ? 'Föregående sida' : 'Föregående uppslag');
  root.querySelector('#oi-next').setAttribute('aria-label', singles ? 'Nästa sida' : 'Nästa uppslag');

  root.querySelectorAll('[data-oi-index]').forEach(el => {
    if (state.mode === 'reference' && +el.dataset.oiIndex === state.index) el.setAttribute('aria-current', 'page');
    else el.removeAttribute('aria-current');
  });

  root.querySelectorAll('[data-pilot-article]').forEach(el => {
    const sp = pilotSpreads[state.pilotIndex];
    const match = state.mode === 'pilot' && sp && sp.articleId === el.dataset.pilotArticle && String(sp.articleSpreadIndex) === String(el.dataset.pilotSub);
    if (match) el.setAttribute('aria-current', 'true');
    else el.removeAttribute('aria-current');
  });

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
  const toolSummary = e.target.closest('[data-workshop-tool]');
  if (toolSummary) {
    homeState.question = (+toolSummary.dataset.workshopTool) % homeQuestions.length;
    homeState.answer = null;
    renderHomeQuestion();
  }
  const button = e.target.closest('button');
  if (!button) return;

  if (button.id === 'oi-close-table-modal') {
    state.focusedTable = null;
    renderFocusedTableDrawer();
    return;
  }
  if (button.dataset.expandTable) {
    const key = button.dataset.expandTable;
    if (key.startsWith('ED-')) {
      const artId = key.replace(/^ED-/, '').replace(/-T0$/, '');
      const art = articleById.get(artId);
      if (art && art.table) {
        state.focusedTable = { table: art.table, title: art.id + ' · ' + (art.sec4Title || art.title) };
      }
    } else {
      const sp = pilotSpreads[state.pilotIndex];
      if (sp && sp.blocks) {
        for (const b of sp.blocks) {
          if (b.tables) {
            b.tables.forEach((t, idx) => {
              if (b.blockId + '-T' + idx === key) {
                state.focusedTable = { table: t, title: sp.articleId + ' · ' + b.sectionTitle };
              }
            });
          }
        }
      }
    }
    renderFocusedTableDrawer();
    return;
  }
  if (button.dataset.toggleSv) {
    const k = button.dataset.toggleSv;
    state.showSwTranslation[k] = !state.showSwTranslation[k];
    render();
    return;
  }
  if (button.dataset.bookEx) {
    state.exerciseAnswers[button.dataset.bookEx] = button.dataset.bookOpt;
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
    state.microScale = Math.max(0.88, +(state.microScale - 0.06).toFixed(2));
    render();
    return;
  }
  if (button.id === 'oi-scale-up') {
    state.microScale = Math.min(1.28, +(state.microScale + 0.06).toFixed(2));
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
    const tocPanel = root.querySelector('#oi-toc');
    if (tocPanel && tocPanel.hidden) {
      tocPanel.hidden = false;
      root.querySelector('#oi-toggle').setAttribute('aria-expanded', 'true');
      root.querySelector('#oi-toggle').textContent = 'Innehåll ↑';
    }
    root.querySelector('#oi-notice').textContent = 'Delningslänk kopierad: ' + hash;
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
      const bSpreads = editionSpreadsByBook[state.book] || [];
      const edIdx = bSpreads.findIndex(s => s.articleId === artId && s.articleSpreadIndex === 1);
      if (edIdx >= 0) {
        state.mode = 'edition';
        state.editionSpreadIndex = edIdx;
        state.side = 0;
        state.focusedTable = null;
        render();
        root.querySelector('#oi-notice').textContent = 'Öppnade ' + art.id + ' (' + art.title + ') i volym ' + art.bookId + ', folio ' + String(art.startFolio).padStart(3, '0') + '–' + String(art.endFolio).padStart(3, '0') + '.';
        return;
      }
    }
    return;
  }
  if (button.dataset.oiView) {
    state.view = button.dataset.oiView;
    render();
    return;
  }
  if (button.dataset.oiOpen) {
    state.book = button.dataset.oiOpen;
    state.mode = 'edition';
    state.editionSpreadIndex = 2; // Startar på Del 1-portalen (L04+L03) i den valda volymen
    state.selectedArticleId = null;
    state.side = 0;
    state.focusedTable = null;
    state.view = 'reader';
    render();
    requestAnimationFrame(() => root.querySelector('#oi-reader').scrollIntoView({ block: 'start', behavior: 'instant' }));
    return;
  }
  if (button.dataset.oiIndex !== undefined) {
    state.mode = 'reference';
    state.selectedArticleId = null;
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
    const bSpreads = editionSpreadsByBook[state.book] || editionSpreadsByBook.G03;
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
    const bSpreads = editionSpreadsByBook[state.book] || editionSpreadsByBook.G03;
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
      root.querySelector('#oi-notice').textContent = 'Pilotutgåvan innehåller sidorna (folio) 024–107.';
      return;
    }
    const spreadIdx = Math.floor((value - 24) / 2);
    state.pilotIndex = spreadIdx;
    state.side = value % 2;
    state.focusedTable = null;
    render();
    root.querySelector('#oi-notice').textContent = 'Sida ' + String(value).padStart(3, '0') + ' är öppen (' + pilotSpreads[spreadIdx].title + ').';
    return;
  }
  const bSpreads = editionSpreadsByBook[state.book] || editionSpreadsByBook.G03;
  const maxPage = bSpreads.length * 2;
  if (!Number.isInteger(value) || value < 1 || value > maxPage) {
    root.querySelector('#oi-notice').textContent = 'Volym ' + state.book + ' innehåller sidorna (folio) 001–' + String(maxPage).padStart(3, '0') + '.';
    return;
  }
  const spreadIdx = Math.floor((value - 1) / 2);
  state.mode = 'edition';
  state.editionSpreadIndex = spreadIdx;
  state.side = (value - 1) % 2;
  state.focusedTable = null;
  render();
  root.querySelector('#oi-notice').textContent = 'Volym ' + state.book + ', sida ' + String(value).padStart(3, '0') + ' är öppen (' + bSpreads[spreadIdx].title + ').';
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

// Etapp D6: Kanoniska delningslänkar (bok + utgåva + folio + artikelankare), återupptagning (localStorage) & tangentbordsbläddring
function buildCanonicalHash() {
  if (state.view !== 'reader') return '#view=' + state.view;
  if (state.mode === 'pilot') {
    const sp = pilotSpreads[state.pilotIndex] || pilotSpreads[0];
    const folio = sp.folios[0] + state.side;
    return '#view=reader&mode=pilot&book=' + sp.bookId + '&edition=' + sp.editionId + '&folio=' + String(folio).padStart(3, '0') + '&article=' + sp.articleId + '&readMode=' + state.readMode;
  }
  if (state.mode === 'edition') {
    const bSpreads = editionSpreadsByBook[state.book] || editionSpreadsByBook.G03;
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
  if (params.get('view')) state.view = params.get('view');
  if (params.get('readMode')) state.readMode = params.get('readMode');
  if (params.get('book') && editionSpreadsByBook[params.get('book')]) {
    state.book = params.get('book');
  }
  if (params.get('article')) {
    const artId = params.get('article');
    const art = articleById.get(artId);
    if (art) {
      state.book = art.bookId;
      const bSpreads = editionSpreadsByBook[state.book] || [];
      const edIdx = bSpreads.findIndex(s => s.articleId === artId);
      if (edIdx >= 0) {
        state.view = 'reader';
        state.mode = 'edition';
        state.editionSpreadIndex = edIdx;
      }
    }
  }
  if (params.get('mode') === 'pilot' && params.get('folio')) {
    const f = Number(params.get('folio'));
    if (f >= 24 && f <= 107) {
      state.view = 'reader';
      state.mode = 'pilot';
      state.pilotIndex = Math.floor((f - 24) / 2);
      state.side = f % 2;
    }
  } else if (params.get('mode') === 'edition' && params.get('folio')) {
    const f = Number(params.get('folio'));
    const bSpreads = editionSpreadsByBook[state.book] || editionSpreadsByBook.G03;
    if (f >= 1 && f <= bSpreads.length * 2) {
      state.view = 'reader';
      state.mode = 'edition';
      state.editionSpreadIndex = Math.floor((f - 1) / 2);
      state.side = (f - 1) % 2;
    }
  }
  render();
  return true;
}

window.addEventListener('hashchange', () => applyHashState());

document.addEventListener('keydown', e => {
  if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) return;
  if (e.key === 'Escape') {
    if (state.focusedTable) {
      state.focusedTable = null;
      renderFocusedTableDrawer();
      return;
    }
    const tocPanel = root.querySelector('#oi-toc');
    if (tocPanel && !tocPanel.hidden) {
      tocPanel.hidden = true;
      root.querySelector('#oi-toggle').setAttribute('aria-expanded', 'false');
      root.querySelector('#oi-toggle').textContent = 'Innehåll ↓';
    }
    return;
  }
  if (state.view === 'reader') {
    if (e.key === 'ArrowLeft') {
      const prevBtn = root.querySelector('#oi-prev');
      if (prevBtn && !prevBtn.disabled) prevBtn.click();
    } else if (e.key === 'ArrowRight') {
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
saveReadingPosition();
})();
</script>
</div>
</body>
</html>
`;

fs.writeFileSync(path.join(SITE_DIR, "index.html"), html, "utf8");
console.log("✅ Byggde site/index.html (" + Buffer.byteLength(html, "utf8") + " bytes), site/data/catalog.json, site/data/pilot-manifest.json och site/data/edition-manifest.json!");
