# Nästa etapp: Batch 42 — Modul INF Del 2 (IT-INF-05..08: Självständig infinitiv och participformer)

## Mål
Fortsätta produktionen av **Modul INF (Infinita verbformer: infinitivo, gerundio, participio)** inom **Produktionsvåg 3** genom att författa och validera nästa 4 artiklar (`IT-INF-05` t.o.m. `IT-INF-08`). Därmed når projektet **249 validerade artiklar (62,9 %)**.

## Omfattning i Batch 42
1. **IT-INF-05: Självständig infinitiv** (Infinito iussivo / uppmaningar i instruktioner, recept och skyltar *non calpestare le aiuole*; utrop, dubitativa frågor *io partire adesso?!*, historisk narrativ infinitiv).
2. **IT-INF-06: Participio presente** (Morfologi på *-ante / -ente*, verbal kontra nominal/adjektivisk status, distribution i modern italienska, avgränsning mot relativsatser och gerundium).
3. **IT-INF-07: Participio passato** (Morfologi och stamväxlingar, perfektisk och passivisk aspekt, syntaktiska funktioner som attribut, predikatsfyllnad och i perifraser, samt kongruensregler).
4. **IT-INF-08: Absoluta participkonstruktioner** (*Costruzioni participiali assolute*: *finito il concerto, tutti se ne andarono*; syntaktiska krav på aspektuell fullbordan, transitivitet och inackusativitet, argumentkontroll och tidsrelationer).

## Arbetsmoment i Batch 42
1. Berika `content/claims/INF.json` med 12 atomära claims för `IT-INF-05..08` med verifierbara källreferenser (Salvi & Vanelli, Serianni, GGIC).
2. Berika `content/examples/INF.json` med 12 autentiska språkexempel med glosor och pedagogiska analyser.
3. Berika `content/exercises/INF.json` med 8 pedagogiska flervalsuppgifter med fullständiga svarsförklaringar och distinkt feedback.
4. Författa de 4 MDX-artiklarna i `content/articles/INF/` enligt tiopunktskontraktet.
5. Sätta status till `"drafted"` och uppdatera granskningsmetadata i `content/registry/articles.json`.
6. Köra valideringsskriptet `scripts/validate-content.js` (Mål: 249 artiklar, 0 fel, 0 varningar).
7. Uppdatera `planning/STATUS.md` och committa till git.
