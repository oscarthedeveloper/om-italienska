// Facit står först i källdatan. Svarsalternativen blandas i gränssnittet.
const phases = {
  grund: [
    ['IT-MET-02', 'Vilken funktion har *il treno* i meningen *Il treno parte*?', 'Subjekt|Direkt objekt|Tidsadverbial', 'Il treno är en nominalfras till formen och subjekt till funktionen.'],
    ['IT-ORT-01', 'Vilken av formerna är den vanliga standardstavningen för ”stad” i singular?', '*città*|*cittá*|*citta*', 'Città skrivs med grav accent på det betonade slut-a:et.'],
    ['IT-FON-01', 'Vad skiljer det betonade vokalljudet i *pésca* (fiske) från det i *pèsca* (persika) i den traditionella uttalsstandarden?', 'Slutet /e/ mot öppet /ɛ/|Långt /eː/ mot kort /e/|Betonad vokal mot obetonad vokal', 'Båda vokalerna är betonade. I det här uttalssystemet skiljer sig deras öppningsgrad. Accenterna används här för att visa uttalet.'],
    ['IT-FON-04', 'Vilken ljudskillnad skiljer *fato* (öde) från *fatto* (faktum)?', 'Enkel /t/ mot lång /tː/|Tonande /d/ mot tonlös /t/|Betoning på första mot andra stavelsen', 'Båda orden har tryck på första stavelsen. Den längre konsonanten skiljer orden åt.'],
    ['IT-FON-09', 'Var ligger huvudbetoningen i *tàvolo* (bord)?', 'På första stavelsen|På andra stavelsen|På sista stavelsen', 'Tà-vo-lo har betoning på första stavelsen. Accenten visar uttalet i den här uppgiften.'],
    ['IT-ORT-05', 'Välj standardstavningen för ”vatten”.', '*acqua*|*aqua*|*acua*', 'Acqua skrivs med bokstavsföljden cqu.'],
  ],
  nominalfras: [
    ['IT-NOM-01', 'Vilken fras betyder ”den röda handen”?', '*la mano rossa*|*il mano rosso*|*la mano rosso*', 'Mano är feminint trots ändelsen -o. Artikeln och adjektivet följer substantivets genus.'],
    ['IT-NOM-05', 'Gör *la finestra aperta* till plural.', '*le finestre aperte*|*le finestri aperte*|*le finestre aperti*', 'Feminint -a växlar här till -e. Både artikel och adjektiv kongruerar med pluralformen finestre.'],
    ['IT-ART-01', 'Vilken bestämd artikel ska stå före *zaini* (ryggsäckar)?', '*gli*|*i*|*le*', 'Maskulina substantiv på z har lo i singular och gli i plural.'],
    ['IT-ART-02', 'Vilken fras betyder ”en kvinnlig vän”?', '*un’amica*|*un amica*|*uno amica*', 'Un’amica bildas genom elision av una. Maskulint un amico har ingen apostrof.'],
    ['IT-ADJ-01', 'Välj rätt form av *felice* i *due ragazze ___*.', '*felici*|*felice*|*felicie*', 'Felice tillhör typen med -e i båda singularformerna och -i i båda pluralformerna.'],
    ['IT-ART-03', 'Fyll i artikelsammandragningen för *di + gli* i *i quaderni ___ studenti*.', '*degli*|*delli*|*dei*', 'Di + gli ger degli. Dei motsvarar di + i.'],
  ],
  verb: [
    ['IT-PRO-01', 'Vilket subjektpronomen används normalt för artigt tilltal till en person i modern italienska?', '*Lei*|*Loro*|*Noi*', 'Artigt Lei är singular och styr verbets tredje person.'],
    ['IT-VRB-02', 'Böj *cercare* i presens för *noi*.', '*cerchiamo*|*cerciamo*|*cercamo*', 'H bevarar k-ljudet framför i i cerchiamo.'],
    ['IT-VRB-03', 'Böj *vendere* i presens för *voi*.', '*vendete*|*vendate*|*vendite*', 'I detta regelbundna -ere-verb får andra person plural ändelsen -ete.'],
    ['IT-VRB-04', 'Böj *capire* i presens för *loro*.', '*capiscono*|*capono*|*capiscano*', 'Presens indikativ har -isc- i tredje person plural. Capiscano är congiuntivo.'],
    ['IT-VRB-05', 'Välj den form som passar i *Noi ___ a casa* (vi är hemma).', '*siamo*|*siete*|*sono*', 'Siamo är formen av essere för första person plural.'],
    ['IT-SYN-01', 'Vad är subjekt i meningen *La bambina legge un libro*?', '*La bambina*|*legge*|*un libro*', 'La bambina är subjekt, legge är verb och un libro är direkt objekt.'],
  ],
  former: [
    ['IT-VRB-11', 'Vilket är perfektparticipet av *scrivere*?', '*scritto*|*scrivuto*|*scrivito*', 'Scrivere har oregelbundet perfektparticip: scritto.'],
    ['IT-AUX-01', 'Välj rätt hjälpverb i *Paolo ___ comprato il pane*.', '*ha*|*è*|*sia*', 'Det transitiva comprare bildar här passato prossimo med avere.'],
    ['IT-TAM-02', 'Välj rätt form i *Le ragazze ___ ieri sera* (flickorna kom i går kväll).', '*sono arrivate*|*sono arrivati*|*hanno arrivato*', 'Arrivare tar essere. Participet får feminin plural efter le ragazze.'],
    ['IT-TAM-03', 'Vilken form visar uttryckligen att promenaden brukade ske varje kväll under en tidigare period? *Da bambino ___ al parco ogni sera.*', '*andavo*|*andrò*|*andrei*', 'Imperfetto återger vanan i dåtid. Futurum och konditionalis har andra funktioner.'],
    ['IT-TAM-09', 'Vilken del visar en händelse som avbryter det pågående i *Mentre leggevo, è suonato il telefono*?', '*è suonato il telefono*|*mentre leggevo*|Båda delarna på samma sätt', 'Imperfetto i leggevo ger bakgrunden. Passato prossimo för in den avgränsade händelsen.'],
    ['IT-TAM-07', 'Böj *venire* i futuro semplice för *io*.', '*verrò*|*venirò*|*verrei*', 'Venire har futurumstammen verr-. Verrei är condizionale presente.'],
  ],
  pronomen: [
    ['IT-PRO-02', 'Välj betonat pronomen i *Marta parla con ___* (med mig).', '*me*|*mi*|*io*', 'Efter con behövs den starka objektformen me.'],
    ['IT-PRO-03', 'Ersätt *le chiavi* med en klitik i *Vedo le chiavi*.', '*Le vedo.*|*Li vedo.*|*Gli vedo.*', 'Direkt objekt i feminin plural ersätts med le.'],
    ['IT-CLI-01', 'Ersätt *la porta* med en klitik i den positiva uppmaningen *Chiudi la porta!*', '*Chiudila!*|*La chiudi!*|*Chiudi le!*', 'I den här positiva uppmaningen fästs den direkta klitiken la efter imperativformen.'],
    ['IT-CLI-05', 'Vilket svar återupptar platsen med en klitik? *Vai al mercato? — Sì, ___ vado.*', '*ci*|*ne*|*lo*', 'Lokativt ci syftar tillbaka på platsen eller målet al mercato.'],
    ['IT-CLI-07', 'Välj klitik i svaret *Quante mele compri? — ___ compro tre.*', '*Ne*|*Le*|*Ci*', 'Partitivt ne syftar på äpplena, och tre anger mängden.'],
    ['IT-CLI-02', 'Ersätt både *il libro* och *a Lucia* i *Do il libro a Lucia*.', '*Glielo do.*|*Le lo do.*|*Me lo do.*', 'Dativklitiken le och den direkta klitiken lo smälter i det här klustret samman till glielo.'],
  ],
  satser: [
    ['IT-SYN-02', 'Välj neutral ordföljd för en vanlig upplysning om vem som läste vad.', '*Lucia ha letto il giornale.*|*Il giornale, Lucia l’ha letto.*|*È Lucia che ha letto il giornale.*', 'Subjekt–verb–objekt fungerar som neutral ordning här. De andra alternativen markerar tema respektive fokus.'],
    ['IT-VAL-01', 'Vilken satsdel anger mottagaren i *Anna consegna il pacco a Luca*?', '*a Luca*|*il pacco*|*Anna*', 'A Luca anger mottagaren. Il pacco betecknar det som överlämnas.'],
    ['IT-VAL-04', 'Välj preposition i *Abbiamo deciso ___ partire domani*.', '*di*|*a*|*da*', 'Decidere följs här av di och infinitiv.'],
    ['IT-SUB-02', 'Vilken funktion har *che il treno è in ritardo* i *So che il treno è in ritardo*?', 'Innehållet i det jag vet|En relativsats som beskriver ett substantiv|En tidsbisats som anger när jag vet det', 'Che-satsen är ett komplement till so och anger vad talaren vet.'],
    ['IT-REL-02', 'Vilken satsdel ersätter relativt *che* i *il libro che Maria legge*?', 'Direkt objekt till *legge*|Subjekt till *legge*|Indirekt objekt till *legge*', 'Maria är subjekt. Che motsvarar objektet il libro i Maria legge il libro.'],
    ['IT-INF-04', 'Vilken omskrivning bevarar både betydelsen och samma tänkande och resande person som i *Paolo pensa che partirà domani*?', '*Paolo pensa di partire domani.*|*Paolo pensa che Maria partirà domani.*|*Paolo spera che il treno parta domani.*', 'Infinitiven partire kan här dela underförstått subjekt med pensa. Domani anger framtid i båda formuleringarna.'],
  ],
  fordjupning: [
    ['IT-MOD-02', 'Välj congiuntivo presente i *È possibile che Giulia ___ ragione*.', '*abbia*|*ha*|*avesse*', 'Abbia är congiuntivo presente av avere. Avesse är imperfetto congiuntivo.'],
    ['IT-MOD-07', 'Vilket alternativ visar den väntade modusskillnaden i vårdad standard mellan konstaterad kunskap och tvivel?', '*So che viene. Dubito che venga.*|*So che venga. Dubito che viene.*|*So che viene. Dubito che viene.*', 'Indikativ följer här på sapere med faktapåstående. Congiuntivo följer på dubitare.'],
    ['IT-MOD-10', 'Välj följdsats i det hypotetiska nutidsvillkoret *Se avessi tempo, ___ volentieri*.', '*verrei*|*venissi*|*verrò*', 'Avessi markerar det hypotetiska villkoret. Följden står här i condizionale presente.'],
    ['IT-SI-05', 'Vilken tolkning har *si* i *Qui si dorme bene*?', 'Opersonligt, ungefär ”man”|Reflexivt, ungefär ”sig själv”|Reciprokt, ungefär ”varandra”', 'Intransitivt dormire står här i tredje person singular med ett opersonligt si.'],
    ['IT-SI-06', 'Välj den kongruerande formen i en skylt med *Si ___ biciclette*.', '*vendono*|*vende*|*vendete*', 'I den passiverande konstruktionen kongruerar vendono med det plurala biciclette.'],
    ['IT-MET-10', 'Vad hänvisar *li* till i *Ho comprato due quaderni. Li userò a scuola*?', '*due quaderni*|*a scuola*|*ho comprato*', 'Li är en maskulin pluralklitik som återknyter till quaderni. Referenskedjan binder ihop de två meningarna.'],
  ],
};

module.exports = Object.fromEntries(Object.entries(phases).map(([phase, questions]) => [
  phase, questions.map(([articleId, prompt, choices, explanation], index) => ({
    exerciseId: 'PROV-' + phase + '-' + (index + 1), articleId, prompt, explanation,
    options: choices.split('|').map((text, option) => ({ text, correct: option === 0 })),
  })),
]));
