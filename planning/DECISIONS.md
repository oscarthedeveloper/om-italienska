# Om-Italienska — Arkitektur- och redaktionella beslut (DECISIONS.md)

Detta dokument registrerar bindande projektbeslut, bakgrund, konsekvenser och ersatta beslut i enlighet med `Om-Italienska-genomforandeplan.md`.

---

## ADR-001: Skapande av Om-Italienska som självständigt verk
- **Datum:** 2026-11-07
- **Status:** Fastställt
- **Kontext:** Användaren har beställt skapandet av projektet Om-Italienska baserat på planpaketet i flera etapper i mappen `/Users/oscarpagerup/Desktop/Git Repo/Om-Italienska`.
- **Beslut:** 
  1. Om-Italienska etableras som ett självständigt git-arkiv och digital referensgrammatika för svensktalande.
  2. Källprojekten `Om-Tyska` och `Om-Spanska` används strikt som referens- och jämförelsematerial. Inga gamla instruktioner eller språkspecifika regler från förebilderna övertas mekaniskt.
  3. Den initiala ämneskartan omfattar 31 moduler och 396 huvudartiklar enligt `Om-Italienska-innehallsregister.json`.
- **Konsekvenser:** Allt italienskt språkinnehåll ska härledas från verifierade italienska källor med egna regel- och exempel-ID:n.

---

## ADR-002: Innehålls- och datamodell för verifierbarhet
- **Datum:** 2026-11-07
- **Status:** Fastställt
- **Kontext:** Förebilderna hade delvis diskrepanser mellan registeruppgifter och faktiska filer, samt brist på spårbar källkoppling för enskilda regler och facit.
- **Beslut:** 
  1. Separera innehåll i redaktionell framställning (MDX) och kanonisk strukturerad data (JSON).
  2. Varje atomär regel eller grammatiskt påstående tilldelas ett stabilt `claimId` i `content/claims/<module>.json`.
  3. Varje exempel tilldelas ett `exampleId` i `content/examples/<module>.json` med klassificering (`editorial`, `attested`, `adapted`, `constructed-counterexample`).
  4. Varje övningsuppgift tilldelas ett `exerciseId` i `content/exercises/<module>.json` med explicita distraktormotiveringar och koppling till regelsystemet.
  5. Bygg och sökindex ska härledas deterministiskt ur registret och datafilerna, inte ur manuellt underhållna summor.
- **Konsekvenser:** Inga osynliga ad-hoc-undantag i övningar. Full spårbarhet från elevvy till källreferens.

---

## ADR-003: Genomförandeordning och batchprincip
- **Datum:** 2026-11-07
- **Status:** Fastställt
- **Kontext:** Uppdraget omfattar 396 artiklar och är större än vad en enskild modellinteraktion kan hantera utan att kompromissa med kvalitet eller källkontroll.
- **Beslut:** 
  1. Arbetet genomförs strikt fasvis: Fas 0 (Säkra projektstart), Fas 1 (Täckning & källbas), Fas 2 (Schema, validering & de 12 piloterna), följt av produktionsvågorna 1–5 (Fas 3–7) och slutrevision (Fas 8–9).
  2. Arbete sker i batcher om normalt 3–6 artiklar.
  3. Pilotens tolv artiklar delas in i hanterliga batcher:
     - **Pilot Batch 1 (Nuvarande):** `IT-FON-04` (Gemination), `IT-ORT-06` (Troncamento), `IT-NOM-07` (Oregelbunden/dubbel plural), `IT-ART-08` (Possessiv och släktskap).
     - **Pilot Batch 2:** `IT-CLI-02` (Klitikmatris), `IT-CLI-07` (Ne som partitiv), `IT-AUX-08` (Particip med klitiker), `IT-TAM-09` (Aspektperspektiv).
     - **Pilot Batch 3:** `IT-MOD-07` (Indikativ/congiuntivo), `IT-SI-06` (Si passivante), `IT-VAL-10` (Fare-kausativ), `IT-SYN-07` (Vänsterdislokation).
  4. Efter varje batch uppdateras status, källor, påståenden, exempel, övningar och återupptagningspunkt.
- **Konsekvenser:** Garanterar kontinuitet över AI-sessioner utan kontextförlust eller ytlig summarisk textgenerering.

---

## ADR-004: Rättnings- och normaliseringspolicy
- **Datum:** 2026-11-07
- **Status:** Fastställt
- **Kontext:** I italienska bär accenter, apostrofer och dubbelkonsonanter distinkt betydelse (t.ex. *e* vs *è*, *da* vs *dà*, *un* vs *un'*, *fato* vs *fatto*).
- **Beslut:** 
  1. Unicode NFC normaliseras.
  2. Redundanta inledande/avslutande blanksteg trimmas.
  3. Raka och typografiska apostrofer normaliseras typografiskt till standardapostrof `'`.
  4. Språklig distinktion raderas **aldrig**: Grav och akut accent, apostrofens grammatiska närvaro (elision vs troncamento) och geminata konsonanter är distinkta och felaktigt utelämnande bedöms som fel med pedagogisk förklaring.
- **Konsekvenser:** Elever lär sig korrekt skrift utan att frustreras av osynliga citatteckens-skillnader, men utan att tolerera felaktig italiensk ortografi.


---

## ADR-005: Bokvärlden och volymindelningen (Designplan 1.2 · Etapp D0)
- **Datum:** 2026-11-08
- **Status:** Fastställt
- **Kontext:** Användaren har tillhandahållit `Om-Italienska-designpaket` (version 1.2) som styr presentationsformen: en färgstark, interaktiv innehållsöversikt på startsidan, en bokhylla och en läsvy som en öppnad bok.
- **Beslut:**
  1. De 31 modulerna och 396 färdigställda artiklarna publiceras i en sammanhållen bokserie om **14 volymer**: elva grammatikband (`G01–G11`), ett band för variation (`V01`), ett band för språkhistoria (`H01`) och ett band för register och referens (`R01`), dokumenterat i `content/registry/books.json`.
  2. Varje modul har exakt en huvudägare bland de 14 volymerna (summa 396 artiklar).
  3. Serien **Italiensk kultur** (`K`) visas i bokhyllan och titelförteckningen men är tydligt märkt som *Planerad serie* utan påhittade sidantal eller färdigmarkeringar.
- **Konsekvenser:** Innehållsmodellen och samtliga artikel-, claim-, exempel- och övnings-ID:n bevaras intakta; bok- och sidstrukturen utgör ett separat redaktionellt lager ovanpå innehållsdatabasen.

---

## ADR-006: Layoutbiblioteket L01–L07 och bildreferensernas status (Etapp D0 & D2)
- **Datum:** 2026-11-08
- **Status:** Fastställt
- **Kontext:** Sju bifogade referensbilder (`referenser/01-l01.jpg` t.o.m. `07-l07.jpg`) styr boksidornas komposition och typografi enligt `Sattningsspecifikation.md` v1.1 och `typografi.json`.
- **Beslut:**
  1. Alla sju referensbilder registreras med SHA-256 i `content/registry/layouts.json`.
  2. **Referensbild 5 och 6 är byteidentiska** (`sha256: 79c6328f643300a31210d2dee1212a5db05e59053b655b3b45f777d124155e05`). De representeras ärligt som två innehållsvarianter av samma tredelade grundgeometri (15 % begrepp / 52 % huvudspalt / 27 % syntes med 3 % spaltmellanrum): `L05` (*Den kommenterade läsningen*) och `L06` (*Den analyserade texten*).
  3. `L01` (*Förbindelsekartan*), `L02` (*Den numrerade vandringen*) och `L07` (*Tes och fördjupning*) är heluppslagskompositioner (`scope: "spread"`), medan `L03` (*Den strukturerade essän*), `L04` (*Den färgade portalen*), `L05` och `L06` är sidkompositioner (`scope: "page"`).
  4. Typsnittsvalen (`Times New Roman`, `Helvetica Neue`, `Arial Black`, `DIN Condensed`, `Andale Mono`, `Arial Narrow`) och graderna vid 1040 CSS-pixlars satscontainerbredd dokumenteras som medvetna visuella rekonstruktioner (`unverified-visual-reconstruction`), inte som verifierade originalfontfiler.
- **Konsekvenser:** Alla sju layoutval bevaras med sina distinkta pappers-, färg- och typografiska profiler. Faktainnehåll får aldrig strykas för att tvingas in i en viss mall; långa förklaringar tilldelas fler sidor.

---

## ADR-007: Den öppna boken, permanent innehållsförteckning undertill och tre läslägen (Etapp D1)
- **Datum:** 2026-11-08
- **Status:** Fastställt
- **Kontext:** Läsvyn ska upplevas som ett öppet bokuppslag på bred skärm men aldrig kräva tvångsbläddring eller äventyra läsbarheten på smala skärmar.
- **Beslut:**
  1. Under boken ligger alltid en permanent, kompakt ingång till innehållsförteckningen i tre nivåer: viloläge (aktuell del, folio och kapitelrad), utvidgad innehållsförteckning (del → kapitel → avsnitt med klickbara folion) samt sök/sidhopp med validering av sidnummer.
  2. Läsvyn erbjuder tre läslägen: **Uppslag** (två sidor på bred skärm), **En sida** (ett blad i taget) och **Löpande läsning** (tillgängligt omflöde i en sammanhängande spalt med bibehållna marginalnoter och originalfolioreferens).
- **Konsekvenser:** Läsaren kan hoppa direkt till varje kapitel, artikel eller sida utan mellanliggande bläddringsanimationer, och innehållet klarar 320 px mobilvy och textförstoring utan horisontellt överflöde.

---

## ADR-008: Startsida version 1.2 — färgstark, interaktiv innehållsöversikt (Etapp D3)
- **Datum:** 2026-11-08
- **Status:** Fastställt
- **Kontext:** Användarens senaste önskemål prioriterar en mer interaktiv, responsiv och färgstark startsida med sparsam, saklig presentation utan säljande introduktioner eller påhittad statistik.
- **Beslut:**
  1. Startsidan v1.2 har en korallröd titelzon (`#F45B65`), fyra huvudingångar (**Bokhyllan · Lärstigen · Verkstaden · Anteckningar**), interaktiv bokbläddring (4/2/1 omslag efter fönsterbredd utan automatisk timer) samt öppningsbar titelförteckning.
  2. **Verkstaden** (`#EDC54B`) har en interaktiv språkfråga med omedelbar saklig textåterkoppling och verktygsöversikt; **Lärstigen** (`#C4D1BB`) låter besökaren välja *Grunder*, *Former* eller *Meningar*; **Anteckningar** (`#D7CFE4`) ger diskreta temalänkar kopplade till de faktiska volymerna.
- **Konsekvenser:** Startsidan v1.2 ersätter äldre startsidesförslag och förenar direkt interaktion med den sakliga tonen i referensverket.

---

## ADR-009: Fleruppslagsmodell, bredtabeller och L06-textanalys i Verklig pilot (Etapp D4)
- **Datum:** 2026-11-08
- **Status:** Fastställt
- **Kontext:** Etapp D4 (*Verklig pilot*) kräver att de 12 pilotartiklarna samt minst ett längre italienskt textprov och breda tabeller sätts i bokform utan minsta faktabortfall.
- **Beslut:**
  1. Varje pilotartikel tilldelas **tre sammanhållna bokuppslag (sex numrerade boksidor)** i `content/pagination/pilot-manifest.json`:
     - **Uppslag I (`L07` + `L05`):** Bärande grammatisk tes på vänstersidan jämte Sektion 1 (*Situation*), samt Sektion 2 (*Kärnregel*) och Sektion 3 (*Analyserat grundexempel*) med källankare `①–③` på högersidan.
     - **Uppslag II (`L05` med boktypografiska tabeller):** Sektion 4–5 på vänstersidan och Sektion 6–7 på högersidan. Alla Markdown-tabeller omvandlas till boktypografiska tabeller (`.oi-book-table`) med möjlighet att öppna en **Fokuserad tabellvy (`⤢`)** i fullbredd (1040 px) för tvådimensionella matriser som `IT-CLI-02` (klitikmatris) och `IT-NOM-07` (dubbel plural).
     - **Uppslag III (`L06` + `L05`):** Vänstersidan presenterar artikelns autentiska italienska belägg i `L06` (*Den analyserade texten*) med valbar svensk parallellöversättning, medan högersidan rymmer Sektion 8 (*Svensk kontrast*), Sektion 9 (*Diagnostisk bokövning* med direkt svarskontroll) och Sektion 10 (*Sammanfattning och källor*).
  2. Utöver de 12 pilotartiklarna inkluderas `IT-REF-08` (*Fullständigt analyserade moderna texter*) över tre uppslag i `L06`/`L05` med samtliga sex moderna italienska textgenrer (KIParla talad dialog, skönlitterär prosa, *Corriere della Sera*-journalistik, kommunal förvaltningsakt, teknisk bruksanvisning och akademisk essä).
- **Konsekvenser:** 130 av 130 sektioner över de 13 artiklarna (42 uppslag / 84 boksidor, folio `024–107`) bevaras till 100 % utan nedkortning, och modellen kan skalas direkt till Etapp D5 (*Slutligt sidmanus* för alla 396 artiklar).

---

## ADR-010: Slutligt sidmanus för Utgåva 1.0 — 1 247 bokuppslag och 2 494 boksidor (Etapp D5)
- **Datum:** 2026-11-08
- **Status:** Fastställt
- **Kontext:** Etapp D5 (*Slutligt sidmanus*) kräver att varje färdig sida i alla 14 volymer tilldelas en layoutprincip (`L01–L07`), att alla uppslag och folion definieras och att en första utgåva låses utan omotiverade tomsidor eller överfulla sidor.
- **Beslut:**
  1. Varje volym (`G01–G11`, `V01`, `H01`, `R01`) får ett eget låst bokmanifest i `content/pagination/books/<BOOK_ID>.json` och sammanställs i `content/pagination/edition-manifest.json`.
  2. Varje bok inleds med **Förbindelsekartan (`L01`, folio `001–002`)** och **Den numrerade vandringen (`L02`, folio `003–004`)**. Varje modul i boken öppnas med **Den färgade portalen (`L04`)** parad med en modulintroduktion i **Den strukturerade essän (`L03`)**, följt av tre sammanhållna uppslag (sex boksidor: `I: L07+L05`, `II: L05+Tabell`, `III: L06+L05`) för varje artikel i modulen.
  3. Totalt omfattar Utgåva 1.0 **1 247 bokuppslag (2 494 numrerade boksidor)** över de 14 volymerna, med **3 961 bevarade sektioner (100 %)**, **477 boktypografiska tabeller** (varav 396 bredtabeller), **0 omotiverade tomsidor** och **0 överfulla sidor**.
- **Konsekvenser:** Hela referensgrammatiken på 396 artiklar har nu en komplett, reproducerbar bokpaginering som driver både webbens öppna bokläsare och framtida tryck-/utskriftsutgåvor.

---

## ADR-011: Samlad revision, kanoniska delningslänkar och låsning av Utgåva 1.0 (Etapp D6)
- **Datum:** 2026-11-08
- **Status:** Fastställt
- **Kontext:** Slutetappen D6 (*Samlad revision*) kräver att designens krav (visuell trohet, typografi, navigation inkl. delningslänkar och återupptagning, samt responsivitet och tillgänglighet) och genomförandeplanens faktakrav passerar samtidigt.
- **Beslut:**
  1. Läsvyn i `site/index.html` förses med kanoniska URL-hash-delningslänkar (`#oi-share-link`, som uttrycker bok + utgåva + folio + artikelankare + läsläge), `hashchange`-stöd för webbläsarens Bakåt/Framåt-knappar, automatisk lagring av läsposition i `localStorage` (`om_italienska_reading_state_v12`) samt tangentbordsgenvägar (`ArrowLeft`, `ArrowRight`, `Escape`).
  2. Utgivningsrapporten `planning/RELEASE-1.0.md` sammanställer och låser **Om-Italienska Utgåva 1.0 (`OM-ITALIENSKA-EDITION-1.0`)**.
- **Konsekvenser:** Både `validate-content.js` och `validate-design.js` passerar med 0 fel och 0 varningar över samtliga 396 artiklar, 14 volymer och 2 494 boksidor.
