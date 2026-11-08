# Om-Italienska — Nästa steg och återupptagningspunkt (NEXT.md)

Detta dokument anger den exakta återupptagningspunkten för nästa session/etapp.

---

## 1. Aktuell etapp: Fas 4, Batch 30 avslutad (Modul VAL 100 % KLAR: IT-VAL-01 t.o.m. IT-VAL-18!)

Samtliga 18 artiklar i **Modul VAL (Valens, transitivitet och argumentstruktur)** är nu fullständigt författade, granskade och validerade:
- `IT-VAL-01` (Argumentstruktur och semantiska roller)
- `IT-VAL-02` (Transitiva och intransitiva användningar)
- `IT-VAL-03` (Ditransitivitet och dativ)
- `IT-VAL-04` (Verbrektion med a och di)
- `IT-VAL-05` (Verbrektion med övriga prepositioner)
- `IT-VAL-06` (Rektionsväxling och betydelse)
- `IT-VAL-07` (Piacere och psykologiska verb)
- `IT-VAL-08` (Essere, stare och andra kopulor)
- `IT-VAL-09` (Predikativ och småsatser)
- `IT-VAL-10` (Kausativ med fare — pilot)
- `IT-VAL-11` (Lasciare och tillåtelsekonstruktioner)
- `IT-VAL-12` (Perceptionsverb)
- `IT-VAL-13` (Subjektskontroll och objektskontroll)
- `IT-VAL-14` (Höjning och opersonliga predikat)
- `IT-VAL-15` (Verbperifraser och restrukturering)
- `IT-VAL-16` (Funktionsverb och kollokationer)
- `IT-VAL-17` (Rörelse, placering och förändring)
- `IT-VAL-18` (Valenslexikonets metod)

**Milstolpe i projektet:**
- Totalt **187 artiklar** av 396 (**47,2 %** av hela referensgrammatiken) är nu producerade och validerade med **0 fel och 0 varningar**.
- **14 av 31 moduler är nu 100 % klara:** MET, FON, ORT, NOM, ART, VRB, ADJ, DET, PRO, CLI, NUM, AUX, TAM, VAL.
- Databasen omfattar **495 claims**, **590 språkexempel**, **360 övningar** och **67 källor**.

---

## 2. Exakt nästa uppgift: Fas 4, Batch 31 (Modul PRE Del 1: IT-PRE-01 t.o.m. IT-PRE-07 — Prepositionssystemets grunder och enkla prepositioner)

I Batch 31 påbörjas **Modul PRE (Prepositioner och prepositionsfraser)**, bestående av totalt 14 artiklar. Modulen delas upp i två etapper om 7 artiklar vardera:

### Batch 31: De 7 första artiklarna i Modul PRE (`IT-PRE-01..07`)
1. **`IT-PRE-01` (Prepositionssystemets struktur):**
   - *Täckning:* Enkla prepositioner (*di, a, da, in, con, su, per, tra, fra*); artikulerade prepositioner (*preposizioni articolate*); syntaktiska funktioner (styrning, semantiska roller, frasstruktur).
2. **`IT-PRE-02` (Di):**
   - *Täckning:* Genitiv/specifikation, material/innehåll, orsak, jämförelseobjekt, tidsavgränsning och verbal rektion.
3. **`IT-PRE-03` (A):**
   - *Täckning:* Riktning och destination (städer, öar), recipient/dativ, tidpunkt, sätt och verbal rektion.
4. **`IT-PRE-04` (Da):**
   - *Täckning:* Ursprung/källa, agent vid passiv, varaktighet i dåtid fram till nu (*da tre anni*), besök hos person (*da Marco, dal medico*), ändamål/karaktär (*occhiali da sole*).
5. **`IT-PRE-05` (In):**
   - *Täckning:* Befintlighet och riktning till regioner, länder, gator, fortskaffningsmedel och butiker/rum (*in treno, in camera, in farmacia*), tidsrymd (*in un'ora*).
6. **`IT-PRE-06` (Con, su, per, tra och fra):**
   - *Täckning:* *Con* (instrument, ackompanjemang), *su* (yta, ämne, tillit), *per* (mål, orsak, sträcka, tidslängd), *tra/fra* (intervall, val, framtid).
7. **`IT-PRE-07` (Rumsrelationer och rörelse):**
   - *Täckning:* Lokativa kontraster mellan *a* och *in*; *moto a luogo* vs. *stato in luogo*; *moto da luogo* och *moto per luogo*.

---

## 3. Handlingsplan för Batch 31
1. Skapa claims, examples och exercises för `IT-PRE-01` t.o.m. `IT-PRE-07` i `content/claims/PRE.json`, `content/examples/PRE.json` och `content/exercises/PRE.json`.
2. Författa de 7 MDX-filerna enligt det strikta tiopunktskontraktet.
3. Uppdatera status till `drafted` och intern review i `content/registry/articles.json`.
4. Kör validering (`node scripts/validate-content.js`) — målsättning: 194 artiklar, 0 fel, 0 varningar.
5. Uppdatera `STATUS.md` och `NEXT.md`, samt committa till git.
