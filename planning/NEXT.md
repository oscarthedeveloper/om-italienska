# Om-Italienska — Nästa steg och återupptagningspunkt (NEXT.md)

Detta dokument anger den exakta återupptagningspunkten för nästa session/etapp.

---

## 1. Aktuell etapp: Fas 3, Batch 4 avslutad (FON 06, 07, 08, 09 klara)

Följande artiklar i Modul FON (Fonetik och prosodi) har författats och validerats:
- `IT-FON-06` (S och z i uttalet)
- `IT-FON-07` (Halvvokaler, diftonger och hiatus)
- `IT-FON-08` (Stavelse och fonotax)
- `IT-FON-09` (Ordaccent)

Totalt är **30 artiklar** nu producerade och validerade med **0 fel och 0 varningar** (9 av 14 klara i Modul FON).

---

## 2. Exakt nästa uppgift: Fas 3, Batch 5 (Fullborda Modul FON: FON-10 t.o.m. FON-14)

I nästa etapp slutförs hela **Modul FON (Fonetik och prosodi)** genom att producera de fem återstående artiklarna:

1. **`IT-FON-10` (Raddoppiamento fonosintattico):**
   - *Obligatorisk täckning:* Utlösare (starka enstaviga ord, oxitoner, vissa flerstaviga ord), prosodiska villkor och geografisk variation; åtskillnad från ordintern gemination (*a casa* [ak ˈkaːza], *andò via* [anˈdɔv ˈviːa]).
2. **`IT-FON-11` (Sammanhängande tal):**
   - *Obligatorisk täckning:* Assimilation över ordgränser, elision, länkning, vokalreduktion och talhastighet; tydlig (*lento*) kontra spontan (*allegro*) realisering.
3. **`IT-FON-12` (Intonation och fokus):**
   - *Obligatorisk täckning:* Deklarativ fallande kurva, ja/nej-frågor med stigande slutkadens, frågeordsfrågor, kontrastivt fokus och informationsstruktur; transkriptionskonventioner.
4. **`IT-FON-13` (Uttal för svensktalande):**
   - *Obligatorisk täckning:* Kontrastiv felanalys för svenskar: vokalkvalitet (ingen reduktion till schwa), kvantitet (inga långa vokaler i sluten stavelse), aspiration (ingen puff på p, t, k), apiko-dentalt t/d (inga retroflexer med r), rullande r, palataler; diagnostiska lyssningspar.
5. **`IT-FON-14` (Uttalsnorm och regionala modeller):**
   - *Obligatorisk täckning:* Vad är ortoepi (*dizione*) kontra sociolingvistisk acceptabilitet och begripligt inläraruttal; norra, toskanska, romerska och södra varieteter; ingen variant får dömas ut som "fel" enbart för sin regionala prägel.

---

## 3. Förberedelser inför Batch 5
- Filer som berörs:
  - `content/claims/FON.json` (claims för FON-10, 11, 12, 13, 14)
  - `content/examples/FON.json` (exempel och IPA-analyser)
  - `content/exercises/FON.json` (pedagogiska uppgifter)
  - `content/articles/FON/IT-FON-10.mdx`, `11.mdx`, `12.mdx`, `13.mdx`, `14.mdx`
  - `content/registry/articles.json`
- Valideringskommando: `node scripts/validate-content.js`.
