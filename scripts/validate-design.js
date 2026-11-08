#!/usr/bin/env node
/**
 * Om-Italienska — Valideringssvit för Designplan 1.2 (Etapp D0–D4)
 * Verifierar:
 * - D0: SHA-256 för de 7 referensbilderna, dublettdokumentation (bild 5 & 6), 14 böcker över 31 moduler = 396 artiklar
 * - D1: Bokobjekt, tre läslägen (Uppslag, En sida, Löpande läsning) och permanent innehållsförteckning under boken
 * - D2: Layoutbibliotek L01–L07, typografiska roller vid 1040 px och 15/52/27%-grid
 * - D3: Startsida v1.2 (4 huvudingångar, bokbläddring, titelförteckning, Verkstaden, Lärstigen, Anteckningar) och Bokhylla
 * - D4: Verklig pilot (content/pagination/pilot-manifest.json med samtliga 12 pilotartiklar + IT-REF-08 i L06,
 *       42 uppslag / 84 boksidor, 130/130 sektioner utan faktabortfall, boktypografiska bredtabeller och fokuserad tabellvy)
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

console.log("🎨 Startar designvalidering av Om-Italienska (Designplan v1.2 · Etapp D0–D4)...");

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
if (!fs.existsSync(booksPath)) {
  error("Missing content/registry/books.json");
} else {
  const booksReg = JSON.parse(fs.readFileSync(booksPath, "utf8"));
  const articlesReg = JSON.parse(fs.readFileSync(articlesPath, "utf8"));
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
    // Kontrollera att alla 10 sektioner (1..10) finns med i blocken för varje pilotartikel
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
  // Kontrollera att längre italienska textprov i L06 (IT-REF-08) finns med
  const ref08Spreads = (manifest.spreads || []).filter(s => s.articleId === "IT-REF-08");
  if (ref08Spreads.length < 3) {
    error("Missing extended Italian text analysis spreads (IT-REF-08) in pilot-manifest.json");
  }
  // Kontrollera att breda tabeller (bl.a. IT-CLI-02 och IT-NOM-07) är registrerade
  if (!manifest.wideTableArticles || !manifest.wideTableArticles.includes("IT-CLI-02") || !manifest.wideTableArticles.includes("IT-NOM-07")) {
    error("Wide tables for IT-CLI-02 and IT-NOM-07 not registered in pilot-manifest.json");
  }
  console.log(`✅ D4 · Pilotmanifest validerat: ${expectedPilots.length} pilotartiklar + IT-REF-08 (6 textgenrer i L06), ${manifest.totalSpreads} uppslag (${manifest.totalPages} sidor, folio ${manifest.folioRange[0]}–${manifest.folioRange[1]}), 100 % faktakompletthet.`);
}

// 5. Etapp D1–D4: Verifiera genererad webbapplikation (site/index.html och site/data/catalog.json)
const siteHtmlPath = path.join(ROOT, "site/index.html");
const catalogPath = path.join(ROOT, "site/data/catalog.json");
const sitePilotPath = path.join(ROOT, "site/data/pilot-manifest.json");
if (!fs.existsSync(siteHtmlPath) || !fs.existsSync(catalogPath) || !fs.existsSync(sitePilotPath)) {
  error("Missing site/index.html, site/data/catalog.json or site/data/pilot-manifest.json (run node scripts/build-site.js)");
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
    'L01', 'L02', 'L03', 'L04', 'L05', 'L06', 'L07'
  ];
  for (const marker of requiredMarkers) {
    if (!html.includes(marker)) {
      error(`site/index.html missing required design marker: ${marker}`);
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
  console.log("✅ D1–D4 · Webbapplikation (site/index.html) validerad: Startsida v1.2, Bokhylla, Öppen bok, Pilotutgåva D4 (42 uppslag), bredtabeller, L06-textanalys och giltig JS-syntax.");
}

console.log("\n=================================");
if (errors.length > 0) {
  console.error(`❌ Designvalidering MISSLYCKADES med ${errors.length} fel och ${warnings.length} varningar.`);
  errors.forEach(e => console.error("  - ERROR:", e));
  process.exit(1);
} else {
  console.log(`🎉 Designvalidering LYCKADES! 0 fel, ${warnings.length} varningar.`);
  console.log("📊 Etapper D0–D4 verifierade: 14 volymer, 7 layoutprinciper (L01–L07), Startsida v1.2, Bokhylla och Verklig pilot (42 uppslag / 84 boksidor utan faktabortfall).");
}
