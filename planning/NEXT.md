# Om-Italienska — Nästa steg och återupptagningspunkt (NEXT.md)

Detta dokument anger den exakta återupptagningspunkten för nästa session/etapp.

---

## 1. Aktuell etapp: Fas 3, Batch 3 avslutad (FON 01, 02, 03, 05 klara)

Följande artiklar i Modul FON (Fonetik och prosodi) har författats och validerats:
- `IT-FON-01` (Ljud, bokstav och IPA)
- `IT-FON-02` (Vokalsystemet)
- `IT-FON-03` (Konsonantsystemet)
- `IT-FON-04` (Enkla och långa konsonanter — sedan pilotfasen)
- `IT-FON-05` (Palataler och affrikator)

Totalt är **26 artiklar** nu producerade och validerade med **0 fel och 0 varningar**.

---

## 2. Exakt nästa uppgift: Fas 3, Batch 4 (Modul FON: Fonetik och prosodi, Del 2)

I nästa etapp fortsätter vi produktionen av Modul FON med nästa grupp om fyra artiklar:

1. **`IT-FON-06` (S och z i uttalet):**
   - *Obligatorisk täckning:* Tonande och tonlösa realiseringar ([s] vs [z], [t͡s] vs [d͡z]); lexikala och regionala mönster utan skenbar mekanisk regel; intervokaliskt s i norr kontra söder.
2. **`IT-FON-07` (Halvvokaler, diftonger och hiatus):**
   - *Obligatorisk täckning:* /i/ och /u/ som vokal eller glide (/j, w/); stigande vs fallande diftonger; triftonger och hiatus; betoningsgränser (*fiume* vs *farmacìa* vs *paura*).
3. **`IT-FON-08` (Stavelse och fonotax):**
   - *Obligatorisk täckning:* Stavelsestruktur (ansats, kärna, koda), konsonantkluster, stavelsedelning (*sillabazione*) fonetiskt kontra ortografiskt; lånordsanpassning.
4. **`IT-FON-09` (Ordaccent):**
   - *Obligatorisk täckning:* Dynamisk tryckaccent; ordklasser efter betoningsplacering (*parole piane, tronche, sdrucciole, bisdrucciole*); accentbetingade homografer (*ancora* vs *ancòra*); enklis och betoningsbevarande.

---

## 3. Förberedelser inför Batch 4
- Filer som berörs:
  - `content/claims/FON.json` (claims för FON-06, 07, 08, 09)
  - `content/examples/FON.json` (exempel och IPA-analyser)
  - `content/exercises/FON.json` (pedagogiska uppgifter)
  - `content/articles/FON/IT-FON-06.mdx`, `07.mdx`, `08.mdx`, `09.mdx`
  - `content/registry/articles.json`
- Valideringskommando: `node scripts/validate-content.js`.
