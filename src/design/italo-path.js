// Studieordning för Om-Italienskas befintliga artiklar.
const pathPhases = [
  { id: 'grund', title: 'Ljud, stavning och begrepp',
    description: 'Lär dig skilja mellan form och betydelse och se hur italienskan skrivs och uttalas.',
    articles: ['IT-MET-02', 'IT-ORT-01', 'IT-FON-01', 'IT-FON-04', 'IT-FON-09', 'IT-ORT-05'] },
  { id: 'nominalfras', title: 'Substantiv, artiklar och adjektiv',
    description: 'Bygg nominalfraser och följ hur genus och numerus påverkar orden omkring substantivet.',
    articles: ['IT-NOM-01', 'IT-NOM-05', 'IT-ART-01', 'IT-ART-02', 'IT-ADJ-01', 'IT-ADJ-03', 'IT-ART-03'] },
  { id: 'verb', title: 'Verb och enkla meningar',
    description: 'Böj de vanligaste verben i presens och sätt in dem i en enkel sats.',
    articles: ['IT-PRO-01', 'IT-VRB-01', 'IT-VRB-02', 'IT-VRB-03', 'IT-VRB-04', 'IT-VRB-05', 'IT-TAM-01', 'IT-SYN-01'] },
  { id: 'former', title: 'Dåtid, framtid och hjälpverb',
    description: 'Välj hjälpverb och skilj mellan olika sätt att beskriva händelser i dåtid och framtid.',
    articles: ['IT-VRB-11', 'IT-AUX-01', 'IT-TAM-02', 'IT-TAM-03', 'IT-TAM-09', 'IT-TAM-07', 'IT-SVE-04'] },
  { id: 'pronomen', title: 'Objektpronomen och klitiker',
    description: 'Se hur korta pronomen ersätter satsdelar, placeras vid verbet och kombineras.',
    articles: ['IT-PRO-02', 'IT-PRO-03', 'IT-CLI-01', 'IT-CLI-05', 'IT-CLI-07', 'IT-CLI-02'] },
  { id: 'satser', title: 'Ordföljd, rektion och bisatser',
    description: 'Undersök vad verbet behöver omkring sig och hur man binder ihop satser.',
    articles: ['IT-SYN-02', 'IT-VAL-01', 'IT-VAL-04', 'IT-SUB-01', 'IT-SUB-02', 'IT-REL-02', 'IT-INF-04'] },
  { id: 'fordjupning', title: 'Modus, opersonliga satser och textanalys',
    description: 'Gör finare val mellan uttrycksformer och använd grammatiken för att analysera en hel text.',
    articles: ['IT-MOD-01', 'IT-MOD-02', 'IT-MOD-07', 'IT-MOD-10', 'IT-SI-05', 'IT-SI-06', 'IT-MET-10'] }
];

const phasePractice = {
  grund: [
    ['Öva alfabet och skrivtecken', 'grammatik', { article: 'IT-ORT-01' }],
    ['Grundläggande ord', 'ordkort', { deck: 'grund' }],
  ],
  nominalfras: [
    ['Bestämd artikel', 'tabellpussel', { table: 'bestamd' }],
    ['Adjektivens böjning', 'tabellpussel', { table: 'adjektiv' }],
  ],
  verb: [
    ['Regelbundna verb i presens', 'verbdrillen', { group: '-are', tense: 'present' }],
    ['Essere i presens', 'verbdrillen', { verb: 'essere', tense: 'present' }],
  ],
  former: [
    ['Passato prossimo', 'verbdrillen', { tense: 'perfect' }],
    ['Tempus och aspekt', 'konstruktioner', { group: 'tempus' }],
  ],
  pronomen: [
    ['Klitikmatrisen', 'tabellpussel', { table: 'klitikpar' }],
    ['Objektspronomen i meningar', 'ordfoljd', { group: 'klitiker' }],
  ],
  satser: [
    ['Verbrektion', 'konstruktioner', { group: 'rektion' }],
    ['Relativa satser', 'ordfoljd', { group: 'relativ' }],
  ],
  fordjupning: [
    ['Modus i bisatser', 'konstruktioner', { group: 'modus' }],
    ['Congiuntivo presente', 'verbdrillen', { tense: 'subjunctive' }],
  ],
};

const pathSteps = pathPhases
  .flatMap(phase => phase.articles.map(id => ({ id, phase: phase.id })))
  .map((step, index) => ({ ...step, number: index + 1 }));
const pathStepById = new Map(pathSteps.map(step => [step.id, step]));
const readingStorageKey = 'omitalienska:path';
const exerciseStorageKey = 'omitalienska:path-exercises';
const checkpointStorageKey = 'omitalienska:path-checkpoints';
const pathNumber = value => String(value).padStart(2, '0');
const phaseAnchor = phase => 'fas-' + phase;
const phaseHref = phase => href('path', { track: phase });

function phaseProgress(phase) {
  return phase.articles.filter(id => completed.has(id)).length + ' / ' + phase.articles.length + ' lästa';
}

function pathExerciseStatus(id) {
  const total = articles.get(id).exerciseCount;
  if (!total) return '';
  const count = solvedPathExercises[id]?.length || 0;
  if (count === total) return 'Övningar klara';
  return count ? count + ' / ' + total + ' rätt' : total + (total === 1 ? ' övning' : ' övningar');
}

function nextUnreadStep() {
  return pathSteps.find(step => !completed.has(step.id));
}

function pathResume() {
  const step = nextUnreadStep();
  if (!step) return '<a class="button button-primary" href="#view=shelf">Utforska grammatiken →</a>';
  const article = articles.get(step.id);
  const label = pathSteps.some(item => completed.has(item.id)) ? 'Fortsätt' : 'Börja';
  return '<a class="button button-primary" href="' + esc(articleHref(article)) + '">' +
    label + ' vid steg ' + pathNumber(step.number) + ' <span aria-hidden="true">→</span></a>';
}

function pathReadCount() {
  return pathSteps.filter(step => completed.has(step.id)).length;
}

function renderPathStep(id) {
  const article = articles.get(id);
  const step = pathStepById.get(id);
  const read = completed.has(id);
  return '<li class="path-step" data-path-step="' + esc(id) + '" data-read="' + read + '">' +
    '<a class="path-step-link" href="' + esc(articleHref(article)) + '"><div class="path-step-meta">' +
    '<span>Steg ' + pathNumber(step.number) + '</span><span>' + esc(id) + '</span></div>' +
    '<h3>' + esc(article.title) + '</h3></a><div class="path-step-footer">' +
    '<label><input type="checkbox" data-lesson="' + esc(id) + '"' + (read ? ' checked' : '') +
    '> Läst<span class="sr-only"> ' + esc(article.title) + '</span></label>' +
    (article.exerciseCount ? '<a href="' + esc(href('exercises', { article: id })) +
      '" data-path-exercises="' + esc(id) + '">' + pathExerciseStatus(id) + '</a>' : '') + '</div></li>';
}

function savePathCheckpoint(id, correct, total) {
  const progress = loadLocal(checkpointStorageKey, {});
  progress[id] = { correct, total };
  return saveLocal(checkpointStorageKey, progress);
}

function checkpointStatus(result) {
  return result ? 'Senast ' + result.correct + ' av ' + result.total + ' rätt' : 'Ej genomfört';
}

function renderPhasePractice(phase, result) {
  const drills = phasePractice[phase.id].map(([label, tool, params]) =>
    '<li><a href="' + esc(workshopHref(tool, { ...params, track: phase.id })) + '">' + esc(label) + ' ↗</a></li>');
  drills.push('<li><a href="' + esc(workshopHref('skrivdrillen', { track: phase.id })) + '">Skrivövningar ↗</a></li>');
  return '<footer class="path-phase-practice"><div><p class="eyebrow">Träna</p><ul>' + drills.join('') +
    '</ul></div><div><a class="button button-primary" href="' + esc(workshopHref('kunskapsprov', { track: phase.id })) +
    '">Kunskapsprov · ' + workshopData.checkpoints[phase.id].length + ' frågor →</a><p data-checkpoint-result="' +
    esc(phase.id) + '">' + checkpointStatus(result) + '</p></div></footer>';
}

function refreshPathCheckpoints() {
  const progress = loadLocal(checkpointStorageKey, {});
  for (const label of outlet.querySelectorAll('[data-checkpoint-result]')) {
    label.textContent = checkpointStatus(progress[label.dataset.checkpointResult]);
  }
}

function renderPath() {
  const count = pathReadCount();
  const checkpoints = loadLocal(checkpointStorageKey, {});
  const map = pathPhases.map((phase, index) =>
    '<section class="path-phase" id="' + esc(phaseAnchor(phase.id)) + '" tabindex="-1">' +
    '<header class="path-phase-header"><p class="eyebrow">Fas ' + pathNumber(index + 1) + '</p>' +
    '<h2>' + esc(phase.title) + '</h2><p>' + esc(phase.description) + '</p>' +
    '<span data-phase-progress="' + esc(phase.id) + '">' + phaseProgress(phase) +
    '</span></header><ol class="path-branch" start="' + pathStepById.get(phase.articles[0]).number + '">' +
    phase.articles.map(renderPathStep).join('') + '</ol>' + renderPhasePractice(phase, checkpoints[phase.id]) + '</section>'
  ).join('');
  const legend = '<aside class="path-legend"><h2>Studiekarta</h2><p>Följ stegen i nummerordning eller hoppa till ett ämne.</p>' +
    '<details class="path-index"' + (matchMedia('(min-width: 1061px)').matches ? ' open' : '') +
    '><summary>Hoppa till fas</summary><nav aria-label="Hoppa till fas">' + pathPhases.map((phase, index) =>
      '<a href="' + esc(phaseHref(phase.id)) + '"><span>' + pathNumber(index + 1) +
      '</span>' + esc(phase.title) + '</a>').join('') + '</nav></details>' +
    '<p><a href="' + esc(workshopHref('repetition')) + '">Till repetition ↗</a></p>' +
    '<p class="path-legend-note">Läsmarkeringar och övningsresultat sparas i den här webbläsaren.</p></aside>';
  return '<section class="archive-page path-page"><nav class="breadcrumbs" aria-label="Sökväg">' +
    '<a href="#view=home">Om Italienska</a><span>›</span><span>Lärstigen</span></nav>' +
    '<header class="path-heading"><div><p class="eyebrow">Studiekarta / 02</p><h1 tabindex="-1">Lärstigen</h1>' +
    '<p>Från italienskans första ljud till bisatser, modus och textanalys.</p></div>' +
    '<div class="path-progress"><p class="eyebrow">' + pathSteps.length + ' steg · ' + pathPhases.length + ' faser</p>' +
    '<label for="path-progress">Din läsning</label><progress id="path-progress" max="' + pathSteps.length + '" value="' + count +
    '"></progress><p id="lesson-progress" role="status">' + count + ' av ' + pathSteps.length +
    ' steg lästa</p><div data-path-resume>' + pathResume() + '</div></div></header>' +
    '<div class="path-layout">' + legend + '<div class="path-map"><div class="path-origin"><span class="eyebrow">Start</span>' +
    '<p>En väg genom italienskan</p></div>' + map +
    '<div class="path-destination"><p class="eyebrow">Fortsätt utforska</p>' +
    '<a href="#view=shelf">Öppna hela grammatikregistret ↗</a></div></div></div></section>';
}

function renderPathInArticle(meta) {
  const step = pathStepById.get(meta.id);
  if (!step) return '';
  const next = pathSteps[step.number];
  const read = completed.has(meta.id);
  return '<section class="article-path" aria-label="Steg i Lärstigen"><div>' +
    '<a class="eyebrow" href="' + esc(phaseHref(step.phase)) + '">Lärstigen · Steg ' + pathNumber(step.number) +
    ' av ' + pathSteps.length + ' ↗</a><p data-path-read-status role="status">' +
    (read ? 'Markerad som läst.' : 'Markera steget när du har läst klart.') + '</p></div>' +
    '<div class="article-path-actions"><button type="button" data-path-toggle="' + esc(meta.id) + '">' +
    (read ? 'Ångra läst' : 'Markera som läst') + '</button>' +
    (next ? '<a href="' + esc(articleHref(articles.get(next.id))) + '">Nästa steg →</a>' :
      '<a href="#view=path">Till studiekartan →</a>') + '</div></section>';
}

function updatePathReading(id, read) {
  if (!pathStepById.has(id)) return;
  if (read) completed.add(id);
  else completed.delete(id);
  const saved = saveLocal(readingStorageKey, [...completed]);
  refreshPathReading(saved);
}

function refreshPathReading(saved = true) {
  const count = pathReadCount();
  const progress = outlet.querySelector('#path-progress');
  if (progress) {
    const before = progress.position;
    progress.value = count;
    motion.meter(progress, before);
    outlet.querySelector('#lesson-progress').textContent = count + ' av ' + pathSteps.length +
      ' steg lästa' + (saved ? '' : ' · sparas i den här fliken');
    outlet.querySelector('[data-path-resume]').innerHTML = pathResume();
    for (const phase of pathPhases) {
      outlet.querySelector('[data-phase-progress="' + phase.id + '"]').textContent = phaseProgress(phase);
    }
    for (const card of outlet.querySelectorAll('[data-path-step]')) {
      const read = completed.has(card.dataset.pathStep);
      card.dataset.read = String(read);
      card.querySelector('[data-lesson]').checked = read;
    }
  }
  const toggle = outlet.querySelector('[data-path-toggle]');
  if (toggle) {
    const read = completed.has(toggle.dataset.pathToggle);
    toggle.textContent = read ? 'Ångra läst' : 'Markera som läst';
    outlet.querySelector('[data-path-read-status]').textContent =
      (read ? 'Markerad som läst.' : 'Markera steget när du har läst klart.') +
      (saved ? '' : ' Sparas i den här fliken.');
  }
}

function rememberPathExercise(exercise, optionIndex) {
  const id = exercise.articleId;
  if (!pathStepById.has(id) || !exercise.options[optionIndex]?.correct) return;
  const latest = loadLocal(exerciseStorageKey, solvedPathExercises);
  const solved = new Set(Array.isArray(latest[id]) ? latest[id] : []);
  solved.add(exercise.exerciseId);
  solvedPathExercises = { ...latest, [id]: [...solved] };
  saveLocal(exerciseStorageKey, solvedPathExercises);
}
