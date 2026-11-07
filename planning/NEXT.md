# Om-Italienska — Nästa steg och återupptagningspunkt (NEXT.md)

Detta dokument anger den exakta återupptagningspunkten för nästa session/etapp.

---

## 1. Aktuell etapp: Fas 3, Batch 2 avslutad (Modul MET 100 % klar)

Samtliga 10 metod- och begreppsartiklar i Modul MET är nu fullständigt författade och validerade:
- `IT-MET-01` (Grammatikans omfattning och läsvägar)
- `IT-MET-02` (Form, funktion och betydelse)
- `IT-MET-03` (Morfem, stam och böjningsdrag)
- `IT-MET-04` (Fraser och konstituens)
- `IT-MET-05` (Satsens argument och valens)
- `IT-MET-06` (Språkliga bedömningar)
- `IT-MET-07` (Källkritik och korpusmetod)
- `IT-MET-08` (Teoretiska analyser)
- `IT-MET-09` (Svensk och italiensk terminologi)
- `IT-MET-10` (Att analysera en hel text)

Totalt är **22 artiklar** (12 piloter + 10 MET) nu producerade och validerade med **0 fel och 0 varningar**.

---

## 2. Exakt nästa uppgift: Fas 3, Batch 3 (Modul FON: Fonetik och prosodi, Del 1)

I nästa etapp påbörjas produktionen av **Modul FON (Fonetik och prosodi)**. `IT-FON-04` är redan färdigställd sedan pilotfasen. Batch 3 omfattar de fyra första grundläggande artiklarna:

1. **`IT-FON-01` (Ljud, bokstav och IPA):**
   - *Obligatorisk täckning:* Fonem kontra allofon; bred och snäv transkription; deklarerad uttalsmodell (standarditalienska baserad på neutraliserat toskanskt uttal / RAI-norm).
2. **`IT-FON-02` (Vokalsystemet):**
   - *Obligatorisk täckning:* Det italienska sjuvokalsystemet i betonad stavelse (/i, e, ɛ, a, ɔ, o, u/) och femvokalsystemet i obetonad stavelse (/i, e, a, o, u/); öppet vs slutet e och o; regional variation och minimala par.
3. **`IT-FON-03` (Konsonantsystemet):**
   - *Obligatorisk täckning:* Artikulationsställe, artikulationssätt, tonande/tonlös; fullständig IPA-konsonantmatris; kontrastiva skillnader mot svenskt konsonantinventarium.
4. **`IT-FON-05` (Palataler och affrikator):**
   - *Obligatorisk täckning:* De specifika italienska palatalljuden /ɲ/ (*gn*), /ʎ/ (*gli*), /ʃ/ (*sc*), affrikatorna /t͡s, d͡z/ (*z*) och /t͡ʃ, d͡ʒ/ (*c, g* framför e/i); deras inneboende intervokaliska längd och distribution.

---

## 3. Förberedelser inför Batch 3
- Filer som berörs:
  - `content/claims/FON.json` (utöka med claims för FON-01, 02, 03, 05)
  - `content/examples/FON.json` (utöka med fonetiska minimipar och IPA-transkriptioner)
  - `content/exercises/FON.json` (utöka med lyssnings- och transkriptionsövningar)
  - `content/articles/FON/IT-FON-01.mdx`, `02.mdx`, `03.mdx`, `05.mdx`
  - `content/registry/articles.json`
- Valideringskommando: `node scripts/validate-content.js`.
