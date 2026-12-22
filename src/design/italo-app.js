const root = document.querySelector('#italo-app');
const home = document.querySelector('#italo-home');
const outlet = document.querySelector('#italo-view');
const themeButton = document.querySelector('#italo-theme');
const tableDialog = document.querySelector('#italo-table-dialog');
const articles = new Map(catalogArticles.map(article => [article.id, article]));
const booksById = new Map(books.map(book => [book.id, book]));
const articlesByBook = new Map(books.map(book => [book.id, catalogArticles.filter(article => article.bookId === book.id)]));
const grammarVolumes = books.map(book => {
  const subjects = new Map();
  for (const article of articlesByBook.get(book.id)) {
    if (!subjects.has(article.moduleId)) subjects.set(article.moduleId, []);
    subjects.get(article.moduleId).push(article);
  }
  return { book, subjects: [...subjects.values()] };
});
const grammarOrder = grammarVolumes.flatMap(volume => volume.subjects.flat());
const bookRequests = new Map();
const exerciseAnswers = new Map();
const searchIndex = new Map(catalogArticles.map(item => [item.id, normalizeSearch([item.id, item.title, item.moduleTitle, item.requiredCoverage, item.bookTitle].join(' '))]));
const exerciseRegistry = new Map();

const quickExercises = quickQuestions.map((question, index) => ({
  exerciseId: 'Språkfråga ' + (index + 1),
  instruction: question.label,
  prompt: question.sentence.replace(/<\/?span>/g, ''),
  options: question.answers.map((text, answer) => ({
    text, correct: answer === question.correct, feedback: question.feedback[answer]
  })),
  solution: question.answers[question.correct],
  explanation: ''
}));

const totalExercises = catalogArticles.reduce((sum, article) => sum + article.exerciseCount, 0);
const esc = escapeHome;
let current = null;
let requestNumber = 0;
let tableTrigger = null;

function loadLocal(key, fallback) {
  try {
    const value = JSON.parse(localStorage.getItem(key));
    if (value == null || typeof value !== typeof fallback || Array.isArray(value) !== Array.isArray(fallback)) return fallback;
    if (Array.isArray(value)) return value.filter(id => typeof id === 'string');
    if (key === workshopStoreKey) return Object.fromEntries(Object.entries(value).filter(([,v]) =>
      Number.isInteger(v?.tries) && Number.isInteger(v.correct) && Number.isInteger(v.level) &&
      (v.due === null || Number.isFinite(v.due))));
    return value;
  } catch {
    return fallback;
  }
}

function saveLocal(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

const motion = createMotion(root, home, loadLocal, saveLocal);
const routeStatus = document.getElementById('route-status');
let completed = new Set(loadLocal(readingStorageKey, []));
let solvedPathExercises = loadLocal(exerciseStorageKey, {});
let dark = loadLocal('omitalienska:dark', false);

function applyTheme() {
  root.dataset.theme = dark ? 'dark' : 'light';
  document.documentElement.dataset.theme = root.dataset.theme;
  themeButton.setAttribute('aria-pressed', String(dark));
  themeButton.title = dark ? 'Ljust läge' : 'Mörkt läge';
}

function href(view, params = {}) {
  return '#' + new URLSearchParams({ view, ...params });
}

function readRoute() {
  const raw = location.hash.slice(1);
  const legacySections = {
    'oi-home-path': 'path', 'oi-home-workshop': 'exercises',
    'oi-home-shelfstage': 'shelf'
  };
  const legacyView = Object.hasOwn(legacySections, raw) ? legacySections[raw] : null;
  const params = new URLSearchParams(legacyView ? { view: legacyView } : raw);
  const view = params.get('view');
  const book = booksById.has(params.get('book')) ? params.get('book') : undefined;
  const article = articles.get(params.get('article'));
  const section = params.get('section');
  if (view === 'reader' || (!view && (article || book || params.has('folio')))) {
    if (article) return { view: 'reader', article, section };
    const folio = Number(params.get('folio'));
    const pilot = params.get('mode') === 'pilot'
      ? legacyPilotFolios.find(item => item.folios?.includes(folio))
      : null;
    if (pilot && articles.has(pilot.articleId)) return { view: 'reader', article: articles.get(pilot.articleId), section };
    const candidates = articlesByBook.get(book || 'G01');
    const legacyArticle = candidates.find(item => folio >= item.startFolio && folio <= item.endFolio);
    if (legacyArticle) return { view: 'reader', article: legacyArticle, section };
    return { view: 'shelf', book };
  }
  if (view === 'exercises') {
    const tool = workshopTools.find(item => item.id === params.get('tool'))?.id;
    if (tool && tool !== 'grammatik') return { view, tool, params };
    if (!tool && !params.has('book') && !params.has('article') && !params.has('item')) return { view };
    const exerciseBook = params.get('book') === 'quick' ? 'quick' : article?.bookId || book || books[0].id;
    const rawIndex = Number(params.get('item'));
    const track = pathPhases.find(phase => phase.id === params.get('track'))?.id;
    const item = Number.isSafeInteger(rawIndex) && rawIndex >= 0 ? rawIndex : 0;
    return { view, tool: 'grammatik', book: exerciseBook, article, track, item };
  }
  if (view === 'shelf') return { view, book, section, query: params.get('q') || '' };
  if (view === 'path') {
    const phase = pathPhases.find(item => item.id === params.get('track'));
    return { view, section: phase ? phaseAnchor(phase.id) : null };
  }
  return { view: 'home' };
}

function loadBook(id) {
  if (!bookRequests.has(id)) {
    const localBook = () => new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = 'data/books/' + encodeURIComponent(id) + '.js';
      script.onload = () => {
        script.remove();
        const book = window.OI_CANONICAL_BOOKS?.[id];
        if (book) resolve(book);
        else reject(new Error('Missing book data'));
      };
      script.onerror = () => { script.remove(); reject(new Error('Book could not be loaded')); };
      document.head.append(script);
    });
    const data = location.protocol === 'file:' ? localBook() :
      fetch('data/books/' + encodeURIComponent(id) + '.json').then(response => {
        if (!response.ok) throw new Error('Book could not be loaded');
        return response.json();
      }).catch(localBook);
    const request = data.then(book => {
      if (!Array.isArray(book?.articles) || !book.articles.length) throw new Error('Missing articles');
      return book;
    }).catch(error => {
      bookRequests.delete(id);
      throw error;
    });
    bookRequests.set(id, request);
  }
  return bookRequests.get(id);
}

function archivePage(name, label, description, content) {
  return '<section class="archive-page"><nav class="breadcrumbs" aria-label="Sökväg">' +
    '<a href="#view=home">Om Italienska</a><span>›</span><span>' + esc(label) +
    '</span></nav><header class="archive-heading"><div><p class="eyebrow">' + esc(label) +
    '</p><h1 tabindex="-1">' + esc(name) + '</h1></div><p>' + esc(description) +
    '</p></header>' + content + '</section>';
}

function folderRow({ title, description, tag, link }, index) {
  return '<a class="folder-item" data-tone="' + index % 4 + '" href="' + esc(link) + '">' +
    '<span class="folder-index" aria-hidden="true">' + String(index + 1).padStart(2, '0') +
    '</span><span class="folder-copy"><strong class="folder-name">' + esc(title) +
    '</strong><span class="folder-description">' + esc(description || '') +
    '</span></span><span class="folder-kind">' + esc(tag || '') +
    '</span><span class="folder-open" aria-hidden="true">↗</span></a>';
}

function directoryVolumeId(bookId) {
  return 'grammatik-' + bookId;
}

function directoryHref(book, section, query) {
  return href('shelf', {
    ...(book ? { book } : {}),
    ...(section ? { section } : {}),
    ...(query ? { q: query } : {})
  });
}

function renderShelf(bookId, query) {
  const book = booksById.get(bookId);
  const volumes = grammarVolumes.filter(volume => !book || volume.book.id === book.id);
  const count = book ? articlesByBook.get(bookId).length : catalogArticles.length;
  const jump = volumes.length > 1 ? '<nav class="directory-jump" aria-label="Hoppa till volym">' +
    volumes.map(({ book }) => '<a data-directory-jump="' + esc(book.id) + '" href="' +
      esc(directoryHref(bookId, directoryVolumeId(book.id), query)) + '">' +
      '<span>' + esc(book.id) + '</span> ' + esc(book.title) + '</a>').join('') + '</nav>' : '';
  const groups = volumes.map(({ book, subjects }) =>
    '<section class="directory-volume" id="' + esc(directoryVolumeId(book.id)) + '" tabindex="-1">' +
    '<header><span class="eyebrow">' + esc(book.id) + '</span><h2>' + esc(book.title) + '</h2>' +
    '<span class="directory-count">' + articlesByBook.get(book.id).length + ' artiklar</span></header>' +
    subjects.map(group =>
      '<section class="directory-subject" id="grammatik-' + esc(group[0].moduleId) + '" tabindex="-1"><h3>' +
      esc(group[0].moduleTitle) + '</h3><ol>' + group.map(article =>
        '<li data-directory-article="' + esc(article.id) + '"><a href="' + esc(articleHref(article)) +
        '"><span>' + esc(article.title) + '</span><span class="directory-id">' + esc(article.id) + '</span></a></li>'
      ).join('') + '</ol></section>'
    ).join('') + '</section>'
  ).join('');
  return archivePage(book?.title || 'Grammatik', book ? 'Grammatik / ' + book.id : 'Innehållsförteckning',
    book?.subtitle || 'Ljud, ordformer, satser, språkvariation och historia.',
    '<div class="directory-tools"><label>Sök i ' + (book ? 'volymen' : 'grammatiken') +
    '<input id="grammar-query" type="search" value="' + esc(query) + '" placeholder="Ämne, artikel eller kod"></label>' +
    '<p id="directory-count" role="status">' + count + ' artiklar</p>' +
    (book ? '<a href="#view=shelf">← Alla volymer</a>' : '') + '</div>' + jump +
    '<div class="grammar-directory">' + groups + '</div>' +
    '<p class="directory-empty" hidden>Inga artiklar matchar sökningen.</p>' +
    (book ? '' : '<p class="archive-note">Italiensk kultur · planerad serie</p>'));
}

function normalizeSearch(text) {
  return text.toLocaleLowerCase('sv').normalize('NFD').replace(/\p{M}/gu, '');
}

function filterDirectory(query) {
  const terms = normalizeSearch(query).trim().split(/\s+/).filter(Boolean);
  let count = 0;
  for (const row of outlet.querySelectorAll('[data-directory-article]')) {
    const item = articles.get(row.dataset.directoryArticle);
    const searchable = searchIndex.get(item.id);
    row.hidden = !terms.every(term => searchable.includes(term));
    if (!row.hidden) count++;
  }
  for (const group of outlet.querySelectorAll('.directory-subject')) {
    group.hidden = !group.querySelector('li:not([hidden])');
  }
  for (const volume of outlet.querySelectorAll('.directory-volume')) {
    const visible = volume.querySelectorAll('li:not([hidden])').length;
    volume.hidden = visible === 0;
    volume.querySelector('.directory-count').textContent = visible + (visible === 1 ? ' artikel' : ' artiklar');
  }
  for (const link of outlet.querySelectorAll('[data-directory-jump]')) {
    const id = directoryVolumeId(link.dataset.directoryJump);
    link.hidden = document.getElementById(id).hidden;
    link.href = directoryHref(current.book, id, query);
  }
  outlet.querySelector('#directory-count').textContent = count + (count === 1 ? ' artikel' : ' artiklar');
  outlet.querySelector('.directory-empty').hidden = count > 0;
}

function exerciseLink(route, item) {
  const params = { book: route.book, item };
  if (route.article && route.book !== 'quick') params.article = route.article.id;
  if (route.track) params.track = route.track;
  return href('exercises', params);
}

function renderExercises(route, book) {
  const selection = route.book === 'quick' ? [] : articlesByBook.get(route.book).filter(article => article.exerciseCount);
  const chapters = book?.articles.filter(article => !route.article || article.articleId === route.article.id) || [];
  const entries = route.book === 'quick' ? quickExercises : chapters.flatMap(article => article.exercises);
  const index = Math.min(route.item, Math.max(0, entries.length - 1));
  const exercise = entries[index];
  const exerciseArticle = articles.get(exercise?.articleId);
  const options = books.map(item => '<option value="' + esc(item.id) + '"' +
    (item.id === route.book ? ' selected' : '') + '>' + esc(item.title) + '</option>').join('');
  const articleOptions = selection.map(article => '<option value="' + esc(article.id) + '"' +
    (route.article?.id === article.id ? ' selected' : '') + '>' + esc(article.title) + '</option>').join('');
  const filters = '<div class="study-filters"><label>Volym<select id="exercise-book">' + options +
    '<option value="quick"' + (route.book === 'quick' ? ' selected' : '') + '>Snabbstart · fem språkfrågor</option></select></label>' +
    (selection.length ? '<label>Artikel<select id="exercise-article"><option value="">Alla artiklar</option>' +
      articleOptions + '</select></label>' : '') + '</div>';
  const navigation = exercise ? '<nav class="exercise-navigation" aria-label="Bläddra bland övningar">' +
    (index > 0 ? '<a href="' + esc(exerciseLink(route, index - 1)) + '">← Föregående</a>' : '<span></span>') +
    '<span>' + (index + 1) + ' / ' + entries.length + '</span>' +
    (index + 1 < entries.length ? '<a href="' + esc(exerciseLink(route, index + 1)) + '">Nästa →</a>' : '<span></span>') +
    '</nav>' : '';
  return archivePage('Grammatikfrågor', 'Studiearkiv / 03 / Uppföljning', 'Välj en volym eller en artikel och öva med facit och förklaringar.',
    '<div class="archive-tools"><a href="#view=exercises">← Alla övningar</a><span>' + totalExercises + ' uppgifter i grammatiken</span>' +
    '<a href="#view=exercises&amp;book=quick">Snabbstart ↗</a>' +
    '<a href="' + esc(workshopHref('repetition', { source: 'grammatik' })) + '">Repetera grammatikfrågor ↗</a>' +
    (route.track ? '<a href="' + esc(phaseHref(route.track)) + '">Till fasen i Lärstigen ↗</a>' : '') + '</div>' + filters +
    (exercise ? '<div class="study-panel exercise-panel">' + navigation + renderExercise(exercise) +
      (exerciseArticle ? '<a class="text-link" href="' + esc(articleHref(exerciseArticle)) + '">Läs artikeln ↗</a>' : '') +
      '</div>' : '<p>Det finns inga övningar i det valda avsnittet.</p>'));
}

function focusSection(id) {
  const target = document.getElementById(id);
  if (!target || target.closest('[hidden]') || !outlet.contains(target)) return false;
  target.focus({ preventScroll: true });
  target.scrollIntoView({ block: 'start' });
  return true;
}

let mathRequest;
function loadMath() {
  if (!mathRequest) mathRequest = new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = 'data/formler.js';
    script.onload = () => {
      script.remove();
      if (!window.OI_MATH) return reject(new Error('Missing expressions'));
      formulaMap = window.OI_MATH;
      resolve();
    };
    script.onerror = () => { script.remove(); reject(new Error('Missing expressions')); };
    document.head.append(script);
  }).catch(error => { mathRequest = null; throw error; });
  return mathRequest;
}

async function renderRoute() {
  const request = ++requestNumber;
  motion.cancel();
  routeStatus.textContent = '';

  if (tableDialog.open) tableDialog.close();
  const route = readRoute();
  const previous = current;
  const sameArticle = previous?.view === 'reader' && route.view === 'reader' &&
    previous.article.id === route.article.id && outlet.querySelector('[data-article-id]')?.dataset.articleId === route.article.id;
  const sameDirectory = route.view === 'shelf' && previous?.view === 'shelf' &&
    route.book === previous.book && route.query === previous.query;
  const samePath = route.view === 'path' && previous?.view === 'path';
  if ((sameArticle || sameDirectory || samePath) && route.section && focusSection(route.section)) {
    current = route;
    return;
  }
  const sameQuiz = previous?.tool === 'grammatik' && route.tool === 'grammatik' &&
    previous.book === route.book && previous.article?.id === route.article?.id && previous.item !== route.item;
  let book, article, grammarReview, failed = false;
  const waiting = setTimeout(() => {
    if (request === requestNumber) routeStatus.textContent = 'Läser in innehållet …';
  }, 100);
  try {
    if (route.view === 'reader') {
      [book] = await Promise.all([loadBook(route.article.bookId), loadMath()]);
      article = book.articles.find(a => a.articleId === route.article.id);
      if (!article) { bookRequests.delete(route.article.bookId); throw new Error('Missing article'); }
    } else if (route.tool === 'grammatik' && route.book !== 'quick') {
      book = await loadBook(route.book);
    } else if (route.tool === 'repetition') {
      grammarReview = await workshopLoadGrammarReview();
    }
  } catch {
    failed = true;
  } finally {
    clearTimeout(waiting);
  }
  if (request !== requestNumber) return;
  routeStatus.textContent = '';
  const kind = !previous || sameQuiz || sameArticle || sameDirectory || samePath || failed ? null :
    route.view === 'reader' ? 'article' : 'page';
  await motion.change(kind, () => {
    if (request !== requestNumber) return;
    stopArticleNavigation();
    current = route;
    home.hidden = route.view !== 'home';
    outlet.hidden = route.view === 'home';
    const header = root.querySelector('.mast');
    header.classList.toggle('home-header', route.view === 'home');
    header.classList.toggle('sub-header', route.view !== 'home');
    const active = route.view === 'reader' ? 'shelf' : route.view;
    root.querySelectorAll('[data-nav]').forEach(link => {
      if (link.dataset.nav === active) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    });
    exerciseRegistry.clear();
    if (!sameQuiz) window.scrollTo(0, 0);
  
    const pageTitle = { home: '', shelf: booksById.get(route.book)?.title || 'Grammatik',
      path: 'Lärstigen', exercises: workshopTools.find(tool => tool.id === route.tool)?.name || 'Övningar', reader: route.article?.title };
    document.title = [pageTitle[route.view], 'Om Italienska'].filter(Boolean).join(' · ');
    try {
      if (failed) throw new Error('Unavailable');
      if (route.view === 'home') outlet.replaceChildren();
      else if (route.view === 'shelf') {
        outlet.innerHTML = renderShelf(route.book, route.query);
        if (route.query) filterDirectory(route.query);
      } else if (route.view === 'path') outlet.innerHTML = renderPath();
      else if (route.view === 'reader') {
        outlet.innerHTML = renderArticleDocument(route.article, article);
        startArticleNavigation();
      } else if (route.tool === 'grammatik') outlet.innerHTML = renderExercises(route, book);
      else outlet.innerHTML = renderWorkshop(route, grammarReview);
    } catch (error) {
      if (!failed) console.error(error);
      outlet.innerHTML = '<div class="page-message"><h1 tabindex="-1">Innehållet kunde inte läsas in</h1>' +
        '<button type="button" data-retry>Försök igen</button> <a href="#view=shelf">Till grammatiken</a></div>';
    }
    motion.enter();
    motion.meter(outlet.querySelector('progress'));
    if (route.view==='home' && location.hash==='#view=home&about=1') {
      home.querySelector('.register h2').focus({preventScroll:true});
      home.querySelector('.register').scrollIntoView();
      return;
    }
    if (route.section && focusSection(route.section)) return;
    if (sameQuiz && outlet.querySelector('[data-option]')) {
      motion.question(outlet.querySelector('.exercise-card'));
      outlet.querySelector('[data-option]').focus();
    } else if (previous) (outlet.hidden ? home : outlet).querySelector('h1')?.focus({ preventScroll: true });
  });
}

root.addEventListener('click', async event => {
  const button = event.target.closest('button');
  if (!button) return;
  if (button.hasAttribute('data-workshop-action')) {
    handleWorkshopAction(button);
  } else if (button === themeButton) {
    dark = !dark;
    applyTheme();
    motion.animate(root.querySelector('.mast'), [{opacity:.86},{opacity:1}], 'local');
    saveLocal('omitalienska:dark', dark);
  } else if (button.hasAttribute('data-retry')) {
    renderRoute();
  } else if (button.dataset.pathToggle) {
    const id = button.dataset.pathToggle;
    updatePathReading(id, !completed.has(id));
  } else if (button.hasAttribute('data-print')) {
    window.print();
  } else if (button.hasAttribute('data-copy-link')) {
    const status = button.parentElement.querySelector('[data-copy-status]');
    try {
      const url = new URL(location.href);
      url.hash = articleHref(current.article, current.section);
      await navigator.clipboard.writeText(url.href);
      status.textContent = 'Länken är kopierad.';
    } catch {
      status.textContent = 'Kopiera länken från adressfältet.';
    }
  } else if (button.hasAttribute('data-expand-table')) {
    const figure = button.closest('.article-table');
    document.querySelector('#italo-table-title').textContent = figure.querySelector('figcaption span').textContent;
    document.querySelector('#italo-table-content').replaceChildren(figure.querySelector('table').cloneNode(true));
    tableTrigger = button;
    tableDialog.showModal();
  } else if (button.hasAttribute('data-option')) {
    const card = button.closest('[data-exercise-id]');
    const exercise = exerciseRegistry.get(card.dataset.exerciseId);
    const optionIndex = Number(button.dataset.option);
    if (exerciseAnswers.get(exercise.exerciseId) === optionIndex) return;
    exerciseAnswers.set(exercise.exerciseId, optionIndex);
    const correct = exercise.options[optionIndex].correct;
    const saved = workshopScore([[workshopGrammarKey(exercise), correct]]);
    rememberPathExercise(exercise, optionIndex);
    const updated = document.createElement('template');
    updated.innerHTML = renderExercise(exercise);
    const feedback = card.querySelector('.exercise-feedback');
    feedback.innerHTML = updated.content.querySelector('.exercise-feedback').innerHTML;
    if (!correct) feedback.insertAdjacentHTML('beforeend', saved ? '<p>Tillagd i <a href="' +
      esc(workshopHref('repetition', { source: 'grammatik' })) + '">repetitionen</a>.</p>' :
      '<p>Webbläsaren kunde inte lägga uppgiften i repetitionen.</p>');
    motion.feedback(feedback);
    const updatedOptions = updated.content.querySelectorAll('[data-option]');
    card.querySelectorAll('[data-option]').forEach((option, index) => {
      option.setAttribute('aria-pressed', updatedOptions[index].getAttribute('aria-pressed'));
      option.dataset.result = updatedOptions[index].dataset.result;
    });
  }
});

tableDialog.addEventListener('close', () => tableTrigger?.focus());

root.addEventListener('change', event => {
  const field = event.target;
  if (field.closest('.workshop-filters')) {
    handleWorkshopChange(field);
  } else if (field.id === 'exercise-book') {
    location.hash = href('exercises', { book: field.value, ...(current.track ? { track: current.track } : {}) });
  } else if (field.id === 'exercise-article') {
    location.hash = href('exercises', { book: current.book, ...(field.value ? { article: field.value } : {}), ...(current.track ? { track: current.track } : {}) });
  } else if (field.dataset.lesson) {
    updatePathReading(field.dataset.lesson, field.checked);
  }
});

root.addEventListener('submit', event => {
  if (event.target.id !== 'workshop-answer') return;
  event.preventDefault();
  workshopGrade(event.target);
});

root.addEventListener('dragstart', event => {
  const tile = event.target.closest('[data-workshop-tile]');
  if (!tile) return;
  event.dataTransfer.setData('application/x-omitalienska-form', tile.textContent);
  event.dataTransfer.effectAllowed = 'copy';
});
root.addEventListener('dragover', event => {
  if (event.target.closest('.workshop-matrix td:has(select)') &&
      event.dataTransfer.types.includes('application/x-omitalienska-form')) event.preventDefault();
});
root.addEventListener('drop', event => {
  const field = event.target.closest('.workshop-matrix td')?.querySelector('select');
  if (!field) return;
  const value = event.dataTransfer.getData('application/x-omitalienska-form');
  if (!value || ![...field.options].some(option => option.value === value)) return;
  event.preventDefault();
  field.value = value;
  field.focus();
});

root.addEventListener('input', event => {
  if (event.target.id === 'grammar-query') {
    current.query = event.target.value;
    current.section = null;
    filterDirectory(current.query);
    history.replaceState(null, '', directoryHref(current.book, null, current.query));
    return;
  }
});

window.addEventListener('storage', event => {
  if (event.key === 'omitalienska:dark') {
    dark = loadLocal(event.key, false);
    applyTheme();
  } else if (event.key === checkpointStorageKey) {
    refreshPathCheckpoints();
  } else if (event.key === readingStorageKey) {
    completed = new Set(loadLocal(readingStorageKey, []));
    refreshPathReading();
  } else if (event.key === exerciseStorageKey) {
    solvedPathExercises = loadLocal(exerciseStorageKey, {});
    for (const link of outlet.querySelectorAll('[data-path-exercises]')) {
      link.textContent = pathExerciseStatus(link.dataset.pathExercises);
    }
  }
});

window.addEventListener('hashchange', event => {
  if (event.newURL && event.newURL !== location.href) return;
  if (location.hash !== '#italo-main') renderRoute();
});
applyTheme();
renderRoute();

// Scale wide mathematical arrays to the printable line, leaving the source tree intact.
window.addEventListener('beforeprint', () => {
  for (const math of outlet.querySelectorAll('.formula math')) {
    math.style.setProperty('--print-size', Math.min(1, 620 / Math.max(1, math.getBoundingClientRect().width)) + 'em');
  }
});
