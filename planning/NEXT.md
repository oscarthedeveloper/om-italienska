# Nästa etapp: Batch 48 — Modul AGR Del 1 (IT-AGR-01..05: Subjekt-verb-kongruens, samordning, kollektiver, predikativ och attributiv kongruens)

## Mål
Inleda produktionen av **Modul AGR (Kongruens och nominalfrasens gränsfall)** inom **Produktionsvåg 3** genom att författa och validera de första 5 artiklarna (`IT-AGR-01` t.o.m. `IT-AGR-05`). Därmed når modulen 5 av 10 artiklar, och projektet når **273 validerade artiklar (68,9 %)**.

## Omfattning i Batch 48
1. **IT-AGR-01: Subjekt–verb-kongruens** (*Accordo soggetto-verbo*: person- och numeruskongruens, explicita kontra nullsubjekt, ordföljdseffekter).
2. **IT-AGR-02: Samordnade subjekt** (*Accordo con soggetti coordinati*: asymmetrisk närhetskongruens, genusprioritering vid blandat genus, preverbal kontra postverbal position).
3. **IT-AGR-03: Kollektiver och partitiva subjekt** (*Accordo a senso / costrutto ad sensum*: kollektivsubstantiv i singular med pluralt attribut *la maggior parte dei cittadini hanno votato / ha votato*, normativ acceptans och stilistiska skikt).
4. **IT-AGR-04: Predikativ kongruens** (*Accordo del predicativo*: predikativt attribut och subjekts- och objektspredikativ vid kopula- och elektroverb).
5. **IT-AGR-05: Adjektiv vid flera substantiv** (*Accordo dell'aggettivo con più sostantivi*: genus- och numerusregler när ett adjektiv modifierar flera substantiv med olika kön och tal).

## Arbetsmoment i Batch 48
1. Skapa `content/claims/AGR.json`, `content/examples/AGR.json` och `content/exercises/AGR.json` och berika med 15 atomära claims, 15 autentiska språkexempel och 10 pedagogiska flervalsuppgifter med verifierbara källreferenser (Serianni, GGIC, Salvi & Vanelli, Treccani).
2. Författa de 5 MDX-artiklarna i `content/articles/AGR/` enligt det strikta tiopunktskontraktet.
3. Sätta status till `"drafted"` och uppdatera granskningsmetadata i `content/registry/articles.json`.
4. Köra valideringsskriptet `scripts/validate-content.js` (Mål: 273 artiklar, 0 fel, 0 varningar).
5. Uppdatera `planning/STATUS.md` och committa till git.
