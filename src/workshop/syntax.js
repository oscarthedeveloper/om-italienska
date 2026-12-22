// Delarna står i facitordning. Alternativa ordningsföljder anges som nollbaserade index.
const groups = [
  ['klitiker', 'Objektspronomen och kluster', 'IT-CLI-02', 'Bygg en neutral sats med objektspronomenet före det finita verbet.', [
    ['Jag ger den till dig nu.', 'Te|lo|do|adesso.', 'I ett kluster ändras ti till te före lo.'],
    ['Jag skickar dem (böckerna) till er i morgon.', 'Ve|li|mando|domani.', 'I klustret får vi formen ve före li.'],
    ['Vi berättar det för henne i kväll.', 'Glielo|raccontiamo|stasera.', 'Le + lo smälter samman till glielo.'],
    ['Jag vill inte tala om det för dig.', 'Non|te lo|voglio|dire.', 'Klustret står här före det finita modalverbet. I en annan konstruktion kan det fästas vid infinitiven.'],
    ['Jag köper två av dem.', 'Ne|compro|due.', 'Partitivt ne ersätter det vars mängd anges av due.'],
  ]],
  ['piacere', 'Piacere och upplevare', 'IT-VAL-07', 'Börja med upplevaren. Lägg det som upplevs sist.', [
    ['Jag tycker om den här sången.', 'Mi|piace|questa canzone.', 'Canzone är subjekt i singular.'],
    ['Tycker ni om oliver?', 'Vi|piacciono|le olive?', 'Olive står i plural och styr piacciono.'],
    ['Paolo tycker inte om fisk.', 'A Paolo|non|piace|il pesce.', 'Non står före verbet. A Paolo markerar upplevaren.'],
    ['Vi tycker om att promenera vid havet.', 'Ci|piace|camminare|in riva al mare.', 'En infinitiv som subjekt ger singularformen piace.'],
    ['Elena tyckte om tavlorna.', 'A Elena|sono|piaciuti|i quadri.', 'I passato prossimo kongruerar participet med det maskulina pluralsubjektet.'],
  ]],
  ['fragor', 'Direkta och indirekta frågor', 'IT-SUB-04', 'Börja med frågeordet i en direkt fråga eller huvudsatsen i en indirekt fråga.', [
    ['Var bor din syster?', 'Dove|abita|tua sorella?', 'Dove inleder frågan. Här följer det uttryckliga subjektet efter verbet.'],
    ['Vad har du lagt i väskan?', 'Che cosa|hai|messo|nella borsa?', 'Che cosa är direkt objekt. Hai messo bildar passato prossimo.'],
    ['Vem talar du med?', 'Con|chi|stai parlando?', 'Prepositionen följer med det framförställda frågeordet.'],
    ['Jag vet inte när tåget går.', 'Non so|quando|parte|il treno.', 'Quando introducerar den inbäddade frågan.'],
    ['Vet du om Marta kommer i morgon?', 'Sai|se|Marta|viene domani?', 'Se betyder här om i en indirekt ja/nej-fråga.'],
  ]],
  ['bisatser', 'Bisatser och congiuntivo', 'IT-MOD-06', 'Börja med huvudsatsen, utom i villkorsmeningen där se-satsen står först.', [
    ['Jag tror att de har rätt.', 'Credo|che|abbiano|ragione.', 'Credere che följs här av congiuntivo.'],
    ['Jag ville att du skulle stanna kvar.', 'Volevo|che|tu|restassi.', 'Restassi är congiuntivo imperfetto under ett dåtidsverb.'],
    ['Om jag hade tid skulle jag läsa mer.', 'Se|avessi|tempo,|leggerei|di più.', 'Avessi står i villkoret och leggerei i följdsatsen.'],
    ['Vi talar sakta så att alla förstår.', 'Parliamo piano|affinché|tutti|capiscano.', 'Affinché inleder en final bisats med congiuntivo.'],
    ['Jag hoppas att tåget redan har kommit.', 'Spero|che|il treno|sia già arrivato.', 'Congiuntivo passato markerar här anterioritet.'],
  ]],
  ['tema', 'Tema och vänsterdislokation', 'IT-SYN-07', 'Börja med det avskilda temat som slutar med kommatecken.', [
    ['Den där boken har jag redan läst.', 'Quel libro,|l’ho|già|letto.', 'Objektet tas upp igen med klitiken l’.'],
    ['De där bilderna har jag inte sett.', 'Quelle foto,|non|le|ho viste.', 'Le återupptar pluralobjektet. Participet kongruerar här med le.'],
    ['Till Giulia skriver jag i morgon.', 'A Giulia,|le|scrivo|domani.', 'Le tar upp det framförställda indirekta objektet.'],
    ['Till Rom åker vi ofta.', 'A Roma,|ci|andiamo|spesso.', 'Lokativt ci återupptar platsen.'],
    ['Av de där kakorna tar jag två.', 'Di quei biscotti,|ne|prendo|due.', 'Ne återupptar den framförställda partitiva frasen.'],
  ]],
  ['relativ', 'Relativa satser', 'IT-PRO-10', 'Börja med den överordnade frasen och lägg relativsatsen direkt efter sitt huvudord.', [
    ['Det här är boken som jag letar efter.', 'Questo è|il libro|che|cerco.', 'Che fungerar här som objekt till cerco.'],
    ['Här är kvinnan som jag talade med.', 'Ecco|la donna|con cui|ho parlato.', 'Efter con används cui i den här konstruktionen.'],
    ['Det här är staden där jag föddes.', 'Questa è|la città|in cui|sono nata.', 'In cui anger plats. Nata visar att talaren är kvinna.'],
    ['Jag känner författaren vars bok du läser.', 'Conosco|l’autrice|il cui libro|stai leggendo.', 'Artikeln il hör till det ägda libro i konstruktionen il cui libro.'],
    ['Jag förstår anledningen till att du stannar.', 'Capisco|il motivo|per cui|resti.', 'Per cui anknyter bisatsen till motivo.'],
  ]],
];

module.exports = groups.flatMap(([group, theme, article, prompt, rows]) =>
  rows.map(([translation, sequence, explanation, variants = []], index) => {
    const parts = sequence.split('|');
    return { id: group + '-' + (index + 1), group, theme, article, prompt, translation, parts,
      orders: [parts.map((_, i) => i), ...variants], explanation };
  }));
