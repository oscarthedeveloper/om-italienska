# Nästa etapp: Batch 49 — Modul AGR Del 2 (FINAL FÖR MODUL AGR: IT-AGR-06..10)

## Mål
Fullborda produktionen av **Modul AGR (Kongruens och nominalfrasens gränsfall)** inom **Produktionsvåg 3** genom att författa och validera de sista 5 artiklarna (`IT-AGR-06` t.o.m. `IT-AGR-10`). Därmed blir **Modul AGR 100 % klar** (10 av 10 artiklar), vilket blir projektets **21:a fullbordade modul** (av 31 totalt). Projektet når därmed **278 validerade artiklar (70,2 %)** och kliver över den symboliska 70 %-gränsen!

## Omfattning i Batch 49
1. **IT-AGR-06: Apposition** (*L'apposizione*: restriktiv kontra icke-restriktiv apposition, genus- och numeruskongruens, interpunktion och syntaktisk integration).
2. **IT-AGR-07: Mått-, mängd- och behållarfraser** (*I sintagmi di misura, quantità e contenitore*: *un gruppo di, un chilo di, una bottiglia di*; syntaktisk status för kärnord kontra komplement samt tolkning).
3. **IT-AGR-08: Nominalfrasens lager** (*I livelli interni del sintagma nominale*: hierarki mellan determinativ, kvantifikatorer, possessiv, attributiva adjektiv och relativsatser).
4. **IT-AGR-09: Namn och titlar i nominalfrasen** (*Nomi propri, titoli e toponimi*: artikeldistribution vid egennamn, yrkestitlar, geografiska konstruktioner och modifikation).
5. **IT-AGR-10: Kongruenskonflikt och variation** (*Conflitti d'accordo e variazione*: sociolingvistiska dimensioner, grammatiskt kontra semantiskt genus, könsneutrala experiment och källmärkt normbedömning).

## Arbetsmoment i Batch 49
1. Berika `content/claims/AGR.json` med 15 atomära claims för `IT-AGR-06..10` med verifierbara källreferenser (Serianni, GGIC, Salvi & Vanelli, Treccani, Crusca).
2. Berika `content/examples/AGR.json` med 15 autentiska språkexempel med glosor och syntaktisk analys.
3. Berika `content/exercises/AGR.json` med 10 pedagogiska flervalsuppgifter med fullständiga svarsförklaringar och distinkt feedback.
4. Författa de 5 MDX-artiklarna i `content/articles/AGR/` enligt tiopunktskontraktet.
5. Sätta status till `"drafted"` och uppdatera granskningsmetadata i `content/registry/articles.json`.
6. Köra valideringsskriptet `scripts/validate-content.js` (Mål: 278 artiklar, 0 fel, 0 varningar).
7. Uppdatera `planning/STATUS.md` och committa till git.
