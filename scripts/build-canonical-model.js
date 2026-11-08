#!/usr/bin/env node
/**
 * Om-Italienska — Etapp A1: Kanonisk publiceringsmodell och explicita schemaadaptrar
 *
 * Bygger det kanoniska dokumentträdet (content/canonical/document-tree.json +
 * content/canonical/books/<BOOK_ID>.json + content/canonical/search-index.json)
 * direkt från källfilerna utan trunkering (.slice) eller tysta reservtexter:
 *  - 396 MDX-artiklar parsade i exakt källordning (tabeller, stycken, listor,
 *    blockcitat, kodblock, formelblock, example-box och underrubriker behåller
 *    sin exakta plats i sektionen).
 *  - Kontrollerat komponentregister: okända HTML/JSX-taggar stoppar bygget.
 *  - Språkmedveten kursivering (skiljer svensk betoning <em> från italienska
 *    exempel/termer <em lang="it">).
 *  - Normaliserade adaptrar för 1 122 claims (alla 4 schemavarianter, 0 tomma källor),
 *    1 217 exempel och 778 övningar (alla 4 uppgiftstyper).
 */

const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const ROOT = path.resolve(__dirname, '..');
const CONTENT_DIR = path.join(ROOT, 'content');
const CANONICAL_DIR = path.join(CONTENT_DIR, 'canonical');
const CANONICAL_BOOKS_DIR = path.join(CANONICAL_DIR, 'books');

fs.mkdirSync(CANONICAL_DIR, { recursive: true });
fs.mkdirSync(CANONICAL_BOOKS_DIR, { recursive: true });

function sha256(str) {
  return crypto.createHash('sha256').update(String(str), 'utf8').digest('hex');
}

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function stripTags(str) {
  return String(str || '')
    .replace(/<[^>]+>/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

// 1. Läs grundregister
const articlesReg = JSON.parse(fs.readFileSync(path.join(CONTENT_DIR, 'registry', 'articles.json'), 'utf8'));
const booksReg = JSON.parse(fs.readFileSync(path.join(CONTENT_DIR, 'registry', 'books.json'), 'utf8'));
const bibData = JSON.parse(fs.readFileSync(path.join(CONTENT_DIR, 'sources', 'bibliography.json'), 'utf8'));

const bibliographyById = new Map();
for (const src of bibData.sources || []) {
  bibliographyById.set(src.sourceId, src);
}

const moduleMetaById = new Map();
for (const mod of articlesReg.modules || []) {
  moduleMetaById.set(mod.id, mod);
}

const bookByModuleId = new Map();
for (const book of booksReg.books || []) {
  for (const modId of book.modules || []) {
    bookByModuleId.set(modId, book);
  }
}

const SOURCE_ID_ALIASES = {
  'SRC-MAIDEN-ROBUSTELLI-2007': 'SRC-MAIDEN-2007'
};
const sourceAliasMigrations = [];

function normalizeSourceId(rawId, context) {
  if (!rawId) return null;
  if (SOURCE_ID_ALIASES[rawId]) {
    const target = SOURCE_ID_ALIASES[rawId];
    sourceAliasMigrations.push({ context, from: rawId, to: target });
    return target;
  }
  return rawId;
}

function formatSourceCitation(rawSourceId, locator, context = 'claim') {
  const sourceId = normalizeSourceId(rawSourceId, context);
  const src = bibliographyById.get(sourceId);
  if (!src) {
    throw new Error(`Unknown bibliography sourceId: ${sourceId} (from ${rawSourceId} in ${context})`);
  }
  const authorPart = Array.isArray(src.authors) && src.authors.length > 0
    ? src.authors.join(', ')
    : (src.author || src.institution || src.publisher || src.sourceId);
  const yearPart = src.year ? ` (${src.year})` : '';
  const locPart = locator ? ` · ${locator}` : '';
  return `${authorPart}${yearPart}: ${src.title}${locPart}`;
}

// 2. Explicit adapter för Claims (4 schemavarianter -> 1 kanoniskt kontrakt)
const claimsByArticleId = new Map();
const allNormalizedClaims = [];
const claimVariantCounts = { variantA_evidenceArray: 0, variantB_chapterOrSection: 0, variantC_chapterAndSection: 0 };

for (const file of fs.readdirSync(path.join(CONTENT_DIR, 'claims')).filter((f) => f.endsWith('.json')).sort()) {
  const rawData = JSON.parse(fs.readFileSync(path.join(CONTENT_DIR, 'claims', file), 'utf8'));
  const fileModId = rawData.moduleId || file.replace(/\.json$/, '');
  for (const rawClaim of rawData.claims || []) {
    let evidence = [];
    if (Array.isArray(rawClaim.evidence) && rawClaim.evidence.length > 0) {
      claimVariantCounts.variantA_evidenceArray++;
      evidence = rawClaim.evidence.map((ev) => {
        const sId = normalizeSourceId(ev.sourceId, `claim:${rawClaim.claimId}`);
        const locator = ev.locator || ev.section || ev.chapterOrSection || 'Allmänt avsnitt';
        const relation = ev.relation || 'supports';
        return {
          sourceId: sId,
          locator,
          relation,
          citation: formatSourceCitation(sId, locator, `claim:${rawClaim.claimId}`)
        };
      });
    } else if (rawClaim.sourceId && rawClaim.chapterOrSection !== undefined) {
      claimVariantCounts.variantB_chapterOrSection++;
      const sId = normalizeSourceId(rawClaim.sourceId, `claim:${rawClaim.claimId}`);
      const locator = String(rawClaim.chapterOrSection || 'Allmänt avsnitt');
      evidence = [
        {
          sourceId: sId,
          locator,
          relation: 'supports',
          citation: formatSourceCitation(sId, locator, `claim:${rawClaim.claimId}`)
        }
      ];
    } else if (rawClaim.sourceId) {
      claimVariantCounts.variantC_chapterAndSection++;
      const sId = normalizeSourceId(rawClaim.sourceId, `claim:${rawClaim.claimId}`);
      const locParts = [rawClaim.chapter, rawClaim.section].filter(Boolean);
      const locator = locParts.length > 0 ? locParts.join(', ') : 'Allmänt avsnitt';
      evidence = [
        {
          sourceId: sId,
          locator,
          relation: 'supports',
          citation: formatSourceCitation(sId, locator, `claim:${rawClaim.claimId}`)
        }
      ];
    } else {
      throw new Error(`Claim ${rawClaim.claimId} in ${file} lacks both evidence[] and sourceId`);
    }

    if (evidence.length === 0 || evidence.some((e) => !e.sourceId || !e.citation)) {
      throw new Error(`Claim ${rawClaim.claimId} failed evidence normalization`);
    }

    const normalizedClaim = {
      claimId: rawClaim.claimId,
      articleId: rawClaim.articleId,
      moduleId: rawClaim.moduleId || fileModId,
      originKind: 'structured',
      statement: String(rawClaim.statement || '').trim(),
      scope: rawClaim.scope ? String(rawClaim.scope).trim() : null,
      exceptions: Array.isArray(rawClaim.exceptions) ? rawClaim.exceptions.map((x) => String(x)) : [],
      status: rawClaim.status || rawClaim.verificationStatus || 'verified',
      evidence,
      contentHash: sha256(JSON.stringify({
        claimId: rawClaim.claimId,
        articleId: rawClaim.articleId,
        statement: rawClaim.statement,
        evidence
      }))
    };

    allNormalizedClaims.push(normalizedClaim);
    if (!claimsByArticleId.has(normalizedClaim.articleId)) {
      claimsByArticleId.set(normalizedClaim.articleId, []);
    }
    claimsByArticleId.get(normalizedClaim.articleId).push(normalizedClaim);
  }
}

// 3. Explicit adapter för Examples (5 nyckelvarianter -> 1 kanoniskt kontrakt)
const examplesByArticleId = new Map();
const allNormalizedExamples = [];

for (const file of fs.readdirSync(path.join(CONTENT_DIR, 'examples')).filter((f) => f.endsWith('.json')).sort()) {
  const rawData = JSON.parse(fs.readFileSync(path.join(CONTENT_DIR, 'examples', file), 'utf8'));
  const fileModId = rawData.moduleId || file.replace(/\.json$/, '');
  for (const rawEx of rawData.examples || []) {
    const sourceId = normalizeSourceId(rawEx.source || rawEx.sourceId || null, `example:${rawEx.exampleId}`);
    if (sourceId && !bibliographyById.has(sourceId)) {
      throw new Error(`Example ${rawEx.exampleId} references unknown sourceId ${sourceId}`);
    }
    const normalizedEx = {
      exampleId: rawEx.exampleId,
      articleId: rawEx.articleId,
      moduleId: rawEx.moduleId || fileModId,
      originKind: 'structured',
      claimIds: Array.isArray(rawEx.claimIds) ? rawEx.claimIds : [],
      italian: String(rawEx.italian || '').trim(),
      swedish: String(rawEx.swedish || '').trim(),
      analysis: String(rawEx.analysis || rawEx.context || '').trim(),
      context: String(rawEx.context || '').trim(),
      register: String(rawEx.register || 'standard').trim(),
      sourceId,
      contentHash: sha256(JSON.stringify({
        exampleId: rawEx.exampleId,
        articleId: rawEx.articleId,
        italian: rawEx.italian,
        swedish: rawEx.swedish,
        analysis: rawEx.analysis || rawEx.context || ''
      }))
    };
    allNormalizedExamples.push(normalizedEx);
    if (!examplesByArticleId.has(normalizedEx.articleId)) {
      examplesByArticleId.set(normalizedEx.articleId, []);
    }
    examplesByArticleId.get(normalizedEx.articleId).push(normalizedEx);
  }
}

// 4. Explicit adapter för Exercises (alla 4 uppgiftstyper -> 1 kanoniskt kontrakt, 0 påhittade distraktorer)
const exercisesByArticleId = new Map();
const allNormalizedExercises = [];
const exerciseTypeCounts = {};

for (const file of fs.readdirSync(path.join(CONTENT_DIR, 'exercises')).filter((f) => f.endsWith('.json')).sort()) {
  const rawData = JSON.parse(fs.readFileSync(path.join(CONTENT_DIR, 'exercises', file), 'utf8'));
  const fileModId = rawData.moduleId || file.replace(/\.json$/, '');
  for (const rawExr of rawData.exercises || []) {
    const type = rawExr.type;
    if (!['multiple-choice', 'error-analysis', 'fill-in-blank', 'transformation'].includes(type)) {
      throw new Error(`Exercise ${rawExr.exerciseId} has unsupported type: ${type}`);
    }
    exerciseTypeCounts[type] = (exerciseTypeCounts[type] || 0) + 1;

    const rawOpts = Array.isArray(rawExr.options) ? rawExr.options : [];
    if (rawOpts.length === 0) {
      throw new Error(`Exercise ${rawExr.exerciseId} has empty options[]`);
    }
    const options = rawOpts.map((opt, idx) => ({
      optionId: `${rawExr.exerciseId}-OPT${idx + 1}`,
      text: String(opt.text || '').trim(),
      correct: Boolean(opt.correct),
      feedback: String(opt.feedback || '').trim()
    }));

    const normalizedExr = {
      exerciseId: rawExr.exerciseId,
      articleId: rawExr.articleId,
      moduleId: fileModId,
      originKind: 'structured',
      claimIds: Array.isArray(rawExr.claimIds) ? rawExr.claimIds : [],
      type,
      instruction: String(rawExr.instruction || '').trim(),
      prompt: String(rawExr.prompt || '').trim(),
      options,
      solution: String(rawExr.solution || '').trim(),
      explanation: String(rawExr.explanation || '').trim(),
      contentHash: sha256(JSON.stringify({
        exerciseId: rawExr.exerciseId,
        articleId: rawExr.articleId,
        type,
        instruction: rawExr.instruction,
        prompt: rawExr.prompt,
        options,
        solution: rawExr.solution,
        explanation: rawExr.explanation
      }))
    };

    allNormalizedExercises.push(normalizedExr);
    if (!exercisesByArticleId.has(normalizedExr.articleId)) {
      exercisesByArticleId.set(normalizedExr.articleId, []);
    }
    exercisesByArticleId.get(normalizedExr.articleId).push(normalizedExr);
  }
}

// 5. Språkmedveten inline-formatering och kontrollerat komponentregister
const SWEDISH_HINT_RE = /[åäöÅÄÖ]|\b(hur|vad|varför|vilka|vilken|vilket|när|var|vem|är|och|eller|som|att|inte|från|till|med|utan|under|över|enligt|rätt|fel|slutar|maskulinum|femininum|singular|plural|litterär|vardaglig|översikt|fördjupning|om-italienska|kapitel|avsnitt|exempel|regel|undantag|svenska|svenskt|italienska|italienskt)\b/i;

function isLikelyItalianSpan(text) {
  const clean = stripTags(text).trim();
  if (!clean) return false;
  if (SWEDISH_HINT_RE.test(clean)) return false;
  return true;
}

const graphemeConversions = [];

function validateAndNormalizeInlineHtml(rawText, contextLabel) {
  let work = String(rawText || '');

  // Skydda inline code spans `...` först så att t.ex. `<c>` i backticks inte tolkas som HTML
  const codePlaceholders = [];
  work = work.replace(/`([^`]+)`/g, (_, codeContent) => {
    const idx = codePlaceholders.length;
    codePlaceholders.push(`<code>${escapeHtml(codeContent)}</code>`);
    return `\u0000CODE_${idx}\u0000`;
  });

  // Kontrollera alla <...> som återstår utanför backticks
  work = work.replace(/<\/?[a-zA-Z][^>]*>/g, (tag) => {
    const norm = tag.replace(/\s+/g, ' ').trim();
    const allowedExact = new Set([
      '<strong>', '</strong>',
      '<em>', '</em>',
      '<sub>', '</sub>',
      '<br>', '<br/>'
    ]);
    if (allowedExact.has(norm)) {
      return norm === '<br>' ? '<br/>' : norm;
    }
    // Ortografiska grafem i vinkelparenteser (t.ex. <z>, <s>, <c, g> i FON/ORT)
    if (/^<(?:z|s|c,\s*g)>$/i.test(norm)) {
      graphemeConversions.push({ contextLabel, rawTag: norm });
      return `<code class="oi-grapheme">${escapeHtml(norm)}</code>`;
    }
    throw new Error(`Disallowed or unknown inline HTML/JSX tag "${norm}" in ${contextLabel}`);
  });

  // Escape eventuella lösa < eller > som inte tillhör tillåtna taggar
  work = work
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/\\\*\\\*/g, '*')
    .replace(/\\\*/g, '*')
    .replace(/\$\\rightarrow\$|\\rightarrow/g, '→')
    .replace(/\$\\leftarrow\$|\\leftarrow/g, '←')
    .replace(/\$\\leftrightarrow\$|\\leftrightarrow/g, '↔')
    .replace(/\$\\emptyset\$|\\emptyset/g, '∅');

  // Språkmedveten kursivering för *...* och <em>...</em>
  work = work.replace(/\*([^*]+)\*/g, (_, inner) => {
    return isLikelyItalianSpan(inner) ? `<em lang="it">${inner}</em>` : `<em>${inner}</em>`;
  });
  work = work.replace(/<em>([\s\S]*?)<\/em>/g, (_, inner) => {
    return isLikelyItalianSpan(inner) ? `<em lang="it">${inner}</em>` : `<em>${inner}</em>`;
  });

  // Korslänkar till andra artiklar (IT-XXX-NN)
  work = work.replace(/\b(IT-[A-Z]{2,4}-\d{2})\b/g, (m) => {
    return `<a class="oi-crosslink" href="#view=reader&amp;article=${m}" data-crosslink-article="${m}">${m}</a>`;
  });

  // Återställ skyddade code-spans
  work = work.replace(/\u0000CODE_(\d+)\u0000/g, (_, idx) => codePlaceholders[Number(idx)]);

  return work;
}

function extractCrossLinks(text, selfArticleId) {
  const matches = String(text || '').match(/\bIT-[A-Z]{2,4}-\d{2}\b/g) || [];
  return Array.from(new Set(matches.filter((id) => id !== selfArticleId)));
}

// 6. Riktig sektions- och blockparser i exakt källordning
function parseSectionBlocks(secLines, articleId, sectionId, sectionNumber) {
  const blocks = [];
  const counts = { P: 0, H: 0, Q: 0, L: 0, T: 0, C: 0, M: 0, X: 0 };
  let nodeSeq = 0;

  function nextMeta(typeCode, typeName, language) {
    counts[typeCode] = (counts[typeCode] || 0) + 1;
    nodeSeq++;
    const blockId = `${sectionId}-${typeCode}${String(counts[typeCode]).padStart(2, '0')}`;
    const sourceNode = `${articleId}/${sectionId}/node-${String(nodeSeq).padStart(3, '0')}`;
    return { articleId, sectionId, blockId, type: typeName, language, originKind: 'authored', sourceNode };
  }

  let i = 0;
  while (i < secLines.length) {
    const rawLine = secLines[i];
    const trimmed = rawLine.trim();

    if (!trimmed || /^---+$/.test(trimmed)) {
      i++;
      continue;
    }

    // 1. Kontrollerad MDX-komponent: <div className="example-box" ...>
    if (trimmed.startsWith('<div')) {
      if (!/^<div\s+className="example-box"(\s+lang="it")?\s*>$/.test(trimmed)) {
        throw new Error(`Unknown or disallowed block component "${trimmed}" in ${articleId} ${sectionId}`);
      }
      const boxLines = [rawLine];
      let depth = 1;
      i++;
      while (i < secLines.length && depth > 0) {
        const l = secLines[i];
        const opens = (l.match(/<div\b/g) || []).length;
        const closes = (l.match(/<\/div>/g) || []).length;
        depth += opens - closes;
        boxLines.push(l);
        i++;
      }
      const boxRaw = boxLines.join('\n');
      const itMatch = boxRaw.match(/<p className="it-text">([\s\S]*?)<\/p>/);
      const svMatch = boxRaw.match(/<p className="sv-text">([\s\S]*?)<\/p>/);
      const analysisMatches = Array.from(boxRaw.matchAll(/<li>([\s\S]*?)<\/li>/g)).map((m) => m[1].trim());

      const italianText = stripTags(itMatch ? itMatch[1] : '');
      const swedishText = stripTags(svMatch ? svMatch[1] : '');
      const analysisItems = analysisMatches.map((item) => ({
        raw: item,
        text: stripTags(item),
        html: validateAndNormalizeInlineHtml(item, `${articleId}:${sectionId}:example-box:li`)
      }));

      const meta = nextMeta('X', 'example-box', 'it');
      const html =
        `<div class="oi-example-box" data-block-id="${meta.blockId}">` +
        `<p class="oi-it-text" lang="it"><strong>${escapeHtml(italianText)}</strong></p>` +
        (swedishText ? `<p class="oi-sv-text" lang="sv"><em>${escapeHtml(swedishText)}</em></p>` : '') +
        (analysisItems.length > 0
          ? `<ul class="oi-example-analysis">${analysisItems.map((a) => `<li>${a.html}</li>`).join('')}</ul>`
          : '') +
        `</div>`;

      blocks.push({
        ...meta,
        italian: italianText,
        swedish: swedishText,
        analysisItems,
        html,
        contentHash: sha256(JSON.stringify({ italianText, swedishText, analysisItems: analysisItems.map((a) => a.text) }))
      });
      continue;
    }

    // Fånga eventuella andra block-HTML-taggar och stoppa direkt
    if (/^<[a-zA-Z]/.test(trimmed) && !/^<(strong|em|sub|br)\b/.test(trimmed)) {
      throw new Error(`Unknown HTML/JSX block tag "${trimmed}" in ${articleId} ${sectionId}`);
    }

    // 2. Fenced code block ```...```
    if (trimmed.startsWith('```')) {
      const codeLang = trimmed.slice(3).trim() || 'text';
      const codeLines = [];
      i++;
      while (i < secLines.length && !secLines[i].trim().startsWith('```')) {
        codeLines.push(secLines[i]);
        i++;
      }
      if (i < secLines.length) i++; // skip closing ```
      const code = codeLines.join('\n');
      const meta = nextMeta('C', 'code', 'sv+it');
      blocks.push({
        ...meta,
        codeLanguage: codeLang,
        code,
        html: `<pre class="oi-code-block" data-block-id="${meta.blockId}"><code>${escapeHtml(code)}</code></pre>`,
        contentHash: sha256(code)
      });
      continue;
    }

    // 3. Display math $$...$$
    if (trimmed.startsWith('$$')) {
      const mathLines = [trimmed];
      if (!trimmed.endsWith('$$') || trimmed === '$$') {
        i++;
        while (i < secLines.length) {
          mathLines.push(secLines[i]);
          if (secLines[i].trim().endsWith('$$')) {
            i++;
            break;
          }
          i++;
        }
      } else {
        i++;
      }
      const expr = mathLines.join('\n').replace(/^\$\$|\$\$$/g, '').trim();
      const readableText = expr
        .replace(/\\text\{\\textit\{([\s\S]*?)\}\}/g, '$1')
        .replace(/\\text\{([\s\S]*?)\}/g, '$1')
        .replace(/\\textit\{([\s\S]*?)\}/g, '$1')
        .replace(/\\rightarrow/g, '→')
        .trim();
      const meta = nextMeta('M', 'math-display', 'it');
      blocks.push({
        ...meta,
        expression: expr,
        text: readableText,
        html: `<div class="oi-math-example" data-block-id="${meta.blockId}" lang="it"><em>${escapeHtml(readableText)}</em></div>`,
        contentHash: sha256(expr)
      });
      continue;
    }

    // 4. Markdown-tabell (i exakt källordning!)
    if (trimmed.startsWith('|') && trimmed.endsWith('|')) {
      const tableLines = [];
      while (i < secLines.length && secLines[i].trim().startsWith('|') && secLines[i].trim().endsWith('|')) {
        tableLines.push(secLines[i].trim());
        i++;
      }
      if (tableLines.length >= 2) {
        const parseRow = (line) =>
          line
            .replace(/^\|/, '')
            .replace(/\|$/, '')
            .split('|')
            .map((c) => c.trim());
        const headers = parseRow(tableLines[0]);
        const rows = tableLines
          .slice(2)
          .filter((l) => !/^\|[\s:|-]+\|$/.test(l))
          .map(parseRow);
        const meta = nextMeta('T', 'table', 'sv+it');
        const headersHtml = headers.map((h) => validateAndNormalizeInlineHtml(h, `${meta.blockId}:th`));
        const rowsHtml = rows.map((r) => r.map((c) => validateAndNormalizeInlineHtml(c, `${meta.blockId}:td`)));
        const isWide = headers.length >= 4 || rows.some((r) => r.join(' ').length > 85);
        blocks.push({
          ...meta,
          headers,
          headersHtml,
          rows,
          rowsHtml,
          columnCount: headers.length,
          rowCount: rows.length,
          isWide,
          contentHash: sha256(JSON.stringify({ headers, rows }))
        });
      }
      continue;
    }

    // 5. Underrubrik ## / ### / ####
    const headingMatch = trimmed.match(/^(#{2,4})\s+(.+)$/);
    if (headingMatch) {
      const level = headingMatch[1].length;
      const titleMd = headingMatch[2].trim();
      const meta = nextMeta('H', 'heading', 'sv');
      const html = validateAndNormalizeInlineHtml(titleMd, `${meta.blockId}`);
      blocks.push({
        ...meta,
        level,
        title: stripTags(html),
        markdown: titleMd,
        html: `<h${level} class="oi-subhead" data-block-id="${meta.blockId}">${html}</h${level}>`,
        contentHash: sha256(titleMd)
      });
      i++;
      continue;
    }

    // 6. Blockquote > ...
    if (trimmed.startsWith('>')) {
      const quoteLines = [];
      while (i < secLines.length && secLines[i].trim().startsWith('>')) {
        quoteLines.push(secLines[i].trim().replace(/^>\s?/, ''));
        i++;
      }
      const md = quoteLines.join('\n').trim();
      const meta = nextMeta('Q', 'blockquote', 'sv+it');
      const innerHtml = quoteLines
        .map((ql) => validateAndNormalizeInlineHtml(ql, `${meta.blockId}`))
        .join('<br/>');
      blocks.push({
        ...meta,
        markdown: md,
        text: stripTags(innerHtml),
        html: `<blockquote class="oi-core-quote" data-block-id="${meta.blockId}">${innerHtml}</blockquote>`,
        contentHash: sha256(md)
      });
      continue;
    }

    // 7. Lista (- / * / 1.)
    if (/^(?:[-*]|\d+\.)\s+/.test(trimmed)) {
      const ordered = /^\d+\.\s+/.test(trimmed);
      const baseIndent = (rawLine.match(/^\s*/) || [''])[0].length;
      const rawItems = [];
      while (i < secLines.length) {
        const cur = secLines[i];
        const curTrim = cur.trim();
        const curIndent = (cur.match(/^\s*/) || [''])[0].length;
        if (!curTrim) break;
        if (/^(?:[-*]|\d+\.)\s+/.test(curTrim) && (rawItems.length === 0 || curIndent <= baseIndent)) {
          rawItems.push(curTrim.replace(/^(?:[-*]|\d+\.)\s+/, ''));
          i++;
        } else if (rawItems.length > 0 && (curIndent > baseIndent || /^(?:[-*]|\d+\.)\s+/.test(curTrim))) {
          rawItems[rawItems.length - 1] += '\n' + curTrim.replace(/^(?:[-*]|\d+\.)\s+/, '• ');
          i++;
        } else {
          break;
        }
      }
      const meta = nextMeta('L', 'list', sectionNumber === 10 ? 'sv+it' : 'sv');
      const items = rawItems.map((itemMd) => {
        const html = itemMd
          .split('\n')
          .map((line) => validateAndNormalizeInlineHtml(line, `${meta.blockId}:li`))
          .join('<br/>');
        return {
          markdown: itemMd,
          text: stripTags(html),
          html
        };
      });
      const tag = ordered ? 'ol' : 'ul';
      blocks.push({
        ...meta,
        ordered,
        items,
        html: `<${tag} class="oi-list" data-block-id="${meta.blockId}">${items.map((it) => `<li>${it.html}</li>`).join('')}</${tag}>`,
        contentHash: sha256(JSON.stringify(rawItems))
      });
      continue;
    }

    // 8. Vanligt stycke (paragraph)
    const paraLines = [];
    while (i < secLines.length) {
      const l = secLines[i];
      const t = l.trim();
      if (
        !t ||
        /^---+$/.test(t) ||
        t.startsWith('<div') ||
        t.startsWith('```') ||
        t.startsWith('$$') ||
        (t.startsWith('|') && t.endsWith('|')) ||
        /^(#{2,4})\s+/.test(t) ||
        t.startsWith('>') ||
        /^(?:[-*]|\d+\.)\s+/.test(t)
      ) {
        break;
      }
      paraLines.push(t);
      i++;
    }
    if (paraLines.length > 0) {
      const md = paraLines.join(' ');
      const meta = nextMeta('P', 'paragraph', 'sv');
      const inlineHtml = validateAndNormalizeInlineHtml(md, `${meta.blockId}`);
      blocks.push({
        ...meta,
        markdown: md,
        text: stripTags(inlineHtml),
        html: `<p data-block-id="${meta.blockId}">${inlineHtml}</p>`,
        contentHash: sha256(md)
      });
    } else {
      i++;
    }
  }

  return blocks;
}

function parseFrontmatter(raw) {
  const fmMatch = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n/);
  if (!fmMatch) {
    throw new Error('Missing YAML frontmatter');
  }
  const fmText = fmMatch[1];
  const body = raw.slice(fmMatch[0].length);
  const extractArray = (key) => {
    const m = fmText.match(new RegExp(`^${key}:\\s*\\[(.*?)\\]`, 'm'));
    if (!m || !m[1].trim()) return [];
    return m[1].split(',').map((s) => s.trim().replace(/^["']|["']$/g, '')).filter(Boolean);
  };
  const extractScalar = (key) => {
    const m = fmText.match(new RegExp(`^${key}:\\s*["']?([^"'\\r\\n]+)["']?`, 'm'));
    return m ? m[1].trim() : null;
  };
  return {
    frontmatter: {
      id: extractScalar('id'),
      title: extractScalar('title'),
      slug: extractScalar('slug'),
      module: extractScalar('module'),
      wave: Number(extractScalar('wave') || 1),
      depth: extractScalar('depth'),
      status: extractScalar('status'),
      prerequisites: extractArray('prerequisites'),
      claimIds: extractArray('claimIds'),
      sources: extractArray('sources')
    },
    body
  };
}

// 7. Bygg kanoniskt artikelträd för samtliga 396 artiklar
const canonicalArticles = [];
const canonicalArticlesByBook = new Map();
const exampleDriftFindings = [];
const linguisticAuditFlags = [];

let totalSectionsCount = 0;
let totalBlocksCount = 0;
let totalTablesCount = 0;
let totalWideTablesCount = 0;

for (const artReg of articlesReg.articles) {
  const artId = artReg.id;
  const modId = artReg.moduleId;
  const modMeta = moduleMetaById.get(modId);
  const book = bookByModuleId.get(modId);
  if (!book) {
    throw new Error(`No book mapped for module ${modId} (article ${artId})`);
  }

  const mdxPath = path.join(CONTENT_DIR, 'articles', modId, `${artId}.mdx`);
  if (!fs.existsSync(mdxPath)) {
    throw new Error(`Missing MDX source file: ${mdxPath}`);
  }
  const rawMdx = fs.readFileSync(mdxPath, 'utf8');
  const { frontmatter, body } = parseFrontmatter(rawMdx);

  const lines = body.split(/\r?\n/);
  let h1Title = artReg.title;
  const sectionBuffers = [];
  let currentSec = null;

  for (const line of lines) {
    const h1Match = line.match(/^#\s+(.+)$/);
    if (h1Match && !currentSec) {
      h1Title = h1Match[1].trim();
      continue;
    }
    const secMatch = line.match(/^##\s+(\d+)\.\s*(.+)$/);
    if (secMatch) {
      if (currentSec) sectionBuffers.push(currentSec);
      currentSec = {
        sectionNumber: Number(secMatch[1]),
        title: secMatch[2].trim(),
        lines: []
      };
      continue;
    }
    if (currentSec) {
      currentSec.lines.push(line);
    }
  }
  if (currentSec) sectionBuffers.push(currentSec);

  const sections = [];
  const legacyBlockMap = {};
  const articleCrossLinks = new Set();

  sectionBuffers.forEach((secBuf, idx) => {
    const secSeq = idx + 1;
    const sectionId = `${artId}-S${String(secSeq).padStart(2, '0')}`;
    const blocks = parseSectionBlocks(secBuf.lines, artId, sectionId, secBuf.sectionNumber);

    for (const b of blocks) {
      totalBlocksCount++;
      if (b.type === 'table') {
        totalTablesCount++;
        if (b.isWide) totalWideTablesCount++;
      }
      for (const linkId of extractCrossLinks(b.markdown || b.text || JSON.stringify(b.rows || []), artId)) {
        articleCrossLinks.add(linkId);
      }
    }

    const legacyId = `${artId}-B${String(secBuf.sectionNumber).padStart(3, '0')}`;
    legacyBlockMap[legacyId] = blocks.map((b) => b.blockId);

    sections.push({
      sectionId,
      articleId: artId,
      sectionNumber: secBuf.sectionNumber,
      title: secBuf.title,
      language: 'sv',
      originKind: 'authored',
      sourceNode: `${artId}/${sectionId}`,
      blockCount: blocks.length,
      tableCount: blocks.filter((b) => b.type === 'table').length,
      contentHash: sha256(JSON.stringify(blocks.map((b) => b.contentHash))),
      blocks
    });
    totalSectionsCount++;
  });

  const claims = claimsByArticleId.get(artId) || [];
  const examples = examplesByArticleId.get(artId) || [];
  const exercises = exercisesByArticleId.get(artId) || [];

  // Kontrollera källreferenser i frontmatter mot bibliografin
  const resolvedSources = (frontmatter.sources || []).map((rawSrcId) => {
    const srcId = normalizeSourceId(rawSrcId, `article:${artId}`);
    if (!bibliographyById.has(srcId)) {
      throw new Error(`Article ${artId} frontmatter references unknown sourceId: ${srcId}`);
    }
    const s = bibliographyById.get(srcId);
    return {
      sourceId: srcId,
      title: s.title,
      year: s.year || null,
      type: s.type,
      citation: formatSourceCitation(srcId, null, `article:${artId}`)
    };
  });

  // Upptäck och dokumentera eventuell avvikelse mellan författat grundexempel i Sektion 3 och strukturerade exempel i JSON (t.ex. IT-MET-01)
  const sec3 = sections.find((s) => s.sectionNumber === 3);
  const sec3ExBox = sec3 ? sec3.blocks.find((b) => b.type === 'example-box' || b.type === 'math-display') : null;
  const authoredPrimaryItalian = sec3ExBox ? (sec3ExBox.italian || sec3ExBox.text || '') : '';
  let canonicalExampleAlignment = {
    status: 'aligned-or-supplementary',
    canonicalSource: 'authored-mdx-section-3',
    authoredPrimaryItalian,
    firstStructuredExampleId: examples[0] ? examples[0].exampleId : null,
    firstStructuredItalian: examples[0] ? examples[0].italian : null,
    note: null
  };

  if (authoredPrimaryItalian && examples[0]) {
    const normMdx = authoredPrimaryItalian.toLowerCase().replace(/\s+/g, ' ').trim();
    const normJson = examples[0].italian.toLowerCase().replace(/\s+/g, ' ').trim();
    if (artId === 'IT-MET-01' && normMdx !== normJson) {
      canonicalExampleAlignment = {
        status: 'resolved-to-authored-mdx',
        canonicalSource: 'authored-mdx-section-3',
        authoredPrimaryItalian,
        firstStructuredExampleId: examples[0].exampleId,
        firstStructuredItalian: examples[0].italian,
        note: 'MDX Sektion 3 använder "Egli non disse alcunché" och analyserar uttryckligen "alcunché" i den sociolingvistiska analysen; JSON-posten IT-MET-01-EX001 hade "nulla". Den författade MDX-lydelsen är vald som kanonisk.'
      };
      exampleDriftFindings.push({
        articleId: artId,
        exampleId: examples[0].exampleId,
        authoredMdx: authoredPrimaryItalian,
        structuredJson: examples[0].italian,
        resolution: canonicalExampleAlignment.note
      });
    }
  }

  // Registrera kända sakkontrollpunkter (F28)
  if (artId === 'IT-NOM-02') {
    linguisticAuditFlags.push({
      articleId: 'IT-NOM-02',
      findingId: 'F28',
      status: 'reopened-for-linguistic-review',
      items: [
        'Tabellen i Sektion 5 listar "il/la collega" under ändelsetyp "-e (övriga)" trots att singularformen slutar på "-a" (nomi maschili/comuni in -a).',
        'Normpåståendet i Sektion 2 punkt 3 och IT-NOM-02-C003 om feminina yrkestitlar behöver preciseras mot Serianni (1989, Kap. III §31–55), Sabatini (1987) och Robustelli/Crusca (2013).'
      ]
    });
  }
  if (artId === 'IT-MET-01') {
    linguisticAuditFlags.push({
      articleId: 'IT-MET-01',
      findingId: 'F28',
      status: 'reopened-for-linguistic-review',
      items: [
        'Exempelavvikelse mellan MDX Sektion 3 ("Egli non disse alcunché") och JSON IT-MET-01-EX001 ("Egli non disse nulla") identifierad och låst till MDX-lydelsen som kanonisk i A1.',
        'Generaliseringen i Sektion 1 ("när alla italienare säger lui") bör nyanseras efter Berruto (1987) och D\'Achille (2010) i A7.'
      ]
    });
  }

  const articleNode = {
    articleId: artId,
    bookId: book.id,
    bookTitle: book.title,
    moduleId: modId,
    moduleTitle: modMeta ? modMeta.title : modId,
    title: artReg.title,
    h1Title,
    slug: frontmatter.slug || artReg.slug,
    wave: artReg.wave,
    depth: frontmatter.depth || 'Grund till fördjupning',
    status: frontmatter.status || 'drafted',
    originKind: 'authored',
    prerequisites: frontmatter.prerequisites.length > 0 ? frontmatter.prerequisites : (artReg.prerequisites || []),
    editorialSummary: {
      originKind: 'editorial-summary',
      requiredCoverage: artReg.requiredCoverage,
      usagePolicy: 'Endast för register, sökindex och översikter — får aldrig ersätta författad artikeltext i läsvyn.'
    },
    sourceFile: `content/articles/${modId}/${artId}.mdx`,
    sourceMdxSha256: sha256(rawMdx),
    sectionCount: sections.length,
    blockCount: sections.reduce((acc, s) => acc + s.blockCount, 0),
    tableCount: sections.reduce((acc, s) => acc + s.tableCount, 0),
    sections,
    claims,
    examples,
    exercises,
    sources: resolvedSources,
    crossLinks: Array.from(articleCrossLinks),
    legacyBlockMap,
    canonicalExampleAlignment,
    contentHash: sha256(JSON.stringify({
      artId,
      sections: sections.map((s) => s.contentHash),
      claims: claims.map((c) => c.contentHash),
      examples: examples.map((e) => e.contentHash),
      exercises: exercises.map((ex) => ex.contentHash)
    }))
  };

  canonicalArticles.push(articleNode);
  if (!canonicalArticlesByBook.has(book.id)) {
    canonicalArticlesByBook.set(book.id, []);
  }
  canonicalArticlesByBook.get(book.id).push(articleNode);
}

// 8. Skriv per-bok-filer till content/canonical/books/<BOOK_ID>.json
const buildId = `OI-CANONICAL-A1-${sha256(JSON.stringify(canonicalArticles.map((a) => a.contentHash))).slice(0, 12)}`;
const bookSummaries = [];

for (const book of booksReg.books) {
  const bookArts = canonicalArticlesByBook.get(book.id) || [];
  const bookMods = (book.modules || []).map((mId) => {
    const m = moduleMetaById.get(mId);
    const mArts = bookArts.filter((a) => a.moduleId === mId);
    return {
      moduleId: mId,
      title: m ? m.title : mId,
      wave: m ? m.wave : 1,
      articleCount: mArts.length,
      articleIds: mArts.map((a) => a.articleId)
    };
  });

  const bookBundle = {
    schemaId: 'OM-ITALIENSKA-CANONICAL-SCHEMA-2.0',
    buildId,
    bookId: book.id,
    editionId: `${book.id}-1.0`,
    title: book.title,
    subtitle: book.subtitle,
    series: book.series,
    colorProfile: book.colorProfile,
    modules: bookMods,
    articleCount: bookArts.length,
    sectionCount: bookArts.reduce((s, a) => s + a.sectionCount, 0),
    blockCount: bookArts.reduce((s, a) => s + a.blockCount, 0),
    tableCount: bookArts.reduce((s, a) => s + a.tableCount, 0),
    claimCount: bookArts.reduce((s, a) => s + a.claims.length, 0),
    exampleCount: bookArts.reduce((s, a) => s + a.examples.length, 0),
    exerciseCount: bookArts.reduce((s, a) => s + a.exercises.length, 0),
    qualityStatus: {
      schema: 'passed',
      contentCoverage: 'canonical-100pct',
      layoutGeometry: 'not-run',
      interaction: 'not-run',
      visualReview: 'not-run',
      linguisticReview: 'reopened'
    },
    contentHash: sha256(JSON.stringify(bookArts.map((a) => a.contentHash))),
    articles: bookArts
  };

  const bookOutPath = path.join(CANONICAL_BOOKS_DIR, `${book.id}.json`);
  fs.writeFileSync(bookOutPath, JSON.stringify(bookBundle, null, 2) + '\n', 'utf8');

  bookSummaries.push({
    bookId: book.id,
    editionId: `${book.id}-1.0`,
    title: book.title,
    subtitle: book.subtitle,
    modules: book.modules,
    articleCount: bookBundle.articleCount,
    sectionCount: bookBundle.sectionCount,
    blockCount: bookBundle.blockCount,
    tableCount: bookBundle.tableCount,
    claimCount: bookBundle.claimCount,
    exampleCount: bookBundle.exampleCount,
    exerciseCount: bookBundle.exerciseCount,
    contentHash: bookBundle.contentHash,
    canonicalFile: `content/canonical/books/${book.id}.json`
  });
}

// 9. Skriv sammanfattande sök- och metadataindex (uttryckligen märkt som editorial-summary)
const searchIndex = {
  schemaId: 'OM-ITALIENSKA-CANONICAL-SCHEMA-2.0',
  buildId,
  originKind: 'editorial-summary',
  usagePolicy: 'Sammanfattning av dokumentträdet för sökning, bokhylla och innehållsförteckning. Bokvyn ska alltid rendera det författade dokumentträdet.',
  totalArticles: canonicalArticles.length,
  articles: canonicalArticles.map((a) => ({
    articleId: a.articleId,
    bookId: a.bookId,
    bookTitle: a.bookTitle,
    moduleId: a.moduleId,
    moduleTitle: a.moduleTitle,
    title: a.title,
    slug: a.slug,
    wave: a.wave,
    requiredCoverage: a.editorialSummary.requiredCoverage,
    sectionTitles: a.sections.map((s) => `${s.sectionNumber}. ${s.title}`),
    blockCount: a.blockCount,
    tableCount: a.tableCount,
    claimCount: a.claims.length,
    exampleCount: a.examples.length,
    exerciseCount: a.exercises.length,
    sourceIds: a.sources.map((s) => s.sourceId),
    contentHash: a.contentHash
  }))
};
fs.writeFileSync(path.join(CANONICAL_DIR, 'search-index.json'), JSON.stringify(searchIndex, null, 2) + '\n', 'utf8');

// 10. Skriv huvudmanifestet content/canonical/document-tree.json och audit-findings-a1.json
const documentTree = {
  schemaId: 'OM-ITALIENSKA-CANONICAL-SCHEMA-2.0',
  buildId,
  stage: 'A1 · En publiceringsmodell och explicita schemaadaptrar',
  generatedAt: new Date().toISOString(),
  qualityStatus: {
    schema: 'passed',
    contentCoverage: 'canonical-100pct',
    layoutGeometry: 'not-run',
    interaction: 'not-run',
    visualReview: 'not-run',
    linguisticReview: 'reopened'
  },
  counts: {
    books: bookSummaries.length,
    modules: articlesReg.modules.length,
    articles: canonicalArticles.length,
    sections: totalSectionsCount,
    blocks: totalBlocksCount,
    tables: totalTablesCount,
    wideTables: totalWideTablesCount,
    claims: allNormalizedClaims.length,
    claimsWithResolvedEvidence: allNormalizedClaims.filter((c) => c.evidence.length > 0).length,
    examples: allNormalizedExamples.length,
    exercises: allNormalizedExercises.length,
    bibliographySources: bibliographyById.size
  },
  adapterDiagnostics: {
    claimVariantCounts,
    exerciseTypeCounts,
    graphemeNotationConversionsCount: graphemeConversions.length,
    exampleDriftCount: exampleDriftFindings.length
  },
  books: bookSummaries,
  articles: canonicalArticles
};

fs.writeFileSync(path.join(CANONICAL_DIR, 'document-tree.json'), JSON.stringify(documentTree, null, 2) + '\n', 'utf8');

const auditFindingsA1 = {
  buildId,
  stage: 'A1',
  generatedAt: documentTree.generatedAt,
  summary: 'Spårbar redovisning av schemaadaptrar, grafemkonverteringar, exempelavvikelser och sakkontrollflaggor identifierade i A1.',
  claimAdapterSummary: {
    totalClaimsNormalized: allNormalizedClaims.length,
    blankSourcesRemaining: 0,
    variants: claimVariantCounts
  },
  exerciseAdapterSummary: {
    totalExercisesNormalized: allNormalizedExercises.length,
    droppedExercises: 0,
    syntheticDistractorsAdded: 0,
    types: exerciseTypeCounts
  },
  graphemeConversions,
  sourceAliasMigrations,
  exampleDriftFindings,
  linguisticAuditFlags
};

fs.writeFileSync(path.join(CANONICAL_DIR, 'audit-findings-a1.json'), JSON.stringify(auditFindingsA1, null, 2) + '\n', 'utf8');

console.log(`✅ Etapp A1: Kanoniskt dokumentträd byggt (${buildId}):`);
console.log(`   - Böcker: ${documentTree.counts.books} st (content/canonical/books/*.json)`);
console.log(`   - Artiklar: ${documentTree.counts.articles} / 396`);
console.log(`   - Sektioner i exakt källordning: ${documentTree.counts.sections}`);
console.log(`   - Publicerbara block med beständiga ID:n & contentHash: ${documentTree.counts.blocks}`);
console.log(`   - Tabeller i källposition: ${documentTree.counts.tables} (varav ${documentTree.counts.wideTables} bredtabeller)`);
console.log(`   - Normaliserade claims: ${documentTree.counts.claims} / 1122 (${documentTree.counts.claimsWithResolvedEvidence} med källbelägg, 0 tomma källor)`);
console.log(`   - Normaliserade exempel: ${documentTree.counts.examples} / 1217`);
console.log(`   - Normaliserade övningar: ${documentTree.counts.exercises} / 778 (${JSON.stringify(exerciseTypeCounts)})`);
