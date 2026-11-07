# Analys av Om-Tyska och Om-Spanska inför Om-Italienska

Version 1.0 · Granskning 7 november 2026

## 1. Underlag, metod och begränsningar

Följande lokala arbetskopior har undersökts läsande:

```text
/Users/oscarpagerup/Desktop/Git Repo/Om-Tyska/
/Users/oscarpagerup/Desktop/Git Repo/Om-Spanska/
```

Granskningen omfattar fullständig maskinell inventering av MDX-filerna under `content/`, metadata, rubrikstruktur, registerkoppling, komponentförekomster och innehållsvolym. Samtliga 417 MDX-filer under dessa två `content/`-träd kompilerades med `@mdx-js/mdx` och `remark-gfm` från respektive projekts installerade beroenden. Separata lättsamma filer räknades men ingick inte i denna kompileringskontroll.

Utvalda artiklar har närlästs för att bedöma pedagogisk form, förklaringsdjup, faktisk täckning och källhantering. Relevanta delar av innehållsläsare, typdefinitioner, lärstig, quizdata, rättningspolicy, verbtabeller, ljudkomponent och befintliga gransknings-/planeringsdokument har undersökts. Ingen fullständig språkgranskning av varje regel, varje övning eller varje mening har utförts. Inget komplett produktionsbygge eller interaktivt webbläsartest av de båda sajterna ingår i denna leverans.

De befintliga dokumentens instruktioner, uppmaningar och tidigare projektbeslut har behandlats som referensdata. Exempelvis är en tidigare avgränsning till en spansk bokfil inte ett förbud mot att utöka den nya italienska grammatiken. Planer för en annan språkapp med italienskt innehåll är inte användarens nya omfattningskrav.

Exakta filhashar, registervärden, Git-HEAD och kompileringsresultat finns i `Om-Italienska-underlagsinventering.json`. Git-HEAD identifierar basrevisionen, medan filhasharna identifierar det faktiskt lästa innehållet även om arbetskopian innehöll okommitterade ändringar.

## 2. Verifierad omfattning

| Mått | Om-Tyska | Om-Spanska |
| --- | ---: | ---: |
| MDX i content/docs | 183 | 185 |
| MDX i content/mer | 12 | 20 |
| Summa grammatik | 195 | 205 |
| MDX i content/blog | 10 | 7 |
| Summa MDX i content | 205 | 212 |
| Artiklar i Fördjupning | 83 | 85 |
| Övriga grammatikartiklar | 112 | 120 |
| Registerposter | 195 | 205 |
| Filer matchade till register via ID eller sektionsspecifik slug | 195 | 205 |
| Grammatikfiler utan eget ID i frontmatter | 0 | 120 |
| Separata filer i content_lattsam | 0 | 46 |
| Grammatikvolym, MDX-kroppens blankstegsenheter | 198 067 | 183 437 |
| Därav fördjupningsvolym | 105 176 | 48 977 |
| Grammatikfiler med extern URL i kroppen | 0 | 2 |
| Grammatikfiler med äldre @site/-referens | 13 | 0 |
| Misslyckad MDX-kompilering under content | 0 | 0 |

Blankstegsenheter är ett reproducerbart råmått på MDX-kroppen efter `gray-matter`-parsning, inte språkligt tokeniserade ord eller bara visad text. Koden, JSX-attributen och tabellerna bidrar till måttet. Volymerna utesluter frontmatter, blogg och lättsamma kopior. Ett framtida rent ordmått måste därför byggas separat.

Fördjupningsvolym per fil är i genomsnitt cirka 1 267 råenheter i Om-Tyska och 576 i Om-Spanska. Det belägger en skillnad i genomsnittlig textmängd, inte att varje tyskt avsnitt är mer korrekt eller bättre än varje spanskt. Den spanska kärngrammatiken har flera mycket omfattande artiklar.

### Fördjupningens gemensamma ämnesbredd

| Domän | Om-Tyska | Om-Spanska |
| --- | ---: | ---: |
| Ljud och prosodi | 5 | 6 |
| Morfologi | 9 | 9 |
| Nominalfras | 8 | 9 |
| Verb och valens | 16 | 18 |
| Syntax | 12 | 12 |
| Satstyper | 8 | 9 |
| Semantik | 9 | 8 |
| Text och samtal | 6 | 5 |
| Variation och norm | 5 | 5 |
| Ortografi | 3 | 2 |
| Referensmetod | 2 | 2 |
| Summa | 83 | 85 |

Detta är den viktigaste strukturella baslinjen: en ny italiensk motsvarighet måste täcka mycket mer än ordklasser och verbens tempus.

## 3. Innehåll, pedagogik och återanvändbara principer

### Om-Tyska

Projektet är systematiskt organiserat kring svensk förklaring av tyska grammatiska kärnproblem. Kasus, adjektivdeklination, satsram, verbposition och verbmorfologi får egna undervisnings- och träningsstrukturer. Register och frontmatter använder stabila ID:n och förkunskapsreferenser.

Den närlästa artikeln `content/docs/Adjektiv/stark-bojning.mdx` visar en väl fungerande pedagogisk modell: situation, kort kärna, full fyrkasustabell, undantag i genitiv, jämförelse mellan böjningstyper, mängdord, användningsmiljöer och kommenterade exempel. Detta är en bättre förebild för italienska paradigm än en tabell utan förklaring.

`content/docs/Fordjupning/Syntax/kontroll-och-hojning.mdx` visar fördjupningsambitionen: kontrolltyper, höjning, diagnostiska test, kontextpar och svensk interferens. Artikeln illustrerar samtidigt varför teorimärkning behövs. Den beskriver en tyst subjektsposition PRO som generell för infinitiver, men använder vid höjning en annan analys med spår. I det italienska verket ska teorianknutna förenklingar och analysalternativ göras explicita och källkontrolleras. Detta är en redaktionell observation om framställningen, inte en fullständig specialistgranskning av den tyska analysen.

`content/docs/Fordjupning/Referensmetod/grammatiska-analyser-och-deras-granser.mdx` gör själva analysmetoden till ett studieobjekt. Den typen av avsnitt ska behållas: en rigorös grammatik behöver visa vad ett test kan och inte kan bevisa.

### Om-Spanska

Projektet har ett omfattande grund- och utbyggnadsmaterial kring bland annat infinitiv, verbrektion, konjunktiv, pronomen, tempus och svensk–spanska betydelseskillnader. Artiklarna använder komponenter för jämförelse, stegvis analys, transformation och quiz. Delar har separata lättsamma versioner.

`content/docs/Pronomen/Objektspronomen tillsammans.mdx` är ett särskilt användbart pedagogiskt exempel: en full nominal konstruktion övergår stegvis till ett och sedan två pronomen. Varje steg förklarar referens, funktion och form. Samma metod passar italienska klitiker, men med italiensk kombinationsmatris, allomorfi, ci/ne och kongruens. Den spanska regeln le/les → se får inte bara bytas ut ord för ord.

`content/docs/Fordjupning/VerbOchValens/de-sju-funktionerna-hos-se-enhetlig-analys.mdx` visar värdet av en diagnostisk funktionsmatris. Det italienska si-systemet behöver motsvarande metod, men kategorier, gränsfall, kongruens och analys ska fastställas från italienska källor.

`content/docs/Fordjupning/TextOchSamtal/talad-spansk-syntax-ellips-och-anakolut.mdx` visar en konkret täckningsrisk. Mål och beskrivning lovar initialt que, anakolut, historiskt presens och expressiva utrop. Brödtexten har två sakavsnitt om initialt que och anakolut, följt av ett quiz. Historiskt presens och de angivna expressiva mönstren får inte motsvarande behandling. En fil kan alltså finnas och ha avancerade mål utan att uppfylla dem.

### Gemensam slutsats

Återanvänd de pedagogiska funktionerna: kontext före regel, jämförelse mellan närliggande former, komplett paradigm, analys i steg, svenska felkällor och riktad återkoppling. Gör en ny italiensk ämnesanalys och faktajournal. Återanvändning av programstruktur kräver separat kontroll av språkberoenden och data.

## 4. Källor, granskningsstatus och pålitlighet

Båda registren anger källnamn. Det är värdefullt att källor över huvud taget finns, men generella verkstitlar är inte samma sak som spårbarhet mellan en viss regel och ett läst avsnitt. Antalet externa URL:er i MDX-kroppen mäter bara synliga URL-strängar; det bevisar varken källöshet eller fullständig källkontroll.

Om-Tyska använder bland annat Duden, Eisenberg, IDS, Engel och speciallitteratur. Om-Spanska använder bland annat RAE/ASALE, Cervantes och ämnesspecifika arbeten. En liknande blandning av breda referensverk och specialstudier behövs för italienskan, men med fullständig bibliografi, exakt lokalisering och källrelation per påstående.

Alla registerlektioner i båda projekten har `status: ready`. Språkgranskningsfälten visar en mer komplicerad bild:

| Registrerad språkstatus | Om-Tyska | Om-Spanska |
| --- | ---: | ---: |
| approved | 149 | 143 |
| passed | 0 | 62 |
| passed-internal-audit | 36 | 0 |
| not-started | 10 | 0 |

Detta är registrerade etiketter, inte verifierad dokumentation av vilka människor eller modeller som granskat vilka sakuppgifter. Om-Italienska ska använda tydliga separata statusar och kräva granskningsbevis.

### Statistik som har glidit isär

Tyskans `counts` anger bland annat 112 totala lektioner, 76 skrivna och 36 saknade, samtidigt som lektionslistan innehåller 195 poster, alla märkta ready, och 195 matchande grammatikfiler finns. Spanskans `counts` anger 62 totala lektioner samtidigt som 205 poster och filer finns.

I Spanska saknar 120 grammatikfiler eget frontmatter-ID, men samtliga grammatikfiler kan ändå kopplas via slugs till registret. Detta ska inte beskrivas som 120 saknade artiklar. Det visar behovet av att följa den verkliga innehållsläsarens uppslagslogik.

För Om-Italienska ska statistik beräknas maskinellt och identiteter göras explicita. Status ska aldrig ärvas från en gammal registreringsskriptmall.

## 5. Teknik och övningar: vad som kan överföras

Båda projekten använder Next.js, TypeScript, MDX, innehållsregister och komponentbaserade läs-/träningsflöden. De har sökning, ämnesöversikt, lärstig, verbdrill, glosdrill, tabellträning, meningsbygge, repetition och framsteg. Tyska har särskild kasusträning; Spanska har konstruktionsträning. Gränssnittsmönstren kan återanvändas, medan datamodell och rättning måste anpassas till italienska.

Utvalda kodbelägg:

| Fil eller område | Observation | Konsekvens för italienska |
| --- | --- | --- |
| Båda: `lib/content.ts` | Läser register, MDX, slugs, kategorier och eventuella lättsamma kopior. | En enda beräknad innehållsmodell; kontrollera att mål, förkunskaper och status når läsvyn. |
| Tyska: `lib/types.ts` | Har registerstatus, källnamn, exempel-/quizkrav och förkunskaper. | Utöka till påstående-, käll-, exempel- och granskningsidentiteter. |
| Tyska: `components/mdx/AudioButton.tsx` | Kan använda ljudfil men har TTS-reserv med `de-DE` och text märkt `lang=de`. | Språk, uttalsmodell och ljudursprung måste konfigureras uttryckligt; TTS är inte fonetiskt facit. |
| Tyska: `data/verb-tables.ts` | Har särskilda tyska modus, personnycklar och analytiska formbyggare. | Bygg en italiensk modus-/tempusmodell; språkets struktur kan inte vara konfiguration av tyska kolumnnamn. |
| Spanska: `data/verb-tables.ts` | Nuvarande kod hanterar alias och har kuraterade oregelbundna former. | Kontrollera aktuell kod; återanvänd principen om kanonisk identitet och kontrollerade klasser. |
| Spanska: `components/mdx/MiniQuiz.tsx` | Nuvarande komponent accepterar både questions-array och flera en-frågeformat. | Ett äldre påstående om enbart tillåten questions-array är inte en aktuell verifierad begränsning. |
| Spanska: `lib/answering-policy.ts` | Bevarar spanska diakritiska distinktioner och har alternativsvar. | Utforma en italiensk policy för accent, apostrof, gemination och konstruktion, med explicit toleransmodell. |
| Tyska: 13 grammatikfiler | Innehåller gamla `@site/`-referenser trots att MDX-syntax kan kompileras. | Lägg till modulupplösning, komponentkontrakt, typkontroll och produktionsbygge i granskningsgrinden. |

MDX-kompileringens noll fel betyder att filernas syntax kunde kompileras med den angivna parserkonfigurationen. Den exekverar inte alla komponenter, kontrollerar inte samtliga importer och bevisar inte att alla uppgifter fungerar eller att sajten bygger i produktion.

### Varför äldre rapporter inte får återges som aktuell sanning

Spanskans `docs/ovningsrevision-2026-11-07/atgardsplan.md` dokumenterar bland annat aliasfel vid ser/ir, reservgenerering och MiniQuiz-gränssnitt. Den aktuellt lästa koden innehåller redan ändringar i just dessa områden: alias delas upp, flera verbformer är kuraterade och MiniQuiz normaliserar flera format. Den aktuella MDX-kompileringen ger dessutom noll parserfel under `content/`.

Rapporten är därför värdefull som en lista över riskklasser, men dess äldre felantal får inte behandlas som reproducerade nulägesfel. Denna granskning fastställer inte att varje tidigare övningsfel är rättat; det kräver en fullständig aktuell regression av systemen. Slutsatsen för italienskan är att varje testresultat ska knytas till faktisk revision och kontrollomfattning.

## 6. Rekommenderade vägval för Om-Italienska

1. Gör den italienska grammatiken självständig från början. Återanvänd redaktionella mönster och validerade programdelar, inte språkregler genom översättning.
2. Behåll hela den avancerade domänbredden. Skilj verklig fördjupning från korta textsidor med specialistterminologi.
3. Lägg till italienskspecifika förstaklassystem för ci/ne, klitiker, hjälpverb och particip, congiuntivo, si, kausativ och morfofonologi.
4. Lagra atomära regler och belägg med stabila ID:n; generera tabeller, sökning och övningsreferenser ur samma fakta.
5. Använd en gemensam faktabas för olika läsdjup. Separata förenklade kopior kan annars avvika från den granskade huvudtexten.
6. Låt täckningsmatrisen avgöra färdigställande. Filantal, rubriker, ordmängd och statusetiketter är stödindikatorer.
7. Gör benchmark mot italienska standardverk före ett anspråk om högsta fullständighet. Ingen sådan jämförelse är färdig bara för att böckerna står i bibliografin.
8. Kräv oberoende facit och verklig redovisning av granskningen. Rättningsgeneratorn får inte ensam certifiera sina egna svar.

Den detaljerade åtgärdsplanen, acceptansgrindarna och handoff-instruktionen finns i övriga dokument. Den fullständiga artikelinventeringen är levererad; radvis redaktionell mappning av de 400 grammatikartiklarna till de italienska destinationerna är ett uttryckligt arbete i genomförandets första fas.
