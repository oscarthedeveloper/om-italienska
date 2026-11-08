# Nästa etapp: Batch 46 — Modul SYN Del 3 (IT-SYN-10..13: Fokus, klyvning, långväga beroenden och samordning)

## Mål
Fortsätta produktionen av **Modul SYN (Satsstruktur och ordföljd)** inom **Produktionsvåg 3** genom att författa och validera nästa 4 artiklar (`IT-SYN-10` t.o.m. `IT-SYN-13`). Därmed når modulen 13 av 16 artiklar, och projektet når **265 validerade artiklar (66,9 %)**.

## Omfattning i Batch 46
1. **IT-SYN-10: Fokusfrontning och kontrast** (*Anteposizione focale*: prosodiska fokalaccenter, förbud mot klitika, presupposition och pragmatiska kontextvillkor).
2. **IT-SYN-11: Utbrytning och pseudoutbrytning** (*Frasi scisse e pseudoscisse*: *è X che*, *quello che*, tidsutbrytningar och syntaktiska restriktioner).
3. **IT-SYN-12: Långväga beroenden** (Fråge- och relativberoenden över satsgränser, cyklisk förflyttning genom Spec-CP och ö-begränsningar *isole sintattiche*).
4. **IT-SYN-13: Samordning** (Samordning av fraser och satser med *e, o, ma, né*; delade led, syntaktisk asymmetri och kongruensmönster vid samordnade subjekt).

## Arbetsmoment i Batch 46
1. Berika `content/claims/SYN.json` med 12 atomära claims för `IT-SYN-10..13` med verifierbara källreferenser (Salvi & Vanelli, Serianni, GGIC, Benincà, Cinque).
2. Berika `content/examples/SYN.json` med 12 autentiska språkexempel med glosor och syntaktisk analys.
3. Berika `content/exercises/SYN.json` med 8 pedagogiska flervalsuppgifter med fullständiga svarsförklaringar och distinkt feedback.
4. Författa de 4 MDX-artiklarna i `content/articles/SYN/` enligt tiopunktskontraktet.
5. Sätta status till `"drafted"` och uppdatera granskningsmetadata i `content/registry/articles.json`.
6. Köra valideringsskriptet `scripts/validate-content.js` (Mål: 265 artiklar, 0 fel, 0 varningar).
7. Uppdatera `planning/STATUS.md` och committa till git.
