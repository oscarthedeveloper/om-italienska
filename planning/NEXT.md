# Nästa etapp: Batch 39 — Modul SI Del 2 (IT-SI-07..10)

## Mål
Fortsätta produktionen i **Modul SI (Klitikan si, diates och opersonliga konstruktioner)** inom **Produktionsvåg 3** genom att författa och validera artiklarna `IT-SI-07` t.o.m. `IT-SI-10` (4 artiklar: klitikkombinationen *ci si*, sammansatta tempus med si, passiv med *essere*, samt passiv med *venire* och *andare*).

## Omfattning i Batch 39
1. **IT-SI-07: Ci si och klitikkombinationer** (Den fonologiska dissimilationen *si + si $\rightarrow$ ci si*; reflexivt verb i opersonlig form *ci si lava*; lokativt *ci* kombinerat med opersonligt *si $\rightarrow$ ci si va*; kombinationer med direkta/indirekta objektklitika och ne-partitivitet).
2. **IT-SI-08: Si i sammansatta tempus** (Systematisk matris för hjälpverbsval vid alla si-typer: reflexivt/reciprokt/antikausativt/pronominalt [alltid essere + subjektskongruens]; passivante [essere + numerus/genuskongruens med temat]; impersonale [essere + maskulinum singular för avere-verb, maskulinum plural för essere-verb]).
3. **IT-SI-09: Passiv med essere** (Klassisk kanonisk passiv *essere + participio passato*; agentled med prepositionen *da*; tidsmässiga begränsningar; tillståndspassiv vs. händelsepassiv).
4. **IT-SI-10: Passiv med venire och andare** (Dynamisk händelsepassiv med *venire* i enkla tempus *la porta viene aperta*; modal nödvändighetspassiv med *andare* *il libro va letto*; syntaktiska restriktioner).

## Arbetsmoment i Batch 39
1. Berika `content/claims/SI.json` med 12 atomära claims för `IT-SI-07..10` med verifierbara källreferenser (Serianni, Salvi & Vanelli, GGIC, Cinque).
2. Berika `content/examples/SI.json` med 12 autentiska italienska språkexempel med utförliga analyser och svenska översättningar.
3. Berika `content/exercises/SI.json` med 8 pedagogiska flervalsuppgifter med fullständiga svarsförklaringar och distinkt feedback.
4. Författa de 4 MDX-artiklarna i `content/articles/SI/` enligt tiopunktskontraktet.
5. Sätta status till `"drafted"` och uppdatera granskningsmetadata i `content/registry/articles.json`.
6. Köra valideringsskriptet `scripts/validate-content.js` (Mål: 237 artiklar, 0 fel, 0 varningar).
7. Uppdatera `planning/STATUS.md` och committa till git.
