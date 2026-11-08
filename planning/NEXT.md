# Nästa etapp: Batch 47 — Modul SYN Del 4 (FINAL FÖR MODUL SYN: IT-SYN-14..16)

## Mål
Fullborda produktionen av **Modul SYN (Satsstruktur och ordföljd)** genom att författa och validera de sista 3 artiklarna (`IT-SYN-14` t.o.m. `IT-SYN-16`). Därmed blir **Modul SYN 100 % klar** (16 av 16 artiklar), vilket blir projektets **20:e fullbordade modul** (av 31 totalt). Projektet når då **268 validerade artiklar (67,7 %)**.

## Omfattning i Batch 47
1. **IT-SYN-14: Ellips** (*Ellissi sintattica*: VP-ellips, gapping, stripping, sluicing och nollformer i dialog och textsyntax).
2. **IT-SYN-15: Insatser och parentetiska satser** (*Incisi e clausole parentetiche*: syntaktisk isolering, intonation, skiljetecken och pragmatiska funktioner hos modala inskott som *credo, pare, a quanto pare*).
3. **IT-SYN-16: Inbäddning och komplexitet** (*Incassamento e complessità sintattica*: rekursion, hypotax kontra paratax, djupinbäddade bisatser, komplementerarval och syntaktisk tyngd i periodisk satsbyggnad).

## Arbetsmoment i Batch 47
1. Berika `content/claims/SYN.json` med 9 atomära claims för `IT-SYN-14..16` med verifierbara källreferenser (Serianni, GGIC, Salvi & Vanelli, Dardano & Frenguelli, Ferrari).
2. Berika `content/examples/SYN.json` med 9 autentiska språkexempel med glosor och syntaktisk analys.
3. Berika `content/exercises/SYN.json` med 6 pedagogiska flervalsuppgifter med fullständiga svarsförklaringar och distinkt feedback.
4. Författa de 3 MDX-artiklarna i `content/articles/SYN/` enligt tiopunktskontraktet.
5. Sätta status till `"drafted"` och uppdatera granskningsmetadata i `content/registry/articles.json`.
6. Köra valideringsskriptet `scripts/validate-content.js` (Mål: 268 artiklar, 0 fel, 0 varningar).
7. Uppdatera `planning/STATUS.md` och committa till git.
