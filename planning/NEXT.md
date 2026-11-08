# Nästa etapp: Batch 56 — Modul HYP Del 2 (IT-HYP-07..12: Kontrafaktisk imperfekt, indirekta villkor, frågesatser och satshandlingar — FINAL FÖR MODUL HYP OCH HELA VÅG 3!)

## Mål
Fullborda **Modul HYP (Villkor, frågor och satshandlingar)** och därmed **helt avsluta hela PRODUKTIONSVÅG 3 (Satslära, modalitet och hypotax — samtliga 97 artiklar över 8 moduler!)**.
Genom att författa och validera de sista 6 artiklarna (`IT-HYP-07` t.o.m. `IT-HYP-12`) blir Modul HYP projektets **24:e fullbordade modul (12 av 12 artiklar, 100 %)**, och hela referensgrammatiken når **314 validerade artiklar (79,3 %)**.

## Omfattning i Batch 56
1. **IT-HYP-07: Kontrafaktisk imperfekt** (*L'imperfetto ipotetico / controfattuale*: talspråklig substitution av konjunktiv och konditionalis, sociolingvistisk spridning och stilistiska restriktioner).
2. **IT-HYP-08: Indirekt, metalingvistiskt och irrelevant villkor** (*Condizionali pragmatiche e metalinguistiche*: bisatser som inte betingar huvudsatsens sanning utan dess relevans eller yttrandeakt, *se non sbaglio*, *se posso permettermi*).
3. **IT-HYP-09: Ja/nej-frågor** (*Interrogative totali / polari*: intonationsbåge, ordföljd utan inversion, frågepartiklar, disjunktiva svarsmönster).
4. **IT-HYP-10: Frågeordsfrågor** (*Interrogative parziali / k-frågor*: frågeord *chi, che cosa, quale, quanto, dove, quando, come, perché*; $\bar{A}$-flyttning och prepositioner).
5. **IT-HYP-11: Retoriska frågor och negativa frågor** (*Interrogative retoriche e negative*: presuppositioner, polaritet, negerade frågor med *non... forse* och talaktsfunktioner).
6. **IT-HYP-12: Utrop, önskningar och instruktioner** (*Esclamative, ottative e direttive*: utropsstrukturer med *che / quanto*, optativ konjunktiv *magari*, *volesse il cielo*, imperativens syntax och textuell pragmatik).

## Arbetsmoment i Batch 56
1. Berika `content/claims/HYP.json` med 18 atomära claims för `IT-HYP-07..12` med verifierbara källreferenser (Serianni, GGIC, Salvi & Vanelli, Treccani).
2. Berika `content/examples/HYP.json` med 18 autentiska språkexempel med glosor och syntaktisk analys.
3. Berika `content/exercises/HYP.json` med 12 pedagogiska flervalsuppgifter med fullständiga svarsförklaringar och distinkt feedback.
4. Författa de 6 MDX-artiklarna i `content/articles/HYP/` enligt tiopunktskontraktet.
5. Sätta status till `"drafted"` och uppdatera granskningsmetadata i `content/registry/articles.json`.
6. Köra valideringsskriptet `scripts/validate-content.js` (Mål: 314 artiklar, 0 fel, 0 varningar).
7. Uppdatera `planning/STATUS.md` och committa till git.
