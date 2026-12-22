const persons = ['io', 'tu', 'lui / lei', 'noi', 'voi', 'loro'];
const commands = ['tu', 'Lei', 'noi', 'voi'];
const tenses = [
  ['present', 'Presente indicativo', persons],
  ['imperfect', 'Imperfetto indicativo', persons],
  ['remote', 'Passato remoto', persons],
  ['perfect', 'Passato prossimo', persons],
  ['pluperfect', 'Trapassato prossimo', persons],
  ['future', 'Futuro semplice', persons],
  ['conditional', 'Condizionale presente', persons],
  ['subjunctive', 'Congiuntivo presente', persons],
  ['subImperfect', 'Congiuntivo imperfetto', persons],
  ['imperative', 'Imperativo affermativo', commands],
];
const endings = {
  present: ['o i a iamo ate ano', 'o i e iamo ete ono', 'o i e iamo ite ono'],
  imperfect: ['avo avi ava avamo avate avano', 'evo evi eva evamo evate evano', 'ivo ivi iva ivamo ivate ivano'],
  remote: ['ai asti ò ammo aste arono', 'ei/etti esti è/ette emmo este erono/ettero', 'ii isti ì immo iste irono'],
  subjunctive: ['i i i iamo iate ino', 'a a a iamo iate ano', 'a a a iamo iate ano'],
  subImperfect: ['assi assi asse assimo aste assero', 'essi essi esse essimo este essero', 'issi issi isse issimo iste issero'],
};
const future = 'ò ai à emo ete anno';
const conditional = 'ei esti ebbe emmo este ebbero';
const participles = ['ato', 'uto', 'ito'];

const regular = [
  ['-are', 'amare:älska aiutare:hjälpa ascoltare:lyssna aspettare:vänta abitare:bo ballare:dansa cantare:sjunga comprare:köpa guardare:titta imparare:lära_sig lavorare:arbeta parlare:tala pensare:tänka portare:bära salutare:hälsa trovare:hitta visitare:besöka telefonare:ringa cercare:leta pagare:betala mangiare:äta cominciare:börja studiare:studera viaggiare:resa spiegare:förklara'],
  ['-ere', 'credere:tro vendere:sälja temere:frukta'],
  ['-ire', 'dormire:sova sentire:höra servire:servera seguire:följa'],
  ['-isc-', 'finire:avsluta capire:förstå preferire:föredra pulire:städa spedire:skicka costruire:bygga restituire:lämna_tillbaka unire:förena'],
  ['essere', 'arrivare:anlända entrare:gå_in partire:ge_sig_av tornare:återvända cadere:falla sparire:försvinna'],
  ['reflexive', 'alzarsi:stiga_upp lavarsi:tvätta_sig vestirsi:klä_på_sig'],
];
const irregular = [
  { lemma: 'essere', sv: 'vara', aux: true, pp: 'stato', fut: 'sar', present: 'sono sei è siamo siete sono', imperfect: 'ero eri era eravamo eravate erano', remote: 'fui fosti fu fummo foste furono', subjunctive: 'sia sia sia siamo siate siano', subImperfect: 'fossi fossi fosse fossimo foste fossero', imperative: 'sii sia siamo siate' },
  { lemma: 'avere', sv: 'ha', fut: 'avr', present: 'ho hai ha abbiamo avete hanno', remote: 'ebbi avesti ebbe avemmo aveste ebbero', subjunctive: 'abbia abbia abbia abbiamo abbiate abbiano', imperative: 'abbi abbia abbiamo abbiate' },
  { lemma: 'andare', sv: 'gå, åka', aux: true, fut: 'andr', present: 'vado vai va andiamo andate vanno', subjunctive: 'vada vada vada andiamo andiate vadano', imp: "va'/vai" },
  { lemma: 'stare', sv: 'befinna sig', aux: true, fut: 'star', present: 'sto stai sta stiamo state stanno', remote: 'stetti stesti stette stemmo steste stettero', subjunctive: 'stia stia stia stiamo stiate stiano', subImperfect: 'stessi stessi stesse stessimo steste stessero', imp: "sta'/stai" },
  { lemma: 'dare', sv: 'ge', fut: 'dar', present: 'do dai dà diamo date danno', remote: 'diedi/detti desti diede/dette demmo deste diedero/dettero', subjunctive: 'dia dia dia diamo diate diano', subImperfect: 'dessi dessi desse dessimo deste dessero', imp: "da'/dai" },
  { lemma: 'fare', sv: 'göra', pp: 'fatto', fut: 'far', present: 'faccio fai fa facciamo fate fanno', imperfect: 'facevo facevi faceva facevamo facevate facevano', remote: 'feci facesti fece facemmo faceste fecero', subjunctive: 'faccia faccia faccia facciamo facciate facciano', subImperfect: 'facessi facessi facesse facessimo faceste facessero', imp: "fa'/fai" },
  { lemma: 'dire', sv: 'säga', pp: 'detto', fut: 'dir', present: 'dico dici dice diciamo dite dicono', imperfect: 'dicevo dicevi diceva dicevamo dicevate dicevano', remote: 'dissi dicesti disse dicemmo diceste dissero', subjunctive: 'dica dica dica diciamo diciate dicano', subImperfect: 'dicessi dicessi dicesse dicessimo diceste dicessero', imp: "di'" },
  { lemma: 'bere', sv: 'dricka', pp: 'bevuto', fut: 'berr', present: 'bevo bevi beve beviamo bevete bevono', imperfect: 'bevevo bevevi beveva bevevamo bevevate bevevano', remote: 'bevvi/bevetti bevesti bevve/bevette bevemmo beveste bevvero/bevettero', subjunctive: 'beva beva beva beviamo beviate bevano', subImperfect: 'bevessi bevessi bevesse bevessimo beveste bevessero' },
  { lemma: 'venire', sv: 'komma', aux: true, pp: 'venuto', fut: 'verr', present: 'vengo vieni viene veniamo venite vengono', remote: 'venni venisti venne venimmo veniste vennero', subjunctive: 'venga venga venga veniamo veniate vengano' },
  { lemma: 'uscire', sv: 'gå ut', aux: true, present: 'esco esci esce usciamo uscite escono', subjunctive: 'esca esca esca usciamo usciate escano' },
  { lemma: 'tenere', sv: 'hålla', fut: 'terr', present: 'tengo tieni tiene teniamo tenete tengono', remote: 'tenni tenesti tenne tenemmo teneste tennero', subjunctive: 'tenga tenga tenga teniamo teniate tengano' },
  { lemma: 'sapere', sv: 'veta', fut: 'sapr', present: 'so sai sa sappiamo sapete sanno', remote: 'seppi sapesti seppe sapemmo sapeste seppero', subjunctive: 'sappia sappia sappia sappiamo sappiate sappiano', imp: 'sappi' },
  { lemma: 'vedere', sv: 'se', pp: 'visto/veduto', fut: 'vedr', remote: 'vidi vedesti vide vedemmo vedeste videro' },
  { lemma: 'prendere', sv: 'ta', pp: 'preso', remote: 'presi prendesti prese prendemmo prendeste presero' },
  { lemma: 'mettere', sv: 'sätta, lägga', pp: 'messo', remote: 'misi mettesti mise mettemmo metteste misero' },
  { lemma: 'leggere', sv: 'läsa', pp: 'letto', remote: 'lessi leggesti lesse leggemmo leggeste lessero' },
  { lemma: 'scrivere', sv: 'skriva', pp: 'scritto', remote: 'scrissi scrivesti scrisse scrivemmo scriveste scrissero' },
  { lemma: 'vivere', sv: 'leva', pp: 'vissuto', fut: 'vivr', remote: 'vissi vivesti visse vivemmo viveste vissero' },
  { lemma: 'ridere', sv: 'skratta', pp: 'riso', remote: 'risi ridesti rise ridemmo rideste risero' },
  { lemma: 'chiudere', sv: 'stänga', pp: 'chiuso', remote: 'chiusi chiudesti chiuse chiudemmo chiudeste chiusero' },
  { lemma: 'rispondere', sv: 'svara', pp: 'risposto', remote: 'risposi rispondesti rispose rispondemmo rispondeste risposero' },
  { lemma: 'perdere', sv: 'förlora', pp: 'perso/perduto', remote: 'persi/perdei/perdetti perdesti perse/perdé/perdette perdemmo perdeste persero/perderono/perdettero' },
  { lemma: 'aprire', sv: 'öppna', pp: 'aperto', remote: 'aprii/apersi apristi aprì/aperse aprimmo apriste aprirono/apersero' },
  { lemma: 'offrire', sv: 'erbjuda', pp: 'offerto', remote: 'offrii/offersi offristi offrì/offerse offrimmo offriste offrirono/offersero' },
  { lemma: 'scendere', sv: 'gå ned', aux: true, pp: 'sceso', remote: 'scesi scendesti scese scendemmo scendeste scesero' },
  { lemma: 'rimanere', sv: 'stanna kvar', aux: true, pp: 'rimasto', fut: 'rimarr', present: 'rimango rimani rimane rimaniamo rimanete rimangono', remote: 'rimasi rimanesti rimase rimanemmo rimaneste rimasero', subjunctive: 'rimanga rimanga rimanga rimaniamo rimaniate rimangano' },
];

function splitForms(text) {
  return text.split(' ').map(form => form.split('/'));
}

function conjugate(entry) {
  const reflexive = entry.lemma.endsWith('si');
  const base = reflexive ? entry.lemma.slice(0, -2) + 'e' : entry.lemma;
  const group = ['are', 'ere', 'ire'].indexOf(base.slice(-3));
  const stem = base.slice(0, -3);
  const orthography = (prefix, ending) => {
    if (group === 0 && /[cg]$/.test(prefix) && /^[ie]/.test(ending)) return prefix + 'h' + ending;
    if (group === 0 && /i$/.test(prefix) && (/^i/.test(ending) || (/[cg]i$/.test(prefix) && /^e/.test(ending)))) {
      return prefix.slice(0, -1) + ending;
    }
    return prefix + ending;
  };
  const result = {};
  for (const [id, pattern] of Object.entries(endings)) {
    result[id] = entry[id] ? splitForms(entry[id]) : splitForms(pattern[group]).map((forms, person) => forms.map(ending =>
      orthography(stem + (entry.isc && ['present', 'subjunctive'].includes(id) && [0, 1, 2, 5].includes(person) ? 'isc' : ''), ending)));
  }
  const futureStem = entry.fut || orthography(stem, group === 2 ? 'ir' : 'er');
  result.future = splitForms(future).map(forms => forms.map(ending => futureStem + ending));
  result.conditional = splitForms(conditional).map(forms => forms.map(ending => futureStem + ending));
  result.imperative = entry.imperative ? splitForms(entry.imperative) : [
    entry.imp?.split('/') || (group === 0 ? [stem + 'a'] : result.present[1]),
    result.subjunctive[2], result.present[3], result.present[4]
  ];
  if (reflexive) {
    const proclitic = ['mi', 'ti', 'si', 'ci', 'vi', 'si'];
    for (const id of Object.keys(result)) {
      result[id] = result[id].map((forms, index) => forms.map(form => id === 'imperative'
        ? (index === 1 ? 'si ' + form : form + ['ti', '', 'ci', 'vi'][index])
        : proclitic[index] + ' ' + form));
    }
  }
  const pp = (entry.pp || stem + participles[group]).split('/');
  for (const [id, auxiliaries] of [
    ['perfect', entry.aux ? 'sono sei è siamo siete sono' : 'ho hai ha abbiamo avete hanno'],
    ['pluperfect', entry.aux ? 'ero eri era eravamo eravate erano' : 'avevo avevi aveva avevamo avevate avevano']
  ]) {
    result[id] = auxiliaries.split(' ').map((aux, index) => {
      const participleForms = entry.aux ? pp.flatMap(p => (index < 3 ? ['o', 'a'] : ['i', 'e']).map(g => p.slice(0, -1) + g)) : pp;
      const pronoun = reflexive ? ['mi', 'ti', 'si', 'ci', 'vi', 'si'][index] + ' ' : '';
      return participleForms.map(form => pronoun + aux + ' ' + form);
    });
  }
  return { lemma: entry.lemma, sv: entry.sv, group: entry.group || 'oregelbundna', forms: result };
}

const entries = regular.flatMap(([group, list]) => list.split(' ').map(pair => {
  const [lemma, sv] = pair.split(':');
  const overrides = { cadere: { fut: 'cadr', remote: 'caddi cadesti cadde cademmo cadeste caddero' }, sparire: { isc: true } };
  return { lemma, sv: sv.replaceAll('_', ' '), group, isc: group === '-isc-',
    aux: group === 'essere' || group === 'reflexive', ...overrides[lemma] };
})).concat(irregular);

module.exports = { tenses, verbs: entries.map(conjugate).sort((a, b) => a.lemma.localeCompare(b.lemma, 'it')) };
