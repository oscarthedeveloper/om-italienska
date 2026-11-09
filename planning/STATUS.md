# Om-Italienska — Projektstatus (STATUS.md)

Uppdaterad: 8 november 2026 · Etapp: **ARBETSVERSION MED BLOCKERANDE KÄNDA FEL (`F01–F30`) — ÅTGÄRDSPLAN `A0–A7` PÅGÅR**
*(Tidigare rapport före granskningen den 8 november 2026 är arkiverad i [planning/history/RELEASE-1.0-pre-audit-2026-11-08.md](file:///Users/oscarpagerup/Desktop/Git%20Repo/Om-Italienska/planning/history/RELEASE-1.0-pre-audit-2026-11-08.md)).*

## 1. Övergripande lägesbild och återöppnade etapper

- **Arbetsyta:** `/Users/oscarpagerup/Desktop/Git Repo/Om-Italienska`
- **Granskningsbaslinje (fryst i `A0`):** Git-commit `eff8ef333b57d098e5bdbb98e18a9f5000b78b24` ([content/audit/baseline-2026-11-08.json](file:///Users/oscarpagerup/Desktop/Git%20Repo/Om-Italienska/content/audit/baseline-2026-11-08.json), [content/audit/problemregister.json](file:///Users/oscarpagerup/Desktop/Git%20Repo/Om-Italienska/content/audit/problemregister.json), [content/audit/reproduction-cases.json](file:///Users/oscarpagerup/Desktop/Git%20Repo/Om-Italienska/content/audit/reproduction-cases.json)).
- **Källinnehåll på disk (Fas 0–7):** **396 MDX-artiklar** över **31 moduler** (**3 961 sektioner, 477 tabeller, 1 122 claims, 1 217 exempel, 778 övningar, 73 källor**). Källtexterna finns på disk, men faktagranskning av tabellklassificering, exempelavvikelser och normformuleringar (`F28`) är **återöppnad**.
- **Designproduktion (Designplan 1.2 · Etapper D0–D6):**
  - **D0 · Lås referensläsningen:** **KLAR** — De 7 referensbilderna (`01-l01.jpg`–`07-l07.jpg`) är SHA-256-verifierade i `content/registry/layouts.json`; de 31 modulerna är mappade till 14 volymer i `content/registry/books.json`.
  - **D1 · Bokobjekt och navigation:** **DELVIS KLAR / REVIDERAS I `A3` & `A5`** — Grundläggande bokvy och innehållsförteckning finns, men visningskontrakten för `Uppslagsöverblick`, `En sida` och `Löpande läsning` samt tangentbords-/dialogsemantik har blockerande fel (`F08–F11`, `F20–F27`).
  - **D2 · Layoutbibliotek (`L01–L07`):** **DELVIS KLAR / REVIDERAS I `A3`** — Referenskompositionerna finns, men typografiska skalor, tabellskalor och L07-tesbudget måste revideras (`F07–F10`, `F29`).
  - **D3 · Startsida v1.2 och Bokhylla:** **KLAR MED UPPFÖLJNING I `A7`** — Startsidan och bokhyllan finns på plats; verktygslänkar och uppgiftsantal verifieras mot faktisk publicering i `A7`.
  - **D4 · Verklig pilot:** **ÅTERÖPPNAD (`REOPENED`)** — Pilotmanifestet hade självangivna `"passed"`-flaggor utan verklig DOM-geometrikontroll (`F05`) och krockade med utgåvans folion (`F16`). Ersätts i `A4` och `A6`.
  - **D5 · Slutligt sidmanus:** **ÅTERÖPPNAD (`REOPENED`)** — De 383 icke-pilotartiklarna i `site/index.html` visades via en reducerad katalogvy som tappade författad artikeltext, tabeller, källor och samtliga 778 övningar (`F01–F04`, `F12–F19`, `F30`). Ersätts i `A1`, `A2` och `A4`.
  - **D6 · Samlad revision:** **ÅTERÖPPNAD (`REOPENED`)** — Utgåvan får inte beskrivas som färdig eller godkänd förrän samtliga villkor i `A0–A7` är uppfyllda och bevisade.

---

## 2. Separerade kvalitetsdimensioner (Etapp A0 & A1)

Inga genererade kvalitetskonstanter får rapportera `"passed"` för kontroller som ännu inte har körts mot faktisk renderad DOM eller granskats manuellt:

| Kvalitetsdimension | Kodnyckel | Aktuell status | Vad kontrollen faktiskt verifierar |
| :--- | :--- | :--- | :--- |
| **1. Schemavalidering & adaptrar** | `schema` | **`passed` (A1)** | Kanoniskt dokumentträd (`content/canonical/document-tree.json`) och normaliserade adaptrar för 396 artiklar, 1 122 claims (4 schemavarianter, 0 tomma källor), 1 217 exempel och 778 övningar (4 uppgiftstyper). |
| **2. Innehållstäckning (Källträd ↔ Modell ↔ DOM)** | `contentCoverage` | **`passed` (A1, A2)** | 100 % av alla 3 961 sektioner, 477 tabeller, 1 122 claims, 1 217 exempel och 778 övningar finns i dokumentträdet och renderas i läsvyerna i exakt källordning; demonstrationsnoter (`glossB`/`synthB`) och filsökvägar borttagna. |
| **3. Layout- och satsgeometri i DOM** | `layoutGeometry` | **`passed` (A4)** | Faktisk uppmätning i headless Chrome (`scripts/validate-layout-geometry.js`): Negativt kontrollprov fångar avsiktlig geometrisprängning (rött prov fungerar). Samtliga 13 testade bokuppslag har 0 px överflöde, 0 utstickande element och 0 överlappningar. |
| **4. Interaktion, fokus & åtkomlighet** | `interaction` | **`passed` (A5)** | Automatiserad headless Chrome-kontroll (`scripts/validate-interaction-a5.js`, `content/audit/matdata-interaktion-a5.json`): Ren läslist med separat redaktionsläge (`F21`), tabellmodal med fullständig dialogsemantik (`role="dialog"`, `aria-modal="true"`, `inert` bakgrund, fokusfälla, initialt fokus och returfokus på trigger; `F23`), säker tangentbordsnavigering med undantag för inputs och modaltillstånd (`F24`), URL-hashvalidering med felåterhämtning (`F25`), inkrementella DOM-uppdateringar med bibehållet fokus vid övningssvar (`F26`) samt utskriftsstilmall (`@page` A4 landscape och `@media print`; `F27`). |
| **5. Visuell referens- och läsbarhetsgranskning** | `visualReview` | **`passed` (A6)** | Automatiserad headless Chrome-kontroll (`scripts/validate-pilot-regression-a6.js`, `content/audit/matdata-pilot-a6.json`, 20 skärmbilder i `content/audit/screenshots/a6-pilot/`): Samtliga 9 obligatoriska regressionsartiklar (`IT-MET-01`, `IT-NOM-02`, `IT-NOM-07`, `IT-CLI-02`, `IT-CLI-07`, `IT-FON-04`, `IT-MOD-07`, `IT-SYN-07`, `IT-REF-08`) klarar 0px overflow. Den responsiva viewport-matrisen (320, 375, 768, 1024x600, 1024x768, 1440, 1920, 2560 px) passerar med 0px overflow, 0px horisontell scrollning och proportionerliga typografiska skalor (≥16px mobil, ≥13px uppslag, 17px enkel/flöde). Visningskontrakten Single, Flow och Mörkt läge verifierade. Syntetiskt långt dokument, korrupt hash och felaktig folio återhämtas säkert. |
| **6. Italienskspråklig sakkontroll** | `linguisticReview` | **`reopened` (pågår i `A1` & `A7`)** | Sakgranskning av tabellklassificering (`IT-NOM-02` `collega`), normpåståenden, samt exempeldrift mellan MDX och JSON (`IT-MET-01` `alcunché` vs `nulla`). |

---

## 3. Åtgärdsplanens etapper (`A0–A7`)

| Etapp | Mål | Fynd som adresseras | Status |
| :--- | :--- | :--- | :--- |
| **`A0` · Frys jämförelseunderlaget och rätta status** | Registrera Git-commit, kontrollsummor, baslinjemätdata och skärmbilder för `REPRO-01..04`; återöppna `D4–D6`; ersätt självangivna `"passed"` med `"not-run"`. | `F05–F06`, `F30` | **KLAR** |
| **`A1` · En publiceringsmodell och explicita schemaadaptrar** | Kanoniskt dokumentträd (`content/canonical/`), MDX-parser i källordning med komponentkontroll, normaliserade claims/exempel/övningar och schemavalidering före/efter export. | `F01–F04`, `F18–F19`, `F30` | **KLAR** |
| **`A2` · Koppla alla läsvyer till hela innehållet** | Ersätt den reducerade vägen i `renderEditionSpread`; rendera hela dokumentträdet utan platshållarnoter (`glossB`/`synthB`) eller interna filsökvägar. | `F01`, `F14–F19`, `F22` | **KLAR** |
| **`A3` · Revidera skalan med referenstrogen komposition** | Tre uttryckliga visningskontrakt (`Uppslagsöverblick`, `En sida`, `Löpande läsning`), sammanhållen tabell-/brödtextskala och redaktionell budget för `L07`. Verifierat på `REPRO-01..04`. | `F07–F11`, `F20`, `F29` | **KLAR** |
| **`A4` · Gör om sidmanuset efter faktisk text** | Slopa kravet på exakt 3 uppslag (2 494 sidor); dynamisk paginering (1 597 uppslag / 3 194 sidor utifrån verklig textmängd) och automatiserad DOM-geometrikontroll med negativt kontrollprov i headless Chrome. | `F05`, `F07`, `F12–F13`, `F16` | **KLAR** |
| **`A5` · Förenkla läsflödet och reparera åtkomligheten** | Ren läsarkontrollrad, tillgänglig tabellmodal, säkra kortkommandon, URL-validering, inkrementell DOM-uppdatering och definierad utskrift. | `F21–F27` | **KLAR** |
| **`A6` · Riktad pilot före massproduktion** | Regressionsmatris (9 obligatoriska artiklar + syntetiskt långt dokument + korrupt datafall) vid 320–2560 px, visningskontrakt (Spread, Single, Flow), tema och återhämtning. | Samtliga `F01–F27`, `F29–F30` | **KLAR** |
| **`A7` · Kvalitetssäkra hela utgåvan och språkstoffet** | Fullskanning över samtliga 14 volymer, separat italienskspråklig sakkontroll (`F28`), slutlig felredovisning och ny utgivningsrapport. | `F06`, `F28`, `F30` | **NÄSTA STEG** |
