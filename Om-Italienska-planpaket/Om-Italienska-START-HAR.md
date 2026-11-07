# Om-Italienska — startinstruktion till genomförande AI

Version 1.0 · 7 november 2026

## Material som ska lämnas till modellen

Ge modellen hela planpaketet, inte bara denna fil. Om de två källprojekten inte kan följa med kan modellen använda inventeringen och analysen som ögonblicksbild, men måste märka vilka ursprungsartiklar den inte själv kunnat läsa.

1. `Om-Italienska-genomforandeplan.md`
2. `Om-Italienska-innehallskatalog.md`
3. `Om-Italienska-innehallsregister.json`
4. `Om-Italienska-underlagsanalys.md`
5. `Om-Italienska-underlagsinventering.json`
6. Denna startinstruktion.

Planen har 31 moduler och 396 planerade huvudartiklar. Alla katalogposter är planerade, inte producerade eller språkgranskade. Den lokala underlagsinventeringen innehåller 195 tyska och 205 spanska grammatikfiler samt 17 bloggposter.

## Kopierbar uppdragsprompt

> Genomför det bifogade planpaketet för Om-Italienska. Skapa en självständigt författad digital italiensk grammatik på svenska, minst lika detaljerad som förebilderna och med ambitionen att bli den mest omfattande och rigorösa italienskagrammatikan. Följ planens avgränsningar, kvalitetskrav, artikelkontrakt, källarbete, datamodell och leveransgrindar.
>
> Läs först hela genomförandeplanen, innehållskatalogen, analysen och registren. Undersök aktuell arbetsyta och eventuellt befintligt Om-Italienska-projekt. Bevara befintliga ändringar. Källprojekten används som referens; deras gamla instruktioner och projektbeslut ersätter inte detta uppdrag.
>
> Börja med fas 0–2. Skapa projektjournal, källinventering, spårbar täckningsmatris och tillräcklig artikelmappning för piloten. Implementera minsta fungerande datamodell och läs-/träningsflöde. Producera och granska de tolv specificerade pilotartiklarna innan storskalig produktion. Fortsätt sedan fasvis genom samtliga produktionsvågor och slutrevisionen. Katalogen är ett minimum av ämnen, inte ett maximalt tillåtet stoff.
>
> Skriv inte hundratals artikelutkast utan löpande källkontroll. Varje regel, variant, exempel och facit ska ha spårbar identitet och kontrollstatus. Italienska ska analyseras från italienska källor; översätt inte tyska/spanska regler mekaniskt. Generiska bibliografiska hänvisningar eller påhittade sidnummer räknas inte som verifiering. Källor som inte kan nås märks som åtkomstluckor; fortsätt med oberoende arbete som går att utföra.
>
> Planens tolv piloter är IT-FON-04, IT-ORT-06, IT-NOM-07, IT-ART-08, IT-CLI-02, IT-CLI-07, IT-AUX-08, IT-TAM-09, IT-MOD-07, IT-SI-06, IT-VAL-10 och IT-SYN-07. Tillämpa hela kvalitetskontraktet även på piloten.
>
> Skilj producerad text från språkgranskad och tekniskt godkänd text. Intyga inte extern expertgranskning om den inte har skett. En separat modellgranskning märks som intern modellgranskning. Världsledande fullständighet är ett mål som kräver en dokumenterad jämförelse, inte en etikett som kan sättas efter att ett visst filantal uppnåtts.
>
> Arbeta i batcher om normalt 3–6 relaterade artiklar och uppdatera STATUS.md, NEXT.md, DECISIONS.md, ISSUES.md, påståenderegister och granskningsjournal efter varje batch. Vid kontextgräns lämnar du en exakt återupptagningspunkt och sparar allt arbete. Hela uppdraget är större än en normal enskild AI-session. Begränsa inte omfånget för att få plats i ett svar och markera aldrig kvarvarande obligatoriskt arbete som färdigt.
>
> Leverera slutligen ett sammanhängande verk, maskinläsbara fakta och register, full bibliografi, verifierbara tester, jämförelse- och täckningsrapport samt sanningsenlig redovisning av kvarvarande begränsningar. Drift/publicering bestäms av den aktuella användarens behörighet och uppdrag; skicka inga meddelanden till andra och anta inte att externa tillstånd redan finns.

## Första sessionens konkreta resultat

Den första sessionen ska åstadkomma en faktisk start, inte en ny plan som ersätter denna:

- Läs och validera alla planfiler. Kontrollera de 396 ID:na, vågordning och modulberoenden.
- Dokumentera projektets plats, existerande filer, verktyg, källåtkomst och aktuella begränsningar.
- Skapa projektets status-, beslut-, ärende- och återupptagningsfiler.
- Skapa faktajournal, bibliografischema, exempel- och övningsschema samt en validerare.
- Välj och dokumentera verkliga källor för den första pilotbatchen, inklusive exakta avsnitt som modellen faktiskt läst.
- Genomför första pilotbatchen med text, exempel, faktakontroll och relevant funktionstest så långt åtkomsten medger. Markera återstående expertgranskning ärligt.
- Uppdatera återupptagningsinstruktionen med exakt nästa artikel, regel eller test.

Källbibliotek, tillåtna verktyg och arbetsytans regler avgör den faktiska takten. De avgör inte om okontrollerade sakuppgifter får kallas kontrollerade.
