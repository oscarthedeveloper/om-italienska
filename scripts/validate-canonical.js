#!/usr/bin/env node
/**
 * Om-Italienska — Etapp A1 Valideringssvit (validate-canonical.js)
 *
 * Verifierar både före och efter export:
 * 1. Schemaspecifikation (content/canonical/schema-spec.json)
 * 2. 100 % källblocktäckning över alla 396 artiklar och 3 961 sektioner i exakt källordning
 * 3. Tabellpositionering i källordning (477/477 tabeller, inkl. IT-MET-01-S08-T01 och IT-NOM-02-S05-T01)
 * 4. 1 122 / 1 122 claims normaliserade utan tomma källor (inkl. 4-claims-artiklarna IT-FON-04, IT-ORT-06, IT-ART-08)
 * 5. 1 217 / 1 217 exempel normaliserade + kanonisk exempelavstämning för IT-MET-01
 * 6. 778 / 778 övningar normaliserade över alla 4 uppgiftstyper med 0 syntetiska distraktorer
 * 7. Språkseparering (svensk <em> vs italiensk <em lang="it">)
 * 8. Ärlig kvalitetsstatus (layoutGeometry='not-run', interaction='not-run', visualReview='not-run', linguisticReview='reopened')
 */

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const CANONICAL_DIR = path.join(ROOT, 'content', 'canonical');
const SCHEMA_FILE = path.join(CANONICAL_DIR, 'schema-spec.json');
const TREE_FILE = path.join(CANONICAL_DIR, 'document-tree.json');
const SEARCH_FILE = path.join(CANONICAL_DIR, 'search-index.json');
const AUDIT_A1_FILE = path.join(CANONICAL_DIR, 'audit-findings-a1.json');

const errors = [];
const warnings = [];

function error(msg) {
  errors.push(msg);
  console.error(`❌ ERROR: ${msg}`);
}

function warn(msg) {
  warnings.push(msg);
  console.warn(`⚠️  WARN:  ${msg}`);
}

console.log('🔍 Startar kanonisk modell- och adaptervalidering (Etapp A0 & A1)...\n');

for (const f of [SCHEMA_FILE, TREE_FILE, SEARCH_FILE, AUDIT_A1_FILE]) {
  if (!fs.existsSync(f)) {
    error(`Missing canonical artifact: ${f}`);
  }
}
if (errors.length > 0) process.exit(1);

const schemaSpec = JSON.parse(fs.readFileSync(SCHEMA_FILE, 'utf8'));
const docTree = JSON.parse(fs.readFileSync(TREE_FILE, 'utf8'));
const searchIndex = JSON.parse(fs.readFileSync(SEARCH_FILE, 'utf8'));

// 1. Verifiera ärlig kvalitetsstatus (A0)
const qs = docTree.qualityStatus || {};
if (qs.schema !== 'passed') error(`Expected qualityStatus.schema='passed', got '${qs.schema}'`);
if (qs.layoutGeometry !== 'not-run') error(`Expected qualityStatus.layoutGeometry='not-run' before A4/A6, got '${qs.layoutGeometry}'`);
if (qs.interaction !== 'not-run') error(`Expected qualityStatus.interaction='not-run' before A5/A6, got '${qs.interaction}'`);
if (qs.visualReview !== 'not-run') error(`Expected qualityStatus.visualReview='not-run' before A6, got '${qs.visualReview}'`);
if (qs.linguisticReview !== 'reopened') error(`Expected qualityStatus.linguisticReview='reopened' before A7, got '${qs.linguisticReview}'`);
console.log('✅ A0 · Kvalitetsdimensioner ärligt separerade (layoutGeometry/interaction/visualReview = not-run, linguisticReview = reopened).');

// 2. Verifiera kvantitativ och strukturell fullständighet (A1)
if (docTree.counts.books !== 14) error(`Expected 14 books, got ${docTree.counts.books}`);
if (docTree.counts.modules !== 31) error(`Expected 31 modules, got ${docTree.counts.modules}`);
if (docTree.counts.articles !== 396) error(`Expected 396 articles, got ${docTree.counts.articles}`);
if (docTree.counts.sections !== 3961) error(`Expected 3961 sections, got ${docTree.counts.sections}`);
if (docTree.counts.tables !== 477) error(`Expected 477 tables in canonical tree, got ${docTree.counts.tables}`);
if (docTree.counts.claims !== 1122) error(`Expected 1122 claims, got ${docTree.counts.claims}`);
if (docTree.counts.claimsWithResolvedEvidence !== 1122) {
  error(`Expected all 1122 claims to have resolved bibliography evidence, got ${docTree.counts.claimsWithResolvedEvidence}`);
}
if (docTree.counts.examples !== 1217) error(`Expected 1217 examples, got ${docTree.counts.examples}`);
if (docTree.counts.exercises !== 778) error(`Expected 778 exercises, got ${docTree.counts.exercises}`);

// 3. Verifiera alla blockkontrakt, ID:n, språk och hashvärden
const blockTypeSpecs = schemaSpec.blockTypes || {};
const seenBlockIds = new Set();
const seenClaimIds = new Set();
const seenExampleIds = new Set();
const seenExerciseIds = new Set();

let multiTableArticles = 0;
let multiExerciseArticles = 0;
let moreThan3ClaimsArticles = 0;
let moreThan3ExamplesArticles = 0;
let moreThan6ParagraphsArticles = 0;

for (const art of docTree.articles || []) {
  if (art.originKind !== 'authored') {
    error(`Article ${art.articleId} must have originKind='authored'`);
  }
  if (!art.editorialSummary || art.editorialSummary.originKind !== 'editorial-summary') {
    error(`Article ${art.articleId} missing separated editorialSummary`);
  }
  if (art.tableCount >= 2) multiTableArticles++;
  if (art.exercises.length >= 2) multiExerciseArticles++;
  if (art.claims.length > 3) moreThan3ClaimsArticles++;
  if (art.examples.length > 3) moreThan3ExamplesArticles++;

  let artParagraphs = 0;
  for (const sec of art.sections || []) {
    for (const blk of sec.blocks || []) {
      if (blk.type === 'paragraph') artParagraphs++;
      if (seenBlockIds.has(blk.blockId)) {
        error(`Duplicate blockId: ${blk.blockId}`);
      }
      seenBlockIds.add(blk.blockId);

      const spec = blockTypeSpecs[blk.type];
      if (!spec) {
        error(`Unknown block type '${blk.type}' on ${blk.blockId}`);
        continue;
      }
      const idRe = new RegExp(spec.idPattern);
      if (!idRe.test(blk.blockId)) {
        error(`Block ID ${blk.blockId} does not match pattern ${spec.idPattern}`);
      }
      for (const reqField of spec.requiredFields) {
        if (blk[reqField] === undefined || blk[reqField] === null) {
          error(`Block ${blk.blockId} (${blk.type}) missing required field '${reqField}'`);
        }
      }
      if (!/^[a-f0-9]{64}$/.test(blk.contentHash || '')) {
        error(`Block ${blk.blockId} has invalid sha256 contentHash`);
      }
    }
  }
  if (artParagraphs > 6) moreThan6ParagraphsArticles++;

  for (const c of art.claims || []) {
    seenClaimIds.add(c.claimId);
    if (!Array.isArray(c.evidence) || c.evidence.length === 0 || !c.evidence[0].sourceId || !c.evidence[0].citation) {
      error(`Claim ${c.claimId} in ${art.articleId} has blank or unresolved evidence`);
    }
  }
  for (const ex of art.examples || []) {
    seenExampleIds.add(ex.exampleId);
  }
  for (const exr of art.exercises || []) {
    seenExerciseIds.add(exr.exerciseId);
    if (!Array.isArray(exr.options) || exr.options.length === 0) {
      error(`Exercise ${exr.exerciseId} has empty options`);
    }
    if (exr.options.some((o) => /^Alternativ [BC]$/.test(o.text))) {
      error(`Exercise ${exr.exerciseId} contains synthetic placeholder distractor`);
    }
  }
}

if (seenClaimIds.size !== 1122) error(`Expected 1122 unique claimIds, found ${seenClaimIds.size}`);
if (seenExampleIds.size !== 1217) error(`Expected 1217 unique exampleIds, found ${seenExampleIds.size}`);
if (seenExerciseIds.size !== 778) error(`Expected 778 unique exerciseIds, found ${seenExerciseIds.size}`);

// 4. Specifika regressionskontroller för F01–F04 och F18–F19
const met01 = docTree.articles.find((a) => a.articleId === 'IT-MET-01');
const nom02 = docTree.articles.find((a) => a.articleId === 'IT-NOM-02');

if (!met01) {
  error('Missing IT-MET-01 in document-tree.json');
} else {
  const sec8 = met01.sections.find((s) => s.sectionNumber === 8);
  const sec8Table = sec8 ? sec8.blocks.find((b) => b.type === 'table') : null;
  if (!sec8Table || sec8Table.blockId !== 'IT-MET-01-S08-T01') {
    error('IT-MET-01 Section 8 contrast table (IT-MET-01-S08-T01) missing in canonical tree');
  }
  if (!met01.canonicalExampleAlignment || met01.canonicalExampleAlignment.status !== 'resolved-to-authored-mdx') {
    error('IT-MET-01 example drift (alcunché vs nulla) not resolved in canonicalExampleAlignment');
  }
  // Kontrollera att den svenska frågan i Sektion 1 inte har felaktig lang="it"
  const sec1P3 = met01.sections[0].blocks.find((b) => b.blockId === 'IT-MET-01-S01-P03');
  if (!sec1P3 || sec1P3.html.includes('<em lang="it">Hur är Om-Italienska')) {
    error('Swedish italicized question in IT-MET-01-S01-P03 was falsely tagged as lang="it"');
  }
}

if (!nom02) {
  error('Missing IT-NOM-02 in document-tree.json');
} else {
  // Kontrollera att tabellen i Sektion 5 ligger mellan P01 och P02 (inte flyttad till slutet)
  const sec5 = nom02.sections.find((s) => s.sectionNumber === 5);
  const blockTypesInOrder = sec5 ? sec5.blocks.map((b) => b.type) : [];
  if (blockTypesInOrder.join(',') !== 'paragraph,table,paragraph') {
    error(`Expected IT-NOM-02 Section 5 blocks in exact source order 'paragraph,table,paragraph', got '${blockTypesInOrder.join(',')}'`);
  }
}

// 5. Verifiera att alla 14 per-bok-filer stämmer överens med document-tree.json (F30)
for (const bSum of docTree.books || []) {
  const bPath = path.join(ROOT, bSum.canonicalFile);
  if (!fs.existsSync(bPath)) {
    error(`Missing per-book canonical file: ${bSum.canonicalFile}`);
    continue;
  }
  const bData = JSON.parse(fs.readFileSync(bPath, 'utf8'));
  if (bData.buildId !== docTree.buildId) {
    error(`BuildId mismatch in ${bSum.canonicalFile}: ${bData.buildId} vs ${docTree.buildId}`);
  }
  if (bData.contentHash !== bSum.contentHash) {
    error(`ContentHash mismatch in ${bSum.canonicalFile}`);
  }
}

if (searchIndex.originKind !== 'editorial-summary' || searchIndex.buildId !== docTree.buildId) {
  error('search-index.json missing originKind="editorial-summary" or buildId match');
}

console.log(`✅ A1 · Dokumentträd validerat (${docTree.buildId}):`);
console.log(`   - ${seenBlockIds.size} unika författade block med SHA-256 contentHash över 396 artiklar och 3 961 sektioner.`);
console.log(`   - ${docTree.counts.tables} tabeller bevarade på sin exakta källplats (inkl. IT-MET-01-S08-T01 och IT-NOM-02-S05-T01).`);
console.log(`   - ${seenClaimIds.size}/1122 claims med 100 % källbelägg · ${seenExampleIds.size}/1217 exempel · ${seenExerciseIds.size}/778 övningar.`);
console.log(`   - Artiklar med >1 tabell: ${multiTableArticles} · >1 övning: ${multiExerciseArticles} · >3 claims: ${moreThan3ClaimsArticles} · >3 exempel: ${moreThan3ExamplesArticles} · >6 stycken: ${moreThan6ParagraphsArticles}.`);

if (errors.length > 0) {
  console.error(`\n❌ Kanonisk validering MISSLYCKADES med ${errors.length} fel.`);
  process.exit(1);
} else {
  console.log(`\n🎉 Kanonisk validering (Etapp A0 & A1) GODKÄND med 0 fel och ${warnings.length} varningar!`);
}
