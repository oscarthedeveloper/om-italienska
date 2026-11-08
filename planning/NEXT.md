# Nästa etapp: Batch 41 — Modul INF Del 1 (IT-INF-01..04: Infinitivens syntax och semantik)

## Mål
Inleda **Modul INF (Infinita verbformer: infinitivo, gerundio, participio)** inom **Produktionsvåg 3** genom att författa och validera de första 4 artiklarna (`IT-INF-01` t.o.m. `IT-INF-04`). Därmed når projektet **245 validerade artiklar (61,9 %)**.

## Omfattning i Batch 41
1. **IT-INF-01: Infinitivens former och funktioner** (Infinito presente vs. passato, nominal och verbal natur, substantiverad infinitiv *l'infinito sostantivato* med bestämd artikel).
2. **IT-INF-02: Infinitiv med och utan preposition** (Direkt infinitiv utan preposition efter modala/aspektuella verb vs. styrd infinitiv med *di*, *a*, *per*, *da*).
3. **IT-INF-03: Infinitivens underförstådda subjekt** (Kontrollteori: subjektkontroll *promettere di...*, objektkontroll *ordinare a qcn di...*, godtycklig/generisk kontroll).
4. **IT-INF-04: Infinitiv kontra finit bisats** (Obligatorisk infinitivreduktion vid subjektskoreferens med viljeverb och åsiktsverb vs. explicit bisats med konjunktiv vid referensskifte).

## Arbetsmoment i Batch 41
1. Berika `content/claims/INF.json` med 12 atomära claims för `IT-INF-01..04` med verifierbara källreferenser (Salvi & Vanelli, Serianni, GGIC).
2. Berika `content/examples/INF.json` med 12 autentiska språkexempel med glosor och pedagogiska analyser.
3. Berika `content/exercises/INF.json` med 8 pedagogiska flervalsuppgifter med fullständiga svarsförklaringar och distinkt feedback.
4. Författa de 4 MDX-artiklarna i `content/articles/INF/` enligt tiopunktskontraktet.
5. Sätta status till `"drafted"` och uppdatera granskningsmetadata i `content/registry/articles.json`.
6. Köra valideringsskriptet `scripts/validate-content.js` (Mål: 245 artiklar, 0 fel, 0 varningar).
7. Uppdatera `planning/STATUS.md` och committa till git.
