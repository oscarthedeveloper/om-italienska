# Om-Italienska

**Om-Italienska** är en självständigt författad, heltäckande digital referensgrammatika över modern och historisk italienska för svensktalande inlärare, studenter, lärare och forskare. Verket kombinerar vetenskaplig precision och källkritik med tillgänglig pedagogik och kontrasterande analys mot svenskan.

Projektet bygger på det fastställda planpaketet i `Om-Italienska-planpaket/` och utvecklas systematiskt i flera etapper och vågor.

---

## Projektets omfattning och struktur

- **Totalt omfång:** 31 moduler och 396 planerade huvudartiklar indelade i 5 produktionsvågor.
- **Aktuell etapp:** Fas 0–2 (Projektstart, datamodell, källjournal, valideringssvit och Pilot Batch 1).
- **Färdigställda pilotartiklar (Batch 1):**
  - [`IT-FON-04`: Enkla och långa konsonanter](content/articles/FON/IT-FON-04.mdx) (Gemination, stavelsestruktur, minimala par)
  - [`IT-ORT-06`: Troncamento och apokope](content/articles/ORT/IT-ORT-06.mdx) (*un/un'*, *qual è*, *buon/bel*, *po'*, gräns mot elision)
  - [`IT-NOM-07`: Oregelbunden och dubbel plural](content/articles/NOM/IT-NOM-07.mdx) (*uomo/uomini*, *uovo/uova*, dubbelpluraler som *braccia/bracci*)
  - [`IT-ART-08`: Possessiv och släktskapsord](content/articles/ART/IT-ART-08.mdx) (De fyra villkoren för nollartikel, plural, *loro*, alterering)

---

## Datamodell och verifierbarhet

Innehållet är uppdelat i en redaktionell läsvy och kanoniska maskinläsbara datafiler:

1. `content/registry/articles.json`: Det kanoniska innehållsregistret över samtliga 396 artiklar med modulberoenden och status.
2. `content/sources/bibliography.json`: Primära och sekundära källor (GGIC, Serianni, Maiden & Robustelli, Treccani, Accademia della Crusca).
3. `content/claims/<MODULE>.json`: Atomära regelpåståenden med exakta källhänvisningar och avgränsningar.
4. `content/examples/<MODULE>.json`: Granskade italienska språkexempel med svensk översättning och strukturell analys.
5. `content/exercises/<MODULE>.json`: Diagnostiska övningsuppgifter med motiverade distraktorer och regellänkar.
6. `content/articles/<MODULE>/<ID>.mdx`: Självständigt författade artiklar enligt det tiopunktiga kvalitetskontraktet.

---

## Validering

Valideringssviten kontrollerar schema, referenser, källor, påståenden, exempel och övningar:

```bash
node scripts/validate-content.js
# eller
npm test
```

---

## Planering och projektloggar

- `planning/STATUS.md`: Detaljerad status, grindar (quality gates) och mätetal.
- `planning/NEXT.md`: Exakt återupptagningspunkt och instruktioner för nästa etapp (Pilot Batch 2).
- `planning/DECISIONS.md`: Arkitektoniska och redaktionella beslut (ADR).
- `planning/ISSUES.md`: Ärende-, begränsnings- och forskningslogg.
