# Startsidan — färg, översikt och direkt interaktion

8 november 2026 · Version 1.2

## Uppdraget

Startsidan ska ge en översikt över webbplatsens olika delar, som Om-Spanska och Om-Tyska. Den ska vara mer interaktiv, responsiv och levande, med tydligare färg. Tidigare önskemål om sparsam presentation gäller fortfarande: inga fördelslistor, säljande introduktioner, påhittad statistik eller onödiga beskrivande textrutor.

## Struktur

1. Ett litet sidhuvud med namn och huvudnavigation.
2. En korallröd titelzon med **Om Italienska**, kort innehållsmetadata och ett litet boktypografiskt ornament.
3. Fyra huvudingångar: **Bokhyllan · Lärstigen · Verkstaden · Anteckningar**. Varje ingång har en tunn färgmarkering som blir tydligare vid fokus och hover.
4. **Bokhyllan:** färgade, direkt öppningsbara omslag. Bläddringskontroller visar fler böcker. Hela titelförteckningen kan öppnas utan att lämna startsidan.
5. **Verkstaden:** en ockragul yta med en liten språkfråga, svarsalternativ, omedelbar förklaring och nästa fråga. Därefter följer en kompakt verktygsförteckning.
6. **Lärstigen:** en salviagrön yta där besökaren kan välja Grunder, Former eller Meningar och se motsvarande ämnesingångar.
7. **Anteckningar:** diskreta lavendelfärgade temalänkar. Inga påhittade publicerade inlägg eller datum.
8. En lågmäld sidfot.

Förebildernas struktur med fyra huvudingångar bevaras. Bokomslagen och de två interaktiva läs-/övningsytorna ger sidan liv och färg utan en längre introduktion.

## Färg och typografi

| Funktion | Färg i skissen |
| --- | --- |
| Titelzon och ett antal omslag | Korall `#F45B65` |
| Verkstaden | Ockragul `#EDC54B` |
| Lärstigen | Salviagrön `#C4D1BB` |
| Anteckningarnas länkar och vissa omslag | Lavendel `#D7CFE4` |
| Ytterligare omslagsvariation | Blågrå `#BBCCD5` |
| Grundyta | Varmt papper `#F8F5ED` |
| Text | Mörkt bläck, med tidigare boktypografiska familjer |

Rubriker och frågor använder serif. Bokomslagen använder Helvetica Neue-liknande sans-serif, fina linjer och volymkoder. Metadata är små och monospacerade. Sidan använder samma bokvärld som läsvyn men behöver inte själv simulera ett öppet bokuppslag.

Omslagen är funktionella bokobjekt. De ska inte ersättas av generiska skuggade informationskort med beskrivande marknadstext.

## Interaktioner

### Bokbläddring

- Fyra böcker i bred vy, två på mellanbred skärm och en på smal mobil.
- Föregående/nästa flyttar den visade gruppen och uppdaterar intervallet.
- Inga automatväxlingar eller timers. Användaren styr bläddringen.
- Omslaget lyfts och vinklas försiktigt vid hover eller tangentbordsfokus. Titel och öppningshandling finns alltid synliga.
- Titelförteckningen öppnas separat under omslagen. Alla tidigare volymer finns kvar där; kulturserien markeras som planerad.

### Språkfråga

Formstudien innehåller tre enkla demonstrationsfrågor: personböjning i presens, artikelval till libro och första person plural av abitare. Ett svar ger omedelbar textåterkoppling. Fel svar får en saklig förklaring och kan ändras. Nästa fråga återställer valet.

Inga poängligor, påståenden om behärskning eller påhittade personliga framsteg behövs. De tre frågorna är en demonstration av interaktionsformen, inte en komplett implementerad övningsbank.

### Lärstigen

Val av Grunder, Former eller Meningar byter den synliga ämneslistan. Valet markeras med både texttillstånd och färg. Ämnesingångarna kan öppna ett bokformprov i skissen. Den slutliga lärstigen ska kopplas till den faktiska innehålls- och förkunskapsmodellen.

### Rörelse

Rörelse följer användarens handlingar: omslagslyft, kort sidoförflyttning vid bokbyte och återhållsamma färgövergångar. Undvik automatiskt studsande element, parallax som styr läsningen och bakgrundsrörelse som fortsätter utan användarhandling. Respektera reducerad rörelse.

## Responsivitet och åtkomlighet

- Antalet synliga omslag bestäms av den faktiska ytan, inte av antagandet att alla fönster är fullskärm.
- På mobil staplas verkstad, lärstig och anteckningar. Svarsalternativ och navigationskontroller får bryta rad.
- Primära pekytor ska vara generösa. Väsentliga handlingar får inte kräva hover.
- Titel, volymkod och direktöppning ska finnas tillgängliga med tangentbord och hjälpmedel.
- Rätt/fel visas med en förklaring i text, inte bara grön eller röd färg.
- Bokbyte och återkoppling har lågmälda tillgängliga statusmeddelanden.

## Genomförd provning av skissen

- Bokbläddring har kontrollerats: den synliga gruppen och dess intervall byts.
- Fel och rätt svar på första språkfrågan har kontrollerats.
- Artikel- och pluralfrågornas rättningsåterkoppling har kontrollerats.
- Valet Meningar i lärstigen har kontrollerats mot den visade ämneslistan.
- Titelförteckningen kan öppnas och stängas.
- Vid 320 px fönsterbredd var rotbredd och scrollbredd båda 273 px efter korrigering av en utskjutande navigationspil. En bok visas åt gången.
- Vid 768 px fönsterbredd var rotbredd och scrollbredd båda 721 px. Två omslag visas.

Detta är en lokal formstudie. Rörelsestöd är implementerat med hänsyn till reducerad rörelse, men skissen utgör inte en fullständig tillgänglighets- eller produktionsrevision.

## Prioritet för framtida genomförande

Denna version ersätter startsidans tidigare mer statiska utformning. Önskemålet om färg och interaktion kompletterar kravet på en tydlig innehållsöversikt; det ersätter inte översikten med en säljande landningssida. De sju tidigare boklayouterna och deras sättningsspecifikation kvarstår.
