# Kontrollrapport för designplanen och formstudien

8 november 2026

## Dokument och register

- Sju referensfiler har kopierats utan ändringar till referensmappen och registrerats med SHA-256.
- Referens 5 och 6 är byteidentiska. Sju layout-ID:n finns, varav L05 och L06 delar geometri.
- Volymförslaget innehåller 14 böcker: elva grammatikband samt variation, historia och referens.
- Alla 31 moduler från innehållsregistret har exakt en huvudägare. Summan är 396 planerade artiklar. Kulturserien ligger utanför summan.
- Den tidigare grammatikplanen och dess ursprungliga ZIP har bevarats. Det samlade paketet tillför en överordnad läsinstruktion som anger designplanens prioritet för presentationsformen.

## Klickbar formstudie i chatten

Formstudien har granskats i lokal webbläsare i en isolerad förhandsvisning. Den använder demonstrationstext och provisoriska sidnummer 24–37.

Kontrollerat:

- Introducerande startsida → Bokhyllan → bok.
- Alla sju layoutval via innehållsförteckningen under boken.
- Direkthopp till ett uppslag från ett angivet folio.
- Enskild sida på smal skärm och direkthopp till en udda sida.
- Visuell granskning av bokobjekt, typografi, marginaler, innehållsingång och omslag.
- Kontroller vid 1024 CSS-pixlars fönsterbredd, standardbredd omkring 1264 och 320 CSS-pixlars fönsterbredd. Förhandsvisningens egna marginaler gör den faktiska innehållsytan mindre.
- Vid 320-vyn gav samtliga sju layoutval samma innehållsbredd och scrollbredd i formstudiens rot, 273 CSS-pixlar, utan övergripande horisontellt överflöde där.
- Smala omslag, tredelade marginalmallar och essäspalter har justerats efter kontroll.

## Granskningens gränser

Detta är en design- och interaktionsskiss, inte den slutliga innehållsproduktionen eller en färdig webbplats. Prototypen gör inte fulltextssökning genom 396 artiklar, sparar inte en verklig biblioteksprofil och implementerar inte hela den framtida redaktionella pagineringen.

Kontrollerna är inte en fullständig tillgänglighetsrevision, automatisk kontrastcertifiering eller språkgranskning av en färdig grammatik. Den slutliga implementationen måste genomgå designplanens acceptanskriterier med faktiskt innehåll, verkliga typsnitt, kompletta tabeller, källor och träning.

## Detaljgranskning, version 1.1

Efter användarens begäran om större referenstrohet har samtliga sju principer omarbetats typografiskt. Huvudförändringar: Times New Roman i de täta serifspalterna, Arial Black i magasinrubriken, Helvetica Neue i synteser och portalrubrik samt DIN Condensed i förbindelsekartans rubriker. Grader, radavstånd och avstånd följer nu en gemensam relativ uppslagsskala.

Webbläsarmätning i 1024 px fönsterbredd gav följande satstillstånd. Förhandsvisningens egna marginaler och rullningslist gör satscontainern mindre än fönstret. Samtliga uppslag hade samma scrollbredd som klientbredd och samma scrollhöjd som klienthöjd. De enskilda textsidorna i L03–L07 hade också lika klient- och scrollhöjd i provningen.

| Layout | Satscontainer, bredd × höjd | Provad brödtextgrad | Provad radavstånd |
| --- | --- | ---: | ---: |
| L01 | 896 × 598 px | 8,78 px | 10,71 px |
| L02 | 896 × 600 px | 8,96 px | 11,38 px |
| L03 | 911 × 590 px | 9,29 px | 10,59 px |
| L04 | 911 × 590 px | 9,29 px på följdsidan | 10,59 px |
| L05 | 911 × 567 px | 8,29 px | 11,11 px |
| L06 | 911 × 567 px | 8,29 px | 11,11 px |
| L07 | 911 × 567 px | 8,29 px på högersidan | 11,11 px |

Ytterligare prov vid 320 px fönsterbredd gav 273 px rotbredd och 273 px scrollbredd för alla sju layouter. Mobilvyn använder större löptext och omflöde, i stället för den förminskade heluppslagssättningen.

Marginalcitat som gick över löptext och en magasinsida som överskred sidans textbudget upptäcktes under den visuella kontrollen och rättades. Detta gällde demonstrationens provsättning. Det innebär inte att framtida faktainnehåll ska kortas för att passa en viss sida.

Mätningarna verifierar formstudiens geometri vid angivna provstorlekar. De verifierar inte vilka fontfiler som användes av originalens formgivare eller originalens tryckta punktgrader. Rekonstruktionsval och kvarvarande osäkerhet redovisas i sättningsspecifikationen.

## Export och paketkontroll, version 1.2

Den senaste startsidans funktioner och responsiva prov redovisas i `Startsida.md`. Den kompletterar den tidigare bokgranskningen ovan.

- Två fristående HTML-skisser medföljer i `skisser/`: aktuell startsida och biblioteket med boklayouter.
- Exporternas dokumenttitlar, svenska språkattribut, inbäddade innehåll och JavaScript-syntax har kontrollerats. Inga externa skript-, bild- eller stilmallsfiler krävs av dessa exporter.
- Skissernas anrop till värdmiljön begränsas till valfri lagring och återläsning av gränssnittstillstånd. Exportomslaget tillhandahåller reservhantering. Formgivningskontroller som bara finns i chattmiljön är villkorliga och krävs inte för skissens användarhandlingar.
- De sju referensbildernas SHA-256 har verifierats mot layoutregistret. Alla JSON-register har kunnat läsas. Bokförslaget innehåller 14 böcker, 31 unika modulägarskap och 396 planerade artiklar.
- ZIP-arkivens filer och CRC kontrolleras vid paketering. `paketmanifest.json` redovisar kontrollsummor för designpaketets övriga filer.

Exportkontrollen är en fil- och syntaxkontroll. Webbläsarprovningen av de ursprungliga formstudierna redovisas ovan och i `Startsida.md`; exporter har inte genomgått en ny fullständig webbläsarrevision.
