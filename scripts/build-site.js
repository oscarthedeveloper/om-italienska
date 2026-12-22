#!/usr/bin/env node
// Bygger det statiska artikelarkivet från den kanoniska innehållsmodellen.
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
fs.cpSync(path.join(ROOT, 'src', 'assets'), path.join(SITE_DIR, 'assets'), {recursive:true});

// 1. Läs kanoniskt dokumentträd och register
const docTree = JSON.parse(fs.readFileSync(path.join(CANONICAL_DIR, "document-tree.json"), "utf8"));
const booksReg = JSON.parse(fs.readFileSync(path.join(CONTENT_DIR, "registry", "books.json"), "utf8"));
const layoutsReg = JSON.parse(fs.readFileSync(path.join(CONTENT_DIR, "registry", "layouts.json"), "utf8"));
const typographyReg = JSON.parse(fs.readFileSync(path.join(CONTENT_DIR, "registry", "typography.json"), "utf8"));
const pilotManifest = JSON.parse(fs.readFileSync(path.join(CONTENT_DIR, "pagination", "pilot-manifest.json"), "utf8"));
const editionManifest = JSON.parse(fs.readFileSync(path.join(CONTENT_DIR, "pagination", "edition-manifest.json"), "utf8"));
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

// 2. Läs tidigare foliointervall för inkommande länkar.
const compactEditionSpreadsByBook = {};
for (const bId of Object.keys(canonicalBooksMap)) {
  const bmPath = path.join(ROOT, "content", "pagination", "books", `${bId}.json`);
  const bm = fs.existsSync(bmPath) ? JSON.parse(fs.readFileSync(bmPath, "utf8")) : null;

  compactEditionSpreadsByBook[bId] = (bm?.spreads || []).map(({ articleId, folios }) => ({ articleId, folios }));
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


const designDir = path.join(ROOT, "src", "design");
const css = fs.readFileSync(path.join(designDir, "italo.css"), "utf8");
const reader = fs.readFileSync(path.join(designDir, "italo-reader.js"), "utf8");
const learningPath = fs.readFileSync(path.join(designDir, "italo-path.js"), "utf8");
const workshop = fs.readFileSync(path.join(designDir, "italo-workshop.js"), "utf8");
const workshopData = require("../src/workshop");
const app = fs.readFileSync(path.join(designDir, "italo-app.js"), "utf8");
const quickQuestions = fs.readFileSync(path.join(designDir, "italo-quick-questions.js"), "utf8");
const exerciseCount = catalogArticles.reduce((sum, article) => sum + article.exerciseCount, 0);
const legacyPilotFolios = pilotManifest.spreads.map(({ articleId, folios }) => ({ articleId, folios }));
const inlineData = value => JSON.stringify(value).replace(/</g, "\\u003c");

const math = require('./formler.cjs')(docTree.articles);
fs.writeFileSync(path.join(DATA_DIR, 'formler.js'), 'window.OI_MATH = ' + inlineData(math) + ';\n');
const favicon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <circle cx="32" cy="32" r="31" fill="#19231e" stroke="#e9e7da" stroke-width="2"/>
  <g fill="none" stroke="#e9e7da" stroke-width="1.5" opacity=".48">
    <ellipse cx="32" cy="32" rx="17" ry="30"/>
    <path d="M2 32h60M7 15Q32 24 57 15M7 49Q32 40 57 49"/>
  </g>
  <path fill="#ffc34c" d="M11 18l6-5 5 1 7-5 10 3-2 6-5 1 1 5 7 8 6 1-1 3 10 7-2 3-8-5-3 3 4 4-6 7-3-2 3-6-5-6-7-5-6-11-4-1-5 3zM24 49l12-1-2 9-11-6zM12 35l6-3 1 11-6 2z"/>
</svg>`;
fs.writeFileSync(path.join(SITE_DIR, 'favicon.svg'), favicon);

const html = `<!DOCTYPE html>
<html lang="sv">
<head>
<meta charset="utf-8">
<link rel="icon" type="image/svg+xml" sizes="any" href="favicon.svg">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Om Italienska · Referensgrammatik</title>
<style>${css}
${fs.readFileSync(path.join(designDir,'pilot.css'),'utf8')}
${fs.readFileSync(path.join(designDir ,'studier.css'),'utf8')}
${fs.readFileSync(path.join(designDir,'rorelse.css'),'utf8')}${fs.readFileSync(path.join(designDir,'atlas.css'),'utf8')}</style>
</head>
<body>
<div class="site-shell" id="italo-app">
  <a class="skip-link" href="#italo-main">Hoppa till innehållet</a>
${require('./navigation.cjs')(booksReg.books.length,catalogArticles.length)}
  <main id="italo-main" tabindex="-1">
    <section id="italo-home">
<div class="atlas">
<canvas aria-hidden="true"></canvas>
<div class="headline"><h1 tabindex="-1">Om det italienska<br>språket</h1>
<p>En svensk referensgrammatik över italienskan. Utforska språkets ljud, ordformer och meningsbyggnad, från dess historia till dagens språkbruk.</p></div>
<a class="italia" href="#view=reader&article=IT-VAR-01" aria-label="Italien – språk och bruk" title="Språk och bruk"></a>
<div class="phrases"><div class="steps"></div><a id="phrase" href="#view=reader&article=IT-SVE-01"><b>Ordföljd</b><span lang="it">Domani andiamo a Roma.</span><em>I morgon åker vi till Rom.</em></a></div>
<div class="base"><button data-down>Utforska verket ↓</button></div>
</div>
<div class="register"><h2 tabindex="-1">Om verket</h2><p>Om Italienska samlar ${catalogArticles.length} artiklar i ${booksReg.books.length} volymer. Slå upp en fråga i grammatiken eller följ lärstigen från avsnitt till avsnitt.</p>
<a href="#view=reader&article=IT-MET-01"><span>Språk och bruk ↗</span></a><a href="#view=shelf"><span>Grammatiken ↗</span></a><a href="#view=path"><span>Lärstigen ↗</span></a><a href="#view=exercises"><span>Övningar ↗</span></a><a href="#view=reader&article=IT-SVE-01&section=IT-SVE-01-S04"><span>Svenska fallgropar ↗</span></a><a href="#view=reader&article=IT-REF-08"><span>Texter och analys ↗</span></a><a href="#view=reader&article=IT-CLI-02"><span>Klitikernas kombinationsmatris ↗</span></a>
</div>
      </section>
    <div id="italo-view" hidden></div>
  </main>
  ${require('./footer.cjs')(booksReg.books)}
  <div id="route-status" role="status"></div>
  <dialog id="italo-table-dialog" aria-labelledby="italo-table-title">
    <header><h2 id="italo-table-title">Tabell</h2><form method="dialog"><button autofocus type="submit">Stäng</button></form></header>
    <div class="table-scroll" id="italo-table-content" tabindex="0" role="region" aria-label="Tabellinnehåll"></div>
  </dialog>
</div>
<script>
(() => {
let formulaMap;
const books = ${inlineData(booksReg.books)};
const catalogArticles = ${inlineData(catalogArticles)};
const legacyPilotFolios = ${inlineData(legacyPilotFolios)};
const workshopData = ${inlineData(workshopData)};
${quickQuestions}
${fs.readFileSync(path.join(designDir,'lasstod.js'),'utf8')}
${reader}
${learningPath}
${workshop}
${fs.readFileSync(path.join(designDir,'rorelse.js'),'utf8')}
${app}
const coast=${fs.readFileSync(path.join(designDir,'map.json'),'utf8')};
${fs.readFileSync(path.join(designDir,'atlas.js'),'utf8')}
})();
</script>
</body>
</html>
`;
fs.writeFileSync(path.join(SITE_DIR, "index.html"), html, "utf8");
console.log("Byggde Om Italienska med " + catalogArticles.length + " artiklar och " + exerciseCount + " övningar.");
