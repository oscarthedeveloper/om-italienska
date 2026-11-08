# Nästa etapp: Batch 63 — Modul VAR Del 1 (IT-VAR-01..06: Sociolingvistisk variation, dialekter, regional italienska och stilnivåer)

## Mål
Inleda **Modul VAR (Variation, norm och register)** genom att författa och validera de första 6 artiklarna: `IT-VAR-01` t.o.m. `IT-VAR-06`.
Modul VAR är den fjärde modulen i Produktionsvåg 4 och behandlar italienskans sociolingvistiska arkitektur (Berruto), dialekternas ställning som självständiga romanska språk, regionala drag i uttal och syntax samt sociala och stilistiska register.
Projektet når efter Batch 63 **358 validerade artiklar (90,4 %)** och kliver över 90 %-milstolpen!

## Omfattning i Batch 63
1. **IT-VAR-01: Italienskans varietetslandskap** (*L'architettura dell'italiano contemporaneo*: Berrutos sociolingvistiska modell, standard, neo-standard, regionala och sociala axlar [diatopi, diastrati, diafasi, diamesi]).
2. **IT-VAR-02: Diatopisk variation och dialekter** (*I dialetti italiani*: dialekterna som självständiga systerspråk till toskanskan/italienskan, dialektkontinuum, La Spezia-Rimini-linjen, Roma-Ancona-linjen, gallo-italiska och italo-romanska dialekter).
3. **IT-VAR-03: Regional italienska och fonetiska drag** (*L'italiano regionale: tratti fonetici*: nord-, central- och syditalienska drag, gorgia toscana, gorgia/spirantisering, raddoppiamento fonosintattico, sluten/öppen e/o-variation).
4. **IT-VAR-04: Morfosyntaktiska regionalismer** (*Regionalismi morfosintattici*: geografisk variation i syntax: *passato prossimo* i norr vs *passato remoto* i söder, prepositionellt ackusativ [*accusativo preposizionale: ho visto a Mario*], perifraser med *stare a + infinitiv*, artikel framför egennamn).
5. **IT-VAR-05: Diastratisk variation och sociala skikt** (*L'italiano popolare e la diastratia*: förenklad syntax, malapropismer, dubbla negationer, analogiska former och utbildningsnivåns inverkan).
6. **IT-VAR-06: Diafasisk variation och stilnivåer** (*I registri linguistici e la diafasia*: formellt, byråkratiskt, medel, informellt och familiärt register; pragmatiska markörer och lexikala stilval).

## Arbetsmoment i Batch 63
1. Skapa `content/claims/VAR.json` med 18 atomära claims för `IT-VAR-01..06` baserade på Berruto, D'Achille, Serianni och Sobrero.
2. Skapa `content/examples/VAR.json` med 18 autentiska språkexempel som belyser sociolingvistiska kontraster.
3. Skapa `content/exercises/VAR.json` med 12 pedagogiska övningar.
4. Författa de 6 MDX-artiklarna i `content/articles/VAR/` enligt tiopunktskontraktet.
5. Sätta status till `"drafted"` och uppdatera review-metadata i `content/registry/articles.json`.
6. Köra valideraren `scripts/validate-content.js` (Mål: 358 artiklar, 90,4 %, 0 fel, 0 varningar).
7. Uppdatera `planning/STATUS.md` och committa till git.
