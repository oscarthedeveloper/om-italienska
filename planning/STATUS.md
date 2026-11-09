# Om-Italienska — Projektstatus (STATUS.md)

Uppdaterad: 9 november 2026 · Etapp: **SAMTLIGA ETAPPER A0–A7 FULLSTÄNDIGT GENOMFÖRDA — UTGÅVA 1.0 GODKÄND**
*(Historisk rapport före granskningen är arkiverad i [planning/history/RELEASE-1.0-pre-audit-2026-11-08.md](file:///Users/oscarpagerup/Desktop/Git%20Repo/Om-Italienska/planning/history/RELEASE-1.0-pre-audit-2026-11-08.md)).*

## 1. Övergripande lägesbild

- **Arbetsyta:** `/Users/oscarpagerup/Desktop/Git Repo/Om-Italienska`
- **Källinnehåll:** **396 MDX-artiklar** över **31 moduler** (**3 961 sektioner, 477 tabeller, 1 122 claims, 1 217 exempel, 778 övningar, 75 källor**).
- **Publicerad utgåva:** **14 volymer** (`G01–G11`, `V01`, `H01`, `R01`), **1 597 uppslag (3 194 boksidor)** med fullständig dynamisk paginering och tre visningskontrakt (`Spread`, `Single`, `Flow`).
- **Kvalitetsstatus:** Samtliga 6 kvalitetsdimensioner har status **`passed`** baserat på faktisk uppmätning i headless Chrome och fullständig källsynkning.

---

## 2. Slutlig kvalitetsstatus över sex dimensioner

| Kvalitetsdimension | Kodnyckel | Aktuell status | Vad kontrollen verifierar |
| :--- | :--- | :--- | :--- |
| **1. Schemavalidering & adaptrar** | `schema` | **`passed` (A1)** | Kanoniskt dokumentträd (`content/canonical/document-tree.json`) och normaliserade adaptrar för 396 artiklar, 1 122 claims (4 schemavarianter, 0 tomma källor), 1 217 exempel och 778 övningar (4 uppgiftstyper). |
| **2. Innehållstäckning (Källträd ↔ Modell ↔ DOM)** | `contentCoverage` | **`passed` (A1, A2)** | 100 % av alla 3 961 sektioner, 477 tabeller, 1 122 claims, 1 217 exempel och 778 övningar finns i dokumentträdet och renderas i läsvyerna i exakt källordning; demonstrationsnoter (`glossB`/`synthB`) och filsökvägar borttagna. |
| **3. Layout- och satsgeometri i DOM** | `layoutGeometry` | **`passed` (A4)** | Faktisk uppmätning i headless Chrome (`scripts/validate-layout-geometry.js`): Negativt kontrollprov fångar avsiktlig geometrisprängning (rött prov fungerar). Samtliga 13 testade bokuppslag har 0 px överflöde, 0 utstickande element och 0 överlappningar. |
| **4. Interaktion, fokus & åtkomlighet** | `interaction` | **`passed` (A5)** | Automatiserad headless Chrome-kontroll (`scripts/validate-interaction-a5.js`): Ren läslist med separat redaktionsläge (`F21`), tabellmodal med fullständig dialogsemantik (`F23`), säker tangentbordsnavigering (`F24`), URL-hashvalidering (`F25`), inkrementella DOM-uppdateringar med bibehållet fokus (`F26`) samt utskriftsstilmall (`@page` A4 landscape; `F27`). |
| **5. Visuell referens- och läsbarhetsgranskning** | `visualReview` | **`passed` (A6)** | Automatiserad headless Chrome-kontroll (`scripts/validate-pilot-regression-a6.js`): 9 obligatoriska regressionsartiklar, 8 viewports (320, 375, 768, 1024x600, 1024x768, 1440, 1920, 2560 px), 0 px overflow och 0 px horisontell scrollning. |
| **6. Italienskspråklig sakkontroll** | `linguisticReview` | **`passed` (A7)** | `scripts/validate-release-a7.js`: IT-NOM-02 `collega` korrekt klassificerad under `-a (övriga)`, nyanserade språkvårdsnormer med preciserat källstöd (Accademia della Crusca, Sabatini 1987), IT-MET-01 `alcunché` harmoniserad mellan MDX och JSON. |

---

## 3. Åtgärdsplanens etapper (`A0–A7`)

| Etapp | Mål | Fynd som adresserades | Status |
| :--- | :--- | :--- | :--- |
| **`A0` · Frys jämförelseunderlaget och rätta status** | Registrera Git-commit, kontrollsummor, baslinjemätdata och skärmbilder för `REPRO-01..04`; återöppna `D4–D6`; ersätt självangivna `"passed"` med `"not-run"`. | `F05–F06`, `F30` | **KLAR** |
| **`A1` · En publiceringsmodell och explicita schemaadaptrar** | Kanoniskt dokumentträd (`content/canonical/`), MDX-parser i källordning med komponentkontroll, normaliserade claims/exempel/övningar och schemavalidering före/efter export. | `F01–F04`, `F18–F19`, `F30` | **KLAR** |
| **`A2` · Koppla alla läsvyer till hela innehållet** | Ersätt den reducerade vägen i `renderEditionSpread`; rendera hela dokumentträdet utan platshållarnoter (`glossB`/`synthB`) eller interna filsökvägar. | `F01`, `F14–F19`, `F22` | **KLAR** |
| **`A3` · Revidera skalan med referenstrogen komposition** | Tre uttryckliga visningskontrakt (`Uppslagsöverblick`, `En sida`, `Löpande läsning`), sammanhållen tabell-/brödtextskala och redaktionell budget för `L07`. Verifierat på `REPRO-01..04`. | `F07–F11`, `F20`, `F29` | **KLAR** |
| **`A4` · Gör om sidmanuset efter faktisk text** | Slopa kravet på exakt 3 uppslag (2 494 sidor); dynamisk paginering (1 597 uppslag / 3 194 sidor utifrån verklig textmängd) och automatiserad DOM-geometrikontroll med negativt kontrollprov i headless Chrome. | `F05`, `F07`, `F12–F13`, `F16` | **KLAR** |
| **`A5` · Förenkla läsflödet och reparera åtkomligheten** | Ren läsarkontrollrad, tillgänglig tabellmodal, säkra kortkommandon, URL-validering, inkrementell DOM-uppdatering och definierad utskrift. | `F21–F27` | **KLAR** |
| **`A6` · Riktad pilot före massproduktion** | Regressionsmatris (9 obligatoriska artiklar + syntetiskt långt dokument + korrupt datafall) vid 320–2560 px, visningskontrakt (Spread, Single, Flow), tema och återhämtning. | Samtliga `F01–F27`, `F29–F30` | **KLAR** |
| **`A7` · Kvalitetssäkra hela utgåvan och språkstoffet** | Fullskanning över samtliga 14 volymer, separat italienskspråklig sakkontroll (`F28`), verkligt användarflöde i webbläsare, slutlig felredovisning och ny utgivningsrapport. | `F06`, `F28`, `F30` | **KLAR** |
