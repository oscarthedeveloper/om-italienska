# Nästa etapp: Batch 45 — Modul SYN Del 2 (IT-SYN-05, 06, 08, 09: Nullsubjekt, existens och dislokation)

## Mål
Fortsätta produktionen av **Modul SYN (Satsstruktur och ordföljd)** inom **Produktionsvåg 3** genom att författa och validera nästa 4 artiklar (`IT-SYN-05`, `IT-SYN-06`, `IT-SYN-08`, `IT-SYN-09`). Tillsammans med pilotartikeln `IT-SYN-07` når modulen därmed 9 av 16 artiklar, och projektet når **261 validerade artiklar (65,9 %)**!

## Omfattning i Batch 45
1. **IT-SYN-05: Nullsubjekt och expletiv** (Pro-drop-parametern, tolkning av outtalat subjekt *pro*, väderverb och opersonliga strukturer; skarp kontrast mot svenskans formella subjekt *det*).
2. **IT-SYN-06: Presentativa och existentiella satser** (Konstruktioner med *c'è / ci sono*, verbet *esserci*, deiktiskt *ecco*, samt definithetseffekten och samspel med referens).
3. **IT-SYN-08: Högerdislokation** (*Dislocazione a destra*: klitisk återupptagning i huvudsatsen med efterställt tema som eftertanke, intonationsmönster och skriftspråksnorm).
4. **IT-SYN-09: Hängande tema** (*Tema sospeso / anacoluto*: fristående nominalt tema i nominativ utan preposition, syntaktisk skillnad mot vänsterdislokation och stilistisk distribution).

## Arbetsmoment i Batch 45
1. Berika `content/claims/SYN.json` med 12 atomära claims för `IT-SYN-05, 06, 08, 09` med verifierbara källreferenser (Salvi & Vanelli, Serianni, GGIC, Benincà, Cinque).
2. Berika `content/examples/SYN.json` med 12 autentiska språkexempel med glosor och syntaktisk analys.
3. Berika `content/exercises/SYN.json` med 8 pedagogiska flervalsuppgifter med fullständiga svarsförklaringar och distinkt feedback.
4. Författa de 4 MDX-artiklarna i `content/articles/SYN/` enligt tiopunktskontraktet.
5. Sätta status till `"drafted"` och uppdatera granskningsmetadata i `content/registry/articles.json`.
6. Köra valideringsskriptet `scripts/validate-content.js` (Mål: 261 artiklar, 0 fel, 0 varningar).
7. Uppdatera `planning/STATUS.md` och committa till git.
