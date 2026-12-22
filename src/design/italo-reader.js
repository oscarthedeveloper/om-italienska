// Shared by the article and study views.
function escapeHome(value) {
  const entities = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  return String(value ?? '').replace(/[&<>"']/g, character => entities[character]);
}

function formatInlineMd(text) {
  return escapeHome(text)
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/\*([^*]+)\*/g, '<em>$1</em>')
    .replace(/\x60([^\x60]+)\x60/g, '<code>$1</code>');
}

function articleHref(article, section) {
  const params = new URLSearchParams({ view: 'reader', article: article.id });
  if (section) params.set('section', section);
  return '#' + params;
}

function formula(raw, display=false) {
  const result = Object.hasOwn(formulaMap, raw) ? formulaMap[raw] : '';
  return '<span class="formula' + (display ? ' formula-display' : '') + '" data-expression="' +
    escapeHome(raw) + '" tabindex="0">' + (result || escapeHome(raw)) + '</span>';
}

// Convert authoring-file references only when the catalogue supplies a destination.
function studyLinks(html) {
  if (!html.includes('file:///')) return html;
  return html.replace(/\[([^\]]+)\]\((file:\/\/\/[^)]+)\)/g, (original, label, file) => {
    const path = file.replace(/<[^>]+>/g, '');
    const name = label.replace(/<[^>]+>/g, '');
    const id = path.match(/\/(IT-[A-Z0-9-]+)\.mdx$/)?.[1];
    const subject = name.split(':')[0].trim();
    const meta = articles.get(id);
    const link = meta ? articleHref(meta) :
      catalogArticles.some(a => a.moduleId === subject) ? directoryHref(null, 'grammatik-' + subject) :
      href('shelf', { q: name });
    return '<a class="oi-crosslink" data-study-link href="' + escapeHome(link) + '">' + name + '</a>';
  });
}

function renderBlock(block) {
  const tables = comparisons(block);
  if (tables) return comparisonHTML(block,tables);
  if (block.type !== 'code' && block.type !== 'math-display' && block.type !== 'table' && block.html) {
    block = {...block,html:readingMarkup(block.html)};
  }
  if (block.type === 'math-display') return formula(block.expression, true);
  if (block.html?.includes('$') && block.type !== 'table') {
    return studyLinks(block.html).replace(/(\$\$?)([^$]+?)\1/g, (_, delim, raw) => formula(raw, delim.length === 2));
  }
  if (block.type !== 'table') return studyLinks(block.html || "") || '<p>' + formatInlineMd(block.text) + '</p>';
  const label = block.sectionTitle || 'Tabell';
  const headers = block.headersHtml || block.headers.map(formatInlineMd);
  const rows = block.rowsHtml || block.rows.map(row => row.map(formatInlineMd));
  return '<figure class="article-table"><figcaption><span>' + escapeHome(label) +
    '</span><button type="button" data-expand-table>Förstora tabellen ↗</button></figcaption>' +
    '<div class="table-scroll" tabindex="0" role="region" aria-label="' + escapeHome(label) +
    '"><table><thead><tr>' + headers.map(cell => '<th scope="col">' + studyLinks(cell) + '</th>').join('') +
    '</tr></thead><tbody>' + rows.map(row => '<tr>' + row.map(cell => '<td>' + studyLinks(cell) + '</td>').join('') +
    '</tr>').join('') + '</tbody></table></div></figure>';
}

function renderExercise(exercise) {
  exerciseRegistry.set(exercise.exerciseId, exercise);
  const selected = exerciseAnswers.get(exercise.exerciseId);
  const choice = exercise.options[selected];
  return '<div class="exercise-card" data-exercise-id="' + escapeHome(exercise.exerciseId) + '">' +
    '<span class="eyebrow">' + escapeHome(exercise.exerciseId) + '</span>' +
    '<p class="exercise-instruction">' + formatInlineMd(exercise.instruction) + '</p>' +
    '<p>' + formatInlineMd(exercise.prompt) + '</p><div class="exercise-options">' +
    exercise.options.map((option, index) => {
      const isSelected = index === selected;
      const result = isSelected ? (option.correct ? 'correct' : 'wrong') : '';
      return '<button type="button" data-option="' + index + '" aria-pressed="' + isSelected +
        '" data-result="' + result + '">' + formatInlineMd(option.text) + '</button>';
    }).join('') + '</div><div class="exercise-feedback" role="status">' +
    (choice ? '<p><strong>' + (choice.correct ? 'Rätt svar.' : 'Det svaret stämmer inte.') +
      '</strong> ' + formatInlineMd(choice.feedback) + '</p><p><strong>Facit</strong> ' +
      formatInlineMd(exercise.solution) + '</p><p>' + formatInlineMd(exercise.explanation) + '</p>' : '') +
    '</div></div>';
}

function renderGrammarNavigation(meta) {
  const volumes = grammarVolumes.map(({ book, subjects }) =>
    '<details class="chapter-volume"' + (book.id === meta.bookId ? ' open' : '') +
    '><summary><span>' + escapeHome(book.id) + '</span> ' + escapeHome(book.title) + '</summary>' +
    subjects.map(group =>
      '<details class="chapter-subject"' + (group[0].moduleId === meta.moduleId ? ' open' : '') +
      '><summary>' + escapeHome(group[0].moduleTitle) + '</summary><ul>' +
      group.map(item => '<li><a href="' + escapeHome(articleHref(item)) + '"' +
        (item.id === meta.id ? ' aria-current="page"' : '') + '>' +
        escapeHome(item.title) + '</a></li>').join('') +
      '</ul></details>'
    ).join('') + '</details>'
  ).join('');
  return '<aside class="document-sidebar"><details class="chapter-list" open>' +
    '<summary>Ämnesmeny</summary><nav aria-label="Grammatikens ämnen">' +
    '<a class="chapter-directory" href="#view=shelf">Hela innehållsförteckningen ↗</a>' +
    volumes + '</nav></details></aside>';
}

function renderArticleDocument(meta, article) {
  const esc = escapeHome;
  const section = (number, title, body, id) =>
    '<section class="article-section" id="' + esc(id) + '" tabindex="-1"><span class="section-number" aria-hidden="true">' +
    esc(number) + '</span><div class="article-section-body"><h2>' + esc(title) + '</h2>' + body + '</div></section>';
  const sections = article.sections.map(item =>
    section(String(item.sectionNumber).padStart(2, '0'), item.title, item.blocks.map(block =>
      '<div class="article-block" data-content-block="' + esc(block.blockId) + '"' +
      (block.type === 'heading' ? ' id="' + esc(block.blockId) + '" tabindex="-1"' : '') +
      '>' + renderBlock(block) + '</div>'
    ).join(''), item.sectionId)
  ).join('');
  const examples = article.examples.map(example =>
    '<figure class="example" data-example-id="' + esc(example.exampleId) + '"><strong lang="it">' +
    esc(example.italian) + '</strong><p>' + esc(example.swedish) + '</p><p>' + esc(example.analysis || '') +
    '</p><figcaption>' + [example.exampleId, example.register, example.sourceId].filter(Boolean).map(esc).join(' · ') +
    '</figcaption></figure>'
  ).join('');
  const evidence = article.claims.map(claim =>
    '<li data-claim-id="' + esc(claim.claimId) + '"><p><strong>' + esc(claim.claimId) + '</strong> ' +
    esc(claim.statement) + '</p><ul>' + claim.evidence.map(item => '<li>' + esc(item.citation) + '</li>').join('') + '</ul></li>'
  ).join('');
  const sources = article.sources.map(source =>
    '<li data-source-id="' + esc(source.sourceId) + '">' + esc(source.citation) + '</li>'
  ).join('');
  const extras = [
    ['Belägg', examples, 'italo-examples'],
    ['Övningar', article.exercises.map(renderExercise).join(''), 'italo-exercises'],
    ['Källor och källbelägg', '<ul>' + sources + '</ul><ul>' + evidence + '</ul>', 'italo-sources']
  ].filter(([, body]) => body);
  const tocLink = (title, id) => '<a href="' + esc(articleHref(meta, id)) + '" data-outline-target="' +
    esc(id) + '">' + esc(title) + '</a>';
  const toc = article.sections.map(item => {
    const headings = item.blocks.filter(block => block.type === 'heading');
    return '<li>' + tocLink(String(item.sectionNumber).padStart(2, '0') + ' · ' + item.title, item.sectionId) +
      (headings.length ? '<ol>' + headings.map(block => '<li>' + tocLink(block.title, block.blockId) + '</li>').join('') + '</ol>' : '') +
      '</li>';
  }).join('') + extras.map(([title, , id]) => '<li>' + tocLink(title, id) + '</li>').join('');
  const index = grammarOrder.indexOf(meta);
  const prev = grammarOrder[index - 1];
  const next = grammarOrder[index + 1];
  const pagerLink = (item, label) => item ? '<a href="' + esc(articleHref(item)) + '"><span class="eyebrow">' +
    label + '</span><strong>' + esc(item.title) + '</strong></a>' : '<span></span>';
  return '<div class="document-layout">' + renderGrammarNavigation(meta) +
    '<article class="document-main" data-article-id="' + esc(article.articleId) + '">' +
    '<header class="document-heading"><nav class="breadcrumbs" aria-label="Sökväg"><a href="#view=shelf">Grammatik</a>' +
    '<span>›</span><a href="#view=shelf&amp;book=' + esc(meta.bookId) + '">' + esc(meta.bookTitle) + '</a>' +
    '<span>· ' + esc(meta.id) + '</span></nav><h1 tabindex="-1">' + esc(meta.title) + '</h1>' +
    '<p class="document-subtitle">' + esc(meta.moduleTitle) + '</p><p class="document-intro">' +
    esc(meta.requiredCoverage) + '</p><div class="document-tools"><button type="button" data-copy-link>Kopiera länk</button>' +
    '<button type="button" data-print>Skriv ut</button><span data-copy-status role="status"></span></div></header>' +
    '<details class="article-toc" open><summary>På den här sidan</summary><nav aria-label="På den här sidan"><ol>' +
    toc + '</ol></nav></details><div class="document-sections">' + sections + extras.map(([title, body, id], i) =>
      section('+' + (i + 1), title, body, id)).join('') + renderPathInArticle(meta) + '</div><nav class="document-end" aria-label="Artikelbläddring">' +
    pagerLink(prev, '← Föregående artikel') + pagerLink(next, 'Nästa artikel →') +
    '</nav></article></div>';
}

// Use the same disclosure controls at every width and keep the current heading marked.
let releaseArticleNavigation = null;

function stopArticleNavigation() {
  releaseArticleNavigation?.();
  releaseArticleNavigation = null;
}

function startArticleNavigation() {
  const chapterList = outlet.querySelector('.chapter-list');
  const outline = outlet.querySelector('.article-toc');
  const wideChapters = matchMedia('(min-width: 901px)');
  const wideOutline = matchMedia('(min-width: 1200px)');
  const syncChapters = () => { chapterList.open = wideChapters.matches; };
  const syncOutline = () => { outline.open = wideOutline.matches; };
  syncChapters();
  syncOutline();
  wideChapters.addEventListener('change', syncChapters);
  wideOutline.addEventListener('change', syncOutline);

  const entries = [...outline.querySelectorAll('[data-outline-target]')].map(link =>
    ({ link, target: document.getElementById(link.dataset.outlineTarget) })
  );
  let active = null;
  let frame = 0;
  const highlight = () => {
    frame = 0;
    const readingLine = Math.min(145, innerHeight * 0.22);
    let next = entries[0]?.link;
    for (const { link, target } of entries) {
      if (!target || target.getBoundingClientRect().top > readingLine) break;
      next = link;
    }
    if (active === next) return;
    active?.removeAttribute('aria-current');
    next?.setAttribute('aria-current', 'location');
    active = next;
  };
  const queueHighlight = () => {
    if (!frame) frame = requestAnimationFrame(highlight);
  };
  window.addEventListener('scroll', queueHighlight, { passive: true });
  window.addEventListener('resize', queueHighlight);
  queueHighlight();
  releaseArticleNavigation = () => {
    wideChapters.removeEventListener('change', syncChapters);
    wideOutline.removeEventListener('change', syncOutline);
    window.removeEventListener('scroll', queueHighlight);
    window.removeEventListener('resize', queueHighlight);
    cancelAnimationFrame(frame);
  };
}
