const fs = require('node:fs');
const path = require('node:path');

const levels = ['Grund', 'Fortsättning', 'Mellan', 'Fördjupning', 'Avancerad'];
const text = fs.readFileSync(path.join(__dirname, 'decks.txt'), 'utf8').trim();

module.exports = text.split(/^# /m).filter(Boolean).map((section, index) => {
  const [header, ...lines] = section.trim().split('\n');
  const [id, title] = header.split(' | ');
  const cards = lines.join(';').split(';').map(card => card.trim()).filter(Boolean).map(card => {
    const [forms, prompt] = card.split('|');
    return { id: forms.split('/')[0], prompt, answers: forms.split('/') };
  });
  return { id, title, level: levels[Math.floor(index / 3)], cards };
});
