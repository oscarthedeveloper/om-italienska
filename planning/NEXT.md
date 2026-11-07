# Om-Italienska — Nästa steg och återupptagningspunkt (NEXT.md)

Detta dokument anger den exakta återupptagningspunkten för nästa session/etapp.

---

## 1. Aktuell etapp: Fas 3, Batch 1 avslutad

De första fem metod- och begreppsartiklarna i Modul MET är färdigställda och validerade:
- `IT-MET-01` (Grammatikans omfattning och läsvägar)
- `IT-MET-02` (Form, funktion och betydelse)
- `IT-MET-03` (Morfem, stam och böjningsdrag)
- `IT-MET-04` (Fraser och konstituens)
- `IT-MET-05` (Satsens argument och valens)

Totalt är **17 artiklar** nu producerade och validerade med 0 fel och 0 varningar.

## 2. Exakt nästa uppgift: Fas 3, Batch 2 (MET-06 t.o.m. MET-10)

I nästa etapp ska modulen MET fullbordas genom att producera de resterande fem metodartiklarna:

1. **`IT-MET-06` (Språkliga bedömningar):**
   - *Obligatorisk täckning:* Grammatiskhet, acceptabilitet, idiomaticitet, stil och register; notation `*`, `?`, `#` utan sammanblandning.
2. **`IT-MET-07` (Källkritik och korpusmetod):**
   - *Obligatorisk täckning:* Normkälla kontra bruksbelägg; genre, urval, normaliserad frekvens, sökfråga och osäkerhet (CORIS/CODIS, KIParla).
3. **`IT-MET-08` (Teoretiska analyser):**
   - *Obligatorisk täckning:* Traditionell skolgrammatik, dependensgrammatik (valens) och generativa analyser; hur teorianknutna påståenden märks.
4. **`IT-MET-09` (Svensk och italiensk terminologi):**
   - *Obligatorisk täckning:* Tvåspråkigt termregister, synonymer och korshänvisningar; undvikande av falsk en-till-en-mappning.
5. **`IT-MET-10` (Att analysera en hel text):**
   - *Obligatorisk täckning:* Genomarbetad morfologisk, syntaktisk, semantisk och pragmatisk analys av en sammanhängande italiensk autentisk text med spårbara regel-ID:n.

## 3. Förberedda filer och validering
- Filer som berörs:
  - `content/claims/MET.json`, `content/examples/MET.json`, `content/exercises/MET.json`
  - `content/articles/MET/IT-MET-06.mdx` t.o.m. `IT-MET-10.mdx`
  - `content/registry/articles.json`
- Valideringskommando: `npm test` eller `node scripts/validate-content.js`.
