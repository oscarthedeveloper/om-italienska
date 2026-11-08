# Nästa etapp: Batch 66 — Modul SVE Del 2 (IT-SVE-07..12: Man, sig, passiv, pronominell ersättning, valensfel, falska vänner, transferfel och feltypologi — FINAL FÖR VÅG 4!)

## Mål
Fullborda **Modul SVE (Svensk–italiensk kontrast och felanalys)** och därmed **slutföra hela Produktionsvåg 4** genom att författa och validera de sista 6 artiklarna: `IT-SVE-07` t.o.m. `IT-SVE-12`.
Modul SVE blir projektets **29:e fullbordade modul (12 av 12 artiklar, 100 %)**, och projektet når **376 validerade artiklar (94,9 %)**. Endast Våg 5 (HIS och REF) återstår därefter!

## Omfattning i Batch 66
1. **IT-SVE-07: Man, sig och passiv** (*Il pronome indefinito 'man' e il sistema del 'si'*: svenskans mångtydiga "man", reflexiva "sig", opersonligt och passiverande *si*, generiska subjekt med *uno* kontra italienska syntaktiska motsvarigheter).
2. **IT-SVE-08: Det, där och pronominell ersättning** (*I pronomi clitici di ripresa: lo, ci, ne*: svenskans "det", "där", "därav", pronominalisering av prepositionella komplement med *ci* och partitiva *ne* samt nollersättning).
3. **IT-SVE-09: Prepositioner och valens** (*Reggenza verbale e preposizioni*: systematiska rektions- och valensskillnader som orsakar interferensfel [*pensare a vs tänka på*, *ringraziare per vs tacka för*, *credere a vs tro på*]).
4. **IT-SVE-10: Betydelse och falska vänner** (*Falsi amici e interferenza lessicale*: grammatiskt relevanta lexikala fallgropar [*magazzino vs magasin*, *affrontare vs konfrontera*, *ordinare vs ordna*] och ordboksfällor).
5. **IT-SVE-11: Svenska transferfel i uttal och skrift** (*Errori fonetici e grafici da transfer*: svensk grav/akut accent och prosodi överförd på italienska, konsonantkvantitet, vokalreduktion, apostrofering och accentmarkering).
6. **IT-SVE-12: Feltypologi och åtgärd** (*Tipologia dell'errore e strategie correttive*: sammanfattande register över de 20 vanligaste svensk-italienska språkfelen, diagnostiska test och riktade korrigeringsstrategier).

## Arbetsmoment i Batch 66
1. Berika `content/claims/SVE.json` med 18 atomära claims för `IT-SVE-07..12` (totalt 36 claims i SVE, 1062 i projektet).
2. Berika `content/examples/SVE.json` med 18 autentiska kontrastiva språkexempel med djup felanalys (totalt 36 exempel i SVE, 1157 i projektet).
3. Berika `content/exercises/SVE.json` med 12 pedagogiska övningar (totalt 24 övningar i SVE, 738 i projektet).
4. Författa de 6 MDX-artiklarna i `content/articles/SVE/` enligt tiopunktskontraktet.
5. Sätta status till `"drafted"` och uppdatera review-metadata i `content/registry/articles.json`.
6. Köra valideraren `scripts/validate-content.js` (Mål: 376 artiklar, 94,9 %, 0 fel, 0 varningar).
7. Uppdatera `planning/STATUS.md` och committa till git.
