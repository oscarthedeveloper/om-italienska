# Nästa etapp: Batch 44 — Modul SYN Del 1 (IT-SYN-01..04: Satsarkitektur och ordföljd)

## Mål
Inleda **Modul SYN (Satsstruktur och ordföljd)** inom **Produktionsvåg 3** genom att författa och validera de första 4 artiklarna (`IT-SYN-01` t.o.m. `IT-SYN-04`). Därmed når projektet **257 validerade artiklar (64,9 %)**.

## Omfattning i Batch 44
1. **IT-SYN-01: Den enkla satsens arkitektur** (Subjekt, predikat, objekt och adverbial; konstituens, dependens och syntaktiska trädstrukturer i italienskan).
2. **IT-SYN-02: Neutral ordföljd och variation** (SVO som omarkerad grundordföljd; pragmatiskt motiverade avvikelser som VSO, VOS och OVS med prosodiska markörer).
3. **IT-SYN-03: Preverbalt och postverbalt subjekt** (Verbklassens inverkan: inackusativa verb fordrar ofta postverbalt subjekt *è arrivato il treno*; fokus, presentationella strukturer och definithetseffekter).
4. **IT-SYN-04: Objektens ordning** (Placering av direkt ackusativobjekt och indirekt dativobjekt; fulla nominalfraser vs. klitiker, principen om växande led / tunga led *legge del peso*).

## Arbetsmoment i Batch 44
1. Berika `content/claims/SYN.json` med 12 atomära claims för `IT-SYN-01..04` med verifierbara källreferenser (Salvi & Vanelli, Serianni, GGIC, Benincà, Cinque).
2. Berika `content/examples/SYN.json` med 12 autentiska språkexempel med glosor och syntaktisk analys.
3. Berika `content/exercises/SYN.json` med 8 pedagogiska flervalsuppgifter med fullständiga svarsförklaringar och distinkt feedback.
4. Författa de 4 MDX-artiklarna i `content/articles/SYN/` enligt tiopunktskontraktet.
5. Sätta status till `"drafted"` och uppdatera granskningsmetadata i `content/registry/articles.json`.
6. Köra valideringsskriptet `scripts/validate-content.js` (Mål: 257 artiklar, 0 fel, 0 varningar).
7. Uppdatera `planning/STATUS.md` och committa till git.
