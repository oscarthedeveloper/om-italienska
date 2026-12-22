const workshopTools = [
  { id: 'verbdrillen', name: 'Verbdrillen', group: 'Former', description: 'Böj italienska verb person för person och slå upp hela paradigm.', count: workshopData.verbs.length + ' verb · ' + workshopData.tenses.length + ' tempus och modus' },
  { id: 'tabellpussel', name: 'Tabellpussel', group: 'Former', description: 'Fyll i tabeller för artiklar, pronomen, kongruens och verb.', count: workshopData.tables.length + ' tabeller · ' + workshopData.cellCount + ' rutor' },
  { id: 'konstruktioner', name: 'Konstruktionsdrillen', group: 'Satser', description: 'Välj vilka former som passar i ett sammanhang och läs förklaringen.', count: workshopData.constructions.length + ' sammanhang · ' + workshopData.constructions.length * 2 + ' luckor' },
  { id: 'ordfoljd', name: 'Ordföljd', group: 'Satser', description: 'Bygg frågor, bisatser och meningar med italienska klitiker.', count: workshopData.syntax.length + ' meningar · 6 teman' },
  { id: 'skrivdrillen', name: 'Skrivdrillen', group: 'Satser', description: 'Skriv italienska svar från grunden, översätt meningar och bygg om uttryck.', count: workshopData.writing.tasks.length + ' skrivuppgifter · 7 teman' },
  { id: 'ordkort', name: 'Ordkort', group: 'Ordförråd', description: 'Översätt mellan svenska och italienska med flerval eller fritext.', count: workshopData.decks.length + ' lekar · ' + workshopData.wordCount + ' kort' },
  { id: 'kunskapsprov', name: 'Kunskapsprov', group: 'Uppföljning', description: 'Pröva vad du kan efter en fas i Lärstigen och hitta avsnitt att läsa om.', count: Object.keys(workshopData.checkpoints).length + ' prov · ' + Object.values(workshopData.checkpoints).flat().length + ' frågor' },
  { id: 'repetition', name: 'Repetition', group: 'Uppföljning', description: 'Öva igen på verbformer, konstruktioner, meningar, skrivuppgifter, tabeller, ord och grammatikfrågor som du missat.' },
  { id: 'grammatik', name: 'Grammatikfrågor', group: 'Uppföljning', description: 'Arbeta med uppgifterna som hör till grammatikens artiklar.', count: catalogArticles.reduce((sum, article) => sum + article.exerciseCount, 0) + ' artikeluppgifter' },
];
const workshopReviewTools = workshopTools.filter(tool => tool.id !== 'repetition');
const workshopStoreKey = 'omitalienska:workshop-v1';
const workshopDay = 86_400_000;
const workshopIntervals = [1, 3, 7, 14];
const workshopVerbGroups = {
  '-are': 'Regelbundna -are', '-ere': 'Regelbundna -ere', '-ire': 'Regelbundna -ire', '-isc-': 'Verb med -isc-',
  essere: 'Rörelse och förändring med essere', reflexive: 'Reflexiva verb', oregelbundna: 'Oregelbundna verb',
};
const workshopTenseArticles = {
  present: 'IT-TAM-01', imperfect: 'IT-TAM-03', remote: 'IT-TAM-04', perfect: 'IT-TAM-02',
  pluperfect: 'IT-TAM-05', future: 'IT-TAM-07', conditional: 'IT-MOD-10',
  subjunctive: 'IT-MOD-02', subImperfect: 'IT-MOD-04', imperative: 'IT-MOD-12',
};
let workshop;

function workshopHref(tool, params = {}) {
  return href('exercises', tool ? { tool, ...params } : {});
}

function workshopProgress() {
  return loadLocal(workshopStoreKey, {});
}

function workshopScore(attempts) {
  const progress = workshopProgress();
  const now = Date.now();
  for (const [key, correct] of attempts) {
    const prior = progress[key] || { tries: 0, correct: 0, level: 0, due: null };
    const next = { ...prior, tries: prior.tries + 1, correct: prior.correct + Number(correct) };
    if (!correct) {
      next.level = 0;
      next.due = now;
    } else if (prior.due !== null && prior.due <= now) {
      const interval = workshopIntervals[prior.level];
      next.due = interval ? now + interval * workshopDay : null;
      next.level++;
    }
    progress[key] = next;
  }
  return saveLocal(workshopStoreKey, progress);
}

function workshopShuffle(items) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function workshopNormalize(value) {
  return value.normalize('NFC').toLowerCase().trim().replace(/[’‘]/g, "'").replace(/\s+/g, ' ');
}

function workshopMatches(value, answers) {
  return answers.some(answer => workshopNormalize(answer) === workshopNormalize(value));
}

function workshopWritingNormalize(value) {
  return workshopNormalize(value).replace(/[.!?]+$/u, '').trimEnd();
}

function workshopWritingResult(value, answers) {
  const normalized = workshopWritingNormalize(value);
  const expected = answers.map(workshopWritingNormalize);
  if (expected.includes(normalized)) return 'correct';
  const withoutAccents = text => text.normalize('NFD').replace(/\p{M}/gu, '');
  return expected.some(answer => withoutAccents(answer) === withoutAccents(normalized)) ? 'accent' : 'different';
}

function workshopSelect(name, label, items, value) {
  return '<label>' + esc(label) + '<select name="' + name + '">' +
    items.map(([id, text]) => '<option value="' + esc(id) + '"' + (id === value ? ' selected' : '') + '>' + esc(text) + '</option>').join('') +
    '</select></label>';
}

function workshopButton(text, action, disabled = false) {
  return '<button type="button" data-workshop-action="' + action + '"' + (disabled ? ' disabled' : '') + '>' + esc(text) + '</button>';
}

function workshopSource(id) {
  const article = articles.get(id);
  return article ? '<a class="text-link" href="' + esc(articleHref(article)) + '">Läs i grammatiken · ' + esc(article.title) + ' ↗</a>' : '';
}

function workshopCatalog() {
  const due = Object.values(workshopProgress()).filter(record => record.due !== null && record.due <= Date.now()).length;
  const groupNames = ['Former', 'Satser', 'Ordförråd', 'Uppföljning'];
  const groups = groupNames.map(group => '<section class="workshop-group"><h2>' + group + '</h2><div class="folder-list">' +
    workshopTools.filter(tool => tool.group === group).map(tool => folderRow({
      title: tool.name, description: tool.description,
      tag: tool.id === 'repetition' ? due + ' redo nu' : tool.count,
      link: workshopHref(tool.id),
    }, workshopTools.indexOf(tool))).join('') + '</div></section>').join('');
  return archivePage('Övningar', 'Studiearkiv / 03', 'Välj ett verktyg för att träna italienskans former, satser eller ordförråd.',
    '<figure class="workshop-diagram"><figcaption>En italiensk sats</figcaption>' +
    '<div lang="it"><span>Non<small lang="sv">negation</small></span><span>glielo<small lang="sv">pronomenkluster</small></span>' +
    '<span>posso spiegare<small lang="sv">verbkedja</small></span><span>adesso.<small lang="sv">tidsadverbial</small></span></div>' +
    '<p>Jag kan inte förklara det för honom eller henne nu. ' + workshopSource('IT-CLI-02') + '</p></figure>' +
    '<div class="workshop-catalog">' + groups + '</div>');
}

function workshopVerbItems(config) {
  return workshopData.verbs.filter(verb => (config.group === 'all' || config.group === verb.group) &&
    (config.verb === 'all' || config.verb === verb.lemma)).flatMap(verb =>
    workshopData.tenses.filter(([id]) => config.tense === 'all' || config.tense === id).flatMap(([id, title, people]) =>
      people.map((person, index) => ({
        key: 'verbdrillen:' + verb.lemma + ':' + id + ':' + index, type: 'word', title: verb.lemma,
        subtitle: title + ' · ' + person, prompt: verb.sv, answers: verb.forms[id][index],
        choices: verb.forms[id].flat(), article: workshopTenseArticles[id], kind: 'verb',
      }))));
}

function workshopWordItems(deckId = 'all') {
  return workshopData.decks.filter(deck => deckId === 'all' || deck.id === deckId).flatMap(deck => {
    const choices = deck.cards.map(item => item.answers[0]);
    return deck.cards.map(card => ({
      key: 'ordkort:' + deck.id + ':' + card.id, type: 'word', deck: deck.id, title: deck.title,
      subtitle: 'Svenska → italienska', prompt: card.prompt, answers: card.answers, choices, kind: 'vocab',
    }));
  });
}

function workshopBank(tool, config) {
  if (tool === 'verbdrillen') return workshopVerbItems(config);
  if (tool === 'ordkort') return workshopWordItems(config.deck);
  if (tool === 'skrivdrillen') {
    return workshopData.writing.tasks.filter(item => (config.group === 'all' || item.group === config.group) &&
      (config.writingMode === 'all' || item.mode === config.writingMode)).map(item => ({
      ...item, key: tool + ':' + item.id, type: 'writing',
      title: workshopData.writing.modes[item.mode], subtitle: pathPhases.find(phase => phase.id === item.group).title,
    }));
  }
  const [entries, type] = {
    konstruktioner: [workshopData.constructions, 'construction'], ordfoljd: [workshopData.syntax, 'syntax'],
    tabellpussel: [workshopData.tables, 'table'],
  }[tool];
  return entries.filter(item => config.group === 'all' || item.group === config.group)
    .filter(item => type !== 'table' || config.table === 'all' || config.table === item.id)
    .map(item => ({ ...item, key: tool + ':' + item.id, type, subtitle: item.theme || item.group }));
}

function workshopGrammarKey(exercise) {
  return 'grammatik:' + (exercise.articleId || 'quick') + ':' + exercise.exerciseId;
}

function workshopQuizItem(exercise, tool, phase) {
  const article = articles.get(exercise.articleId);
  return {
    key: tool === 'grammatik' ? workshopGrammarKey(exercise) : 'kunskapsprov:' + exercise.exerciseId,
    type: 'quiz', exercise, article: exercise.articleId, phase,
    title: article?.title || 'Snabbstart',
    subtitle: tool === 'grammatik' ? 'Grammatikfrågor' : 'Kunskapsprov · ' + phase.title,
  };
}

function workshopCheckpointItems(phase) {
  return workshopData.checkpoints[phase.id].map(exercise => workshopQuizItem(exercise, 'kunskapsprov', phase));
}

async function workshopLoadGrammarReview() {
  const pending = Object.entries(workshopProgress()).filter(([key, record]) => key.startsWith('grammatik:') && record.due !== null);
  const articleIds = new Set(pending.map(([key]) => key.split(':')[1]));
  const bookIds = new Set([...articleIds].map(id => articles.get(id)?.bookId).filter(Boolean));
  const loaded = await Promise.all([...bookIds].map(loadBook));
  const exercises = loaded.flatMap(book => book.articles.filter(article => articleIds.has(article.articleId)).flatMap(article => article.exercises));
  if (articleIds.has('quick')) exercises.push(...quickExercises);
  return exercises.map(exercise => workshopQuizItem(exercise, 'grammatik'));
}

function workshopReviewItems(progress, filter, toolFilter) {
  const now = Date.now();
  const ids = Object.keys(progress).filter(key => progress[key].due !== null &&
    (filter === 'all' || progress[key].due <= now) && (toolFilter === 'all' || key.startsWith(toolFilter + ':')));
  if (!ids.length) return [];
  const order = new Map(ids.sort((a, b) => progress[a].due - progress[b].due).map((key, index) => [key, index]));
  const all = { group: 'all', verb: 'all', tense: 'all', table: 'all', writingMode: 'all' };
  const bank = workshopReviewTools.flatMap(tool => {
    if (!ids.some(key => key.startsWith(tool.id + ':'))) return [];
    if (tool.id === 'ordkort') return workshopWordItems();
    if (tool.id === 'grammatik') return workshop.grammarReview;
    if (tool.id === 'kunskapsprov') return pathPhases.flatMap(workshopCheckpointItems);
    return workshopBank(tool.id, all);
  });
  return bank.filter(item => order.has(item.key)).sort((a, b) => order.get(a.key) - order.get(b.key));
}

function workshopFilters(tool, config) {
  const all = label => [['all', label]];
  const mode = (options) => workshopSelect('mode', 'Svarssätt', options, config.mode);
  const writePick = [['write', 'Skriv svar'], ['pick', 'Välj svar']];
  const length = () => workshopSelect('length', 'Uppgifter per omgång', [['10', '10'], ['20', '20'], ['all', 'Alla i urvalet']], config.length);
  if (tool === 'verbdrillen') {
    const verbs = workshopData.verbs.filter(verb => config.group === 'all' || verb.group === config.group);
    return workshopSelect('group', 'Verbgrupp', [...all('Alla grupper'), ...Object.entries(workshopVerbGroups)], config.group) +
      workshopSelect('verb', 'Verb', [...all('Alla verb'), ...verbs.map(verb => [verb.lemma, verb.lemma + ' · ' + verb.sv])], config.verb) +
      workshopSelect('tense', 'Tempus eller modus', [...all('Alla tempus och modus'), ...workshopData.tenses.map(([id, title]) => [id, title])], config.tense) +
      mode([...writePick, ['matrix-write', 'Fyll böjningstabell'], ['matrix-pick', 'Pussla böjningstabell'], ['reference', 'Visa böjningstabell']]) +
      (writePick.some(([id]) => id === config.mode) ? length() : '');
  }
  if (tool === 'ordkort') {
    const progress = workshopProgress();
    const deckOptions = workshopData.decks.map(deck => {
      const solved = deck.cards.filter(card => progress['ordkort:' + deck.id + ':' + card.id]?.correct).length;
      return [deck.id, deck.level + ' · ' + deck.title + ' (' + solved + '/' + deck.cards.length + ')'];
    });
    return workshopSelect('deck', 'Kortlek · antal kort rätt någon gång', deckOptions, config.deck) +
      workshopSelect('direction', 'Riktning', [['sv-it', 'Svenska → italienska'], ['it-sv', 'Italienska → svenska']], config.direction) +
      mode(config.direction === 'sv-it' ? writePick : [['pick', 'Välj svensk betydelse']]) + length();
  }
  if (tool === 'skrivdrillen') {
    return workshopSelect('group', 'Tema', [...all('Alla teman'), ...pathPhases.map(phase => [phase.id, phase.title])], config.group) +
      workshopSelect('writingMode', 'Uppgiftstyp', [...all('Alla uppgiftstyper'), ...Object.entries(workshopData.writing.modes)], config.writingMode) +
      length();
  }
  if (tool === 'kunskapsprov') {
    return workshopSelect('track', 'Fas i Lärstigen', pathPhases.map((phase, index) =>
      [phase.id, pathNumber(index + 1) + ' · ' + phase.title]), workshop.phase.id);
  }
  if (tool === 'repetition') {
    const pending = Object.entries(workshopProgress()).filter(([key, record]) => record.due !== null &&
      (config.reviewTool === 'all' || key.startsWith(config.reviewTool + ':'))).map(([, record]) => record);
    const ready = pending.filter(record => record.due <= Date.now()).length;
    return workshopSelect('due', 'Urval', [['now', 'Redo nu (' + ready + ')'], ['all', 'Även kommande (' + pending.length + ')']], config.due) +
      workshopSelect('reviewTool', 'Verktyg', [...all('Alla verktyg'), ...workshopReviewTools.map(item => [item.id, item.name])], config.reviewTool);
  }
  const entries = { konstruktioner: workshopData.constructions, ordfoljd: workshopData.syntax, tabellpussel: workshopData.tables }[tool];
  const groups = [...new Map(entries.map(item => [item.group, item.theme || item.group]))];
  const group = workshopSelect('group', 'Tema', [...all('Alla teman'), ...groups], config.group);
  return tool === 'tabellpussel' ? group + workshopSelect('table', 'Tabell', [
    ...all('Alla tabeller'), ...entries.filter(item => config.group === 'all' || item.group === config.group).map(item => [item.id, item.title])
  ], config.table) + mode([writePick[0], ['pick', 'Välj eller dra svar'], ['reference', 'Visa facit']]) : group;
}

function workshopVerbMatrix(verb, config) {
  const tenses = workshopData.tenses.filter(([id]) => config.tense === 'all' || config.tense === id);
  const rows = [];
  const keys = [];
  for (const [id, title, people] of tenses) {
    people.forEach((person, index) => {
      rows.push([(tenses.length > 1 ? title + ' · ' : '') + person, verb.forms[id][index]]);
      keys.push(['verbdrillen:' + verb.lemma + ':' + id + ':' + index]);
    });
  }
  return {
    type: 'table', title: verb.lemma, subtitle: 'Verbdrillen · tabellstudie', columns: ['Form'], rows, keys,
    description: verb.sv + '. Fyll i en giltig form per rad. Skriv hela verbformen, inklusive hjälpverb och reflexivt pronomen där det behövs.',
    article: workshopTenseArticles[config.tense],
  };
}

function workshopStartRound() {
  const { tool, config } = workshop;
  const verbTable = tool === 'verbdrillen' && (config.mode === 'reference' || config.mode.startsWith('matrix-'));
  if (verbTable && config.verb === 'all') {
    config.verb = workshopData.verbs.find(verb => config.group === 'all' ? verb.lemma === 'parlare' : verb.group === config.group).lemma;
  }
  const progress = workshopProgress();
  const review = tool === 'repetition';
  const items = verbTable && config.mode !== 'reference'
    ? [workshopVerbMatrix(workshopData.verbs.find(verb => verb.lemma === config.verb), config)]
    : review ? workshopReviewItems(progress, config.due, config.reviewTool)
      : tool === 'kunskapsprov' ? workshopCheckpointItems(workshop.phase) : workshopBank(tool, config);
  workshop.items = review || tool === 'kunskapsprov' || config.mode === 'reference' ? items : workshopShuffle(items)
    .sort((a, b) => Number(Boolean(progress[a.key])) - Number(Boolean(progress[b.key])));
  if (['verbdrillen', 'ordkort', 'skrivdrillen'].includes(tool) && !verbTable && config.length !== 'all') {
    workshop.items = workshop.items.slice(0, Number(config.length));
  }
  workshop.index = 0;
  workshop.roundCorrect = 0;
  workshop.roundAttempts = 0;
  workshop.feedback = null;
  workshop.order = [];
  workshop.pieces = [];
  workshop.currentKey = null;
  workshop.missed = [];
  workshop.checkpointSaved = true;
}

function workshopConfig(tool, params) {
  const config = { group: 'all', tense: 'present', verb: 'all', table: 'all', deck: workshopData.decks[0].id,
    direction: 'sv-it', mode: 'write', writingMode: 'all', due: 'now', reviewTool: 'all', length: '10' };
  if (tool === 'verbdrillen') {
    const verb = workshopData.verbs.find(item => item.lemma === params.get('verb'));
    if (verb) config.verb = verb.lemma;
    const group = params.get('group');
    if (Object.hasOwn(workshopVerbGroups, group) && (!verb || verb.group === group)) config.group = group;
    if (workshopData.tenses.some(([id]) => id === params.get('tense'))) config.tense = params.get('tense');
  } else if (tool === 'ordkort') {
    const deck = workshopData.decks.find(item => item.id === params.get('deck'));
    if (deck) config.deck = deck.id;
  } else if (tool === 'skrivdrillen') {
    const group = params.get('group') || params.get('track');
    if (pathPhases.some(phase => phase.id === group)) config.group = group;
    const mode = params.get('writingMode');
    if (Object.hasOwn(workshopData.writing.modes, mode)) config.writingMode = mode;
  } else if (tool === 'repetition') {
    if (workshopReviewTools.some(item => item.id === params.get('source'))) config.reviewTool = params.get('source');
  } else {
    const entries = { konstruktioner: workshopData.constructions, ordfoljd: workshopData.syntax, tabellpussel: workshopData.tables }[tool];
    const group = params.get('group');
    if (entries?.some(item => item.group === group)) config.group = group;
    if (tool === 'tabellpussel') {
      const table = entries.find(item => item.id === params.get('table'));
      if (table) {
        config.group = table.group;
        config.table = table.id;
      }
    }
  }
  return config;
}

function renderWorkshop(route, grammarReview = []) {
  const { tool, params } = route;
  if (!tool) return workshopCatalog();
  const phase = pathPhases.find(item => item.id === params.get('track')) || (tool === 'kunskapsprov' ? pathPhases[0] : null);
  workshop = { tool, phase, grammarReview, config: workshopConfig(tool, params) };
  workshopStartRound();
  const entry = workshopTools.find(item => item.id === tool);
  const link = phase ? '<a href="' + esc(phaseHref(phase.id)) + '">Till fasen i Lärstigen ↗</a>' :
    '<a href="#view=exercises&amp;tool=grammatik">Grammatikfrågor ↗</a>';
  return archivePage(entry.name, 'Studiearkiv / 03 / ' + entry.group, entry.description,
    '<div class="archive-tools"><a href="#view=exercises">← Alla övningar</a><span>' + esc(entry.count || 'Sparas i den här webbläsaren') +
    '</span>' + link + '</div>' +
    '<div class="workshop-shell"><div class="study-filters workshop-filters">' + workshopFilters(tool, workshop.config) +
    '</div><section id="workshop-activity" class="study-panel workshop-activity" aria-label="Övningsyta">' + workshopActivity() + '</section></div>');
}

function workshopReference() {
  const { tool, config, items } = workshop;
  if (tool === 'tabellpussel') {
    return '<h2 tabindex="-1">Facit</h2>' + items.map((item, index) =>
      '<details class="workshop-reference"' + (index === 0 ? ' open' : '') + '><summary>' + esc(item.title) +
      '</summary><p>' + esc(item.description) + '</p>' + workshopMatrix(item, 'reference') + workshopSource(item.article) + '</details>').join('');
  }
  const verb = workshopData.verbs.find(item => item.lemma === config.verb);
  const tenses = workshopData.tenses.filter(([id]) => config.tense === 'all' || config.tense === id);
  return '<h2 lang="it" tabindex="-1">' + esc(verb.lemma) + '</h2><p>' + esc(verb.sv) + '</p>' +
    '<div class="workshop-paradigms">' + tenses.map(([id, title, people]) =>
      '<div><h3>' + esc(title) + '</h3>' + workshopMatrix({
        title, columns: ['Form'], rows: people.map((person, index) => [person, verb.forms[id][index]])
      }, 'reference') + workshopSource(workshopTenseArticles[id]) + '</div>').join('') + '</div>';
}

function workshopQuestion(item) {
  if (workshop.tool === 'ordkort' && workshop.config.direction === 'it-sv') {
    return {
      ...item, subtitle: 'Italienska → svenska', prompt: item.answers[0], answers: [item.prompt],
      choices: workshopData.decks.find(deck => deck.id === item.deck).cards.map(card => card.prompt), reverse: true,
    };
  }
  return item;
}

function workshopChoices(answers, choices) {
  const seen = new Set(answers.map(workshopNormalize));
  const distractors = workshopShuffle(choices).filter(choice => {
    const key = workshopNormalize(choice);
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  }).slice(0, 3);
  return workshopShuffle([answers[0], ...distractors]);
}

function workshopAnswerField(name, label, choices, language = 'it') {
  const field = choices
    ? '<select name="' + name + '" lang="' + language + '" required><option value="">Välj …</option>' +
      choices.map(choice => '<option value="' + esc(choice) + '">' + esc(choice) + '</option>').join('') + '</select>'
    : '<input name="' + name + '" lang="' + language + '" type="text" autocomplete="off" spellcheck="false" autocapitalize="off" required>';
  return '<label><span>' + esc(label) + '</span>' + field + '</label>';
}

function workshopMatrix(item, mode) {
  const options = [...new Set(item.rows.flatMap(row => row.slice(1).filter(Boolean).flat()))].sort((a, b) => a.localeCompare(b, 'it'));
  const header = '<tr><th scope="col">Rad</th>' + item.columns.map(column => '<th scope="col">' + esc(column) + '</th>').join('') + '</tr>';
  const rows = item.rows.map(([label, ...cells], row) => '<tr><th scope="row">' + esc(label) + '</th>' +
    cells.map((answers, column) => {
      if (!answers) return '<td>—</td>';
      const name = 'cell-' + row + '-' + column;
      const feedback = workshop.feedback?.cells?.[name];
      if (mode === 'reference') return '<td lang="it">' + esc(answers.join(' / ')) + '</td>';
      if (workshop.feedback) return '<td data-grade="' + (feedback?.correct ? 'correct' : 'incorrect') + '">' +
        (feedback ? '<span lang="it">' + esc(feedback.value || '—') + '</span><small>' + (feedback.correct ? 'Rätt' : 'Rätt form') + '</small>' : '') +
        (feedback?.correct ? '' : '<strong lang="it">' + esc(answers.join(' / ')) + '</strong>') + '</td>';
      return '<td>' + workshopAnswerField(name, label + ' · ' + item.columns[column], mode === 'pick' ? options : null) + '</td>';
    }).join('') + '</tr>').join('');
  const tiles = mode === 'pick' && !workshop.feedback
    ? '<details class="workshop-tiles"><summary>Dra former till rutorna</summary><div class="workshop-pieces" lang="it">' +
      options.map(form => '<span draggable="true" data-workshop-tile>' + esc(form) + '</span>').join('') + '</div></details>' : '';
  return tiles + '<div class="table-scroll workshop-matrix" role="region" tabindex="0" aria-label="' + esc(item.title) +
    '"><table aria-label="' + esc(item.title) + '"><thead>' + header + '</thead><tbody>' + rows + '</tbody></table></div>';
}

function workshopWord(item) {
  const pick = workshop.config.mode === 'pick' && (item.kind !== 'verb' || item.choices.some(choice => !workshopMatches(choice, item.answers)));
  const choices = pick ? workshopChoices(item.answers, item.choices) : null;
  return '<p class="workshop-prompt"' + (item.reverse ? ' lang="it"' : '') + '>' + esc(item.prompt) + '</p>' +
    '<p class="workshop-hint">' + (item.kind === 'vocab' ? (item.reverse ? 'Välj den betydelse som hör till kortet.' :
      'Ange den italienska formen. Skriv artikel om svenskan har bestämd form.') :
      'Skriv hela verbformen, inklusive hjälpverb eller reflexivt pronomen där det behövs. En godkänd variant räcker.') + '</p>' +
    (workshop.feedback ? '' : workshopAnswerField('word', pick ? 'Välj ditt svar' : 'Skriv ditt svar', choices, item.reverse ? 'sv' : 'it'));
}

function workshopConstruction(item) {
  const parts = item.sentence.split('___');
  const rules = workshopData.constructions.filter(entry => entry.group !== item.group).map(entry => entry.rule);
  return '<p class="workshop-prompt" lang="it">' + parts.map((part, index) => esc(part) +
    (index < parts.length - 1 ? '<mark>' + (workshop.feedback ? esc(item.choices[index][0] === '∅' ? '' : item.choices[index][0]) :
      ' [' + (index + 1) + '] ') + '</mark>' : '')).join('').replace(/ {2,}/g, ' ') + '</p>' +
    (workshop.feedback ? '' : '<p class="workshop-hint">Välj det alternativ som passar sammanhanget. ∅ betyder att platsen lämnas tom.</p><div class="workshop-slots">' +
      item.choices.map((choices, index) => workshopAnswerField('blank-' + index, 'Lucka ' + (index + 1), workshopShuffle(choices))).join('') + '</div>' +
      workshopAnswerField('rule', 'Vilken regel prövas?', workshopChoices([item.rule], rules), 'sv'));
}

function workshopSyntax(item) {
  if (workshop.currentKey !== item.key) {
    workshop.currentKey = item.key;
    workshop.pieces = workshopShuffle(item.parts.map((_, index) => index));
    if (workshop.pieces.every((part, index) => part === index)) workshop.pieces.push(workshop.pieces.shift());
  }
  const bank = workshop.pieces.map(index =>
    '<button type="button" lang="it" data-workshop-action="piece" data-piece="' + index + '"' +
    (workshop.order.includes(index) || workshop.feedback ? ' disabled' : '') + '>' + esc(item.parts[index]) + '</button>').join('');
  return '<p class="workshop-prompt">' + esc(item.translation) + '</p><p class="workshop-hint">' + esc(item.prompt) + '</p>' +
    '<p id="workshop-assembled" class="workshop-assembled" aria-live="polite" lang="it">' +
    esc(workshop.order.map(index => item.parts[index]).join(' ') || '…') + '</p>' +
    (workshop.feedback ? '' : '<div class="workshop-pieces" aria-label="Meningsdelar">' + bank + '</div><div class="workshop-actions">' +
      workshopButton('Ångra senaste delen', 'undo', !workshop.order.length) + '</div>');
}

function workshopWriting(item) {
  const prompt = item.mode === 'lucka' ? esc(item.prompt).replace('___', '<mark>___</mark>') : esc(item.prompt);
  const label = item.mode === 'lucka' ? 'Skriv bara det som saknas' : 'Skriv ditt svar på italienska';
  const field = item.mode === 'lucka'
    ? '<input name="writing" lang="it" type="text" autocomplete="off" spellcheck="false" autocapitalize="off" required>'
    : '<textarea name="writing" lang="it" rows="2" spellcheck="false" autocapitalize="off" required></textarea>';
  return '<p class="workshop-hint">' + esc(item.instruction) + '</p><p class="workshop-prompt" lang="' +
    (item.mode === 'oversattning' ? 'sv' : 'it') + '">' + prompt + '</p>' +
    (workshop.feedback ? '' : '<label><span>' + label + '</span>' + field + '</label>' +
      '<p class="workshop-hint">Rättningen jämför med facitets varianter och kontrollerar accenter och apostrofer.</p>');
}

function workshopQuiz(item) {
  const { exercise } = item;
  const choices = exercise.options.map((option, index) => ({ ...option, index }));
  return (exercise.instruction ? '<p class="workshop-hint">' + formatInlineMd(exercise.instruction) + '</p>' : '') +
    '<p class="workshop-prompt">' + formatInlineMd(exercise.prompt) + '</p>' +
    (workshop.feedback ? '' : '<fieldset class="workshop-quiz-options"><legend>Välj ett svar</legend>' +
      workshopShuffle(choices).map(option => '<label><input type="radio" name="quiz-option" value="' + option.index +
        '" required><span>' + formatInlineMd(option.text) + '</span></label>').join('') + '</fieldset>');
}

function workshopCheckpointResult() {
  const { phase, roundCorrect, roundAttempts, missed, checkpointSaved } = workshop;
  const review = missed.length ? '<h3>Läs om och repetera</h3><ul>' +
    [...new Set(missed)].map(article => '<li>' + workshopSource(article) + '</li>').join('') + '</ul>' : '';
  return '<h2 tabindex="-1">Kunskapsprovet är klart</h2><p>' + roundCorrect + ' av ' + roundAttempts + ' rätt i ' +
    esc(phase.title) + '.</p>' + (checkpointSaved ? '' : '<p>Webbläsaren kunde inte spara resultatet.</p>') + review +
    '<div class="workshop-actions">' + workshopButton('Gör om provet', 'restart') +
    '<a href="' + esc(phaseHref(phase.id)) + '">Till fasen ↗</a>' +
    (missed.length ? '<a href="' + esc(workshopHref('repetition', { source: 'kunskapsprov' })) + '">Repetera provfrågor ↗</a>' : '') + '</div>';
}

function workshopFeedbackDetail(item, feedback) {
  if (item.type === 'quiz') {
    return '<p><strong>Facit</strong> ' + formatInlineMd(feedback.solution) + '</p>' +
      (feedback.optionFeedback ? '<p>' + formatInlineMd(feedback.optionFeedback) + '</p>' : '') +
      (item.exercise.explanation ? '<p>' + formatInlineMd(item.exercise.explanation) + '</p>' : '');
  }
  if (item.type === 'writing') {
    return (feedback.written ? '<p>Ditt svar <span lang="it">' + esc(feedback.written) + '</span></p>' : '') +
      '<p><strong>' + (item.answers.length === 1 ? 'Facit' : 'Godtagna svar') + '</strong></p>' +
      '<ul lang="it">' + item.answers.map(answer => '<li>' + esc(answer) + '</li>').join('') + '</ul>';
  }
  return feedback.solution ? '<p lang="' + (item.reverse ? 'sv' : 'it') + '">' + esc(feedback.solution) + '</p>' : '';
}

function workshopActivity() {
  const { tool, config, items, index, roundCorrect, roundAttempts, feedback } = workshop;
  if (config.mode === 'reference') return workshopReference();
  if (!items.length) {
    return '<h2 tabindex="-1">' + (tool === 'repetition' ? 'Ingen repetition i det här urvalet' : 'Inga uppgifter i urvalet') + '</h2>' +
      '<p>' + (tool === 'repetition' ? 'Här visas missade uppgifter, provfrågor och grammatikfrågor som väntar på repetition.' : 'Välj ett annat tema eller en annan uppgiftstyp.') + '</p>';
  }
  const item = items[index] && workshopQuestion(items[index]);
  if (!item && tool === 'kunskapsprov') return workshopCheckpointResult();
  if (!item) return '<h2 tabindex="-1">Omgången är klar</h2><p>' + roundCorrect + ' av ' + roundAttempts +
    ' uppgifter rätt.</p><div class="workshop-actions">' + workshopButton('Ny omgång', 'restart') +
    ' <a class="text-link" href="' + esc(workshopHref('repetition', tool === 'skrivdrillen' ? { source: tool } : {})) +
    '">Till repetition ↗</a></div>';
  const title = item.type === 'quiz' && !feedback ? 'Fråga ' + (index + 1) : item.title || item.theme;
  const body = {
    word: workshopWord, construction: workshopConstruction, syntax: workshopSyntax, quiz: workshopQuiz, writing: workshopWriting,
    table: entry => '<p class="workshop-hint">' + esc(entry.description) + '</p>' + workshopMatrix(entry, config.mode === 'matrix-pick' ? 'pick' : config.mode),
  }[item.type](item);
  const count = index + 1 + ' / ' + items.length + ' · ' + roundCorrect + ' rätt av ' + roundAttempts;
  return '<progress aria-label="Besvarade uppgifter" max="' + items.length + '" value="' +
    (index + Number(Boolean(feedback))) + '"></progress><div class="workshop-item-heading"><p class="eyebrow">' + esc(item.subtitle) + '</p><span>' + count + '</span></div>' +
    '<h2 tabindex="-1"' + (item.kind === 'verb' ? ' lang="it"' : '') + '>' + esc(title) + '</h2>' +
    '<form id="workshop-answer">' + body + (feedback
      ? '<div class="workshop-feedback" role="status" tabindex="-1" data-grade="' + (feedback.correct ? 'correct' : 'incorrect') + '">' +
        '<strong>' + esc(feedback.label) + '</strong>' +
        workshopFeedbackDetail(item, feedback) +
        (item.rule ? '<p><strong>' + esc(item.rule) + '</strong></p>' : '') +
        (item.explanation ? '<p>' + esc(item.explanation) + '</p>' : '') +
        (feedback.saved ? '' : '<p>Webbläsaren kunde inte spara den här uppgiften.</p>') + '</div>'
      : '') + '<div class="workshop-actions">' + (feedback
        ? workshopButton(index + 1 === items.length ? 'Visa resultat' : 'Nästa uppgift →', 'next')
        : '<button type="submit" class="workshop-primary"' + (item.type === 'syntax' && workshop.order.length < item.parts.length ? ' disabled' : '') +
          '>Rätta</button>' + workshopButton('Visa facit', 'reveal')) +
    (!['quiz', 'writing'].includes(item.type) || feedback ? workshopSource(item.article) : '') + '</div></form>';
}

function workshopGrade(form, reveal = false) {
  if (workshop.feedback) return;
  const item = workshopQuestion(workshop.items[workshop.index]);
  const values = new FormData(form);
  let correct = false;
  let solution = '';
  let label = '';
  let optionFeedback = '';
  let written;
  let cells;
  if (item.type === 'word') {
    correct = workshopMatches(values.get('word') || '', item.answers);
    solution = item.answers.join(' / ');
  } else if (item.type === 'writing') {
    written = (values.get('writing') || '').trim();
    const result = workshopWritingResult(written, item.answers);
    correct = result === 'correct';
    label = result === 'accent' ? 'Kontrollera accenten' : correct ? 'Rätt' : 'Svaret matchar ingen av facitets varianter';
  } else if (item.type === 'quiz') {
    const { exercise } = item;
    const index = values.has('quiz-option') ? Number(values.get('quiz-option')) : -1;
    const option = exercise.options[index];
    correct = !reveal && Boolean(option?.correct);
    solution = exercise.solution || exercise.options.find(choice => choice.correct).text;
    optionFeedback = !reveal ? option?.feedback || '' : '';
    if (correct && item.key.startsWith('grammatik:')) rememberPathExercise(exercise, index);
  } else if (item.type === 'construction') {
    const scores = item.choices.map((choices, index) => values.get('blank-' + index) === choices[0]);
    const ruleCorrect = values.get('rule') === item.rule;
    correct = scores.every(Boolean) && ruleCorrect;
    if (!reveal) label = scores.filter(Boolean).length + ' av ' + scores.length + ' luckor rätt · ' +
      (ruleCorrect ? 'Rätt regel' : 'Se regeln');
    solution = item.choices.map((choices, index) => (index + 1) + '. ' + choices[0]).join(' · ');
  } else if (item.type === 'syntax') {
    correct = item.orders.some(order => order.every((part, index) => part === workshop.order[index]));
    solution = item.orders.map(order => order.map(index => item.parts[index]).join(' ')).join(' / ');
  } else {
    cells = {};
    item.rows.forEach((row, i) => row.slice(1).forEach((answers, j) => {
      if (!answers) return;
      const key = 'cell-' + i + '-' + j;
      const value = values.get(key) || '';
      cells[key] = { value, correct: workshopMatches(value, answers) };
    }));
    const results = Object.values(cells);
    const right = results.filter(cell => cell.correct).length;
    correct = right === results.length;
    label = right + ' av ' + results.length + ' rutor rätt';
  }
  if (reveal) correct = false;
  workshop.roundAttempts++;
  workshop.roundCorrect += Number(correct);
  if (workshop.tool === 'kunskapsprov') {
    if (!correct) workshop.missed.push(item.article);
    if (workshop.roundAttempts === workshop.items.length) {
      workshop.checkpointSaved = savePathCheckpoint(workshop.phase.id, workshop.roundCorrect, workshop.roundAttempts);
    }
  }
  const attempts = item.keys ? item.keys.flatMap((row, i) => row.map((key, j) =>
    [key, !reveal && cells['cell-' + i + '-' + j].correct])) : [[item.key, correct]];
  workshop.feedback = {
    correct, cells, solution, optionFeedback, written, saved: workshopScore(attempts),
    label: reveal ? 'Facit' : label || (correct ? 'Rätt' : 'Se rätt svar'),
  };
  refreshWorkshop('.workshop-feedback', ['ordkort', 'repetition'].includes(workshop.tool));
}

function refreshWorkshop(focus, rebuildFilters = false) {
  const activity = outlet.querySelector('#workshop-activity');
  const before = activity.querySelector('progress')?.position;
  activity.innerHTML = workshopActivity();
  motion.meter(activity.querySelector('progress'), workshop.feedback ? before : null);
  if (workshop.feedback) motion.feedback(activity.querySelector('.workshop-feedback'));
  else motion.question(activity.querySelector('form') || activity.querySelector('h2'));
  if (rebuildFilters) outlet.querySelector('.workshop-filters').innerHTML = workshopFilters(workshop.tool, workshop.config);
  if (focus) {
    const target = focus === 'h2' ? activity.querySelector('form :is(input,textarea,select,button[data-piece]):enabled') : null;
    const field = target || activity.querySelector(focus);
    field?.focus({preventScroll:true});
    const box = field?.getBoundingClientRect();
    if (box && (box.top < 10 || box.bottom > innerHeight - 10)) field.scrollIntoView({block:'nearest'});
  }
}

function handleWorkshopChange(field) {
  if (!field.closest('.workshop-filters')) return;
  const { config } = workshop;
  const name = field.name;
  if (name === 'track') {
    location.hash = workshopHref('kunskapsprov', { track: field.value });
    return;
  }
  config[name] = field.value;
  if (name === 'group') {
    config.verb = 'all';
    config.table = 'all';
  }
  if (name === 'direction') config.mode = field.value === 'it-sv' ? 'pick' : 'write';
  workshopStartRound();
  refreshWorkshop(null, true);
  outlet.querySelector('.workshop-filters select[name="' + name + '"]')?.focus();
}

function handleWorkshopAction(button) {
  const action = button.dataset.workshopAction;
  if (!action) return;
  if (action === 'reveal') return workshopGrade(button.form, true);
  if (action === 'restart') {
    workshopStartRound();
    return refreshWorkshop('h2');
  }
  if (action === 'next' && workshop.feedback) {
    workshop.index++;
    workshop.order = [];
    workshop.feedback = null;
    return refreshWorkshop('h2');
  }
  if (action === 'piece' || action === 'undo') {
    if (action === 'piece') workshop.order.push(Number(button.dataset.piece));
    else workshop.order.pop();
    const item = workshop.items[workshop.index];
    const assembled = outlet.querySelector('#workshop-assembled');
    assembled.textContent = workshop.order.map(index => item.parts[index]).join(' ') || '…';
    const form = assembled.closest('form');
    form.querySelectorAll('[data-piece]').forEach(piece => { piece.disabled = workshop.order.includes(Number(piece.dataset.piece)); });
    const submit = form.querySelector('[type="submit"]');
    const undo = form.querySelector('[data-workshop-action="undo"]');
    undo.disabled = !workshop.order.length;
    submit.disabled = workshop.order.length < item.parts.length;
    if (action === 'piece' || undo.disabled) (form.querySelector('[data-piece]:not([disabled])') || submit).focus();
  }
}
