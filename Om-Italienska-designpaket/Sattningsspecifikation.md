# Sättningsspecifikation — referensnära version 1.1

8 november 2026

## Vad som ändrats

Den första formstudien hade för stora textgrader, för generöst radavstånd och för lite text i satsytan. Georgia gav ett bredare och tyngre uttryck än de kommenterade bildreferensernas smalare serif. Den genomarbetade versionen prioriterar nu fotografiernas typografiska proportioner och deras olikheter mellan layouterna.

Detta dokument preciserar och ersätter de preliminära generella typsnitts-, grad- och färgförslagen i version 1.0. Bokhyllan, innehållsstrukturen och kravet på direkthopp under boken kvarstår.

**Originalens typsnittsnamn och tryckta punktgrader kan inte fastställas säkert från JPEG-fotografierna.** Familjerna nedan är uttryckliga rekonstruktionsval, inte verifierad fontidentifiering. Värdena är exakta inställningar i formstudien men uppskattningar av referensernas sättning. Ett påstående om samma originalfont kräver originalfil eller uppgift från formgivaren.

## Gemensam mätskala

Alla mått nedan avser ett öppet uppslag med **1040 CSS-pixlars satscontainerbredd**. Det är ett normaliserat jämförelsemått, inte en uppgift om bokens fysiska storlek. I bokvyn följer text, marginaler och stora rubriker samma proportionella skala. Exempel: vid 80 procent av bredden blir en textgrad på 9,46 CSS-pixlar ungefär 7,57 CSS-pixlar.

Detta tätare heluppslag återger referensens sättning. Det ska kunna öppnas större. För smala skärmar används en enskild sida och omflödad text; där används läsbar textgrad i stället för att förminska två täta boksidor. Den framtida fullständiga implementationen ska erbjuda både uppslagsöverblick och förstorad läsning.

## Typsnitt per funktion

| Roll | Val i formstudien | Kommentar |
| --- | --- | --- |
| L05/L06/L07 huvudtext | Times New Roman Regular; Times som reserv | Smalare satsbild och lägre optisk tyngd än tidigare Georgia. |
| L07 stor tes | Times New Roman Bold | Kontrollerade radbrytningar, hög kontrast mellan tunna och tjocka drag. |
| L02 huvudrubrik och stegrubriker | Times New Roman Bold | Stor, tät rubrik; finare liten brödtext i samma familj. |
| L01 rubrik och nodrubriker | DIN Condensed Regular; Arial Narrow som reserv | Kondenserad vertikal karaktär. Visuell approximation av bild 1. |
| L01 löptext | Helvetica Neue Light | Liten och luftig sans-serif i diagrammets textöar. |
| L03 bred rubrik | Arial Black | Kraftig bred sans-serif, täta mellanrum och linjer mellan raderna. |
| L04 stora ord | Helvetica Neue Regular | Stor grad med lugnare vikt än L03:s rubrik. |
| Röda marginalkommentarer | Helvetica Neue Medium | Separat läsrytm från den svarta seriftexten. |
| Små etiketter | Helvetica Neue Medium | Små, korta etiketter i tunna ramar. |
| Metadata | Andale Mono Regular | Små versaler och glesare teckenmellanrum. |
| Stora folion i magasinets huvud | Arial Narrow Regular | Höga och smala siffror. |

De namngivna familjerna finns installerade i den lokala miljö som använts för provningen. Fontfiler har inte bäddats in eller distribuerats. En framtida webbimplementation ska kontrollera tillgänglighet och tillåtna webbfontfiler; en reservfamilj garanterar inte identisk radbrytning på en annan dator.

## Grader och rytm vid 1040 px

| Layout och roll | Textgrad | Radavstånd | Övrigt |
| --- | ---: | ---: | --- |
| L05/L06/L07 huvudtext | 9,46 px | 12,68 px | Justerad sats, svensk avstavning där webbläsaren stöder den; indrag mellan utvalda stycken. |
| Begreppsmarginal | 7,18 px | 9,16 px | Små feta uppslagsord; kompakt förklaring. |
| Röd syntesspalt | 7,90 px | 11,86 px | Separata notblock, sparsamt med röd bakgrundsmarkering. |
| Små rubriker i syntesspalten | 5,20 px | 7,28 px | Versaler och 0,09 em teckenmellanrum. |
| Etiketter ovanför spalterna | 6,14 px | 7,06 px | Ram cirka 0,45 px. |
| L07 stor tes | 33,49 px | 42,20 px | -0,02 em teckenmellanrum; avsiktliga radbrytningar. |
| L03 huvudrubrik | 46,28 px | 44,43 px | Arial Black; -0,055 em teckenmellanrum. |
| L03 ingress | 11,65 px | 13,16 px | Kort och redaktionell. |
| L03 löptext | 10,61 px | 12,09 px | Tätare än första skissen; egen spalt och egen textbudget. |
| L04 titelord | 94,12 px | 97,88 px | Helvetica Neue Regular; -0,045 em. |
| L04 innehållslista | 19,76 px | 21,14 px | Serif, punktledare, smala sidnummer. |
| L02 stor rubrik | 61,36 px | 60,75 px | Times New Roman Bold; -0,025 em. |
| L02 stegbrödtext | 10,40 px | 13,21 px | Samma röda färg som rubriker och linjer. |
| L02 cirklad siffra | 32,24 px | 36,92 px | Cirkelns diameter cirka 39,52 px. |
| L01 huvudrubrik | 34,32 px | 38,44 px | DIN Condensed; 0,07 em teckenmellanrum. |
| L01 nodrubrik | 21,84 px | 24,02 px | Samma kondenserade familj. |
| L01 brödtext | 10,19 px | 12,43 px | Helvetica Neue Light. |

Graderna ska inte omtolkas till originalets tryckta punkter. En fotograferad boksida saknar säker information om fysisk storlek, perspektivkorrigering och reproduktionsskala.

## Geometri

| Princip | Inställning |
| --- | --- |
| L05/L06/L07 uppslagsproportion | Bredd/höjd 1,625; varje blad ungefär 0,8125. |
| L01 | Uppslag 1,515. |
| L02 | Uppslag 1,51. |
| L03/L04 | Uppslag 1,56. |
| Marginal ovanför L05/L06/L07:s etiketter | 24,44 px vid 1040 px. |
| Yttermarginal och inre sidmarginal | Cirka 27,04 px per sida vid 1040 px. |
| Etikettrad till huvudtext | 37,44 px efter etiketten. |
| Tredelad satsyta | 15 procent begrepp, 52 procent huvudtext, 27 procent syntes, två spaltmellanrum om 3 procent. |
| Ram runt markerat stycke | 0,45 px, med cirka 3,12 px avstånd till texten. |
| Sidfotslinje | 0,8 px. |
| Övriga strukturella linjer | Normalt 0,45–0,8 px. |
| Fals | Smal symmetrisk ljus-/skuggövergång; får inte täcka text. |

Den första skissens breda, glesa textsida har alltså ersatts med en mindre grad i en faktisk tredelad satsyta. Typografisk täthet produceras med mer fullständig demonstrationstext, inte med större tomrum eller en stor ingress på varje sida.

Marginalcitat får inte gå in över löptext. Bildreferensens bredare marginalcitat kräver reserverat utrymme i huvudspalten när den varianten används. Formstudien håller sina citat inom den reserverade marginalen.

## Färg och material per referensfamilj

| Layout | Papper | Text/accent | Bakgrund runt boken |
| --- | --- | --- | --- |
| L01 | Varmt naturpapper `#DED7C8` | Dämpad röd `#B8524C`, varm mörk text | Greige `#B8AD9B` |
| L02 | Nästan vitt `#F6F5F1` | Genomgående varm röd `#CB625E` | Senapsgul `#D5AA21` |
| L03 | Kyligt vitt `#F5F5F2` | Mörkt `#222220`, liten korallaccent | Vitt |
| L04 | Portalrött `#FF4E63` | Mörkt `#222220` | Vitt |
| L05/L06/L07 | Kyligt vitt `#F5F5F2` | Mörkt `#222220`, röd kommentar `#BE5259` | Vitt |

Värdena är färgval efter visuell jämförelse. Fotografierna innehåller ljus, skugga och färgstick; färgvalen ska inte beskrivas som uppmätta originaltryckfärger.

## Detaljer som nu ska bevaras

- L01 har en finlinjerad, cellindelad åttastrålig förbindelsefigur, kondenserade rubriker och korta textöar i motsvarande positioner.
- L02 har en stor serifrubrik i vänstersidans mitt, fem asymmetriskt placerade textfält, cirklade siffror, mjuka förbindelser och folion vid yttermarginalens mitt.
- L03 har en tredelad metadataöverdel, en liten klassificeringsrad, kraftig rubrik med linjer mellan raderna, högerställd textkolumn och en separat nedre marginalnotis.
- L04 har en ljus kapsel i metadatafältet, stor titel, radiellt ornament, stor lugn mitt och innehållslista med punktledare i sidans nedre del.
- L05/L06 har små spaltetiketter, tät seriftext, tunna styckemarkeringar, små röda noter och lågmäld sidfot.
- L07 har en stor röd tes med kontrollerad radbrytning på vänstersidan och ett tätt kommenterat textsystem på högersidan.

## Kontroll och nästa precisionsnivå

Webbläsarprovningen omfattar samtliga sju layouter, text- och spaltmått, sidornas nederkanter samt den underliggande navigationen. Den slutliga utgåvan behöver fortsatt provsättning med det faktiska innehållet.

För en verifierbart identisk fontuppsättning behövs originalens fontnamn eller produktionsfiler. Fram till dess ska ord som ”identisk originalfont” och ”exakt originalpunktgrad” undvikas. Kravet på referenstrohet ska ändå driva alla geometriska och typografiska val så långt bildmaterialet medger.
