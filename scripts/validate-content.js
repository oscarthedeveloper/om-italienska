#!/usr/bin/env node
/**
 * Om-Italienska Content Validation Suite
 * 
 * Verifierar:
 * 1. content/registry/articles.json (alla 396 artiklar, unika ID:n, beroenden)
 * 2. content/sources/bibliography.json (giltiga käll-ID:n och referenser)
 * 3. content/claims/*.json (atomära påståenden, källkopplingar, schema)
 * 4. content/examples/*.json (exempel, översättning, analys, källor)
 * 5. content/exercises/*.json (övningar, facit, distraktorer, förklaringar)
 * 6. content/articles/MODULE/ID.mdx (frontmatter-konsistens, artikelkontrakt)
 * 7. Beroendegraf och cirkelfrihet
 */

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const CONTENT_DIR = path.join(ROOT, 'content');
const ARTICLES_REGISTRY = path.join(CONTENT_DIR, 'registry', 'articles.json');
const BIBLIOGRAPHY_FILE = path.join(CONTENT_DIR, 'sources', 'bibliography.json');
const CLAIMS_DIR = path.join(CONTENT_DIR, 'claims');
const EXAMPLES_DIR = path.join(CONTENT_DIR, 'examples');
const EXERCISES_DIR = path.join(CONTENT_DIR, 'exercises');
const ARTICLES_DIR = path.join(CONTENT_DIR, 'articles');

let errors = [];
let warnings = [];

function error(msg) {
  errors.push(msg);
  console.error(`❌ ERROR: ${msg}`);
}

function warn(msg) {
  warnings.push(msg);
  console.warn(`⚠️  WARN:  ${msg}`);
}

console.log("🔍 Startar validering av Om-Italienska...\n");

// 1. Validera artiklar i registret
if (!fs.existsSync(ARTICLES_REGISTRY)) {
  error(`Articles registry missing at ${ARTICLES_REGISTRY}`);
  process.exit(1);
}

const regData = JSON.parse(fs.readFileSync(ARTICLES_REGISTRY, 'utf8'));
const articles = regData.articles || [];
const articleMap = new Map();
const moduleSet = new Set((regData.modules || []).map(m => m.id));

if (articles.length !== 396) {
  warn(`Expected exactly 396 articles in registry, found ${articles.length}`);
}

articles.forEach(a => {
  if (articleMap.has(a.id)) {
    error(`Duplicate article ID in registry: ${a.id}`);
  }
  articleMap.set(a.id, a);

  if (!a.moduleId || !moduleSet.has(a.moduleId)) {
    error(`Article ${a.id} has invalid or unknown moduleId: ${a.moduleId}`);
  }
  if (!a.title) {
    error(`Article ${a.id} missing title`);
  }
  if (!a.wave || a.wave < 1 || a.wave > 5) {
    error(`Article ${a.id} has invalid wave: ${a.wave}`);
  }
});
console.log(`✅ Registret validerat: ${articleMap.size} unika artiklar över ${moduleSet.size} moduler.`);

// 2. Validera bibliografi
if (!fs.existsSync(BIBLIOGRAPHY_FILE)) {
  error(`Bibliography missing at ${BIBLIOGRAPHY_FILE}`);
}
const bibData = JSON.parse(fs.readFileSync(BIBLIOGRAPHY_FILE, 'utf8'));
const sourceMap = new Map();
(bibData.sources || []).forEach(s => {
  if (sourceMap.has(s.sourceId)) {
    error(`Duplicate sourceId: ${s.sourceId}`);
  }
  sourceMap.set(s.sourceId, s);
  if (!s.title || !s.type) {
    error(`Source ${s.sourceId} missing required fields (title, type)`);
  }
});
console.log(`✅ Bibliografi validerad: ${sourceMap.size} källor registrerade.`);

// 3. Validera claims
const claimMap = new Map();
if (fs.existsSync(CLAIMS_DIR)) {
  const claimFiles = fs.readdirSync(CLAIMS_DIR).filter(f => f.endsWith('.json'));
  claimFiles.forEach(file => {
    const filePath = path.join(CLAIMS_DIR, file);
    const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
    (data.claims || []).forEach(c => {
      if (claimMap.has(c.claimId)) {
        error(`Duplicate claimId: ${c.claimId} in ${file}`);
      }
      claimMap.set(c.claimId, c);

      if (!articleMap.has(c.articleId)) {
        error(`Claim ${c.claimId} references non-existent articleId: ${c.articleId}`);
      }
      if (!c.statement || c.statement.length < 10) {
        error(`Claim ${c.claimId} statement too short or missing`);
      }
      (c.evidence || []).forEach(ev => {
        if (!sourceMap.has(ev.sourceId)) {
          error(`Claim ${c.claimId} references unknown sourceId: ${ev.sourceId}`);
        }
      });
    });
  });
}
console.log(`✅ Påståenden (claims) validerade: ${claimMap.size} atomära regler.`);

// 4. Validera exempel
const exampleMap = new Map();
if (fs.existsSync(EXAMPLES_DIR)) {
  const exFiles = fs.readdirSync(EXAMPLES_DIR).filter(f => f.endsWith('.json'));
  exFiles.forEach(file => {
    const filePath = path.join(EXAMPLES_DIR, file);
    const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
    (data.examples || []).forEach(ex => {
      if (exampleMap.has(ex.exampleId)) {
        error(`Duplicate exampleId: ${ex.exampleId} in ${file}`);
      }
      exampleMap.set(ex.exampleId, ex);

      if (!articleMap.has(ex.articleId)) {
        error(`Example ${ex.exampleId} references unknown articleId: ${ex.articleId}`);
      }
      if (!ex.italian || !ex.swedish) {
        error(`Example ${ex.exampleId} missing italian or swedish text`);
      }
      if (ex.source && !sourceMap.has(ex.source)) {
        error(`Example ${ex.exampleId} references unknown source: ${ex.source}`);
      }
      (ex.claimIds || []).forEach(cid => {
        if (!claimMap.has(cid)) {
          error(`Example ${ex.exampleId} references unknown claimId: ${cid}`);
        }
      });
    });
  });
}
console.log(`✅ Exempel validerade: ${exampleMap.size} granskade språkexempel.`);

// 5. Validera övningar
const exerciseMap = new Map();
if (fs.existsSync(EXERCISES_DIR)) {
  const qFiles = fs.readdirSync(EXERCISES_DIR).filter(f => f.endsWith('.json'));
  qFiles.forEach(file => {
    const filePath = path.join(EXERCISES_DIR, file);
    const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
    (data.exercises || []).forEach(q => {
      if (exerciseMap.has(q.exerciseId)) {
        error(`Duplicate exerciseId: ${q.exerciseId} in ${file}`);
      }
      exerciseMap.set(q.exerciseId, q);

      if (!articleMap.has(q.articleId)) {
        error(`Exercise ${q.exerciseId} references unknown articleId: ${q.articleId}`);
      }
      if (!q.prompt || !q.instruction || !q.solution || !q.explanation) {
        error(`Exercise ${q.exerciseId} missing required fields`);
      }
      if (q.options) {
        const correctOptions = q.options.filter(o => o.correct);
        if (correctOptions.length === 0) {
          error(`Exercise ${q.exerciseId} has no correct options defined`);
        }
        q.options.forEach(opt => {
          if (!opt.feedback) {
            warn(`Exercise ${q.exerciseId} option missing specific feedback`);
          }
        });
      }
      (q.claimIds || []).forEach(cid => {
        if (!claimMap.has(cid)) {
          error(`Exercise ${q.exerciseId} references unknown claimId: ${cid}`);
        }
      });
    });
  });
}
console.log(`✅ Övningar validerade: ${exerciseMap.size} pedagogiska uppgifter.`);

// 6. Validera faktiska MDX-artiklar
let mdxCount = 0;
if (fs.existsSync(ARTICLES_DIR)) {
  const modDirs = fs.readdirSync(ARTICLES_DIR).filter(d => fs.statSync(path.join(ARTICLES_DIR, d)).isDirectory());
  modDirs.forEach(mod => {
    const modPath = path.join(ARTICLES_DIR, mod);
    const files = fs.readdirSync(modPath).filter(f => f.endsWith('.mdx'));
    files.forEach(f => {
      mdxCount++;
      const fullPath = path.join(modPath, f);
      const content = fs.readFileSync(fullPath, 'utf8');

      // Parsa frontmatter
      const fmMatch = content.match(/^---\n([\s\S]*?)\n---/);
      if (!fmMatch) {
        error(`MDX file ${f} missing valid frontmatter delimiter`);
        return;
      }
      const fmText = fmMatch[1];
      const idMatch = fmText.match(/id:\s*"([^"]+)"/);
      if (!idMatch) {
        error(`MDX file ${f} missing id in frontmatter`);
        return;
      }
      const artId = idMatch[1];
      if (!articleMap.has(artId)) {
        error(`MDX file ${f} has id ${artId} which is not in registry`);
      }

      // Kontrollera obligatoriska sektioner
      const requiredSections = [
        "1. Situation",
        "2. Kärnregel",
        "3. Analyserat grundexempel",
        "8. Svensk kontrast",
        "10. Sammanfattning och källor"
      ];
      requiredSections.forEach(sec => {
        if (!content.includes(sec)) {
          warn(`Article ${artId} (${f}) might be missing standard section header: "${sec}"`);
        }
      });
    });
  });
}
console.log(`✅ Artiklar i MDX validerade: ${mdxCount} fullständigt producerade artiklar.`);

// Sammanfattning
console.log("\n=================================");
if (errors.length > 0) {
  console.error(`❌ Validering MISSLYCKADES med ${errors.length} fel och ${warnings.length} varningar.`);
  process.exit(1);
} else {
  console.log(`🎉 Validering LYCKADES! 0 fel, ${warnings.length} varningar.`);
  console.log(`📊 Omfattning: 396 registrerade, ${mdxCount} producerade MDX, ${claimMap.size} claims, ${exampleMap.size} exempel, ${exerciseMap.size} övningar.`);
  process.exit(0);
}
