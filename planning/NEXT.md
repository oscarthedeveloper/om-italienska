# Nästa etapp: Batch 35 — Start av Produktionsvåg 3 (Modul MOD Del 1: IT-MOD-01..06)

## Mål
Inleda **Produktionsvåg 3: Satslära, modalitet och hypotax** genom att producera den första delbatchen i **Modul MOD (Modus och modalitet)**: artiklarna `IT-MOD-01` t.o.m. `IT-MOD-06` (6 artiklar: grundläggande modusdefinition, congiuntivo presente, passato, imperfetto, trapassato samt styrande matrispredikat).

## Omfattning i Batch 35
1. **IT-MOD-01: Modus och modalitet** (Epistemisk, deontisk och dynamisk modalitet; modusens indelning: finita modi vs. infinita modi; talarattityd och verklighetsgrad).
2. **IT-MOD-02: Congiuntivo presente** (Böjningsmönster för -are, -ere, -ire; oregelbundna verb abbia, sia, vada, faccia, sappia; samtida händelse i presens).
3. **IT-MOD-03: Congiuntivo passato** (Sammansatt form: congiuntivo presente av avere/essere + participio passato; föregående handling i nutidskontext).
4. **IT-MOD-04: Congiuntivo imperfetto** (Böjningsmönster på -assi, -essi, -issi; historiska rötter och oregelbundenheter fosse, desse, stesse, facesse; dåtidssammanhang och hypotetiska konstruktioner).
5. **IT-MOD-05: Congiuntivo trapassato** (Sammansatt form: congiuntivo imperfetto av avere/essere + participio passato; föregående handling i dåtidskontext; kontrafaktiska villkorssatser).
6. **IT-MOD-06: Congiuntivo efter styrande predikat** (Klassificering av matrisverb: vilje- och önskeverb, känslouttryck, tvivel och osäkerhet, opersonliga uttryck *è necessario che / bisogna che*).

## Arbetsmoment i Batch 35
1. Berika `content/claims/MOD.json` med 18 atomära claims (3 per artikel) för `IT-MOD-01..06` med källor (GGIC, Serianni, Salvi & Vanelli, Dardano & Trifone).
2. Berika `content/examples/MOD.json` med 18 granskade exempel (3 per artikel) med fullständiga glosor och svenska översättningar.
3. Berika `content/exercises/MOD.json` med 12 pedagogiska övningar (2 per artikel) av typen `multiple-choice`.
4. Författa de 6 MDX-artiklarna i `content/articles/MOD/` enligt tiopunktskontraktet.
5. Uppdatera status till `"drafted"` i `content/registry/articles.json`.
6. Köra valideringsskriptet `scripts/validate-content.js` (Mål: 219 artiklar, 0 fel, 0 varningar).
7. Uppdatera `planning/STATUS.md` och committa till git.
