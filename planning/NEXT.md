# Nästa etapp: Batch 50 — Modul SUB Del 1 (IT-SUB-01..05: Underordningens typer, che-satser, infinitivkomplement, indirekta frågor och temporala satser)

## Mål
Inleda produktionen av **Modul SUB (Bisatser och periodbyggnad)** inom **Produktionsvåg 3** genom att författa och validera de första 5 artiklarna (`IT-SUB-01` t.o.m. `IT-SUB-05`). Därmed når modulen 5 av 14 artiklar, och projektet når **283 validerade artiklar (71,5 %)**.

## Omfattning i Batch 50
1. **IT-SUB-01: Underordningens typer** (*Tipologia della subordinazione*: argumentella, modala/adverbiella och attributiva bisatser; explicit kontra implicit subordination).
2. **IT-SUB-02: Che-satser** (*Le proposizioni completive oggettive e soggettive con che*: deklarativa satser, modusval mellan indikativ och konjunktiv, *che* polivalente).
3. **IT-SUB-03: Infinitivkomplement** (*Le completive implicite con di e a*: subjektsidentitet, höjningsverb *raising*, kontrollverb *control* och rektionsmönster).
4. **IT-SUB-04: Indirekta frågor** (*Le interrogative indirette*: totala frågor med *se*, partiella med frågeord, modusval och *dubitative*).
5. **IT-SUB-05: Temporala satser** (*Le proposizioni temporali*: samtidighet, förtid *prima che*, eftertid *dopo che*, explicita konjunktioner och gerundial/participiell kondensering).

## Arbetsmoment i Batch 50
1. Skapa `content/claims/SUB.json`, `content/examples/SUB.json` och `content/exercises/SUB.json` och berika med 15 atomära claims, 15 autentiska språkexempel och 10 pedagogiska flervalsuppgifter med verifierbara källreferenser (Serianni, GGIC, Salvi & Vanelli, Treccani).
2. Författa de 5 MDX-artiklarna i `content/articles/SUB/` enligt det strikta tiopunktskontraktet.
3. Sätta status till `"drafted"` och uppdatera granskningsmetadata i `content/registry/articles.json`.
4. Köra valideringsskriptet `scripts/validate-content.js` (Mål: 283 artiklar, 0 fel, 0 varningar).
5. Uppdatera `planning/STATUS.md` och committa till git.
