# Om-Italienska — Utgivningsstatus för Utgåva 1.0 (RELEASE-1.0.md)

**Datum:** 8 november 2026  
**Utgåva:** `OM-ITALIENSKA-EDITION-1.0-WIP` (Återöppnad arbetsversion under åtgärdsplan `A0–A7`)  
**Status:** **EJ UTGIVNINGSKLAR — ARBETSVERSION MED BLOCKERANDE KÄNDA FEL (`F01–F30`)**  
*(Den tidigare rapporten före granskningen den 8 november 2026 är arkiverad som historik i [planning/history/RELEASE-1.0-pre-audit-2026-11-08.md](file:///Users/oscarpagerup/Desktop/Git%20Repo/Om-Italienska/planning/history/RELEASE-1.0-pre-audit-2026-11-08.md)).*

---

## 1. Varför Utgåva 1.0 har återöppnats (`Etapp A0`)

En djupgående teknisk, typografisk och innehållslig granskning den 8 november 2026 ([Om-Italienska-felsokning-2026-11-08/Felsokningsrapport.md](file:///Users/oscarpagerup/Desktop/Git%20Repo/Om-Italienska/Om-Italienska-felsokning-2026-11-08/Felsokningsrapport.md)) dokumenterade **30 verifierade fynd (`F01–F30`)** i [content/audit/problemregister.json](file:///Users/oscarpagerup/Desktop/Git%20Repo/Om-Italienska/content/audit/problemregister.json).

Huvudorsakerna till att etapperna **D4 (Verklig pilot)**, **D5 (Slutligt sidmanus)** och **D6 (Samlad revision)** har återöppnats är:
1. **Reducerad publiceringsväg för 383 av 396 artiklar (`F01–F04`, `F14–F19`, `F30`):** Källfilerna i `content/articles/` innehåller 3 961 sektioner och 477 tabeller, men den inbäddade bokrenderaren (`renderEditionSpread` i `scripts/build-site.js`) ersatte författad brödtext för de 383 icke-pilotartiklarna med metadata (`requiredCoverage`), generiska platshållarnoter (`glossB`/`synthB`), interna filsökvägar och en enda tabell per artikel.
2. **Schematapp vid katalogexport (`F02–F04`):** Katalogexporten läste endast en av fyra claim-schemavarianter (vilket gav 693 claims utan synlig källa och tappade 3 claims via `.slice(0, 3)`) och läste `rawEx.items[0]` på övningsfiler som saknar `.items` (vilket gav **0 exporterade övningar av 778** i `site/data/catalog.json`).
3. **Brister i typografisk skala, läslägen och L07-tesbudget (`F07–F13`, `F20`, `F29`):** Enkelsidesläget (`single`) behöll uppslagets `.91cqw` i en 560 px bred behållare (`5,0–6,4 px` brödtext), tabeller sattes i fast `7,8 px`, långa claims i `L07` sprängde tesrutan (`IT-MET-01`), och varje artikel tvingades mekaniskt in i exakt 3 uppslag (6 sidor).
4. **Självangivna kvalitetskonstanter (`F05–F06`):** Byggskripten satte hårdkodade `overflow: "passed"` utan att mäta verklig DOM-geometri efter fontladdning.
5. **Återöppnad faktagranskning (`F28`):** Exempeldrift mellan MDX och JSON (`IT-MET-01`: `alcunché` vs `nulla`) samt tabellklassificeringen av `collega` under `-e` i stället för `-a` i `IT-NOM-02` kräver separat sakkontroll.

---

## 2. Separerad kvalitetsredovisning (Sex oberoende dimensioner)

| Dimension | Status | Bevis / Underlag |
| :--- | :--- | :--- |
| **`schema`** | **`passed` (`A1`)** | Verifierad av `scripts/validate-canonical.js` mot [content/canonical/schema-spec.json](file:///Users/oscarpagerup/Desktop/Git%20Repo/Om-Italienska/content/canonical/schema-spec.json) och [content/canonical/document-tree.json](file:///Users/oscarpagerup/Desktop/Git%20Repo/Om-Italienska/content/canonical/document-tree.json). |
| **`contentCoverage`** | **`canonical-model-verified` (`A1`)** | 396/396 artiklar, 3 961/3 961 sektioner, 477/477 tabeller, 1 122/1 122 claims (0 tomma källor), 1 217/1 217 exempel och 778/778 övningar finns normaliserade med SHA-256 `contentHash` i dokumentträdet. DOM-täckning i läsvyn verifieras i `A2` och `A6–A7`. |
| **`layoutGeometry`** | **`not-run`** | Baslinjemätning för `REPRO-01..04` sparad i [content/audit/reproduction-cases.json](file:///Users/oscarpagerup/Desktop/Git%20Repo/Om-Italienska/content/audit/reproduction-cases.json). Full DOM-mätning byggs i `A4` och körs i `A6–A7`. |
| **`interaction`** | **`not-run`** | Repareras i `A5` och verifieras i `A6–A7`. |
| **`visualReview`** | **`not-run`** | Baslinjebilder sparade i `content/audit/screenshots/baseline/`. Före-/eftergranskning genomförs i `A6–A7`. |
| **`linguisticReview`** | **`reopened`** | Avvikelser inventerade i `content/canonical/audit-findings-a1.json`; sakkontroll slutförs i `A7`. |

---

## 3. Reproduktionsfall som styr godkännandet (`REPRO-01` – `REPRO-04`)

Samtliga fyra rapporterade problemfall är frysta med skärmbilder i standardläge (`100 %`) och förstorat läsläge (`128 %`) under `content/audit/screenshots/baseline/`:
- **`REPRO-01` (`G02` · `IT-NOM-02`, folio `015–016`, `spread`):** Uppmätt brödtext `12,37 px` mot tabell `7,8 px`; generiska demonstrationsnoter (`glossB`/`synthB`) och interna filsökvägar på högersidan; `collega` placerad under `-e` i tabellen.
- **`REPRO-02` (`G02` · `IT-NOM-02`, folio `016`, `single`):** Uppmätt brödtext `5,01 px` i standardläge och `6,41 px` vid maximal förstoring (`128 %`) i en 560 px bred bokcontainer.
- **`REPRO-03` (`G01` · `IT-MET-01`, folio `007–008`, `spread`):** Uppmätt `L07`-tes i `43,76 px` med `scrollHeight = 993 px` inuti en `598 px` hög tesruta (`395 px` överflöde i tesrutan, `49 px` sidöverflöde).
- **`REPRO-04` (`G01` · `IT-MET-01`, folio `009–010`, `spread`):** Reducerad normalrenderare utan `IT-MET-01`:s verkliga metodsektioner (§4–7), utan kontrasttabellen i §8 och utan källförteckningen i §10.

Utgåva 1.0 kommer inte att låsas eller beskrivas som färdig förrän samtliga steg i `A0–A7` har genomförts och bevisats.
