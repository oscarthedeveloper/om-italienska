const { verbs, tenses } = require('./verbs');
const constructions = require('./constructions');
const syntax = require('./syntax');
const tables = require('./tables');
const decks = require('./decks');
const checkpoints = require('./checkpoints');
const writing = require('./writing');

module.exports = {
  verbs, tenses, constructions, syntax, tables, decks, checkpoints, writing,
  cellCount: tables.reduce((sum, table) =>
    sum + table.rows.reduce((count, row) => count + row.slice(1).filter(Boolean).length, 0), 0),
  wordCount: decks.reduce((sum, deck) => sum + deck.cards.length, 0),
};
