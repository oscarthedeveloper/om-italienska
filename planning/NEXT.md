# Nästa etapp: Batch 68 — Modul HIS Del 2 (IT-HIS-06..10: Historisk satsstruktur, litterär morfosyntax, negation och relativbildning, metrik och prosodiska licenser, kommenterade historiska texter — FINAL FÖR MODUL HIS!)

## Mål
Fullborda **Modul HIS (Historisk och litterär italienska)** genom att författa och validera de sista 5 artiklarna: `IT-HIS-06` t.o.m. `IT-HIS-10`.
Modul HIS blir projektets **30:e fullbordade modul (10 av 10 artiklar, 100 %)**, och projektet når **386 validerade artiklar (97,5 %)**!
Därefter återstår endast den allra sista modulen i hela projektet: **Modul REF (Referensregister och syntes, 10 artiklar)**.

## Omfattning i Batch 68
1. **IT-HIS-06: Historisk satsstruktur** (*Sintassi storica del periodo*: V2-liknande mönster, inversion, nullsubjekt och bisatsordföljd; teoretiska modeller och textbelägg).
2. **IT-HIS-07: Litterär morfosyntax** (*Morfosintassi letteraria*: apokope, ellips, stilistisk hyperbaton/omkastning och poetiskt register; läsarstöd för äldre stil).
3. **IT-HIS-08: Historisk negation och relativbildning** (*Negazione e subordinazione relativa storica*: utvecklingen av *non ... mica*, *che* polivalente i fornitalienska, *cui* och latinska relativstrukturer).
4. **IT-HIS-09: Metrik och prosodiska licenser** (*Metrica e licenze prosodiche*: sinalefe, dialefe, synizes, dieresis och versrelaterade avkortningar; systematisk läsgrammatik för klassisk poesi).
5. **IT-HIS-10: Kommenterade historiska texter** (*Antologia commentata con parafrasi*: daterade originaltexter [Dante, Boccaccio, Machiavelli, Leopardi] med modern parafras, svensk översättning och syntaktisk analys).

## Arbetsmoment i Batch 68
1. Berika `content/claims/HIS.json` med 15 atomära claims för `IT-HIS-06..10` (totalt 30 claims i HIS, 1092 i projektet).
2. Berika `content/examples/HIS.json` med 15 autentiska historiska språkexempel (totalt 30 exempel i HIS, 1187 i projektet).
3. Berika `content/exercises/HIS.json` med 10 pedagogiska övningar (totalt 20 övningar i HIS, 758 i projektet).
4. Författa de 5 MDX-artiklarna i `content/articles/HIS/` enligt tiopunktskontraktet.
5. Sätta status till `"drafted"` och uppdatera review-metadata i `content/registry/articles.json`.
6. Köra valideraren `scripts/validate-content.js` (Mål: 386 artiklar, 97,5 %, 0 fel, 0 varningar).
7. Uppdatera `planning/STATUS.md` och committa till git.
