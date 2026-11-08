# Nästa etapp: Batch 55 — Modul HYP Del 1 (IT-HYP-01..06: Periodi ipotetici-systemet, reala, potentiella, kontrafaktiska och blandade villkor samt villkor utanför se-mallen)

## Mål
Inleda **Modul HYP (Hypotetiska perioder, frågor och satstyper)** – den **åttonde och sista modulen inom Produktionsvåg 3** – genom att författa och validera de första 6 artiklarna (`IT-HYP-01` t.o.m. `IT-HYP-06`). Därmed når modulen 6 av 12 artiklar, och hela projektet når **308 validerade artiklar (77,8 %)**.

## Omfattning i Batch 55
1. **IT-HYP-01: Periodi ipotetici: systemet** (*Il periodo ipotetico*: protasis och apodosis, de tre klassiska typerna – realità, possibilità, irrealtà; översikt och struktur).
2. **IT-HYP-02: Reala och öppna villkor (Typ 1)** (*Periodo ipotetico della realtà*: indikativ i protasis och apodosis, futurum och generella sanningar).
3. **IT-HYP-03: Potentiella villkor (Typ 2)** (*Periodo ipotetico della possibilità*: imperfetto congiuntivo i protasis + condizionale presente i apodosis).
4. **IT-HYP-04: Kontrafaktiska dåtidsvillkor (Typ 3)** (*Periodo ipotetico dell'irrealtà nel passato*: trapassato congiuntivo i protasis + condizionale composto i apodosis).
5. **IT-HYP-05: Blandade villkor** (*Periodi ipotetici misti*: dåtida orsak med nutida verkan, tidsförskjutning mellan protasis och apodosis).
6. **IT-HYP-06: Villkor utanför se-mallen** (*Costruzioni condizionali senza se*: *purché, a patto che, qualora, a condizione che* + konjunktiv; implicita villkor med gerundium, particip och *a* + infinitiv).

## Arbetsmoment i Batch 55
1. Berika `content/claims/HYP.json` med 18 atomära claims för `IT-HYP-01..06` med verifierbara källreferenser (Serianni, GGIC, Salvi & Vanelli, Treccani).
2. Berika `content/examples/HYP.json` med 18 autentiska språkexempel med glosor och syntaktisk analys.
3. Berika `content/exercises/HYP.json` med 12 pedagogiska flervalsuppgifter med fullständiga svarsförklaringar och distinkt feedback.
4. Författa de 6 MDX-artiklarna i `content/articles/HYP/` enligt tiopunktskontraktet.
5. Sätta status till `"drafted"` och uppdatera granskningsmetadata i `content/registry/articles.json`.
6. Köra valideringsskriptet `scripts/validate-content.js` (Mål: 308 artiklar, 0 fel, 0 varningar).
7. Uppdatera `planning/STATUS.md` och committa till git.
