# Nästa etapp: Batch 52 — Modul SUB Del 3 (IT-SUB-11..14: Komparativa bisatser, proportionella konstruktioner, exklusiva satser och bisatshierarki — FINAL FÖR MODUL SUB!)

## Mål
Fullborda **Modul SUB (Bisatser och periodbyggnad)** inom **Produktionsvåg 3** genom att författa och validera de sista 4 artiklarna (`IT-SUB-11` t.o.m. `IT-SUB-14`). Därmed blir Modul SUB projektets **22:a fullbordade modul (14 av 14 artiklar, 100 %)**, och projektet når **292 validerade artiklar (73,7 %)**.

## Omfattning i Batch 52
1. **IT-SUB-11: Komparativa bisatser** (*Le proposizioni comparative*: jämförelser med *più... di quanto / che non*, *meno... di quanto*, *tanto... quanto*, *così... come*; modusval mellan konjunktiv och indikativ, pleonastiskt *non*).
2. **IT-SUB-12: Proportionella konstruktioner** (*Le proposizioni correlative e proporzionali*: parallell utveckling med *a mano a mano che, man mano che, via via che, quanto più... tanto più*; tempus och ordföljd).
3. **IT-SUB-13: Exklusiva och förbehållssatser** (*Le proposizioni eccettuative, limitative ed esclusive*: undantag och begränsningar med *senza che, salvo che, a meno che non, tranne che, fuorché, per quanto*; negerat förbehåll och konjunktiv).
4. **IT-SUB-14: Textens bisatshierarki och periodbyggnad** (*La struttura del periodo e la gerarchia ipotattica*: periodens arkitektur, huvudsatser, samordnade bisatser, underordningsgrader (1:a, 2:a, 3:e graden), parenteser och textrytm).

## Arbetsmoment i Batch 52
1. Berika `content/claims/SUB.json` med 12 atomära claims för `IT-SUB-11..14` med verifierbara källreferenser (Serianni, GGIC, Salvi & Vanelli, Treccani).
2. Berika `content/examples/SUB.json` med 12 autentiska språkexempel med glosor och syntaktisk analys.
3. Berika `content/exercises/SUB.json` med 8 pedagogiska flervalsuppgifter med fullständiga svarsförklaringar och distinkt feedback.
4. Författa de 4 MDX-artiklarna i `content/articles/SUB/` enligt tiopunktskontraktet.
5. Sätta status till `"drafted"` och uppdatera granskningsmetadata i `content/registry/articles.json`.
6. Köra valideringsskriptet `scripts/validate-content.js` (Mål: 292 artiklar, 0 fel, 0 varningar).
7. Uppdatera `planning/STATUS.md` och committa till git.
