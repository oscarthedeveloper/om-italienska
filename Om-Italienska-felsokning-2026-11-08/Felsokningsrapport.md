# Om-Italienska — felsökningsrapport och åtgärdsplan

8 november 2026. Granskad arbetskopia: `/Users/oscarpagerup/Desktop/Git Repo/Om-Italienska`. Git HEAD `eff8ef333b57d098e5bdbb98e18a9f5000b78b24`. Arbetskopian hade en ändrad `package-lock.json` vid granskningen; den har inte ändrats av denna revision.

## Bedömning

Den visade utgåvan behöver återöppnas för innehållsintegration, paginering och kvalitetskontroll. Problemen är strukturella: den vanliga bokrenderaren visar ett reducerat urval av data, sidgeneratorn ger alla artiklar samma utrymme, och CSS blandar uppslagsrelativa mått med fasta pixelgrader. Valideringarna bekräftar främst struktur och förekomst av kod, men beskriver resultaten som verifierad fullständighet och läsbarhet.

Detta kan inte lösas tillförlitligt genom enbart större text eller en smalare bok. Först måste hela innehållet nå bokvyn; därefter kan sidantal och layout bestämmas och provas.

## Omfattning och bevisnivå

Underlag: användarens fyra bilder och tillgänglighetsträd, den befintliga Chrome-sidan på `127.0.0.1:5500/site/`, byggskript, CSS, båda validatorerna, fullständiga JSON-register och bokmanifest samt riktad läsning av MET-01 och NOM-02. Knappar för textskala och uppslag/enkelsida provades i Chrome. Körande visning bekräftade mikroskriften och skillnaden mellan tabell- och brödtextskala.

Detta är ett samlat register över de problem som kunde beläggas i denna revision, inte ett påstående att alla möjliga fel i 2 494 sidor har upptäckts. Samtliga sidor har inte genomlästs, alla italienska regler har inte faktagranskats och ingen fullständig mobil-, mörker-, skärmläsar- eller utskriftsrevision har genomförts. Dessa prov ingår därför uttryckligen i planen. Angivna kodrader gäller den granskade arbetskopian. Källfiler och byggd webbplats har inte ändrats.

Som kompletterande UI-checklista användes [Web Interface Guidelines](https://raw.githubusercontent.com/vercel-labs/web-interface-guidelines/main/command.md), särskilt fokus, modalhantering, innehållslängder och navigation. Projektets egna data och kod är huvudbevis för fynden nedan.

## Reproducerade fall

1. G02 → IT-NOM-02 → folio 015–016 → Uppslag: liten tabell, större brödtext, generiska noter och interna filsökvägar.
2. Samma artikel → En sida → folio 016: en smal sida med mycket liten text och stor oanvänd nedre yta. A+ kan inte kompensera för den låga grundskalan. Att ett reglage nått sitt tak är inte samma sak som att dess händelsehanterare är trasig.
3. G01 → IT-MET-01 → folio 007–008: användarbilden visar lång claim som jättetes över sidans gränser; kodkedjan bekräftar orsaken.
4. Samma artikel → folio 009–010: källa och manifest innehåller mer text än normalrenderaren visar; den visar en generisk systematikrad och filsökväg.
5. `node scripts/validate-content.js` och `node scripts/validate-design.js`: båda exit 0, 0 fel och 0 varningar trots dessa fel. Loggar medföljer.

## Kontrollerad omfattning

| Mått | Resultat |
| --- | ---: |
| Artiklar | 396 |
| Utgåveuppslag | 1247 |
| Sidor enligt manifest | 2494 |
| Artiklar med exakt tre uppslag | 396 |
| Pilotrenderade artikel-ID:n | 13 |
| Övriga artiklar i reducerad normalrenderare | 383 |
| Källövningar | 778 |
| Övningar med förväntat items-fält | 0 |
| Katalogartiklar med kopplad exercise | 0 |
| Claims i källa | 1122 |
| Claims i kompakt katalog | 1119 |
| Katalogclaims med tom source | 693 |
| Katalogartiklar med tom sec8Text | 46 |
| Uppslag med automatiskt passed för överflöde | 1247 |

Antalet 477 tabeller i utgåvemanifestet är inte liktydigt med 477 åtkomliga och läsbara tabeller i gränssnittet. Antalet 778 källuppgifter är inte 778 fungerande interaktiva övningar. Täckning måste mätas efter rendering.

## Problemregister

P0 = blockerar en trovärdig utgåva. P1 = måste lösas före godkänd läspilot. P2 = ska lösas före publicering.

| ID | Prioritet | Problem |
| --- | --- | --- |
| F01 | P0 | Bokvyn visar inte hela artiklarna |
| F02 | P0 | Övningsschemat passar inte renderaren |
| F03 | P0 | Källbelägg tappas i exporten |
| F04 | P0 | Katalogen begränsar innehåll utan fortsättning |
| F05 | P0 | Kvalitetsresultat skrivs som konstanter |
| F06 | P0 | Utgivningsstatus är missvisande |
| F07 | P1 | En hel regel sätts som överstor tes |
| F08 | P1 | Enkelsidan halverar den relativa textskalan |
| F09 | P1 | Breda uppslag saknar gemensam storleksgräns |
| F10 | P1 | Tabell och brödtext använder olika enhetssystem |
| F11 | P1 | Textförstoringen har för liten effekt och inget sättningsskydd |
| F12 | P1 | Alla artiklar får exakt tre uppslag |
| F13 | P1 | Tomrum beror på innehållsbortfall och malltvång |
| F14 | P1 | Generiska demonstrationsnoter visas som ämnesinnehåll |
| F15 | P1 | Interna sökvägar ersätter undervisning |
| F16 | P1 | Pilotens sidnummer kan ersätta bokens folion |
| F17 | P1 | Boköversikter återanvänder formstudiens innehåll |
| F18 | P1 | Markdown/MDX hanteras med förenklade reguljära uttryck |
| F19 | P1 | Ofullständig svensk kontrast och källavdelning |
| F20 | P2 | Smal marginal och utslutning ger dåliga ordmellanrum |
| F21 | P2 | Läsflödet är fyllt med utvecklarkontroller |
| F22 | P2 | Portalens innehållslista kapas till åtta |
| F23 | P1 | Tabellpanelen saknar modal fokusmodell |
| F24 | P2 | Globala piltangenter kan bläddra i fel sammanhang |
| F25 | P2 | Hash-tillstånd är inte fullständigt validerat |
| F26 | P2 | Hela gränssnittet byggs om vid små ändringar |
| F27 | P2 | Utskrift saknar egen bokpaginering |
| F28 | P1 | Faktagranskning måste återöppnas separat |
| F29 | P1 | Tidigare designplan är för svag som produktionskontrakt |
| F30 | P1 | Flera utgåvor av data saknar verifierad sammanhållning |

### F01 · P0 · Bokvyn visar inte hela artiklarna

**Belägg:** `scripts/build-site.js:96–193,1199–1330`. Bekräftat i kod/data.

Den kompakta utgåvemodellen utelämnar blocks. renderEditionSpread bygger huvudsakligen från claims, exempel och requiredCoverage. MET-01:s faktiska inledning, förklaringar och flera sektioner ersätts av registertext. 383 artiklar ligger utanför de 13 artiklar som kan återanvända pilotrenderaren (12 registrerade piloter samt REF-08).

**Åtgärd:** Låt publiceringen läsa ett fullständigt semantiskt dokumentträd för varje artikel. Generera alla läslägen från samma block och samma ordning. Registerbeskrivningen får endast beskriva artikeln i navigationen.

**Godkänn när:** Varje publicerbart text-, list-, tabell-, exempel-, övnings- och källblock i samtliga 396 artiklar har en identifierad plats i den läsbara utgåvan. Jämför ID:n och normaliserad text mellan källträd, sidmanifest och DOM; inga odeklarerade bortfall.

### F02 · P0 · Övningsschemat passar inte renderaren

**Belägg:** `scripts/build-site.js:139–148,1039–1061`. Bekräftat i kod/data.

Källövningar använder exerciseId, prompt, options med text/correct/feedback, solution och explanation. Byggaren kräver rawEx.items[0] och ex.id. Av 778 källuppgifter har ingen items; alla 396 katalogposter har exercise:null.

**Åtgärd:** Inför en validerad adapter för det verkliga övningsschemat och typseparata renderare. Publicera samtliga uppgifter, inklusive flera uppgifter per artikel och återkoppling per alternativ. Avlägsna reservsvaren Alternativ B/C.

**Godkänn när:** Samtliga 778 uppgifts-ID:n redovisas med publicerad position eller uttrycklig, motiverad exkludering. Prova varje befintlig uppgiftstyp; rätt och fel svar ger rätt återkoppling, även med tangentbord.

### F03 · P0 · Källbelägg tappas i exporten

**Belägg:** `scripts/build-site.js:129–133; scripts/build-edition-pagination.js:382–389,440–445`. Bekräftat i kod/data.

Claims använder evidence[].sourceId och locator. Byggarna söker sourceId/sources samt c.id i stället för claimId. 693 av 1 119 katalogclaims har tom source. Flera referenser och marginalankare blir därför ofullständiga.

**Åtgärd:** Normalisera claimId och hela evidence-listan med locator och relation. Rendera läsbara bibliografiska hänvisningar och fungerande ankare. Bevara flera belägg per påstående.

**Godkänn när:** Inga oavsiktligt tomma källfält eller brutna claim-ankare. Varje påstående går att följa till exakt belägg och bibliografisk post. Ett ID i sig räknas inte som verifierat faktastöd.

### F04 · P0 · Katalogen begränsar innehåll utan fortsättning

**Belägg:** `scripts/build-site.js:115–148,1027`. Bekräftat i kod/data.

Högst tre claims och tre exempel exporteras, bara första tabellen väljs och endast första kontraststycket används. Pilotens renderBlockHtml begränsar varje block till sex stycken och väljer första övningen/första item. Katalogen har 1 119 claims mot 1 122 i källdata och 315 artiklar med en exporterad tabell; detta är inte en fullständig tabellutgåva.

**Åtgärd:** Ta bort begränsningar som påverkar publicerat innehåll. Sammandrag får vara separata indexfält; fortsättningssidor ska bära allt fullständigt innehåll.

**Godkänn när:** Regression med fyra claims, fyra exempel, åtta stycken, två tabeller och flera övningar: allt ska kunna läsas. Ingen slice får användas som tyst sättningslösning.

### F05 · P0 · Kvalitetsresultat skrivs som konstanter

**Belägg:** `scripts/build-edition-pagination.js:191,391,447,503,520–521,584; scripts/validate-design.js`. Bekräftat i kod/data.

Alla 1 247 uppslag får checks.overflow="passed" vid datagenerering. overflowPages och unmotivatedBlankPages sätts till 0. Validatorn läser uppgifterna och testar antal/markörer; den mäter inte verklig satsyta eller innehållsöverföring.

**Åtgärd:** Byt till not-run tills verklig kontroll har körts. Separera schemavalidering, innehållstäckning, geometri, interaktion och visuell granskning. Spara mätvärden och testmiljö per resultat.

**Godkänn när:** En avsiktligt för lång tes, saknad övning och borttaget textblock måste ge röd kontroll. Inga passed-resultat utan spårbart testunderlag.

### F06 · P0 · Utgivningsstatus är missvisande

**Belägg:** `planning/STATUS.md:3; planning/RELEASE-1.0.md`. Bekräftat i kod/data.

Projektet anges som 100 % slutfört, källverifierat och läsbarhetsgranskat trots ovanstående. Både validate-content.js och validate-design.js kördes i denna granskning och gav exit 0, 0 fel och 0 varningar.

**Åtgärd:** Återöppna D4–D6 och märk utgåvan som arbetsversion med kända blockerare. Bevara äldre rapporter som historik, men ge aktuell status företräde.

**Godkänn när:** Status redovisar separat vad som har författats, exporterats, visats, faktagranskats och testats. Godkänd struktur får inte beskrivas som godkänd grammatik eller layout.

### F07 · P1 · En hel regel sätts som överstor tes

**Belägg:** `scripts/build-site.js:1228–1231; src/design/reference-styles.css:33–34`. Bekräftat i användarbild och kod.

Den första claim-texten sätts automatiskt som L07-tes. MET-01 innehåller en lång sociolingvistisk regel. CSS använder 3.22cqw, max-width:24cqw och en 44cqw hög centrerad ruta. Texten kan sticka ut ovanför och nedanför den avsedda rutan. Detta syns i användarens tredje bild.

**Åtgärd:** Skapa ett separat redaktionellt fält för kort tes. Välj L03/L05 när resonemanget är långt. Kontrollera faktisk texthöjd; ändra mall eller använd fortsättning vid överfull sida.

**Godkänn när:** MET-01 vid normal och maximal textskala ligger inom sidan utan kollision med etiketter eller navigation. Långa teser ger uttryckligt mallbyte eller granskningsfel, aldrig krympt mikroskrift.

### F08 · P1 · Enkelsidan halverar den relativa textskalan

**Belägg:** `scripts/build-site.js:248–254; src/design/reference-styles.css:16`. Bekräftat visuellt och i kod.

Single begränsar boken till 560 px men behåller uppslagets .91cqw och tredelade grid. En cqw motsvarar nu 1 % av enkelsidans bredd. Brödtexten blir ungefär 5 px före microScale, som högst ungefär 6,5 px. Detta är en CSS-beräkning, inte en uppmätt computed style. Mikroskrift bekräftas visuellt i den körande Chrome-vyn.

**Åtgärd:** Ge enkelsidan egen skalkontext och läsbar textstorlek. Om en sida inte kan rymma tre läsbara spalter ska noter omflödas. Att visa en sida får inte i sig halvera textstorleken.

**Godkänn när:** Enkelsida på bred skärm ger bekväm läsning utan webbläsarzoom. Föreslagen basnivå 16–18 CSS-px för löptext; slutligt typsnitt och radlängd provsätts. Boköverblick med mindre text märks som överblick.

### F09 · P1 · Breda uppslag saknar gemensam storleksgräns

**Belägg:** `src/design/reference-styles.css:5; scripts/build-site.js:219–221`. Bekräftat visuellt och i kod.

Verktygsfältet har max-width:1040px, medan uppslaget fyller nästan hela fönsterbredden. På 2560-bilden blir uppslaget flera skärmhöjder stort. Navigationen undertill hamnar långt bort.

**Åtgärd:** Inför en gemensam bokscen med maxbredd och höjdanpassad överblick. Knyt verktygsfält, uppslag och innehållsingång till samma yta. Låt läsläge ha egen naturlig höjd när det behövs.

**Godkänn när:** På 1440×900, 1920×1080 och 2560×1320 ska överblicken visa hela uppslaget och innehållsingången. Läsläget får omflöda utan att gömma text.

### F10 · P1 · Tabell och brödtext använder olika enhetssystem

**Belägg:** `scripts/build-site.js:385–405; src/design/reference-styles.css:16`. Bekräftat visuellt och i kod.

Tabelltext har 7.8px medan brödtext har .91cqw. På bred skärm växer brödtexten men tabellen förblir liten. På enkelsida krymper brödtexten. Detta skapar den extrema skillnaden i bild 2.

**Åtgärd:** Använd gemensamma typografiska roller och skala inom respektive visningsläge. Breda tabeller får full satsbredd, egen sida eller uppdelning med upprepad tabellrubrik.

**Godkänn när:** NOM-02-tabellen kan läsas i vanlig bokvy. Tabellförstoring är ett komplement. Testa tabellceller och rubriker tillsammans med brödtext vid alla skalor.

### F11 · P1 · Textförstoringen har för liten effekt och inget sättningsskydd

**Belägg:** `scripts/build-site.js:1642–1650`. Bekräftat i kod/data.

microScale begränsas till 0.88–1.28 och ökar i steg om .06. Det kompenserar inte för enkelsidans mikroskrift. Fasta tesrutor och flera fasta px-roller följer inte en sammanhängande omlayout. Tre A+-klick i körande vy gav ingen tydlig läsbarhetsförbättring; utgångsvärdet kunde redan ligga vid taket, så reglaget bedöms inte som bevisat verkningslöst.

**Åtgärd:** Definiera ett verkligt läsläge med tillräcklig basgrad, tydlig skala, återställning och markerade gränser. Ändrad textgrad måste utlösa omflöde eller ombrytning.

**Godkänn när:** Vid minst 200 % textförstoring och webbläsarzoom försvinner inget innehåll och ingen kontroll överlappar. Ange aktuellt förstoringstillstånd för användaren.

### F12 · P1 · Alla artiklar får exakt tre uppslag

**Belägg:** `scripts/build-edition-pagination.js:231–232,304; scripts/validate-design.js`. Bekräftat i kod/data.

Alla 396 artiklar har tre uppslag och samma mönster L07+L05, L05+L05, L06+L05. Validatorn kräver exakt tre. Ingen verklig textbudget eller redaktionell bedömning avgör sidantalet.

**Åtgärd:** Låt blockmängd, läsordning, tabeller och nothöjd styra sidantal. Lägg till ett redaktionellt sidmanus med mallval, motiv, fortsättning och granskningsstatus.

**Godkänn när:** En kort metodartikel och en lång klitikartikel får olika sidantal när stoffet kräver det. Validatorn kontrollerar täckning och geometri, aldrig samma antal sidor för alla.

### F13 · P1 · Tomrum beror på innehållsbortfall och malltvång

**Belägg:** `scripts/build-site.js:1253–1274; scripts/build-edition-pagination.js:304`. Bekräftat visuellt och i kod.

MET-01:s andra uppslag innehåller en generell rad till vänster och en filhänvisning till höger. NOM-02:s tabell fyller bara en liten del av sidan. De tomma ytorna bär ingen tydlig redaktionell funktion.

**Åtgärd:** Återställ full text före kosmetisk justering. Gör tätare eller enklare sats när det faktiska stoffet är kort; återanvänd luftiga tesportaler endast när de har en funktion.

**Godkänn när:** Varje nästan tom sida har ett dokumenterat redaktionellt motiv. Layoutgranskaren bedömer faktisk innehållstäthet; ett enda tecken på sidan räknas inte som godkänt innehåll.

### F14 · P1 · Generiska demonstrationsnoter visas som ämnesinnehåll

**Belägg:** `scripts/build-site.js:965–966,1274,1327`. Bekräftat visuellt och i kod.

glossB och synthB återanvänds i utgåvan. Definitionerna Form/Funktion/Betydelse och texten Samma ord, nytt sammanhang är samma demonstrationsmaterial oavsett artikel och förklarar inte NOM-02:s genusregler.

**Åtgärd:** Knyt varje not och syntes till artikelblock och ankare. Rendera inga reservnoter när ämnesnot saknas. Låt en enklare mall vara tillåten.

**Godkänn när:** NOM-02:s marginaler behandlar just genus, kongruens, undantag och bruk. Sökning efter formstudiens reservtexter ger inga träffar i publicerade artiklar.

### F15 · P1 · Interna sökvägar ersätter undervisning

**Belägg:** `scripts/build-site.js:1263,1272`. Bekräftat visuellt och i kod.

content/pagination/books/G02.json och content/articles/NOM/IT-NOM-02.mdx visas i huvudspalten. Texten förklarar lagring i projektet i stället för särskilda regler och variation.

**Åtgärd:** Ta bort utvecklingsinformation från läsflödet. Om redaktionell spårning behövs ska den ligga i ett separat granskningsläge.

**Godkänn när:** Publicerad boktext innehåller inga interna byggsökvägar, arbetsfasnamn eller tekniska reservmeddelanden.

### F16 · P1 · Pilotens sidnummer kan ersätta bokens folion

**Belägg:** `scripts/build-site.js:1205–1209`. Bekräftat i kod/data.

renderEditionSpread återanvänder renderPilotSpread direkt. Den renderaren använder pilotens folion, medan kontrollfält och delningsmodell hämtar utgåvans folion.

**Åtgärd:** Skilj innehållsblock från positionskontext. Skicka utgåvans pageId, folio och boktitel även när samma pilotblock återanvänds.

**Godkänn när:** För samtliga 13 artiklar med pilotrendering ska tryckt sidfot, sidhopp, innehållslista, URL och återöppning ange samma utgåvesida.

### F17 · P1 · Boköversikter återanvänder formstudiens innehåll

**Belägg:** `scripts/build-site.js:1212–1224,1330–1343`. Bekräftat i kod/data.

Book-map och book-walk går till layoutRef med formstudiens generiska grammatikbegrepp och läsanvisningar. Modulintroduktioner använder magazine-funktionen med demonstrationens texturval. Saknad artikel ger också annotationA/B.

**Åtgärd:** Bygg verkliga bok- och modulintroduktioner från publicerbara data. Vid saknad artikel: visa ett begripligt fel och stoppa utgivningskontrollen, aldrig exempeltext som om den vore rätt innehåll.

**Godkänn när:** G01, V01 och R01 har ämnesspecifika översikter. En avsiktligt borttagen artikel får tydlig felstatus och kan inte ge godkänd utgåva.

### F18 · P1 · Markdown/MDX hanteras med förenklade reguljära uttryck

**Belägg:** `scripts/build-edition-pagination.js:40–139; scripts/build-site.js:822–827,1027–1033`. Bekräftat i kod/data.

Tabeller plockas ur styckeflödet och återges efter styckena. Listor och MDX-komponenter saknar ett gemensamt semantiskt syntaxträd. formatInlineMd hanterar bara delar av inline-markup och märker generell kursiv som italienska.

**Åtgärd:** Inför en AST-baserad Markdown/MDX-kedja med godkända komponenter. Bevara listnivåer, citat, länkar, språkattribut och ordningen text–tabell–text.

**Godkänn när:** Referensdokument med nästlade listor, escaped pipes, komponentexempel och flera tabeller får samma innehållsordning i alla läslägen. Svensk kursiv får inte lang=it.

### F19 · P1 · Ofullständig svensk kontrast och källavdelning

**Belägg:** `scripts/build-site.js:119–121,1322–1327`. Bekräftat i kod/data.

46 katalogartiklar har tom sec8Text och ersätts av en generell mening. MET-01:s kontrast är en tabell i källan och blir inte den avsedda läsbara kontrastsektionen. §9–10-rubriken följs i normalrenderaren av övningen om sådan finns, men ingen fullständig källsektion.

**Åtgärd:** Rendera hela kontrast-, tränings- och källblocken i originalets ordning. Hantera både tabeller och stycken i kontrastavsnitt.

**Godkänn när:** MET-01 visar samtliga rader i svensk kontrast samt sin sammanfattning och källista. Inga sektioner får bara en rubrik eller allmän ersättningstext.

### F20 · P2 · Smal marginal och utslutning ger dåliga ordmellanrum

**Belägg:** `src/design/reference-styles.css:15–19; scripts/build-site.js:1272`. Bekräftat visuellt och i kod.

Fulljusterad text i smala spalter och långa kodord skapar stora gluggar. Citatet användningsvillkor bryts mekaniskt över flera rader. I enkelsidan ser rubriken ut som utspärrade ord.

**Åtgärd:** Använd vänsterställd text i smala läslägen och UI. Begränsa avstavning till relevant löptext, ge marginaler rimlig minbredd och undvik långa kodsträngar i boken.

**Godkänn när:** Rubriker och marginaler saknar onaturliga ordgluggar och godtyckliga ordfragment vid alla provbredder.

### F21 · P2 · Läsflödet är fyllt med utvecklarkontroller

**Belägg:** `scripts/build-site.js:717–780`. Bekräftat visuellt och i kod.

L01–L07-knappar, D4-piloter, utgåveetapper och intern spreadcaption visas permanent. De försvagar användarens önskade diskreta innehållsingång under boken.

**Åtgärd:** Behåll Föregående, Innehåll, sidnummer och Nästa. Flytta mallbibliotek, pilotgenvägar och diagnostik till ett uttryckligt redaktionsläge.

**Godkänn när:** Normal läsvy har inga etappnamn eller mallkoder. Läsaren kan nå alla kapitel och sidor direkt utan att behöva förstå projektets implementation.

### F22 · P2 · Portalens innehållslista kapas till åtta

**Belägg:** `scripts/build-site.js:990–992`. Bekräftat i kod/data.

Portalens entries.slice(0,8) utelämnar senare kapitel utan att portalrenderaren visar en fortsättningslänk. Den fullständiga listan kan finnas i innehållspanelen men portalens egen förteckning är ofullständig.

**Åtgärd:** Ange tydlig fortsättning eller dela portalens innehållslista över flera sidor. Alla kapitel ska nås från den lokala förteckningen.

**Godkänn när:** En modul med fler än åtta artiklar visar alla eller en tydlig länk till resterande artiklar.

### F23 · P1 · Tabellpanelen saknar modal fokusmodell

**Belägg:** `scripts/build-site.js:732,1392–1408,1947–1954`. Bekräftat i kod/data.

Panelen är en div med aria-label. Ingen dialogroll/aria-modal, fokusflytt, fokusfälla eller återställning till öppningsknappen finns i renderFocusedTableDrawer. Escape stöds, men det räcker inte som modal åtkomstmodell.

**Åtgärd:** Använd native dialog eller fullständig dialogmodell med namngivning, initialfokus, bakgrundsinerthet, Escape och fokusåterställning. Bevara fokuserad kontroll när tabellpanelen uppdateras.

**Godkänn när:** Hela tabellflödet fungerar med tangentbord och skärmläsare. Tab kan inte fly till bakgrunden när panelen är modal.

### F24 · P2 · Globala piltangenter kan bläddra i fel sammanhang

**Belägg:** `scripts/build-site.js:1940–1973`. Bekräftat i kod/data.

Nyckelhanteraren undantar bara INPUT och TEXTAREA. Den kontrollerar inte öppnad tabellpanel, modifierartangenter eller alla interaktiva/redigerbara mål innan den klickar Föregående/Nästa.

**Åtgärd:** Avgränsa sidbläddring till bokkontexten. Undanta dialoger, select, contenteditable och widgetar som äger piltangenterna; respektera defaultPrevented och modifierare.

**Godkänn när:** Pilar inom tabellpanelen eller annan widget ändrar inte bakomliggande boksida. Escape stänger översta lagret först.

### F25 · P2 · Hash-tillstånd är inte fullständigt validerat

**Belägg:** `scripts/build-site.js:1894–1938`. Bekräftat i kod/data.

view och readMode läses direkt utan enumvalidering. Folio kräver inte heltal, och edition i URL används inte för att välja faktisk utgåva. Felaktiga länkar kan ge ett odefinierat eller missvisande läsläge.

**Åtgärd:** Inför ett validerat URL-schema med godkända lägen, bok/utgåverelation och heltalsfolio. Hantera okända värden med synligt meddelande och säker standard.

**Godkänn när:** Prova okänd bok/utgåva, decimal/negativt folio och okänt läsläge. Länken ska öppna rätt läsposition eller förklara felet utan dolt tillståndsbyte.

### F26 · P2 · Hela gränssnittet byggs om vid små ändringar

**Belägg:** `scripts/build-site.js:1410–1443,1503`. Bekräftat i kod/data.

render bygger om bokhylla, tabellpanel och aktuellt uppslag samt sparar läsposition även när en liten visningsinställning ändras. innerHTML byter ut interaktiva barn och kan tappa fokus och lokalt tillstånd. HTML-dokumentet är 2 330 075 byte före transportkomprimering.

**Åtgärd:** Dela rendering i vyer och uppdatera bara det förändrade området. Ladda bokdata per volym. Bevara fokus och svarstillstånd med beständiga komponentidentiteter.

**Godkänn när:** Ett övningssvar lämnar fokus på svarskontrollen och läspositionen kvar. Bokdata och lång innehållslista renderas efter behov; mät först innan ytterligare prestandaoptimering.

### F27 · P2 · Utskrift saknar egen bokpaginering

**Belägg:** `scripts/build-site.js:552–566,1659–1660`. Bekräftad begränsning i kod; faktisk utskrift ej provad.

Utskrift anropar window.print och döljer vissa kontroller. Någon sammanhållen @page-, brytnings- eller exportmodell finns inte i dessa regler. Gränssnittet lovar PDF utan belägg för korrekt helboksexport.

**Åtgärd:** Bestäm om funktionen avser aktuell sida/uppslag eller hela boken och namnge den därefter. Inför separat trycksättning med kontrollerad pappersstorlek och sidbrytning.

**Godkänn när:** Exportera ett valt uppslag och ett längre prov till PDF; granska samtliga sidor för skärning, sidfot, tabeller och korrekt folio.

### F28 · P1 · Faktagranskning måste återöppnas separat

**Belägg:** `content/articles/NOM/IT-NOM-02.mdx; content/articles/MET/IT-MET-01.mdx; site/data/catalog.json`. Tabellavvikelse och källdrift bekräftade; normpåståendets saklighet återstår att pröva.

I den visade tabellen ligger collega under ändelsetyp -e trots att ordet slutar på -a. Texten om feminina yrkestitlar uttrycker ett mycket generellt föreskriver/avråds-påstående som behöver preciserat källstöd. MET-01:s tryckta exempel skiljer sig från MDX-exemplet (nulla respektive alcunché). Detta visar också innehållsdrift mellan olika datakällor.

**Åtgärd:** Genomför en separat italienskspråklig sakkontroll av regler, tabellklassificering, översättningar och norm-/bruksetiketter. Använd primärkällans exakta avsnitt och dokumentera osäkerhet och variantvillkor.

**Godkänn när:** Varje korrigerad regel och paradigmtabell har granskningsspår och stöd för just formuleringen. Denna UI-revision får inte ersätta faktagranskningen.

### F29 · P1 · Tidigare designplan är för svag som produktionskontrakt

**Belägg:** `Om-Italienska-designpaket/Sattningsspecifikation.md; Designplan.md`. Bekräftat i kod/data.

Det tidigare underlaget angav mycket små referensgrader vid 1040 px och separerade överblick från läsning principiellt, men gav inte tillräckligt bindande gränser för enkelsida, ultrabred scen och automatisk mallreserv. Att följa siffrorna räcker inte för läsbarhet. Detta är en brist även i det designunderlag jag tog fram.

**Åtgärd:** Komplettera planen med separata skalor för uppslagsöverblick, enkelsida och omflöde, gränser för läsbarhet, tesbudget, tabellregler och mätbara provfall. Behåll referensernas komposition, men låt den fysiska skärmytan styra läsläget.

**Godkänn när:** Samma provstoff ska granskas sida vid sida med referensbilden vid en angiven storlek och i faktiskt läsläge. Ingen layout får godkännas enbart för att tokenvärdena matchar.

### F30 · P1 · Flera utgåvor av data saknar verifierad sammanhållning

**Belägg:** `scripts/build-site.js:35–46,178–193; content/pagination/books; site/data/books`. Bekräftat i kod/data.

Fullständiga bokmanifest kopieras till site/data/books, men läsvyn använder en annan inbäddad kompakt modell. Pilot och utgåva har dessutom olika foliering. Att en fullständig JSON-fil ligger på disk bevisar därför inte att den används eller är tillgänglig för läsaren.

**Åtgärd:** Inför en kanonisk publiceringsmodell och ett byggmanifest med innehållshash. Testa hela kedjan artikel → block → bok → DOM → länk/återupptagning.

**Godkänn när:** Varje bokvisning rapporterar samma buildId och editionId som datafilerna. En källändring måste kunna följas till en verifierad ändring i den publicerade texten.
