# Om-Italienska — Nästa steg och återupptagningspunkt (NEXT.md)

Detta dokument anger den exakta återupptagningspunkten för nästa session/etapp.

---

## 1. Aktuell etapp: Fas 3, Batch 9 avslutad (Hela Modul NOM 100 % fullbordad)

Samtliga 12 artiklar i **Modul NOM (Nominalmorfologi: genus, numerus och lexikal klass)** är nu fullständigt författade och validerade:
- `IT-NOM-01` (Genus och böjningsklasser)
- `IT-NOM-02` (Genus hos personbeteckningar)
- `IT-NOM-03` (Epikoina och genusväxlande substantiv)
- `IT-NOM-04` (Genus och betydelseskillnad)
- `IT-NOM-05` (Regelbunden plural)
- `IT-NOM-06` (Plural på -co, -go, -cia och -gia)
- `IT-NOM-07` (Oregelbunden och dubbel plural — pilot)
- `IT-NOM-08` (Invariabla substantiv och lånord)
- `IT-NOM-09` (Singularia och pluralia tantum)
- `IT-NOM-10` (Räknebarhet och massreferens)
- `IT-NOM-11` (Kollektiver och mängdsubstantiv)
- `IT-NOM-12` (Egennamn och benämningar)

Fyra hela moduler är därmed **100 % klara**: **MET (10/10)**, **FON (14/14)**, **ORT (12/12)** och **NOM (12/12)**.  
Totalt är **57 artiklar** producerade och validerade med **0 fel och 0 varningar**.

---

## 2. Exakt nästa uppgift: Fas 3, Batch 10 (Modul ART: Artikelsystemet, Del 1: IT-ART-01 t.o.m. IT-ART-06)

I nästa etapp påbörjas produktionen av **Modul ART (Artikelsystemet)**. `IT-ART-08` (Possessiv och släktskap) är redan färdigställd sedan pilotfasen. Batch 10 omfattar de sex första artiklarna i modulen:

1. **`IT-ART-01` (Bestämd artikel: former och allomorfikriterier):**
   - *Obligatorisk täckning:* *il, lo, la, i, gli, le*; fonologiska distributionsvillkor (*lo/gli* före *s* + konsonant, *z*, *gn*, *ps*, *pn*, *x*, halvvokaler).
2. **`IT-ART-02` (Obestämd artikel: former och allomorfi):**
   - *Obligatorisk täckning:* *un, uno, una, un'*; apostrofering och distribution; maskulint *un* (apokope) vs feminint *un'* (elision).
3. **`IT-ART-03` (Partitiv artikel: del, dello, della osv.):**
   - *Obligatorisk täckning:* Morfologi (*di* + bestämd artikel); funktion som obestämd pluralis och masskvantifierare; semantisk distribution.
4. **`IT-ART-04` (Generisk referens och bestämd artikel):**
   - *Obligatorisk täckning:* Varför italienskan använder bestämd artikel vid universella påståenden (*Il cane è fedele*, *I gatti amano il caldo*) till skillnad från svenskan.
5. **`IT-ART-05` (Nollartikel och dess grammatiska villkor):**
   - *Obligatorisk täckning:* När artikel utelämnas (predikatsfyllnader, idiomer, uppräkningar, rubriker, fasta fraser).
6. **`IT-ART-06` (Prepositioner sammandragna med artikel: preposizioni articolate):**
   - *Obligatorisk täckning:* Den kompletta sammandragningsmatrisen för *a, di, da, in, su* (samt arkaiska/talspråkliga *con/per*).

---

## 3. Handlingsplan för Batch 10

1. Lägg till claims, exempel och övningar för `IT-ART-01` t.o.m. `IT-ART-06` i `content/claims/ART.json`, `content/examples/ART.json` och `content/exercises/ART.json`.
2. Författa MDX-artiklarna i `content/articles/ART/` enligt tiopunktskontraktet.
3. Uppdatera status till `drafted` i `content/registry/articles.json`.
4. Validera med `export PATH="/usr/local/bin:$PATH" && node scripts/validate-content.js`.
5. Uppdatera `STATUS.md` och `NEXT.md` och committa till git.
