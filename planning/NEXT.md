# Om-Italienska — Nästa steg och återupptagningspunkt (NEXT.md)

Detta dokument anger den exakta återupptagningspunkten för nästa session/etapp.

---

## 1. Aktuell etapp: Fas 3, Batch 5 avslutad (Hela Modul FON 100 % klar)

Samtliga 14 artiklar i **Modul FON (Fonetik och prosodi)** är nu fullständigt författade och validerade:
- `IT-FON-01` (Ljud, bokstav och IPA)
- `IT-FON-02` (Vokalsystemet)
- `IT-FON-03` (Konsonantsystemet)
- `IT-FON-04` (Enkla och långa konsonanter — pilot)
- `IT-FON-05` (Palataler och affrikator)
- `IT-FON-06` (S och z i uttalet)
- `IT-FON-07` (Halvvokaler, diftonger och hiatus)
- `IT-FON-08` (Stavelse och fonotax)
- `IT-FON-09` (Ordaccent)
- `IT-FON-10` (Raddoppiamento fonosintattico)
- `IT-FON-11` (Sammanhängande tal)
- `IT-FON-12` (Intonation och fokus)
- `IT-FON-13` (Uttal för svensktalande)
- `IT-FON-14` (Uttalsnorm och regionala modeller)

Totalt är **35 artiklar** nu producerade och validerade med **0 fel och 0 varningar** (både Modul MET och Modul FON är 100 % fullbordade).

---

## 2. Exakt nästa uppgift: Fas 3, Batch 6 (Modul ORT: Ortografi, interpunktion och skrivregler, Del 1)

I nästa etapp påbörjas produktionen av **Modul ORT (Ortografi och interpunktion)**. `IT-ORT-06` (Troncamento och apokope) är redan klar sedan pilotfasen. Batch 6 omfattar de fem första artiklarna:

1. **`IT-ORT-01` (Alfabet och skrivtecken):**
   - *Obligatorisk täckning:* Det italienska alfabetet med 21 bokstäver plus lånordsbokstäver (j, k, w, x, y); bokstavsnamn och bokstavering; versaler och gemener (*maiuscole e minuscole*).
2. **`IT-ORT-02` (Hårda och mjuka konsonanter: c och g):**
   - *Obligatorisk täckning:* Grafem-fonem-reglerna för c och g framför a/o/u vs e/i; diakritiskt h (*ch, gh*) och diakritiskt i (*ci, gi* framför a/o/u); minimala par och stavningsfällor.
3. **`IT-ORT-03` (Digrafer och trigrafer):**
   - *Obligatorisk täckning:* Skrivregler för gn, gl/gli, sc/sci; stumt i; undantag i lärda ord (*glicine, negligente*).
4. **`IT-ORT-04` (Bokstaven H och dess funktioner):**
   - *Obligatorisk täckning:* H som rent diakritiskt tecken (ch/gh); h för att skilja verbformer av avere (*ho, hai, ha, hanno* vs *o, ai, a, anno*); h i interjektioner (*ah, oh, eh, ahimè*); lånord med uttalat eller stumt h.
5. **`IT-ORT-05` (Bokstaven Q och sekvenserna qu, cu, cqu):**
   - *Obligatorisk täckning:* Fördelningen mellan *qu* och *cu*; regeln för *cqu* (*acqua, acquistare, nacque*); etymologiska undantag (*cuore, scuola, cuoco, proficuo, soquadro* med qq).

---

## 3. Förberedelser inför Batch 6
- Filer som berörs:
  - `content/claims/ORT.json` (utöka med claims för ORT-01..05)
  - `content/examples/ORT.json` (ortografiska exempel och jämförelser)
  - `content/exercises/ORT.json` (rättstavnings- och analysövningar)
  - `content/articles/ORT/IT-ORT-01.mdx` t.o.m. `05.mdx`
  - `content/registry/articles.json`
- Valideringskommando: `node scripts/validate-content.js`.
