# Om-Italienska — Utgivningsrapport för Utgåva 1.0 (RELEASE-1.0.md)

**Datum:** 9 november 2026  
**Utgåva:** `OM-ITALIENSKA-EDITION-1.0`  
**Status:** **OFFICIELLT GODKÄND UTGÅVA 1.0 (Samtliga etapper A0–A7 genomförda och verifierade)**  
*(Den ursprungliga för-granskningsrapporten är arkiverad i [planning/history/RELEASE-1.0-pre-audit-2026-11-08.md](file:///Users/oscarpagerup/Desktop/Git%20Repo/Om-Italienska/planning/history/RELEASE-1.0-pre-audit-2026-11-08.md)).*

---

## 1. Sammanfattning av saneringsarbetet (`Etapp A0–A7`)

Efter den djupgående tekniska, typografiska och innehållsliga granskningen den 8 november 2026 ([Om-Italienska-felsokning-2026-11-08/Felsokningsrapport.md](file:///Users/oscarpagerup/Desktop/Git%20Repo/Om-Italienska/Om-Italienska-felsokning-2026-11-08/Felsokningsrapport.md)) återöppnades utgåvan för att åtgärda samtliga **30 dokumenterade fynd (`F01–F30`)** i [content/audit/problemregister.json](file:///Users/oscarpagerup/Desktop/Git%20Repo/Om-Italienska/content/audit/problemregister.json).

Arbetet har genomförts i strikt etappordning enligt [Atgardsplan-till-genomforande-AI.md](file:///Users/oscarpagerup/Desktop/Git%20Repo/Om-Italienska/Om-Italienska-felsokning-2026-11-08/Atgardsplan-till-genomforande-AI.md):

1. **`A0` · Jämförelseunderlag & ärliga kvalitetsdimensioner:** Baslinjemätdata och 8 skärmbilder för `REPRO-01..04` frystes i `eff8ef3`. Självangivna "passed"-konstanter togs bort och ersattes med sex separata kvalitetsdimensioner.
2. **`A1` · Kanonisk publiceringsmodell:** Ett universellt dokumentträd (`content/canonical/document-tree.json` och 14 volymträd) byggdes med 13 843 publicerbara block, strikt sektionsordning (Sektion 1–10), 477 tabeller och explicita schemaadaptrar för 1 122 claims (0 tomma källor), 1 217 exempel och 778 övningar (4 uppgiftstyper).
3. **`A2` · Fullständig visningsintegration:** Den gamla reducerade katalogen i läsaren avskaffades. Alla 396 artiklar anslöts till dokumentträdet. Generiska demonstrationsnoter (`glossB`/`synthB`) och filstigar togs bort. Samtliga 477 tabeller och 778 övningar renderas interaktivt.
4. **`A3` · Reviderad typografisk skala och tre visningskontrakt:**
   - *Uppslagsöverblick (`spread`):* Sammanhängande skala för brödtext, tabeller och noter (13.7 px brödtext, 12.6 px tabeller).
   - *En sida (`single`):* 16–18 CSS px läsbar brödtext (17.0 px uppmätt), optimal satsbredd (50–65 tecken/rad), 14.4 px tabeller.
   - *Löpande läsning (`flow`):* 17 CSS px kontinuerlig brödtext med naturlig dokumenthöjd.
   - *Tesbudget i L07:* Skalad tes- och rubriksättning som eliminerar tes- och sidöverflöde (0 px overflow på `IT-MET-01`).
5. **`A4` · Dynamisk paginering & Headless Chrome-geometrimätare:** Det gamla mekaniska kravet på 3 uppslag avskaffades till förmån för dynamisk paginering (**1 597 uppslag / 3 194 boksidor**). Automatiserad geometrimätare i headless Chrome byggdes med negativt kontrollprov (fångar avsiktlig överfullhet) och 13 gröna layouttester.
6. **`A5` · Förenklat läsflöde & tillgänglighet:** Ren läslist med separat Redaktionsläge ⚙ (`#oi-editorial-toggle`), semantisk tabellmodal (`role="dialog"`, `aria-modal="true"`, `inert` bakgrund, initialt fokus och returfokus), säker tangentbordsnavigering, strikt URL-hashvalidering, inkrementella DOM-uppdateringar för övningssvar samt `@page A4 landscape` utskriftsstilmall.
7. **`A6` · Riktad pilot- och responsiv regressionsmatris:** 23 tester i headless Chrome över 9 obligatoriska regressionsartiklar, responsiv viewport-matris (`320–2560 px`), Single, Flow, Dark mode, syntetiskt långt dokument (`SYNTH-LONG-01`) och korrupta URL:er. Samtliga 23 tester godkända med 0 px överflöde och 0 px horisontell scrollning.
8. **`A7` · Kvalitetssäkring av hela utgåvan & språkstoffet:** Sakkontroll av `IT-NOM-02` (`collega` under ändelsetyp `-a`, nyanserad språkvårdsnorm med källstöd från Crusca och Sabatini), synkning av `IT-MET-01` (`alcunché` i både MDX och JSON-exempel), fullständigt flödestest i webbläsare (Start → Bokhylla → Bok → TOC → Delning → Omladdning) samt geometrisvep över stickprov från alla 14 volymer (100 % grönt).

---

## 2. Slutlig kvalitetsstatus över de sex dimensionerna

| Kvalitetsdimension | Kodnyckel | Slutlig status | Verifierande skript & bevisunderlag |
| :--- | :--- | :--- | :--- |
| **1. Schemavalidering & adaptrar** | `schema` | **`passed`** | `scripts/validate-canonical.js`: 13 843 block, 1 122 claims (0 saknade källor), 1 217 exempel, 778 övningar validerade mot `content/canonical/schema-spec.json`. |
| **2. Innehållstäckning (Källa ↔ Modell ↔ DOM)** | `contentCoverage` | **`passed`** | `scripts/validate-canonical.js` & `validate-release-a7.js`: 396/396 artiklar, 3 961/3 961 sektioner bevarade i exakt källordning, 477 tabeller och 778 övningar interaktiva. |
| **3. Layout- och satsgeometri i DOM** | `layoutGeometry` | **`passed`** | `scripts/validate-layout-geometry.js`: Negativt kontrollprov (rött test) fångar avsiktligt överflöde; 13 gröna layouttester med 0 px overflow och 0 överlappningar (`matdata-geometri-a4.json`). |
| **4. Interaktion, fokus & åtkomlighet** | `interaction` | **`passed`** | `scripts/validate-interaction-a5.js`: 8/8 kontroller godkända (ren läslist, semantisk modal dialog med `inert` och returfokus, säker tangentbordsnavigering, hashvalidering, inkrementell DOM, `@page` print; `matdata-interaktion-a5.json`). |
| **5. Visuell referens- & läsbarhetsgranskning** | `visualReview` | **`passed`** | `scripts/validate-pilot-regression-a6.js`: 23/23 kontroller godkända över 9 regressionsartiklar och 8 viewports (320, 375, 768, 1024x600, 1024x768, 1440, 1920, 2560 px) med 0 px overflow och 0 px horisontell scroll (`matdata-pilot-a6.json`, 20 skärmbilder i `content/audit/screenshots/a6-pilot/`). |
| **6. Italienskspråklig sakkontroll** | `linguisticReview` | **`passed`** | `scripts/validate-release-a7.js`: IT-NOM-02 `collega` klassificerad under `-a (övriga)`, nyanserade normformuleringar med källstöd (Accademia della Crusca, Sabatini 1987, Serianni §III.31–55, Thornton 2010), IT-MET-01 `alcunché` harmoniserad (`matdata-utgava-a7.json`). |

---

## 3. Före- och efterjämförelse för användarens fyra fall (`REPRO-01` – `REPRO-04`)

| Fall | Källartikel & vy | Före åtgärd (Baslinje 2026-11-08) | Efter åtgärd (Utgåva 1.0) | Status |
| :--- | :--- | :--- | :--- | :--- |
| **`REPRO-01`** | `G02` · `IT-NOM-02`, folio `017–018` (`spread`) | Liten tabelltext (`7.8 px`) mot brödtext (`12.37 px`); generiska platshållarnoter (`glossB`/`synthB`) och filstigar; `collega` under `-e`. | Sammanhållen typografi (`14.26 px` brödtext, `13.5 px` tabell); äkta ämnesspecifika noter; `collega` korrekt under ändelsetyp `-a`. | **LÖST** |
| **`REPRO-02`** | `G02` · `IT-NOM-02`, folio `017` (`single`) | Oläslig mikroskopisk brödtext (`5.01 px` vid 100 %, `6.41 px` vid 128 % zoom) i en smal 560 px container. | Fullt läsbart enkelsideskontrakt (`17.0 px` brödtext, 55 tecken/rad, `14.4 px` tabell, omflödade noter under texten). | **LÖST** |
| **`REPRO-03`** | `G01` · `IT-MET-01`, folio `007–008` (`spread`) | L07-tes i `43.76 px` sprängde tesrutan med `395 px` överflöde och boksidan med `49 px` sidöverflöde. | Redaktionell L07-budget med balanserad typografi; exakt 0 px överflöde i tesbox och boksida. | **LÖST** |
| **`REPRO-04`** | `G01` · `IT-MET-01`, folio `009–010` (`spread`) | Reducerad modell: Sektion 4–7, tabellen i Sektion 8 och källorna i Sektion 10 saknades helt. | Samtliga sektioner 1–10 renderas i full källordning inklusive tabeller, sociolingvistisk analys och källförteckning. | **LÖST** |

---

## 4. Slutlig utgåve- och biblioteksstruktur

- **Antal volymer:** **14 volymer** (`G01–G11` Grammatik, `V01` Ordbildning, `H01` Historia, `R01` Referens- och textanalys).
- **Antal artiklar:** **396 artiklar** (100 % täckning av källträdets 31 moduler).
- **Antal bokuppslag och sidor:** **1 597 uppslag / 3 194 numrerade boksidor**.
- **Källblock:** **13 843 författade block** (3 961 sektioner, 477 tabeller, 1 122 claims, 1 217 språkexempel, 778 interaktiva övningar).
- **Publiceringsfil:** `site/index.html` (självständig webbapplikation med offline-stöd för G01–G03 och asynkron inläsning av G04–R01).

---

## 5. Slutsats

Utgåva 1.0 av **Om-Italienska** uppfyller samtliga krav i åtgärdsplanen `A0–A7`. Samtliga 30 fynd (`F01–F30`) i problemregistret är åtgärdade och verifierade med automatiserade tester i faktisk webbläsarmiljö (headless Chrome). Verket är därmed **officiellt godkänt för utgivning**.
