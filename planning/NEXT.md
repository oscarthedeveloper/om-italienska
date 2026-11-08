# Nästa etapp: Batch 51 — Modul SUB Del 2 (IT-SUB-06..10: Kausala, finala, konsekutiva, koncessiva, modala och instrumentella satser)

## Mål
Fortsätta produktionen av **Modul SUB (Bisatser och periodbyggnad)** inom **Produktionsvåg 3** genom att författa och validera nästa 5 artiklar (`IT-SUB-06` t.o.m. `IT-SUB-10`). Därmed når modulen 10 av 14 artiklar, och projektet når **288 validerade artiklar (72,7 %)**.

## Omfattning i Batch 51
1. **IT-SUB-06: Kausala satser** (*Le proposizioni causali*: *perché, poiché, giacché, siccome, visto che, dato che*; orsakskonjunktioner, ordföljdsrestriktioner, modus och gerundial kausalitet).
2. **IT-SUB-07: Finala satser** (*Le proposizioni finali*: avsikt och syfte med *affinché, perché* + konjunktiv; implicit form med *per, a, onde, al fine di* + infinitiv).
3. **IT-SUB-08: Konsekutiva satser** (*Le proposizioni consecutive*: följd och konsekvens med *così... che, tanto... che, al punto che*; modusval och infinitiv med *da*).
4. **IT-SUB-09: Koncessiva satser** (*Le proposizioni concessive*: medgivande med *benché, sebbene, quantunque, nonostante, malgrado che* + konjunktiv; faktiska medgivanden med *anche se* + indikativ; implicita former med *pur* + gerundium).
5. **IT-SUB-10: Modala och instrumentella satser** (*Le proposizioni modali e strumentali*: sätt och medel med *come, nel modo in cui*, gerundium och infinitiv med *con, a furia di*).

## Arbetsmoment i Batch 51
1. Berika `content/claims/SUB.json` med 15 atomära claims för `IT-SUB-06..10` med verifierbara källreferenser (Serianni, GGIC, Salvi & Vanelli, Treccani).
2. Berika `content/examples/SUB.json` med 15 autentiska språkexempel med glosor och syntaktisk analys.
3. Berika `content/exercises/SUB.json` med 10 pedagogiska flervalsuppgifter med fullständiga svarsförklaringar och distinkt feedback.
4. Författa de 5 MDX-artiklarna i `content/articles/SUB/` enligt tiopunktskontraktet.
5. Sätta status till `"drafted"` och uppdatera granskningsmetadata i `content/registry/articles.json`.
6. Köra valideringsskriptet `scripts/validate-content.js` (Mål: 288 artiklar, 0 fel, 0 varningar).
7. Uppdatera `planning/STATUS.md` och committa till git.
