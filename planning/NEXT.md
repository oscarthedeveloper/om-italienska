# Nästa etapp: Batch 53 — Modul REL Del 1 (IT-REL-01..05: Restriktiva/appositiva satser, che, cui, il quale och possessiv relativ)

## Mål
Inleda **Modul REL (Relativsatser och relativpronomen)** inom **Produktionsvåg 3** genom att författa och validera de första 5 artiklarna (`IT-REL-01` t.o.m. `IT-REL-05`). Därmed når modulen 5 av 10 artiklar, och projektet når **297 validerade artiklar (75,0 % — exakt tre fjärdedelar av hela referensgrammatiken!)**.

## Omfattning i Batch 53
1. **IT-REL-01: Restriktiva och appositiva relativsatser** (*Frasi relative restrittive ed esplicative/appositive*: distinktion, intonation, interpunktion och syntaktisk funktion).
2. **IT-REL-02: Che som relativ** (*Il relativo che*: subjekts- och direktobjektsfunktion, invariable egenskaper, talspråkligt relativt *che*).
3. **IT-REL-03: Cui med och utan preposition** (*Il relativo cui*: indirekt komplement med prepositioner, dativfunktion utan preposition *a cui / cui*).
4. **IT-REL-04: Il quale-paradigmet** (*Il relativo il quale/la quale/i quali/le quali*: morfologisk kongruens, disambiguering vid dubbla korrelat och register).
5. **IT-REL-05: Possessiv relativ med cui** (*Il relativo possessivo con articolo + cui*: *il cui, la cui, i cui, le cui*; ordföljd och kongruens med det ägda substantivet).

## Arbetsmoment i Batch 53
1. Berika `content/claims/REL.json` med 15 atomära claims för `IT-REL-01..05` med verifierbara källreferenser (Serianni, GGIC, Salvi & Vanelli, Cinque).
2. Berika `content/examples/REL.json` med 15 autentiska språkexempel med glosor och syntaktisk analys.
3. Berika `content/exercises/REL.json` med 10 pedagogiska flervalsuppgifter med fullständiga svarsförklaringar och distinkt feedback.
4. Författa de 5 MDX-artiklarna i `content/articles/REL/` enligt tiopunktskontraktet.
5. Sätta status till `"drafted"` och uppdatera granskningsmetadata i `content/registry/articles.json`.
6. Köra valideringsskriptet `scripts/validate-content.js` (Mål: 297 artiklar, 0 fel, 0 varningar).
7. Uppdatera `planning/STATUS.md` och committa till git.
