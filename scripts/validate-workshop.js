const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const { verbs, tenses, constructions, syntax, tables, cellCount, decks, wordCount, checkpoints, writing } = require('../src/workshop');
const { articles } = require('../content/registry/articles.json');
const articleIds = new Set(articles.map(article => article.id || article.articleId));

function unique(list) {
  assert.equal(new Set(list).size, list.length);
}

function forms(answers) {
  assert(answers.length > 0);
  assert(answers.every(answer => typeof answer === 'string' && answer.trim() === answer && answer.length > 0));
  unique(answers);
}

assert(verbs.length >= 63 && tenses.length >= 9);
unique(verbs.map(verb => verb.lemma));
unique(tenses.map(([id]) => id));
for (const verb of verbs) {
  assert(verb.lemma && verb.sv && verb.group);
  assert.equal(Object.keys(verb.forms).length, tenses.length);
  for (const [tense, , people] of tenses) {
    assert.equal(verb.forms[tense].length, people.length, verb.lemma + ' · ' + tense);
    verb.forms[tense].forEach(forms);
  }
}
const conjugation = (lemma, tense, person) => verbs.find(verb => verb.lemma === lemma).forms[tense][person];
for (const [lemma, tense, person, expected] of [
  ['cercare', 'present', 3, ['cerchiamo']],
  ['pagare', 'future', 0, ['pagherò']],
  ['studiare', 'future', 0, ['studierò']],
  ['mangiare', 'future', 0, ['mangerò']],
  ['finire', 'subjunctive', 5, ['finiscano']],
  ['partire', 'subjunctive', 5, ['partano']],
  ['cadere', 'remote', 5, ['caddero']],
  ['fare', 'subImperfect', 3, ['facessimo']],
  ['andare', 'imperative', 0, ["va'", 'vai']],
  ['dire', 'imperative', 0, ["di'"]],
  ['alzarsi', 'imperative', 1, ['si alzi']],
  ['lavarsi', 'imperative', 3, ['lavatevi']],
  ['vestirsi', 'perfect', 3, ['ci siamo vestiti', 'ci siamo vestite']],
  ['essere', 'perfect', 5, ['sono stati', 'sono state']],
  ['leggere', 'pluperfect', 2, ['aveva letto']],
]) {
  assert.deepEqual(conjugation(lemma, tense, person), expected, lemma + ' · ' + tense);
}

assert(constructions.length >= 22);
unique(constructions.map(item => item.id));
unique(constructions.map(item => item.rule));
for (const item of constructions) {
  assert(articleIds.has(item.article), item.article);
  assert.equal(item.sentence.split('___').length, 3);
  assert.equal(item.choices.length, 2);
  assert(item.rule && item.explanation);
  for (const options of item.choices) {
    assert(options.length >= 3);
    forms(options);
  }
}

assert(syntax.length >= 30);
unique(syntax.map(item => item.id));
for (const item of syntax) {
  assert(articleIds.has(item.article), item.article);
  assert(item.prompt && item.translation && item.explanation);
  assert(item.parts.length >= 3);
  for (const order of item.orders) assert.deepEqual([...order].sort((a, b) => a - b), item.parts.map((_, i) => i));
}

assert(tables.length >= 17 && cellCount >= 296);
unique(tables.map(table => table.id));
for (const table of tables) {
  assert(articleIds.has(table.article), table.article);
  assert(table.rows.length && table.columns.length);
  for (const [label, ...cells] of table.rows) {
    assert(label);
    assert.equal(cells.length, table.columns.length);
    cells.filter(Boolean).forEach(forms);
  }
}

assert(decks.length >= 15 && wordCount >= 750);
unique(decks.map(deck => deck.id));
for (const deck of decks) {
  assert.equal(deck.cards.length, 50);
  unique(deck.cards.map(card => card.id));
  unique(deck.cards.map(card => card.prompt));
  for (const card of deck.cards) {
    assert(card.prompt);
    forms(card.answers);
  }
}
const pathScript = fs.readFileSync(path.join(__dirname, '../src/design/italo-path.js'), 'utf8');
const studyPath = vm.runInNewContext(pathScript + '\nJSON.stringify({ pathPhases, phasePractice })');
const { pathPhases, phasePractice } = JSON.parse(studyPath);
assert.equal(pathPhases.length, 7);
assert.deepEqual(Object.keys(checkpoints), pathPhases.map(phase => phase.id));
assert.deepEqual(Object.keys(phasePractice), pathPhases.map(phase => phase.id));
unique(Object.values(checkpoints).flat().map(question => question.exerciseId));
for (const phase of pathPhases) {
  const questions = checkpoints[phase.id];
  assert.equal(questions.length, 6);
  unique(questions.map(question => question.articleId));
  for (const question of questions) {
    assert(phase.articles.includes(question.articleId), question.exerciseId);
    assert(articleIds.has(question.articleId), question.articleId);
    assert(question.prompt && question.explanation);
    assert.equal(question.options.filter(option => option.correct).length, 1);
    assert.equal(question.options.length, 3);
    forms(question.options.map(option => option.text));
  }
  assert.equal(phasePractice[phase.id].length, 2);
  for (const [label, tool, params] of phasePractice[phase.id]) {
    assert(label);
    const valid = {
      grammatik: () => phase.articles.includes(params.article) && articleIds.has(params.article),
      ordkort: () => decks.some(deck => deck.id === params.deck),
      tabellpussel: () => tables.some(table => table.id === params.table),
      verbdrillen: () => tenses.some(([id]) => id === params.tense) &&
        verbs.some(verb => (!params.verb || verb.lemma === params.verb) && (!params.group || verb.group === params.group)),
      konstruktioner: () => constructions.some(item => item.group === params.group),
      ordfoljd: () => syntax.some(item => item.group === params.group),
    };
    assert(valid[tool]?.(), phase.id + ' · ' + label);
  }
}

const workshopScript = fs.readFileSync(path.join(__dirname, '../src/design/italo-workshop.js'), 'utf8');
const { workshopWritingResult } = vm.runInNewContext(workshopScript + '\n({ workshopWritingResult })', {
  workshopData: { verbs, tenses, constructions, syntax, tables, cellCount, decks, wordCount, checkpoints, writing },
  catalogArticles: [],
});
assert.equal(writing.tasks.length, 56);
unique(writing.tasks.map(task => task.id));
for (const phase of pathPhases) {
  const tasks = writing.tasks.filter(task => task.group === phase.id);
  assert.equal(tasks.length, 8, phase.id);
  assert(new Set(tasks.map(task => task.mode)).size >= 2, phase.id);
  for (const task of tasks) {
    assert(articleIds.has(task.article) && phase.articles.includes(task.article), task.id);
    assert(task.instruction && task.prompt && task.explanation, task.id);
    assert(Object.hasOwn(writing.modes, task.mode), task.id);
    assert.equal(task.prompt.split('___').length, task.mode === 'lucka' ? 2 : 1, task.id);
    forms(task.answers);
    assert(task.answers.every(answer => workshopWritingResult(answer, task.answers) === 'correct'), task.id);
  }
}
assert.equal(workshopWritingResult("  UN'AMICA ", ['un’amica']), 'correct');
assert.equal(workshopWritingResult('un amica', ['un’amica']), 'different');
assert.equal(workshopWritingResult('Domani  verro\u0300 da te!', ['Domani verrò da te.']), 'correct');
assert.equal(workshopWritingResult('Domani verro da te', ['Domani verrò da te.']), 'accent');
assert.equal(workshopWritingResult('Domani verró da te', ['Domani verrò da te.']), 'accent');
assert.equal(workshopWritingResult('Domani viene da te', ['Domani verrò da te.']), 'different');
assert.equal(workshopWritingResult('Voglio leggerlo', ['Lo voglio leggere.', 'Voglio leggerlo.']), 'correct');

console.log('Övningsbankarna validerade: ' + [verbs.length + ' verb', tenses.length + ' böjningsserier',
  constructions.length + ' konstruktioner', syntax.length + ' ordföljdsuppgifter',
  tables.length + ' tabellpussel med ' + cellCount + ' rutor', wordCount + ' ordkort', Object.values(checkpoints).flat().length + ' provfrågor', writing.tasks.length + ' skrivuppgifter'].join(', ') + '.');
