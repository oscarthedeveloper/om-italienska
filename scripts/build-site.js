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
// Webbens läsutgåva. Bokmanuset och de fullständiga MDX-kapitlen finns kvar.
const lessons = require('../content/lessons.json');
const simplerTitles = {
  'IT-MET-10-S04':'Följ ett samtal',
  'IT-MET-10-S06':'Det kända och det nya i meningen',
  'IT-MET-10-S07':'Här kan du läsa vidare',
  'IT-NOM-02-S04':'Ord för kvinnor och män',
  'IT-NOM-06-S04':'Så böjs ord på -co och -go',
  'IT-NOM-07-S05':'När ett ord har två pluralformer',
  'IT-ART-01-S05':'När väljer du lo och gli?',
  'IT-ART-03-S04':'Preposition och artikel i en tabell',
  'IT-ART-04-S04':'Alla former från del till delle',
  'IT-ART-05-S05':'När kommer artikeln tillbaka?',
  'IT-ART-06-S05':'När du har någon särskild i åtanke',
  'IT-ART-08-S04':'Artikel med släktskapsord',
  'IT-ART-12-S04':'Svenska och italienska sida vid sida',
  'IT-CLI-04-S04':'Vilka verb låter dig flytta pronomenet?',
  'IT-TAM-09-S05':'Samma verb med olika betydelser',
  'IT-TAM-18-S04':'Tidsformerna i en tabell',
  'IT-MOD-07-S04':'Vilket verb står före che?',
  'IT-VAL-10-S04':'Vem får vem att göra något?'
};
function webHeading(section, fallback) {
  if (simplerTitles[section.sectionId]) return simplerTitles[section.sectionId];
  if (/^Ortografisk och fonologisk/.test(fallback)) return 'Stavning och uttal';
  if (/^Fördjupning: syntaktiska/.test(fallback)) return 'Fler sätt att använda formen';
  if (/paradigm|matris|morfologiska inventariet/i.test(fallback)) return 'Former och exempel';
  return fallback;
}

function editLesson(article) {
  const lesson = lessons[article.articleId];
  if (!lesson) throw new Error('Missing lesson: ' + article.articleId);
  article.title = article.h1Title = lesson.title;
  article.editorialSummary.requiredCoverage = lesson.example;

  const first = article.sections[0];
  const html = [lesson.rule, lesson.more].filter(Boolean).map(text => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;')
    .replace(/\*([^*]+)\*/g, '<em>$1</em>')).join('</p><p>');
  const opening = {
    articleId: article.articleId, sectionId: first.sectionId,
    blockId: first.sectionId + '-P01', type: 'paragraph', language: 'sv+it',
    originKind: 'authored', markdown: [lesson.rule, lesson.more].filter(Boolean).join("\n\n"), text: [lesson.rule, lesson.more].filter(Boolean).join(" ").replaceAll('*', ''),
    html: '<p>' + html + '</p>'
  };
  const sections = [];
  const add = (source, title, blocks = source.blocks) => {
    if (!blocks.length) return;
    sections.push({...source, title: webHeading(source, title), blocks, sectionNumber: sections.length + 1,
      tableCount: blocks.filter(b => b.type === 'table').length, blockCount: blocks.length});
  };
  const tables = section => section.blocks.filter(b => b.type === 'table');
  add(first, 'Så fungerar det', [opening, ...tables(first)]);
  const exercises = [];
  for (const part of article.sections.slice(1)) {
    const n = part.sectionNumber;
    // Textprov och uppslagslistor är själva innehållet i de här artiklarna.
    const id = article.articleId;
    if (id === 'IT-HIS-10' && n >= 3 && n <= 6) {
      add(part, ['Dante', 'Boccaccio', 'Machiavelli', 'Leopardi'][n - 3]);
    } else if (article.moduleId === 'REF' && n === 2) {
      add(part, ['Verbformer', 'Verb och prepositioner', 'Pronomen i kortform',
        'Vanliga konstruktioner', 'Ordlista', 'Språkfrågor i bokstavsordning',
        'Sex guider', 'Texter med svenska översättningar', 'Frågor som diskuteras',
        'Källor och granskning'][Number(id.slice(-2)) - 1]);
    } else if ((n === 4 || n === 5) && ['G08','G09','G10','G11','V01'].includes(article.bookId)
               && !(id === 'IT-SVE-01' && n === 4)) {
      // Spara tabellerna men hoppa över teoretiska syntaxträd och forskningshistorik.
      add(part, n === 4 ? 'Mönster i en tabell' : 'Fler fall', tables(part));
    } else if (n === 4 && part.title === 'Formellt mönster') {
      add(part, article.moduleId === 'REF' ? 'Slå upp och jämför' : 'Mönster och exempel');
    } else if (n === 6 && ['SYN','AGR','SUB','REL','HYP'].includes(article.moduleId)) {
      add(part, 'Jämför exemplen');
    } else if (n === 8 && /svensk/i.test(part.title)) {
      add(part, 'Jämför med svenska');
    } else if (/övningar|diagnostisk träning/i.test(part.title)) {
      exercises.push(part);
    } else if (/fallgrop|vanliga fel|felanalys/i.test(part.title)) {
      add(part, n === 6 ? 'Jämför uttrycken' : 'Vanliga misstag');
    } else if (n === 4 && tables(part).length && /^Morfologiska och syntaktiska|^Formellt mönster/.test(part.title)) {
      add(part, 'Översikt med exempel', part.blocks.filter((b, i) => b.type === 'table' || b.type === 'heading' && part.blocks[i + 1]?.type === 'table'));
    } else if (n === 4 || (n === 5 && !/historisk|diakron/i.test(part.title))) {
      const title = part.title.replace(/\*/g, '')
        .replace(/^Morfologiska och syntaktiska (varianter|mönster).*$/, 'Former och användning')
        .replace(/^Grammatiska kontraster och minimala par$/, 'Jämför meningarna')
        .replace(/^Den kompletta paradigm-matrisen$/, 'Alla former i en tabell');
      add(part, title);
    } else if (tables(part).length) {
      add(part, n === 6 ? 'Jämför uttrycken' : n === 9 ? 'Kort sammanfattning' : 'Översikt', tables(part));
    }
  }
  for (const part of exercises) add(part, 'Prova själv');
  article.sections = sections;
  article.sectionCount = sections.length;
  article.blockCount = sections.reduce((sum, s) => sum + s.blockCount, 0);
}

const canonicalBooksMap = {};
for (const b of booksReg.books) {
  const srcBookPath = path.join(CANONICAL_BOOKS_DIR, `${b.id}.json`);
  const dstBookJsonPath = path.join(SITE_BOOKS_DIR, `${b.id}.json`);
  const dstBookJsPath = path.join(SITE_BOOKS_DIR, `${b.id}.js`);

  const bookData = JSON.parse(fs.readFileSync(srcBookPath, "utf8"));
  bookData.articles.forEach(editLesson);
  for (const key of ['blockCount', 'sectionCount']) {
    bookData[key] = bookData.articles.reduce((sum, a) => sum + a[key], 0);
  }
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
const catalogArticles = docTree.articles.map((original) => {
  const art = canonicalBooksMap[original.bookId].articles.find(a => a.articleId === original.articleId);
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
  totalSections: catalogArticles.reduce((sum, a) => sum + a.sectionCount, 0),
  totalBlocks: catalogArticles.reduce((sum, a) => sum + a.blockCount, 0),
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
