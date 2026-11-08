# Om-Italienska — Nästa steg och återupptagningspunkt (NEXT.md)

Detta dokument anger den exakta återupptagningspunkten för nästa session/etapp.

---

## 1. Aktuell etapp: Fas 4, Batch 32 avslutad (Modul PRE 100 % KLAR: IT-PRE-01 t.o.m. IT-PRE-14 — Halvvägsmilstolpen passerad!)

Samtliga 14 artiklar i **Modul PRE (Prepositioner och prepositionsfraser)** är nu fullständigt författade, granskade och validerade:
- `IT-PRE-01` (Prepositionssystemets struktur)
- `IT-PRE-02` (Di)
- `IT-PRE-03` (A)
- `IT-PRE-04` (Da)
- `IT-PRE-05` (In)
- `IT-PRE-06` (Con, su, per, tra och fra)
- `IT-PRE-07` (Rumsrelationer och rörelse)
- `IT-PRE-08` (Tidsrelationer)
- `IT-PRE-09` (Komplexa prepositioner)
- `IT-PRE-10` (Preposition plus pronomen)
- `IT-PRE-11` (Prepositionens utelämning och upprepning)
- `IT-PRE-12` (Rektion hos substantiv och adjektiv)
- `IT-PRE-13` (Prepositionsfrasens interna syntax)
- `IT-PRE-14` (Svenska prepositionsfällor)

**Historisk milstolpe i projektet:**
- Totalt **201 artiklar** av 396 (**50,8 %** av hela referensgrammatiken — mer än hälften av verket är nu klart!).
- **15 av 31 moduler är 100 % klara:** MET, FON, ORT, NOM, ART, VRB, ADJ, DET, PRO, CLI, NUM, AUX, TAM, VAL, PRE.
- Databasen omfattar **537 claims**, **632 språkexempel**, **388 övningar** och **68 källor**, med **0 fel och 0 varningar** i validatorn.

---

## 2. Exakt nästa uppgift: Fas 4, Batch 33 (Modul ADV Del 1: IT-ADV-01 t.o.m. IT-ADV-06 — Adverbklassificering, bildning, placering och tids-/rumsadverb)

Nu återstår endast en enda modul i hela **Produktionsvåg 2**: **Modul ADV (Adverb och adverbial)**, bestående av totalt 12 artiklar. Modulen genomförs i två etapper om 6 artiklar vardera:

### Batch 33: De 6 första artiklarna i Modul ADV (`IT-ADV-01..06`)
1. **`IT-ADV-01` (Adverbens klasser):**
   - *Täckning:* Semantisk och formell indelning: sätt, tid, plats, grad, affirmation/negation; egentliga adverb vs. härledda adverb; modiferande funktion till verb, adjektiv och andra adverb.
2. **`IT-ADV-02` (Adverb på -mente):**
   - *Täckning:* Den produktiva morfologiska bildningen på *-mente* från feminina adjektiv; assimilationer och trunkeringar (*fedelmente, regolarmente*); restriktioner.
3. **`IT-ADV-03` (Adverbiella adjektiv):**
   - *Täckning:* Oböjda adjektiv använda med adverbial funktion (*parlare chiaro, correre forte, costare caro*); lexikalisering och registerkontraster mot *-mente*.
4. **`IT-ADV-04` (Adverbets placering):**
   - *Täckning:* Ordföljd i satsen: verbkomplex (*sammansatta tempus: già, mai, sempre, più* placerade mellan hjälpverb och particip); adverbial position i meningens periferi.
5. **`IT-ADV-05` (Tidsadverb):**
   - *Täckning:* Deiktiska tidsadverb (*ora, adesso, ieri, oggi, domani*); aspektuella tidsadverb (*ancora, già, non più, appena*); frekvensadverb (*spesso, raramente, mai*).
6. **`IT-ADV-06` (Plats och riktning):**
   - *Täckning:* Deiktiska rumsadverb (*qui/qua, lì/là*); orienteringsadverb (*su, giù, sopra, sotto, davanti, dietro, dentro, fuori*); relationen till lokativa klitikan *ci*.

---

## 3. Handlingsplan för Batch 33
1. Skapa claims, examples och exercises för `IT-ADV-01` t.o.m. `IT-ADV-06` i `content/claims/ADV.json`, `content/examples/ADV.json` och `content/exercises/ADV.json`.
2. Författa de 6 MDX-filerna enligt tiopunktskontraktet.
3. Uppdatera status till `drafted` och intern review i `content/registry/articles.json`.
4. Kör validering (`node scripts/validate-content.js`) — målsättning: 207 artiklar, 0 fel, 0 varningar.
5. Uppdatera `STATUS.md` och `NEXT.md`, samt committa till git.
