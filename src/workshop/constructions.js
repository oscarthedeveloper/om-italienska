// Varje kontext prövar två beslut och följs av en regel om den aktuella konstruktionen.
const groups = [
  ['kopula', 'Essere, stare och förändring', 'IT-VAL-08', [
    ['På besök i Turin', '— Come ___? — ___ bene, grazie.', 'stai|sei|hai', 'Sto|Sono|Ho', 'I frågan Come stai? och svaret Sto bene uttrycks mående med stare.'],
    ['Hälsa och identitet', 'Elena ___ stanca oggi, ma dice che ___ meglio di ieri.', 'è|sta|ha', 'sta|è|fa', 'Neutral standard använder essere med predikativet stanca, men stare med adverbet meglio i den här betydelsen.'],
    ['En förändring', 'Paolo ___ medico a trent’anni e sua sorella ___ insegnante da molti anni.', 'è diventato|è arrivato|si è messo', 'è|sta|ha', 'Diventare anger övergången till ett yrke. Essere anger här den bestående yrkesrollen.'],
    ['Ett förlopp och en egenskap', 'I ragazzi ___ studiando. La biblioteca ___ molto tranquilla.', 'stanno|sono|fanno', 'è|sta|ha', 'Stare + gerundium visar ett pågående förlopp. Essere binder samman subjekt och adjektivet tranquilla.'],
  ]],
  ['plats', 'Plats, riktning och ursprung', 'IT-PRE-07', [
    ['Två resmål', 'Sabato vado ___ Firenze, poi passo una settimana ___ Toscana.', 'a|in|da', 'in|a|su', 'Här används a med stadsnamnet och in med det obestämda regionnamnet.'],
    ['På väg till läkaren', 'Esco ___ casa e vado ___ medico.', 'di|a|in', 'dal|al|nel', 'Uscire di casa är ett fast vardagsuttryck. Da + il blir dal vid rörelse till en person.'],
    ['Transportmedel', 'Vado al lavoro ___ bicicletta, ma torno ___ piedi.', 'in|a|su', 'a|in|per', 'Transportmedlet uttrycks här med in bicicletta, gång med det fasta a piedi.'],
    ['Utanför och innanför', 'L’autobus parte ___ stazione e arriva ___ centro.', 'dalla|alla|nella', 'in|da|per', 'Da anger avgångspunkten. Arrivare in centro anger målet.'],
  ]],
  ['rektion', 'Verbrektion med a, di och andra prepositioner', 'IT-VAL-04', [
    ['Två faser av samma projekt', 'Comincio ___ tradurre il testo oggi e finisco ___ tradurlo domani.', 'a|di|da', 'di|a|da', 'Cominciare a och finire di följs av infinitiv.'],
    ['Ett beslut och ett försök', 'Ho deciso ___ partire. Provo ___ prenotare il biglietto adesso.', 'di|a|da', 'a|di|da', 'Decidere di anger beslutets innehåll. Provare a anger den handling man försöker utföra.'],
    ['Hjälp med en bokning', 'Mi aiuti ___ compilare il modulo? Ho bisogno ___ una mano.', 'a|di|da', 'di|a|da', 'Aiutare qualcuno a fare qualcosa och avere bisogno di qualcosa är två skilda rektioner.'],
    ['Tanke och tvekan', 'Penso spesso ___ quel viaggio. Dubito ___ riuscire a tornare quest’anno.', 'a|di|su', 'di|a|da', 'Pensare a anger tankens föremål. Dubitare di med infinitiv används här med samma underförstådda subjekt.'],
  ]],
  ['objekt', 'Objekt, mottagare och upplevare', 'IT-VAL-03', [
    ['Ett brev till Sara', 'Ho visto ___ Sara ieri e ho consegnato la lettera ___ sua collega.', '∅|a|da', 'alla|la|della', 'I neutral standard står seendets personobjekt utan a. Mottagaren med consegnare markeras med a.'],
    ['Två pronomen', 'Il libro? ___ compro oggi. A Marco? ___ scrivo stasera.', 'Lo|Gli|Le', 'Gli|Lo|La', 'Lo ersätter det direkta objektet il libro. Gli ersätter den maskulina mottagaren a Marco.'],
    ['På restaurang', 'A noi ___ la pasta fatta in casa. A loro ___ gli gnocchi.', 'piace|piacciono|piaci', 'piacciono|piace|piacete', 'Med piacere styr det omtyckta subjektet verbets numerus. Upplevaren uttrycks här med a.'],
    ['En fråga och ett svar', 'Chiamo ___ Giulia e poi rispondo ___ suo collega.', '∅|a|da', 'al|il|dal', 'Chiamare har direkt objekt. Rispondere a markerar här den man svarar.'],
  ]],
  ['tempus', 'Tempus och aspekt i sitt sammanhang', 'IT-TAM-09', [
    ['Ett avbrott', 'Mentre Luca ___, è suonato il telefono. Lui ___ subito.', 'dormiva|ha dormito|dormirà', 'ha risposto|risponda|rispondere', 'Imperfetto ger bakgrunden, passato prossimo visar det avgränsade svaret i den här berättelsen.'],
    ['Redan klart', 'Quando siamo arrivati, Marta ___ già preparato la cena. Noi ___ subito.', 'aveva|avrà|abbia', 'abbiamo mangiato|mangeremo|mangiare', 'Trapassato markerar förberedelsen före ankomsten. Den efterföljande handlingen står i passato prossimo.'],
    ['Just nu och strax', 'Un attimo: sto ___ la porta. Poi sto per ___.', 'chiudendo|chiudere|chiuso', 'uscire|uscendo|uscito', 'Stare + gerundium anger att handlingen pågår. Stare per + infinitiv anger att den är nära förestående.'],
    ['Ett minne från barndomen', 'Da piccola Lucia ___ sempre al parco. Ieri ___ al parco una volta sola.', 'giocava|gioca|giocherà', 'ha giocato|giochi|giocherà', 'I den här texten skiljer imperfetto en tidigare vana från det enstaka, avgränsade tillfället i passato prossimo.'],
  ]],
  ['modus', 'Modus och bisatser', 'IT-MOD-06', [
    ['Ett faktum och en förhoppning', 'So che Marta ___ a casa. Spero che anche Luca ___ lì.', 'è|sia|sii', 'sia|sii|essere', 'Sapere che med konstaterat faktum tar här indikativ. Sperare che uttrycker en förhoppning och tar congiuntivo.'],
    ['Ett hypotetiskt köp', 'Se ___ più tempo, ___ un corso di italiano.', 'avessi|avrei|abbia', 'seguirei|seguissi|segua', 'En hypotetisk situation i nutid uttrycks här med congiuntivo imperfetto i se-satsen och condizionale i huvudsatsen.'],
    ['Före stängning', 'Ti telefono prima che il negozio ___. Quando ___ la risposta, ti scriverò.', 'chiuda|chiude|chiudere', 'avrò|abbia|avessi', 'Prima che tar congiuntivo. När en neutral framtida händelse inleds med quando kan bisatsen stå i futurum.'],
    ['Så att alla kan förstå', 'Parlo lentamente perché tutti ___ capire. Parlo piano perché il bambino ___ già.', 'possano|possono|poter', 'dorme|dormire|dormendo', 'Finalt perché anger syfte och står här med congiuntivo. Kausalt perché introducerar ett konstaterat skäl med indikativ.'],
  ]],
];

const rules = {
  kopula: ['Mående med stare', 'Predikativt adjektiv och adverb om mående', 'Övergång och bestående yrkesroll', 'Gerundium och egenskap'],
  plats: ['Stad och region som resmål', 'Hemmet som utgångspunkt och en person som mål', 'Färdsätt till cykel och till fots', 'Avgångspunkt och destination'],
  rektion: ['Början och slut med infinitiv', 'Beslut och försök med infinitiv', 'Hjälp med en handling och behov av något', 'Tankens föremål och tvekan med samma subjekt'],
  objekt: ['Personobjekt och mottagare', 'Direkt objekt och indirekt objekt i klitisk form', 'Kongruens med det som uppskattas', 'Direkt personobjekt och den man svarar'],
  tempus: ['Pågående bakgrund och avgränsad handling', 'En förberedelse före en annan dåtidshändelse', 'Pågående handling och nära framtid', 'Vana och avgränsat tillfälle'],
  modus: ['Konstaterat faktum och förhoppning', 'Hypotetiskt villkor och följd', 'Före en händelse och neutral framtid', 'Syfte och konstaterat skäl'],
};

module.exports = groups.flatMap(([group, theme, article, rows]) =>
  rows.map(([title, sentence, first, second, explanation], index) => ({
    id: group + '-' + (index + 1), group, theme, article, title, sentence,
    choices: [first.split('|'), second.split('|')], rule: rules[group][index], explanation,
  })));
