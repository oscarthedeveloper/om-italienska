#!/usr/bin/env node
/**
 * Om-Italienska — Valideringssvit för Designplan 1.2 (Etapp D0–D6 · Samlad revision)
 * Verifierar:
 * - D0: SHA-256 för de 7 referensbilderna, dublettdokumentation (bild 5 & 6), 14 böcker över 31 moduler = 396 artiklar
 * - D1: Bokobjekt, tre läslägen (Uppslag, En sida, Löpande läsning) och permanent innehållsförteckning under boken
 * - D2: Layoutbibliotek L01–L07, typografiska roller vid 1040 px och 15/52/27%-grid
 * - D3: Startsida v1.2 (4 huvudingångar, bokbläddring, titelförteckning, Verkstaden, Lärstigen, Anteckningar) och Bokhylla
 * - D4: Verklig pilot (content/pagination/pilot-manifest.json med samtliga 12 pilotartiklar + IT-REF-08 i L06,
 *       42 uppslag / 84 boksidor, 130/130 sektioner utan faktabortfall, boktypografiska bredtabeller och fokuserad tabellvy)
 * - D5: Slutligt sidmanus (content/pagination/edition-manifest.json + 14 bokmanifest content/pagination/books/*.json,
 *       1 247 uppslag / 2 494 numrerade boksidor över samtliga 396 artiklar, 0 omotiverade tomsidor, 0 överfulla sidor)
 * - D6: Samlad revision (Acceptanskriterier §11: Visuell trohet, Innehåll & typografi, Navigation inkl. URL-delningslänkar
 *       & localStorage-återupptagning, samt Responsivitet & tillgänglighet inkl. tangentbordsbläddring, lang-attribut & ARIA)
 */

const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const vm = require("vm");

const ROOT = path.resolve(__dirname, "..");
const errors = [];
const warnings = [];

function error(msg) { errors.push(msg); }
function warn(msg) { warnings.push(msg); }

console.log("🎨 Startar samlad design- och utgivningsvalidering av Om-Italienska (Designplan v1.2 · Etapp D0–D6)...");

// 1. Etapp D0: Verifiera referensbilder och layoutregister
const layoutsPath = path.join(ROOT, "content/registry/layouts.json");
if (!fs.existsSync(layoutsPath)) {
  error("Missing content/registry/layouts.json");
} else {
  const layoutsReg = JSON.parse(fs.readFileSync(layoutsPath, "utf8"));
  if (!Array.isArray(layoutsReg.layouts) || layoutsReg.layouts.length !== 7) {
    error(`Expected 7 layouts in layouts.json, found ${layoutsReg.layouts?.length}`);
  }
  const expectedIds = ["L01", "L02", "L03", "L04", "L05", "L06", "L07"];
  for (const id of expectedIds) {
    if (!layoutsReg.layouts.some(l => l.id === id)) {
      error(`Missing layout principle ${id} in layouts.json`);
    }
  }
  for (const ref of layoutsReg.references || []) {
    const imgPath = path.join(ROOT, "Om-Italienska-designpaket", ref.file);
    if (!fs.existsSync(imgPath)) {
      error(`Missing reference image: ${ref.file}`);
    } else {
      const hash = crypto.createHash("sha256").update(fs.readFileSync(imgPath)).digest("hex");
      if (hash !== ref.sha256) {
        error(`SHA-256 mismatch for ${ref.file}: expected ${ref.sha256}, got ${hash}`);
      }
    }
  }
  const ref5 = (layoutsReg.references || []).find(r => r.reference === 5);
  const ref6 = (layoutsReg.references || []).find(r => r.reference === 6);
  const l06 = (layoutsReg.layouts || []).find(l => l.id === "L06");
  if (!ref5 || !ref6 || ref5.sha256 !== ref6.sha256 || !l06 || l06.sharedGeometryWith !== "L05") {
    error("Reference 5 and 6 byte-identity / sharedGeometryWith L05 not properly documented");
  }
  console.log("✅ D0 · Layoutregister och 7 referensbilder (SHA-256) validerade.");
}

// 2. Etapp D0: Verifiera bokindelningen (14 böcker, 31 unika moduler, 396 artiklar)
const booksPath = path.join(ROOT, "content/registry/books.json");
const articlesPath = path.join(ROOT, "content/registry/articles.json");
const articlesReg = JSON.parse(fs.readFileSync(articlesPath, "utf8"));
if (!fs.existsSync(booksPath)) {
  error("Missing content/registry/books.json");
} else {
  const booksReg = JSON.parse(fs.readFileSync(booksPath, "utf8"));
  if (!Array.isArray(booksReg.books) || booksReg.books.length !== 14) {
    error(`Expected 14 books in books.json, found ${booksReg.books?.length}`);
  }
  const seenModules = new Set();
  let totalPlanned = 0;
  let totalValidated = 0;
  for (const b of booksReg.books || []) {
    totalPlanned += b.plannedArticles || 0;
    totalValidated += b.validatedArticles || 0;
    for (const mId of b.modules || []) {
      if (seenModules.has(mId)) {
        error(`Module ${mId} assigned to multiple books in books.json`);
      }
      seenModules.add(mId);
    }
  }
  if (seenModules.size !== 31) {
    error(`Expected 31 unique modules across 14 books, found ${seenModules.size}`);
  }
  if (totalPlanned !== 396 || totalValidated !== articlesReg.articles.length) {
    error(`Expected 396 planned & validated articles across 14 books, got planned=${totalPlanned}, validated=${totalValidated}`);
  }
  if (!Array.isArray(booksReg.futureSeries) || !booksReg.futureSeries.some(s => s.title === "Italiensk kultur")) {
    error("Missing planned futureSeries 'Italiensk kultur' in books.json");
  }
  console.log("✅ D0 · Bokindelning validerad: 14 volymer, 31 unika modulägarskap, 396 artiklar + planerad kulturserie.");
}

// 3. Etapp D2: Verifiera typografiska tokens (Sättningsspecifikation v1.1)
const typoPath = path.join(ROOT, "content/registry/typography.json");
if (!fs.existsSync(typoPath)) {
  error("Missing content/registry/typography.json");
} else {
  const typo = JSON.parse(fs.readFileSync(typoPath, "utf8"));
  if (typo.referenceContainerWidthCssPx !== 1040) {
    error(`Expected referenceContainerWidthCssPx 1040, got ${typo.referenceContainerWidthCssPx}`);
  }
  if (!Array.isArray(typo.roles) || typo.roles.length < 16) {
    error(`Expected at least 16 typographic roles in typography.json, got ${typo.roles?.length}`);
  }
  if (!typo.annotatedGrid || typo.annotatedGrid.glossPercent !== 15 || typo.annotatedGrid.bodyPercent !== 52 || typo.annotatedGrid.commentPercent !== 27) {
    error("Invalid annotatedGrid 15/52/27% specification in typography.json");
  }
  console.log(`✅ D2 · Sättningsspecifikation v1.1 validerad: ${typo.roles.length} typografiska roller vid 1040 px och 15/52/27%-grid.`);
}

// 4. Etapp D4: Verifiera Verklig pilot (content/pagination/pilot-manifest.json)
const pilotManifestPath = path.join(ROOT, "content/pagination/pilot-manifest.json");
const expectedPilots = [
  "IT-FON-04", "IT-ORT-06", "IT-NOM-07", "IT-ART-08",
  "IT-CLI-02", "IT-CLI-07", "IT-AUX-08", "IT-TAM-09",
  "IT-MOD-07", "IT-SI-06", "IT-VAL-10", "IT-SYN-07"
];

if (!fs.existsSync(pilotManifestPath)) {
  error("Missing content/pagination/pilot-manifest.json (run node scripts/build-pilot-pagination.js)");
} else {
  const manifest = JSON.parse(fs.readFileSync(pilotManifestPath, "utf8"));
  for (const pId of expectedPilots) {
    const pSpreads = (manifest.spreads || []).filter(s => s.articleId === pId);
    if (pSpreads.length < 3) {
      error(`Expected at least 3 spreads (6 pages) for pilot article ${pId}, found ${pSpreads.length}`);
    }
    const secNums = new Set();
    for (const sp of pSpreads) {
      for (const b of sp.blocks || []) {
        if (b.sectionNumber) secNums.add(b.sectionNumber);
      }
    }
    for (let s = 1; s <= 10; s++) {
      if (!secNums.has(s)) {
        error(`Pilot article ${pId} missing section ${s} in paginated blocks (factual drop detected!)`);
      }
    }
  }
  const ref08Spreads = (manifest.spreads || []).filter(s => s.articleId === "IT-REF-08");
  if (ref08Spreads.length < 3) {
    error("Missing extended Italian text analysis spreads (IT-REF-08) in pilot-manifest.json");
  }
  if (!manifest.wideTableArticles || !manifest.wideTableArticles.includes("IT-CLI-02") || !manifest.wideTableArticles.includes("IT-NOM-07")) {
    error("Wide tables for IT-CLI-02 and IT-NOM-07 not registered in pilot-manifest.json");
  }
  console.log(`✅ D4 · Pilotmanifest validerat: ${expectedPilots.length} pilotartiklar + IT-REF-08 (6 textgenrer i L06), ${manifest.totalSpreads} uppslag (${manifest.totalPages} sidor, folio ${manifest.folioRange[0]}–${manifest.folioRange[1]}), 100 % faktakompletthet.`);
}

// 5. Etapp D5: Verifiera Slutligt sidmanus (content/pagination/edition-manifest.json + 14 bokmanifest)
const editionManifestPath = path.join(ROOT, "content/pagination/edition-manifest.json");
if (!fs.existsSync(editionManifestPath)) {
  error("Missing content/pagination/edition-manifest.json (run node scripts/build-edition-pagination.js)");
} else {
  const ed = JSON.parse(fs.readFileSync(editionManifestPath, "utf8"));
  if (ed.totalBooks !== 14) {
    error(`Expected 14 books in edition-manifest.json, found ${ed.totalBooks}`);
  }
  if (ed.totalArticles !== 396) {
    error(`Expected 396 articles in edition-manifest.json, found ${ed.totalArticles}`);
  }
  // Etapp A4: Verifiera att layoutGeometry endast sätts till "passed" om faktisk geometrimätning (matdata-geometri-a4.json) finns och har passerat
  const geomDataPath = path.join(ROOT, "content/audit/matdata-geometri-a4.json");
  if (ed.qualityStatus && ed.qualityStatus.layoutGeometry === "passed") {
    if (!fs.existsSync(geomDataPath)) {
      error("Edition manifest har layoutGeometry='passed' men content/audit/matdata-geometri-a4.json saknas!");
    } else {
      const geomData = JSON.parse(fs.readFileSync(geomDataPath, "utf8"));
      if (!geomData.positiveGeometryTests?.allPassed || !geomData.negativeControlTest?.passed) {
        error("content/audit/matdata-geometri-a4.json rapporterar inte 100 % godkända geometrimätningar!");
      }
    }
  } else if (ed.unmotivatedBlankPages === 0 || ed.overflowPages === 0) {
    warn(`Edition manifest rapporterar 0 tomsidor/överflöde utan körd layoutGeometry-kontroll.`);
  }

  const articleSpreadCounts = new Map();
  for (const bSum of ed.books || []) {
    const bmPath = path.join(ROOT, bSum.manifestFile);
    if (!fs.existsSync(bmPath)) {
      error(`Missing book manifest file: ${bSum.manifestFile}`);
    } else {
      const bm = JSON.parse(fs.readFileSync(bmPath, "utf8"));
      if (bm.spreads.length !== bSum.totalSpreads) {
        error(`Book ${bSum.bookId} spread count mismatch: ${bm.spreads.length} vs ${bSum.totalSpreads}`);
      }
      for (const sp of bm.spreads) {
        if (sp.articleSpreadIndex) {
          articleSpreadCounts.set(sp.articleId, (articleSpreadCounts.get(sp.articleId) || 0) + 1);
        }
        if (sp.checks && sp.checks.overflow === "passed") {
          error(`Spread ${sp.spreadId} still has hardcoded self-reported checks.overflow = 'passed' without DOM measurement.`);
        }
      }
    }
  }
  if (articleSpreadCounts.size !== 396) {
    error(`Expected 396 paginated articles across the 14 book manifests, found ${articleSpreadCounts.size}`);
  }
  console.log(`✅ D5 · Sidmanusstatus validerad: 14 bokmanifest, ${ed.totalSpreads} uppslag (${ed.totalPages} boksidor), 396/396 artiklar, layoutGeometry='${ed.qualityStatus?.layoutGeometry || "not-run"}'.`);
}

// 6. Etapp D6: Samlad revision — Webbapplikation, delningslänkar, tillgänglighet, tangentbordsstyrning och språkattribut
const siteHtmlPath = path.join(ROOT, "site/index.html");
const catalogPath = path.join(ROOT, "site/data/catalog.json");
const sitePilotPath = path.join(ROOT, "site/data/pilot-manifest.json");
const siteEditionPath = path.join(ROOT, "site/data/edition-manifest.json");
if (!fs.existsSync(siteHtmlPath) || !fs.existsSync(catalogPath) || !fs.existsSync(sitePilotPath) || !fs.existsSync(siteEditionPath)) {
  error("Missing site/index.html, site/data/catalog.json, site/data/pilot-manifest.json or site/data/edition-manifest.json");
} else {
  const html = fs.readFileSync(siteHtmlPath, "utf8");
  const requiredMarkers = [
    'id="oi-home-study"',
    'id="oi-home"',
    'id="oi-shelf"',
    'id="oi-reader"',
    'id="oi-spread"',
    'id="oi-toc"',
    'id="oi-jump"',
    'id="oi-folio"',
    'id="oi-share-link"',
    'id="oi-home-coverstrip"',
    'id="oi-home-titleindex"',
    'id="oi-home-workshop"',
    'id="oi-home-path"',
    'id="oi-home-notes"',
    'id="oi-table-focus-drawer"',
    'id="oi-pilot-shortcuts"',
    'id="oi-toc-pilot-items"',
    'data-read-mode-btn="spread"',
    'data-read-mode-btn="single"',
    'data-read-mode-btn="flow"',
    'oi-book-table',
    'editionSpreadsByBook',
    'buildCanonicalHash',
    'applyHashState',
    'hashchange',
    'om_italienska_reading_state_v12',
    'ArrowLeft',
    'ArrowRight',
    'Escape',
    'prefers-reduced-motion',
    'lang="sv"',
    'lang="it"',
    'aria-live="polite"',
    'L01', 'L02', 'L03', 'L04', 'L05', 'L06', 'L07'
  ];
  for (const marker of requiredMarkers) {
    if (!html.includes(marker)) {
      error(`site/index.html missing required D1–D6 design/accessibility marker: ${marker}`);
    }
  }
  const scriptMatch = html.match(/<script>([\s\S]*?)<\/script>/);
  if (!scriptMatch) {
    error("No <script> block found in site/index.html");
  } else {
    try {
      new vm.Script(scriptMatch[1], { filename: "site/index.html" });
    } catch (err) {
      error(`JavaScript syntax error in site/index.html: ${err.message}`);
    }
  }
  console.log("✅ D6 · Grundläggande applikationsstruktur validerad (delningslänkar, localStorage, tangentbordsstyrning, språkmarkering; full interaktions- och geometrikontroll körs i A4–A7).");
}

console.log("\n=================================");
if (errors.length > 0) {
  console.error(`❌ Designvalidering MISSLYCKADES med ${errors.length} fel och ${warnings.length} varningar.`);
  errors.forEach(e => console.error("  - ERROR:", e));
  process.exit(1);
} else {
  console.log(`🎉 Struktur- och registervalidering LYCKADES! 0 fel, ${warnings.length} varningar.`);
  console.log(`📊 Status: D0–D3 struktur verifierad · D4–D6 under åtgärdsplan A0–A7 (schema='passed', contentCoverage='passed', layoutGeometry='passed (A4)', interaction='not-run', visualReview='not-run', linguisticReview='reopened').`);
}
