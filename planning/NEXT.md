# Om-Italienska — Nästa steg och återupptagningspunkt (NEXT.md)

Detta dokument anger den exakta återupptagningspunkten för nästa session/etapp.

---

## 1. Aktuell etapp: Fas 4, Batch 31 avslutad (Modul PRE Del 1: IT-PRE-01 t.o.m. IT-PRE-07 klara!)

Sju artiklar om prepositioner och rumsrelationer i **Modul PRE (Prepositioner och prepositionsfraser)** är nu fullständigt författade, granskade och validerade:
- `IT-PRE-01` (Prepositionssystemets struktur: enkla, artikulerade och komplexa former; argument vs. fria adverbial)
- `IT-PRE-02` (Di: possession, specifikation, material, ursprung, komparativ och partitiv artikel)
- `IT-PRE-03` (A: mål, plats vid städer och öar, dativ/mottagare, tid, sätt, pris och d eufonica)
- `IT-PRE-04` (Da: spatial och temporal utgångspunkt, besök hos personer, passivagent, funktion och modal infinitiv)
- `IT-PRE-05` (In: geografiska enheter som länder och regioner, transportmedel, inneslutning och telisk tid)
- `IT-PRE-06` (Con, su, per, tra och fra: instrument, sällskap, yta, ämne, ändamål, intervall samt eufoniska val)
- `IT-PRE-07` (Rumsrelationer och rörelse: stato in luogo, moto a/da/per luogo, deiktiska kontraster och topologi)

**Milstolpe i projektet:**
- Totalt **194 artiklar** av 396 (**49,0 %** av hela referensgrammatiken — nästan halvvägs!) är nu producerade och validerade med **0 fel och 0 varningar**.
- **14 av 31 moduler är 100 % klara:** MET, FON, ORT, NOM, ART, VRB, ADJ, DET, PRO, CLI, NUM, AUX, TAM, VAL.
- Databasen omfattar **516 claims**, **611 språkexempel**, **374 övningar** och **68 källor**.

---

## 2. Exakt nästa uppgift: Fas 4, Batch 32 (Modul PRE Del 2: IT-PRE-08 t.o.m. IT-PRE-14 — Slutför hela Modul PRE 14/14!)

I Batch 32 slutförs Modul PRE med dess återstående 7 artiklar:
1. **`IT-PRE-08` (Tidsrelationer):**
   - *Täckning:* Prepositioner i tidsuttryck (*a, in, da, per, tra/fra, fa, durante, entro*); aktionsart, varaktighet och punktualitet.
2. **`IT-PRE-09` (Komplexa prepositioner):**
   - *Täckning:* Prepositionella uttryck (*locuzioni preposizionali*: *a causa di, in base a, per mezzo di, a favore di, nei confronti di*); syntaktisk struktur och semantisk precision.
3. **`IT-PRE-10` (Preposition plus pronomen):**
   - *Täckning:* Oblika betonade pronomenformer (*forme toniche*); *su di me*, *con me/meco*, *senza di lui*; pronominal reduktion.
4. **`IT-PRE-11` (Prepositionens utelämning och upprepning):**
   - *Täckning:* När prepositioner upprepas vid samordning (*a Pietro e a Maria* vs. *a Pietro e Maria*); ellips och asyndes.
5. **`IT-PRE-12` (Rektion hos substantiv och adjektiv):**
   - *Täckning:* Komplementering till substantiv (*la fiducia in, il bisogno di*) och adjektiv (*contento di, bravo a, pieno di, grato a*).
6. **`IT-PRE-13` (Prepositionsfrasens interna syntax):**
   - *Täckning:* Specifikatorer (*proprio davanti a, subito dopo*), modifikatorer, extraktion och topikalisering av PP.
7. **`IT-PRE-14` (Svenska prepositionsfällor):**
   - *Täckning:* Systematisk kontrastiv analys av typiska interferensfel för svenskspråkiga inlärare (*tänka på, tro på, vänta på, åka till, gift med*).

---

## 3. Handlingsplan för Batch 32
1. Berika `content/claims/PRE.json`, `content/examples/PRE.json` och `content/exercises/PRE.json` för `IT-PRE-08` t.o.m. `IT-PRE-14`.
2. Författa de 7 MDX-filerna enligt det strikta tiopunktskontraktet.
3. Uppdatera status till `drafted` och intern review i `content/registry/articles.json`.
4. Kör validering (`node scripts/validate-content.js`) — målsättning: 201 artiklar (passerar 50 %-vallen!), 0 fel, 0 varningar.
5. Uppdatera `STATUS.md` och `NEXT.md`, samt committa till git.
