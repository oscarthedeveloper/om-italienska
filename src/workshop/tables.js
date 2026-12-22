const { verbs, tenses } = require('./verbs');

function table(id, title, group, article, description, columns, rows) {
  return {
    id, title, group, article, description, columns: columns.split('|'),
    rows: rows.map(([label, ...cells]) => [label, ...cells.map(cell => cell ? cell.split('/') : null)]),
  };
}

const tables = [
  table('bestamd', 'Bestämd artikel', 'Nominalfras', 'IT-ART-01',
    'Fyll i artikeln framför varje substantiv. Skriv bara artikeln, inklusive apostrof där den används.', 'Singular|Plural', [
      ['libro → libri', 'il', 'i'], ['studente → studenti', 'lo', 'gli'], ['zio → zii', 'lo', 'gli'],
      ['amico → amici', 'l’', 'gli'], ['psicologo → psicologi', 'lo', 'gli'], ['gnomo → gnomi', 'lo', 'gli'],
      ['casa → case', 'la', 'le'], ['amica → amiche', 'l’', 'le'], ['scuola → scuole', 'la', 'le'],
    ]),
  table('obestamd', 'Obestämd och partitiv artikel', 'Nominalfras', 'IT-ART-02',
    'Ange obestämd artikel i singular och partitiv artikel för några i plural.', 'Obestämd singular|Partitiv plural', [
      ['libro → libri', 'un', 'dei'], ['studente → studenti', 'uno', 'degli'], ['zio → zii', 'uno', 'degli'],
      ['amico → amici', 'un', 'degli'], ['psicologo → psicologi', 'uno', 'degli'],
      ['casa → case', 'una', 'delle'], ['amica → amiche', 'un’', 'delle'], ['scuola → scuole', 'una', 'delle'],
    ]),
  table('artikelsammandragning', 'Preposition och bestämd artikel', 'Nominalfras', 'IT-ART-03',
    'Sätt ihop prepositionen och den bestämda artikeln till en form.', 'il|lo|l’|la|i|gli|le', [
      ['di', 'del', 'dello', 'dell’', 'della', 'dei', 'degli', 'delle'],
      ['a', 'al', 'allo', 'all’', 'alla', 'ai', 'agli', 'alle'],
      ['da', 'dal', 'dallo', 'dall’', 'dalla', 'dai', 'dagli', 'dalle'],
      ['in', 'nel', 'nello', 'nell’', 'nella', 'nei', 'negli', 'nelle'],
      ['su', 'sul', 'sullo', 'sull’', 'sulla', 'sui', 'sugli', 'sulle'],
    ]),
  table('pronomen-sg', 'Personliga pronomen i singular', 'Pronomen', 'IT-PRO-03',
    'Skriv moderna standardformer. I sista kolumnen anges den betonade formen efter con.', 'Direkt klitik|Indirekt klitik|Efter con', [
      ['io', 'mi', 'mi', 'me'], ['tu', 'ti', 'ti', 'te'], ['lui', 'lo', 'gli', 'lui'], ['lei', 'la', 'le', 'lei'],
      ['Lei (artigt tilltal)', 'La', 'Le', 'Lei'],
    ]),
  table('pronomen-pl', 'Personliga pronomen i plural', 'Pronomen', 'IT-PRO-06',
    'I dativkolumnen ryms både den vanliga klitiken gli och alternativet loro. Loro står normalt efter verbet och fungerar inte som gli i ett kluster.', 'Direkt klitik|Dativ|Efter con', [
      ['noi', 'ci', 'ci', 'noi'], ['voi', 'vi', 'vi', 'voi'], ['loro (mask.)', 'li', 'gli/loro', 'loro'],
      ['loro (fem.)', 'le', 'gli/loro', 'loro'],
    ]),
  table('reflexiva', 'Reflexiva pronomen', 'Pronomen', 'IT-PRO-04',
    'Jämför den obetonade reflexiva klitiken med den självständiga formen efter con vid samma referent.', 'Klitik|Efter con', [
      ['io', 'mi', 'me'], ['tu', 'ti', 'te'], ['lui / lei', 'si', 'sé'], ['noi', 'ci', 'noi'],
      ['voi', 'vi', 'voi'], ['loro', 'si', 'sé'],
    ]),
  table('klitikpar', 'Dubbla objektspronomen', 'Pronomen', 'IT-CLI-02',
    'Kombinera första klitiken med den andra. Bevara mellanslaget i former som me lo.', 'lo|la|li|le|ne', [
      ['mi', 'me lo', 'me la', 'me li', 'me le', 'me ne'], ['ti', 'te lo', 'te la', 'te li', 'te le', 'te ne'],
      ['gli / le (sing.)', 'glielo', 'gliela', 'glieli', 'gliele', 'gliene'],
      ['ci', 'ce lo', 'ce la', 'ce li', 'ce le', 'ce ne'], ['vi', 've lo', 've la', 've li', 've le', 've ne'],
      ['si', 'se lo', 'se la', 'se li', 'se le', 'se ne'],
    ]),
  table('demonstrativer', 'Questo och quello framför substantiv', 'Nominalfras', 'IT-DET-04',
    'Välj demonstrativets form framför det givna substantivet. Både questa och quest’ före feminin vokal godtas.', 'Nära (questo)|Längre bort (quello)', [
      ['libro', 'questo', 'quel'], ['studente', 'questo', 'quello'], ['albero', 'questo/quest’', 'quell’'],
      ['casa', 'questa', 'quella'], ['amica', 'questa/quest’', 'quell’'], ['libri', 'questi', 'quei'],
      ['studenti', 'questi', 'quegli'], ['alberi', 'questi', 'quegli'], ['case', 'queste', 'quelle'],
    ]),
  table('possessiva', 'Possessiver och kongruens', 'Nominalfras', 'IT-DET-01',
    'Skriv possessivet utan artikel. Genus och numerus följer det ägda, personen följer ägaren.', 'Mask. sg.|Fem. sg.|Mask. pl.|Fem. pl.', [
      ['io', 'mio', 'mia', 'miei', 'mie'], ['tu', 'tuo', 'tua', 'tuoi', 'tue'], ['lui / lei', 'suo', 'sua', 'suoi', 'sue'],
      ['noi', 'nostro', 'nostra', 'nostri', 'nostre'], ['voi', 'vostro', 'vostra', 'vostri', 'vostre'],
      ['loro', 'loro', 'loro', 'loro', 'loro'],
    ]),
  table('slaktskap', 'Possessiver vid släktskap', 'Nominalfras', 'IT-ART-08',
    'Skriv hela uttrycket med den vanliga standardformen, med artikel där den hör till. De nakna släktskapsorden i singular är omodifierade.', 'Bror / bröder|Syster / systrar', [
      ['Min', 'mio fratello', 'mia sorella'], ['Din', 'tuo fratello', 'tua sorella'], ['Vår', 'nostro fratello', 'nostra sorella'],
      ['Deras', 'il loro fratello', 'la loro sorella'], ['Mina', 'i miei fratelli', 'le mie sorelle'],
      ['Era', 'i vostri fratelli', 'le vostre sorelle'],
    ]),
  table('adjektiv', 'Adjektivens böjningsklasser', 'Nominalfras', 'IT-ADJ-01',
    'Skriv adjektivet i det genus och numerus som rubriken anger.', 'Mask. sg.|Fem. sg.|Mask. pl.|Fem. pl.', [
      ['nuovo', 'nuovo', 'nuova', 'nuovi', 'nuove'], ['felice', 'felice', 'felice', 'felici', 'felici'],
      ['ottimista', 'ottimista', 'ottimista', 'ottimisti', 'ottimiste'], ['stanco', 'stanco', 'stanca', 'stanchi', 'stanche'],
      ['lungo', 'lungo', 'lunga', 'lunghi', 'lunghe'], ['blu', 'blu', 'blu', 'blu', 'blu'],
    ]),
  table('bello', 'Bello framför substantiv', 'Nominalfras', 'IT-ADJ-05',
    'Fyll i den form som används direkt framför substantivet. Skriv enbart adjektivet.', 'Singular|Plural', [
      ['libro → libri', 'bel', 'bei'], ['studente → studenti', 'bello', 'begli'],
      ['albero → alberi', 'bell’', 'begli'], ['casa → case', 'bella', 'belle'], ['amica → amiche', 'bell’/bella', 'belle'],
    ]),
  table('particip', 'Oregelbundna particip', 'Verb', 'IT-AUX-01',
    'Skriv perfektparticipets uppslagsform i maskulin singular.', 'Particip', [
      ['aprire', 'aperto'], ['chiudere', 'chiuso'], ['dire', 'detto'], ['fare', 'fatto'], ['leggere', 'letto'],
      ['mettere', 'messo'], ['offrire', 'offerto'], ['perdere', 'perso/perduto'], ['prendere', 'preso'],
      ['rimanere', 'rimasto'], ['rispondere', 'risposto'], ['scendere', 'sceso'], ['scrivere', 'scritto'],
      ['vedere', 'visto/veduto'], ['venire', 'venuto'],
    ]),
  table('kongruens', 'Participkongruens med essere', 'Verb', 'IT-AUX-06',
    'Skriv hjälpverbet i presens och participet så att hela uttrycket blir passato prossimo.', 'Arrivare|Partire|Rimanere', [
      ['Marco', 'è arrivato', 'è partito', 'è rimasto'], ['Sara', 'è arrivata', 'è partita', 'è rimasta'],
      ['Marco e Paolo', 'sono arrivati', 'sono partiti', 'sono rimasti'],
      ['Sara e Giulia', 'sono arrivate', 'sono partite', 'sono rimaste'],
    ]),
];

function verbTable(id, title, article, tense, lemmas) {
  const [, , people] = tenses.find(([key]) => key === tense);
  tables.push({
    id, title, group: 'Verb', article, columns: lemmas,
    description: 'Böj verben enligt tabellens tempus eller modus. Skriv en form per ruta.',
    rows: people.map((person, index) => [person, ...lemmas.map(lemma =>
      verbs.find(verb => verb.lemma === lemma).forms[tense][index])]),
  });
}

verbTable('konjunktiv-reg', 'Imperfekt konjunktiv · regelbundna verb', 'IT-MOD-04', 'subImperfect', ['cantare', 'temere', 'partire']);
verbTable('konjunktiv-oregelb', 'Imperfekt konjunktiv · oregelbundna stammar', 'IT-MOD-04', 'subImperfect', ['essere', 'fare', 'dire']);
verbTable('remoto-hjalpverb', 'Passato remoto · starka grundverb', 'IT-TAM-04', 'remote', ['essere', 'avere', 'dare', 'stare']);
verbTable('remoto-stammar', 'Passato remoto · starka stammar', 'IT-TAM-04', 'remote', ['fare', 'dire', 'leggere', 'scrivere']);
verbTable('imperativ', 'Positiv imperativ · person och tilltal', 'IT-MOD-12', 'imperative', ['parlare', 'finire', 'dire', 'andare']);
verbTable('framtid', 'Futurum · oregelbundna stammar', 'IT-TAM-07', 'future', ['essere', 'avere', 'venire', 'tenere']);

module.exports = tables;
