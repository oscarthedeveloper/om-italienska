# Om-Italienska — åtgärdsplan till genomförande AI

8 november 2026. Läs `Felsokningsrapport.md` och `problemregister.json` först. Planen avser den implementation som granskades, inte en ny webbplats. Behåll användarens bokvision, de sju layoutprinciperna, den färgstarka innehållsöversikten och direkthoppen under boken.

## Uppdrag och slutresultat

Återställ hela artikelinnehållet i en läsbar bokutgåva och ersätt självangivna kvalitetsresultat med kontroller av faktiskt innehåll, faktisk geometri och fungerande läsflöden. Leverera korrigerad implementation, ny provutgåva, komplett felredovisning och testbevis. Beskriv inte produkten som färdig innan dessa villkor uppfylls.

Arbeta i följande ordning. En åtgärd som enbart ändrar textgrad, bokbredd eller döljer överflöd är inte en godkänd lösning på innehållsfelen.

## A0 · Frys jämförelseunderlaget och rätta status

**Fynd:** F05–F06, F30. **Beroende:** inget.

- Registrera Git-commit, lokala ändringar, buildId, testmiljö och hash för källfiler och utdata. Bevara användarens befintliga ändringar.
- Spara de fyra problemfallen i rapporten som reproduktionsfall. Lägg till skärmbilder av standardläge och förstorat läsläge.
- Återöppna D4, D5 och D6. Ändra aktuell status till arbetsversion med blockerande kända fel. Behåll tidigare rapporter som historik.
- Ersätt genererade kvalitetskonstanter med `not-run` tills kontrollen körts. Skilj `schema`, `contentCoverage`, `layoutGeometry`, `interaction`, `visualReview` och `linguisticReview`.

**Klart när:** det går att återskapa granskningsläget, och ingen rapport beskriver ej provad layout som godkänd. En provsida med avsiktligt överflöde ska få röd kontroll när den geometriska testningen införts i A4.

## A1 · En publiceringsmodell och explicita schemaadaptrar

**Fynd:** F01–F04, F18–F19, F30. **Beroende:** A0.

- Definiera ett fullständigt dokumentträd: artikel, sektion, stycke, lista, citat, tabell, exempel, analys, not, övning, källhänvisning och korslänk. Varje publicerbart block får beständigt ID och språk.
- Använd en riktig Markdown/MDX-parser och ett kontrollerat komponentregister. Bevara ordningsföljden; flytta inte ut alla tabeller till slutet. Okänd komponent ska ge granskningsfel, inte tyst försvinna.
- Normalisera `claimId`, `exampleId`, `exerciseId` samt `evidence[].sourceId/locator/relation`. Inför schemavalidering både före och efter export.
- Anpassa övningsrenderaren till verkliga uppgiftstyper och deras `options[].text/correct/feedback`, `solution` och `explanation`. Lägg inte till påhittade distraktorer.
- Låt metadataregister och sökindex vara sammanfattningar av dokumentträdet. Bokvyn ska läsa hela trädet, aldrig behöva skapa undervisningstext från `requiredCoverage`.
- Bevara skillnaden mellan författad text, strukturerat belägg och redaktionell sammanfattning. Upptäck avvikelser som MET-01:s olika exempel; välj och granska en kanonisk version.

**Leverans:** schemaspecifikation, parser/adaptrar, innehållsmodell och spårbar export. Ett exempelkontrakt:

```json
{
  "articleId": "IT-MET-01",
  "sectionId": "IT-MET-01-S08",
  "blockId": "IT-MET-01-S08-T01",
  "type": "table",
  "language": "sv",
  "sourceNode": "artikelträdets beständiga nod-ID",
  "contentHash": "hash av det normaliserade blockinnehållet"
}
```

Formatet är illustrativt. Bevara redan användbara ID:n och inför en dokumenterad migrering när de behöver ändras.

**Klart när:** alla publicerbara källblock i de 396 artiklarna finns i utdata, alla 778 övnings-ID:n och 1 122 claim-ID:n kan följas och inga väsentliga källfält tappas. Eventuell exkludering måste vara uttrycklig, motiverad och granskningsbar. Schemat måste fungera för flera tabeller, flera övningar, fler än tre exempel och fler än sex stycken.

## A2 · Koppla alla läsvyer till hela innehållet

**Fynd:** F01, F14–F19, F22. **Beroende:** A1.

- Ersätt den reducerade vägen i `renderEditionSpread`. Låt både pilot och ordinarie utgåva konsumera samma dokumentmodell; piloten är ett urval, inte en separat sanningskälla.
- Återställ situation, förklaring, användningsvillkor, undantag, variation, svensk kontrast, övningar, sammanfattning och källor. Saknat fält ska ge redaktionell avvikelse, aldrig demonstrationsinnehåll.
- Ta bort `glossB`, `synthB`, generiska systematikmeningar och interna sökvägar från utgåvetexten. Dessa får finnas i ett uttryckligt formstudieläge om de behövs där.
- Knyt varje marginalnot till rätt block och ett fungerande ankare. Viktiga villkor ska alltid finnas i huvudtextens läsordning.
- Skapa verkliga bokkartor, läsanvisningar och modulintroduktioner. Använd bara den information som hör till aktuell bok.
- Visa alla portalpunkter eller tydlig fortsättning; kapa inte listan efter åtta utan förklaring.

**Klart när:** MET-01 visar sin verkliga inledning, läsdjup, metod, kontrasttabell och källista; NOM-02 visar faktisk genusförklaring med relevanta noter. Källträd och renderad DOM har samma innehållstäckning. Inga tysta fallbacks passerar utgivningskontrollen.

## A3 · Revidera skalan med referenstrogen komposition

**Fynd:** F07–F11, F20, F29. **Beroende:** A1; kan göras parallellt i arbetstid med A2 inom samma implementation.

Definiera tre uttryckliga visningskontrakt:

| Läge | Syfte | Sättningsregel |
| --- | --- | --- |
| Uppslagsöverblick | Se två bokssidor och deras komposition. | Gemensam scen med begränsad bredd och höjd. Skala sammanhängande, inklusive tabeller och noter. En mindre överblick får inte kallas bekvämt läsläge. |
| En sida | Läsa en boksida med större faktisk text. | Egen textskala och läsbar satsbredd. När tre spalter inte är läsbara omflödas noter. Återanvänd inte uppslagets cqw-faktor mot halva bredden. |
| Löpande läsning | Läsa innehåll i naturlig ordning med textförstoring. | Naturlig höjd, läsbar löptext, semantiskt placerade noter. Ange tydligt om funktionen avser aktuell artikel eller längre bokavsnitt. |

- Börja provsättning med 16–18 CSS-px för vanlig läsning och cirka 45–75 tecken per rad. Detta är ett nytt förslag för läsläget, inte ett påstående om originalbildens punktgrad eller en universell tillgänglighetsgräns.
- Behåll Times-lik serif, relevanta sansfamiljer, monospacerad metadata, röda synteser, linjer och referensernas proportioner. Verifiera faktisk fontleverans och fallback innan mått låses. Originalens exakta fontidentitet är fortfarande inte fastställd.
- Skala tabeller, brödtext, noter och rubriker i samma system per läge. Ge breda tabeller en egen läsbar satsyta. Ingen avgörande tabellcell ska kräva separat förstoring för att överhuvudtaget kunna läsas.
- Sätt en redaktionell budget för L07. En lång claim är vanlig brödtext, inte automatiskt ett displaycitat. Anpassa mall eller fortsättning efter uppmätt höjd; krymp inte regeltext för att behålla en tesruta.
- Ange aktuell textskala och gränser. När textstorleken ändras ska layouten omflödas eller pagineras om med en dokumenterad relation till folio.
- Gör fulljustering valfri för tät boköverblick, men undvik den i smala lässpalter och UI. Separera avstavning av löptext från noter, rubriker och identifierare.

**Klart när:** alla fyra rapporterade problemfall är läsbara och ryms i sin avsedda vy vid normal och maximal skala. Bok och verktygsfält har sammanhängande bredd. Referenstrohet och faktisk läsbarhet bedöms separat, båda måste passera.

## A4 · Gör om sidmanuset efter faktisk text

**Fynd:** F05, F07, F12–F13, F16. **Beroende:** A2 och A3.

- Slopa kravet exakt tre uppslag per artikel. Ta bort motsvarande förväntningar ur valideringen.
- Tilldela mall utifrån läshandling och innehåll: L03/L05 som återkommande textmallar, L01 för faktiska samband, L02 för meningsfulla steg, L04 för verkliga delstarter, L06 för textanalys och L07 för kort bärande tes.
- Mät efter fontladdning. Jämför textblock, rubriker, tabeller, marginalnoter och sidfot mot sin tillåtna satsyta. Kontrollera både överflöde, överlappning och innehåll utanför förälderns rektangel. Enbart scrollHeight räcker inte för att upptäcka allt.
- Vid överfull sida: byt mall, dela vid semantisk brytpunkt eller skapa fortsättning. Ingen klippning, innehållstrunkering eller osynligt `overflow:hidden` får fungera som godkännande.
- Nästan tomma sidor ska granskas redaktionellt. Luft får användas när den har ett motiv; mekaniska sexsidiga artiklar är inte ett sådant motiv.
- Bevara artikel- och blockankare när sidor bryts om. Folio är en visningsposition inom en bestämd utgåva, inte innehållets identitet.
- Skicka samma positionskontext till pilot och bokrendering. Kontrollera särskilt alla 13 artiklar som för närvarande kan få pilotens folion.
- Granska också fysisk boklogik: läsordning, vänster/höger, eventuella avsiktliga blankblad och sidpar. De nuvarande manifesten börjar med udda folio på vänstersidan; jämför med förlagornas jämn-vänster/udda-höger före ny låsning.

**Klart när:** inga block saknas eller överlappar; varje sida har mätresultat och redaktionellt beslut. Slutligt sidantal räknas fram från godkänt sidmanus. Det gamla antalet 2 494 får inte vara ett krav.

## A5 · Förenkla läsflödet och reparera åtkomligheten

**Fynd:** F21–F27. **Beroende:** A2–A4 för slutprov, kan påbörjas tidigare.

- Normalvyn: föregående, innehåll, folio och nästa direkt under boken. Läsinställningar ska vara tydliga men återhållsamma. Flytta L01–L07, pilotknappar och intern diagnostik till redaktionsläge.
- Skapa en korrekt tabellpanel med dialogsemantik, fokusflytt, återgångsfokus, Escape och inert bakgrund. Bakomliggande bok får inte bläddras medan panelen används.
- Begränsa globala kortkommandon till rätt sammanhang; respektera widgetar, redigerbara fält, modifierartangenter och redan hanterade händelser.
- Validera URL-parametrar mot känt bok- och utgåveregister. Prova återläsning från både URL och lagrat tillstånd, inklusive gammal eller okänd utgåva. Ange vilken källa som har företräde.
- Undvik helomrendering vid varje svar eller liten inställningsändring. Bevara fokus, övningssvar, aktuell textposition och öppna noter. Ladda data per bok när modellen tillåter det.
- Använd riktiga länkar för navigerbara bok-/artikelmål. Kontrollera rubrikhierarki, huvudlandmärke, hopplänk, fokusmarkering och språkbyte i exempel och analyser.
- Definiera utskriftsfunktionen exakt. Inför separat PDF-/utskriftsprov och döp knappen efter verklig omfattning.

**Klart när:** en läsare kan hitta en artikel, läsa den, öppna och stänga en tabell, svara på övningar, dela sin position och återvända utan att tappa innehåll eller fokus.

## A6 · Riktad pilot före massproduktion

**Beroende:** A1–A5. Återanvänd de tidigare tolv pilotämnena, men förlita dig inte på deras gamla godkännanden.

Obligatoriska regressionsprov:

| Prov | Vad det ska avslöja |
| --- | --- |
| MET-01 | Lång regel, metodtext utan naturlig paradigmtabell, kontrasttabell och flera källor. |
| NOM-02 | De rapporterade folion 015–016, tabellens klassificering och ämnesspecifika noter. |
| NOM-07 | Dubbel plural, tabeller och betydelseskillnader. |
| CLI-02 och CLI-07 | Breda matriser, många villkor, flera block och korshänvisningar. |
| FON-04 | Uttal, fonetiska symboler och exempel. |
| MOD-07 | Långt modusresonemang som inte automatiskt får bli displaytes. |
| SYN-07 | Ordföljd, informationsstruktur och analyser. |
| REF-08 | Längre textgenrer, analys och översättningsväxling. |
| Syntetiskt långt dokument | Åtta stycken, två tabeller, fler än tre claims/exempel och flera övningar. |
| Tomt/korrupt datafall | Saknat block, okänt schema, felaktig URL och saknad källa ska stoppa eller förklara felet. |

Kör vid 320, 375, 768, 1024, 1440, 1920 och 2560 CSS-px fönsterbredd. Dokumentera faktiskt tillgänglig innehållsbredd och höjd. Prova normal och maximal textskala, 200 % webbläsarzoom, alla tre läslägen, ljust/mörkt, reducerad rörelse, tangentbord och åtminstone VoiceOver i stödd webbläsare. Gör separat PDF-prov. Anpassa provhöjder så att även korta laptopskärmar omfattas.

**Klart när:** samtliga regressionsfall passerar med sparade skärmbilder, innehållsdifferenser, geometri och interaktionsresultat. Ett grönt schemaresultat kan inte ersätta något av dessa.

## A7 · Kvalitetssäkra hela utgåvan och språkstoffet

**Fynd:** F06, F28, F30. **Beroende:** godkänd A6.

- Kör innehållstäckning och geometri över hela nya sidmanuset för alla böcker. Granska visuellt varje unik mallkombination och samtliga flaggade sidor. Spara fel och granskningsbeslut per pageId.
- Gör italienskspråklig sakkontroll separat: börja med NOM-02:s tabell och normformulering, MET-01:s exempel och generaliseringar samt övriga claim-/textavvikelser. Kontrollera exakta primärkällavsnitt. Ett registrerat käll-ID eller status `verified` är inget bevis för saklig granskning.
- Kontrollera att tabeller, källlistor, övningar, svar och noter är åtkomliga i verklig publicering. Testa start → bokhylla → bok → kapitel → sida → delningslänk → omladdning.
- Granska startsidans verktyg och temalänkar: de ska leda till riktiga funktioner eller tydligt beskrivet planerat innehåll. Antalet uppgifter som nämns ska motsvara vad besökaren faktiskt kan nå.
- Skapa ny utgivningsrapport med verkliga mätresultat och kvarvarande begränsningar. Lås utgåvan först efter godkänd pilot, godkänd fullskanning och dokumenterad språkgranskning.

## Obligatorisk överlämning

1. Ändrad implementation och migreringsbeskrivning för data/ID:n.
2. Felregister med status och bevis för varje F01–F30.
3. Före-/efterbilder för användarens fyra fall och den nya pilotmatrisen.
4. Blocktäckning mellan källa, publiceringsmodell och DOM, plus tabell-, övnings- och källinventering.
5. Uppmätt överflöde, överlappning och faktiskt textmått per provläge.
6. Resultat för tangentbord, fokus, delning, återupptagning, mobil och utskrift.
7. Uppdaterad status med tydlig skillnad mellan författat, integrerat, testat och språkgranskat.

Rapportera aldrig färdigt arbete enbart för att ett kommando avslutas med exit 0. Visa vilken användarhandling, vilket innehåll och vilken visningsmiljö kontrollen faktiskt verifierar.
