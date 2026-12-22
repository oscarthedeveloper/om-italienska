// Varje uppgift avgränsar vad som ska skrivas. Lodstreck skiljer godtagna svar.
const themes = {
  grund: [
    ['stad', 'IT-ORT-01', 'lucka', 'Skriv ordet för ”stad” i singular.', 'Vivo in una grande ___.', 'città', 'Det sista a:et är betonat och skrivs med grav accent: città.'],
    ['kaffe', 'IT-ORT-01', 'lucka', 'Fyll i ordet för ”kaffe”.', 'Prendo un ___.', 'caffè', 'Caffè har dubbelt f och grav accent på slutvokalen.'],
    ['vatten', 'IT-ORT-05', 'lucka', 'Skriv ordet för ”vatten”.', 'Bevo un bicchiere d’___.', 'acqua', 'Acqua skrivs med cqu. Apostrofen före luckan hör till eliderat di.'],
    ['skola', 'IT-ORT-05', 'lucka', 'Skriv ordet för ”skola”.', 'Domani torno a ___.', 'scuola', 'I scuola skrivs ljudföljden efter s med cu, utan q.'],
    ['mun', 'IT-FON-04', 'lucka', 'Fyll i ordet för ”munnen”. Skriv utan artikel.', 'Apri la ___.', 'bocca', 'Dubbelt c före a återger ett långt k-ljud i bocca.'],
    ['handduk', 'IT-FON-04', 'omskrivning', 'Skriv den korrekta formen av det felstavade ordet för ”handduk”.', 'asciugammanno', 'asciugamano', 'Asciugamano är sammansatt av asciuga och mano. Varken m eller n dubbleras.'],
    ['betoning', 'IT-FON-09', 'omskrivning', 'Markera betoningen med en grav accent på den i-vokal som har huvudtryck.', 'matita (blyertspenna)', 'matìta', 'Trycket ligger på ti i ma-tì-ta. I vanlig text skrivs ordet matita, utan accent.'],
    ['ger', 'IT-ORT-01', 'lucka', 'Fyll i presens av dare för tredje person singular.', 'Ada mi ___ una mano.', 'dà', 'Verbformen dà har grav accent. Prepositionen da skrivs utan accent.'],
  ],
  nominalfras: [
    ['van', 'IT-ART-02', 'lucka', 'Fyll i obestämd artikel och substantiv för ”en kvinnlig vän”. Använd elision.', 'Oggi viene ___.', 'un’amica', 'Una elideras framför amica. Maskulint un amico har ingen apostrof.'],
    ['speglar', 'IT-ART-01', 'omskrivning', 'Skriv hela frasen i plural.', 'lo specchio grande', 'gli specchi grandi', 'Lo blir gli. Specchio får pluralen specchi och grande får pluralen grandi.'],
    ['hander', 'IT-NOM-01', 'omskrivning', 'Skriv hela frasen i plural.', 'la mano fredda', 'le mani fredde', 'Mano är feminint trots slutvokalen -o. I plural heter det mani, med le och fredde.'],
    ['strander', 'IT-NOM-05', 'omskrivning', 'Skriv hela frasen i plural.', 'la spiaggia pulita', 'le spiagge pulite', 'I spiagge står g direkt före e. I försvinner i pluralformen.'],
    ['lang', 'IT-ADJ-01', 'lucka', 'Böj lungo så att det kongruerar med strade.', 'Le strade sono ___.', 'lunghe', 'Feminin plural har -e. H gör att g behåller det hårda ljudet.'],
    ['fran', 'IT-ART-03', 'lucka', 'Fyll i prepositionen da sammandragen med l’. Skriv bara sammandragningen.', 'Torno ___ospedale.', 'dall’', 'Da + l’ blir dall’. I löpande text skrivs det direkt ihop med ospedale: dall’ospedale.'],
    ['vanligt', 'IT-ADJ-03', 'oversattning', 'Placera färgadjektivet efter substantivet. Använd quaderno och rosso.', 'Jag köper ett rött skrivhäfte.', 'Compro un quaderno rosso.|Io compro un quaderno rosso.', 'Färgadjektivet följer normalt substantivet. Rosso kongruerar med quaderno.'],
    ['ny', 'IT-ADJ-01', 'oversattning', 'Använd macchina, essere och nuovo. Börja med subjektet.', 'Bilarna är nya.', 'Le macchine sono nuove.', 'Macchine och nuove står i feminin plural. Här är nuove predikativ efter sono.'],
  ],
  verb: [
    ['soker', 'IT-VRB-02', 'lucka', 'Böj cercare i presens för första person plural.', 'Noi ___ una soluzione.', 'cerchiamo', 'H bevarar det hårda k-ljudet före i i ändelsen.'],
    ['forklarar', 'IT-VRB-02', 'lucka', 'Böj spiegare i presens för andra person singular.', 'Tu ___ tutto molto bene.', 'spieghi', 'H bevarar det hårda g-ljudet före i.'],
    ['svarar', 'IT-VRB-03', 'lucka', 'Böj rispondere i presens för andra person plural.', 'Voi ___ al messaggio.', 'rispondete', 'Andra person plural av rispondere har ändelsen -ete i presens.'],
    ['stadar', 'IT-VRB-04', 'lucka', 'Böj pulire i presens för tredje person plural.', 'I ragazzi ___ la cucina.', 'puliscono', 'Pulire får -isc- i tredje person plural: puliscono.'],
    ['sover', 'IT-VRB-04', 'omskrivning', 'Byt subjektet till voi och skriv om hela meningen. Behåll det utskrivna subjektet.', 'Tu dormi bene.', 'Voi dormite bene.', 'Dormire böjs här med -ite i andra person plural.'],
    ['hemma', 'IT-VRB-05', 'oversattning', 'Använd essere och a casa. Subjektpronomenet är valfritt.', 'Vi är hemma.', 'Siamo a casa.|Noi siamo a casa.', 'Första person plural av essere är siamo. Subjektet kan utelämnas.'],
    ['artigt', 'IT-PRO-01', 'omskrivning', 'Skriv om för artigt tilltal till en person. Skriv ut Lei som subjekt.', 'Tu abiti a Roma.', 'Lei abita a Roma.', 'Artigt Lei tar tredje person singular: abita.'],
    ['negation', 'IT-SYN-01', 'omskrivning', 'Gör meningen nekande med non. Behåll den övriga ordföljden.', 'Marco legge il giornale.', 'Marco non legge il giornale.', 'Non står här direkt före det finita verbet legge.'],
  ],
  former: [
    ['oppnat', 'IT-VRB-11', 'lucka', 'Skriv perfektparticipet av aprire.', 'Marco ha ___ la finestra.', 'aperto', 'Aprire har oregelbundet particip: aperto.'],
    ['framkomna', 'IT-AUX-01', 'lucka', 'Skriv hela passato prossimo av arrivare.', 'Anna e Lucia ___ ieri.', 'sono arrivate', 'Arrivare bildar passato prossimo med essere. Participet står i feminin plural efter Anna e Lucia.'],
    ['kopt', 'IT-TAM-02', 'omskrivning', 'Byt till passato prossimo och ändra oggi till ieri. Börja med tidsadverbialet.', 'Oggi compro il pane.', 'Ieri ho comprato il pane.|Ieri io ho comprato il pane.', 'Comprare tar avere i den här meningen. Ho är hjälpverbet för första person singular.'],
    ['vanor', 'IT-TAM-03', 'lucka', 'Skriv imperfetto av giocare för en återkommande vana.', 'Da piccoli, noi ___ in cortile ogni pomeriggio.', 'giocavamo', 'Imperfetto visar vanan i dåtid. Första person plural av giocare är giocavamo.'],
    ['avbrott', 'IT-TAM-09', 'lucka', 'Använd leggere i imperfetto. Talaren är jag.', 'Mentre ___, è suonato il telefono.', 'leggevo', 'Leggevo ger den pågående bakgrunden. Telefonsignalen presenteras som en avgränsad händelse.'],
    ['besok', 'IT-TAM-07', 'lucka', 'Skriv futuro semplice av vedere.', 'Noi ___ Giulia domani.', 'vedremo', 'Vedere bildar futurum med den oregelbundna stammen vedr-.'],
    ['framtid', 'IT-TAM-07', 'oversattning', 'Använd venire i futuro semplice. Börja med domani.', 'I morgon kommer jag hem till dig.', 'Domani verrò da te.|Domani io verrò da te.|Domani verrò a casa tua.|Domani io verrò a casa tua.', 'Första person singular har stammen verr- och den betonade ändelsen -ò. Da te anger mål hos en person.'],
    ['var', 'IT-SVE-04', 'lucka', 'Använd essere i imperfetto. Meningens ”det var” uttrycker bakgrunden till ankomsten.', 'Quando siamo arrivati, ___ già tardi.', 'era', 'Imperfetto ger det rådande tillståndet vid den avgränsade ankomsten.'],
  ],
  pronomen: [
    ['med', 'IT-PRO-02', 'lucka', 'Skriv det starka pronomen som motsvarar ”dig”.', 'Voglio parlare con ___.', 'te', 'Efter con används den självständiga formen te. Ti är en klitik.'],
    ['biljetter', 'IT-PRO-03', 'omskrivning', 'Ersätt i biglietti med en direkt objektsklitik.', 'Compro i biglietti.', 'Li compro.', 'Li ersätter maskulint pluralobjekt och står här före det finita verbet.'],
    ['fonster', 'IT-CLI-01', 'omskrivning', 'Ersätt la finestra med en klitik. Behåll den positiva uppmaningen till tu.', 'Apri la finestra!', 'Aprila!', 'Klitiken la fästs efter den positiva tu-imperativen apri.'],
    ['plats', 'IT-CLI-05', 'lucka', 'Skriv klitiken som syftar tillbaka på in biblioteca.', 'Vai in biblioteca? — Sì, ___ vado.', 'ci', 'Lokativt ci tar upp platsen eller målet in biblioteca.'],
    ['mangd', 'IT-CLI-07', 'omskrivning', 'Ersätt mele med en partitiv klitik. Behåll tre som mängdangivelse.', 'Compro tre mele.', 'Ne compro tre.', 'Partitivt ne tar upp det som räknas. Tre anger mängden.'],
    ['till-dig', 'IT-CLI-02', 'omskrivning', 'Ersätt både a te och il quaderno med klitiker.', 'Do il quaderno a te.', 'Te lo do.', 'Ti ändras till te när det står före lo i klustret.'],
    ['till-henne', 'IT-CLI-02', 'omskrivning', 'Ersätt både le foto och a Giulia med klitiker.', 'Mostro le foto a Giulia.', 'Gliele mostro.', 'Indirekt le och direkt le kombineras till gliele.'],
    ['modal', 'IT-CLI-01', 'omskrivning', 'Ersätt il libro med en klitik. Använd valfri av de två vanliga placeringarna i den här verbkedjan.', 'Voglio leggere il libro.', 'Lo voglio leggere.|Voglio leggerlo.', 'Klitiken kan stå före det finita modalverbet eller fogas till infinitiven. Leggere tappar slut-e i leggerlo.'],
  ],
  satser: [
    ['klarsprak', 'IT-SYN-02', 'oversattning', 'Använd Marta, legge och la lettera. Skriv neutral subjekt–verb–objekt-ordföljd.', 'Marta läser brevet.', 'Marta legge la lettera.', 'Subjektet står först i den neutrala ordningen och objektet följer efter verbet.'],
    ['mottagare', 'IT-VAL-01', 'lucka', 'Fyll i preposition och namn för mottagaren Paolo.', 'Consegno il pacco ___.', 'a Paolo', 'Mottagaren i consegnare qualcosa a qualcuno uttrycks med a.'],
    ['borjar', 'IT-VAL-04', 'lucka', 'Fyll i prepositionen som krävs här framför infinitiven.', 'Comincio ___ studiare alle otto.', 'a', 'Cominciare följs av a och infinitiv.'],
    ['slutar', 'IT-VAL-04', 'lucka', 'Fyll i prepositionen som krävs här framför infinitiven.', 'Finisco ___ lavorare alle sei.', 'di', 'Finire följs av di när den avslutade handlingen uttrycks med en infinitiv.'],
    ['indirekt', 'IT-SUB-01', 'omskrivning', 'Gör den direkta frågan till en indirekt ja/nej-fråga. Börja med Mi chiedo och behåll presens indikativ.', 'Viene Sara?', 'Mi chiedo se viene Sara.|Mi chiedo se Sara viene.', 'En inbäddad ja/nej-fråga kan inledas med se. Här ryms båda placeringarna av Sara.'],
    ['che', 'IT-SUB-02', 'oversattning', 'Använd sapere i första person singular, följt av che. Använd il treno och essere in ritardo.', 'Jag vet att tåget är försenat.', 'So che il treno è in ritardo.|Io so che il treno è in ritardo.', 'Che inleder en sats som anger vad talaren vet. I den här faktasatsen står è i indikativ.'],
    ['relativ', 'IT-REL-02', 'omskrivning', 'Gör en nominalfras. Behåll il libro först och lägg till en relativsats med che.', 'Sara cerca il libro.', 'il libro che Sara cerca|il libro che cerca Sara', 'Che tar rollen som objekt till cerca. Sara är subjekt i båda de godtagna ordföljderna.'],
    ['infinitiv', 'IT-INF-04', 'omskrivning', 'Ersätt den finita bisatsen med di och infinitiv. Det är Elena som reser.', 'Elena pensa che partirà domani.', 'Elena pensa di partire domani.', 'Det underförstådda subjektet för partire är Elena. Domani bevarar framtidsreferensen.'],
  ],
  fordjupning: [
    ['tvekan', 'IT-MOD-02', 'lucka', 'Böj potere i congiuntivo presente.', 'Dubito che voi ___ venire oggi.', 'possiate', 'Possiate är andra person plural i congiuntivo presente av potere.'],
    ['onskan', 'IT-MOD-02', 'lucka', 'Böj stare i congiuntivo presente.', 'Spero che tu ___ meglio.', 'stia', 'Stia är congiuntivo presente. Efter spero che uttrycker bisatsen här en förhoppning.'],
    ['faktum', 'IT-MOD-07', 'lucka', 'Fyll i sapere-satsens verb essere i presens indikativ.', 'So che lui ___ in ufficio.', 'è', 'Med So che som faktapåstående står bisatsens verb här i indikativ.'],
    ['villkor', 'IT-MOD-10', 'lucka', 'Fyll i följden med comprare i condizionale presente, första person singular.', 'Se avessi più soldi, ___ una bicicletta nuova.', 'comprerei', 'Se avessi uttrycker ett hypotetiskt villkor. Comprerei uttrycker följden.'],
    ['fraga', 'IT-MOD-10', 'oversattning', 'Använd potere i artigt tilltal (Lei) och chiudere la porta. Subjektpronomenet är valfritt.', 'Skulle ni kunna stänga dörren?', 'Potrebbe chiudere la porta?|Lei potrebbe chiudere la porta?|Potrebbe Lei chiudere la porta?', 'Potrebbe är condizionale presente i tredje person singular och kan mildra en begäran.'],
    ['man', 'IT-SI-05', 'omskrivning', 'Uttryck samma allmänna vana med si impersonale och behåll Qui först. Ta bort subjektet la gente.', 'Qui la gente lavora molto.', 'Qui si lavora molto.', 'Med opersonligt si står lavora i tredje person singular. Någon bestämd arbetande person anges inte.'],
    ['uthyrning', 'IT-SI-06', 'omskrivning', 'Skriv om till passiverande si. Behåll tre appartamenti sist.', 'Affittiamo tre appartamenti.', 'Si affittano tre appartamenti.', 'I passiverande konstruktion kongruerar affittano med det plurala tre appartamenti.'],
    ['aterkoppling', 'IT-MET-10', 'omskrivning', 'Skriv bara den andra meningen. Ersätt i documenti med en klitik och behåll övrig ordföljd.', 'Ho ricevuto i documenti. Domani leggerò i documenti.', 'Domani li leggerò.', 'Li ersätter det maskulina pluralobjektet i documenti och binder samman meningarna.'],
  ],
};

const modes = {
  lucka: 'Fyll i en lucka',
  oversattning: 'Översätt en mening',
  omskrivning: 'Skriv om en fras eller mening',
};

const tasks = Object.entries(themes).flatMap(([group, rows]) =>
  rows.map(([id, article, mode, instruction, prompt, forms, explanation]) => ({
    id: group + '-' + id, group, article, mode, instruction, prompt, answers: forms.split('|'), explanation,
  })));

module.exports = { modes, tasks };
