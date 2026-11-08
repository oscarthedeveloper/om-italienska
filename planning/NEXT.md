# Nästa etapp: Batch 38 — Modul SI Del 1 (IT-SI-01..05)

## Mål
Inleda produktionen av **Modul SI (Klitikan si, diates och opersonliga konstruktioner)** inom **Produktionsvåg 3** genom att producera och validera artiklarna `IT-SI-01` t.o.m. `IT-SI-05` (5 artiklar: direkt/indirekt reflexivt si, reciprokt si, pronominala verb, antikausativ/medelbetydelse samt opersonligt si).

## Omfattning i Batch 38
1. **IT-SI-01: Reflexivt si** (Direkt och indirekt/partitiv reflexivitet *lavarsi, lavarsi le mani*; anaforisk koreferens med subjektet; syntaktiska egenskaper och hjälpverbet *essere*).
2. **IT-SI-02: Reciprokt si** (Ömsesidig handling *abbracciarsi, incontrarsi*; plurala subjekt; disambiguering med *a vicenda / l'un l'altro*).
3. **IT-SI-03: Lexikalt pronominala verb** (Inhärent pronominala verb *pentirsi, vergognarsi, arrendersi*; formell klitika utan självständig semantisk roll; valens och prepositionsstyrning).
4. **IT-SI-04: Antikausativ och medelbetydelse** (Icke-agentiv process och händelseförändring *aprirsi, rompersi, sciogliersi*; spontan förändring vs. kausativ transitiv motsvarighet).
5. **IT-SI-05: Si impersonale** (Opersonlig agentlös konstruktion *si dice, si vive bene*; intransitiva verb och kopula; predikatskongruens i maskulinum plural *si è contenti*; hjälpverbsval).

## Arbetsmoment i Batch 38
1. Berika `content/claims/SI.json` med 15 atomära claims för `IT-SI-01..05` med verifierbara källreferenser (Cinque, Salvi & Vanelli, Serianni, GGIC).
2. Berika `content/examples/SI.json` med 15 autentiska italienska språkexempel med pedagogiska analyser och svenska översättningar.
3. Berika `content/exercises/SI.json` med 10 flervalsuppgifter med fullständiga instruktioner, lösningar och distinkta feedback-fält.
4. Författa de 5 MDX-artiklarna i `content/articles/SI/` enligt tiopunktskontraktet.
5. Uppdatera status till `"drafted"` och sätt granskningsmetadata i `content/registry/articles.json`.
6. Köra valideringsskriptet `scripts/validate-content.js` (Mål: 233 artiklar, 0 fel, 0 varningar).
7. Uppdatera `planning/STATUS.md` och committa till git.
