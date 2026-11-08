# Om-Italienska — Nästa steg och återupptagningspunkt (NEXT.md)

Detta dokument anger den exakta återupptagningspunkten för nästa session/etapp.

---

## 1. Aktuell etapp: Fas 4, Batch 22 avslutad (Hela Modul NUM 100 % klar: IT-NUM-01 t.o.m. IT-NUM-08!)

Samtliga 8 artiklar i **Modul NUM (Räkneord och numeriska konstruktioner)** är nu fullständigt författade och validerade:
- `IT-NUM-01` (Grundtal och sammansättningar: invariabilitet utom uno/una och milione/milioni; apokope ventuno, ventotto; obligatorisk akut accent på -tré)
- `IT-NUM-02` (Ordningstal: supletiva former 1–10 primo..decimo; suffixet -esimo från 11; adjektivböjning och romerska siffror)
- `IT-NUM-03` (Bråk, procent och decimaler: bråkstruktur un terzo/due quarti; metà vs mezzo; virgola; procentangivelser och verbkongruens)
- `IT-NUM-04` (Klockslag och tidsangivelser: Che ora è / Che ore sono; è l'una vs sono le due; halvor e mezza = halv nästa timme; adverbial med alle)
- `IT-NUM-05` (Datum och årtal: maskulint grundtal il due maggio, men obligatoriskt il primo maggio för dag 1; årtal med nel; sekel som il Trecento)
- `IT-NUM-06` (Mått, vikt och valuta: direkt tal + mått chili di pane; valutan euro invariabel i standard; centesimi böjs; etto)
- `IT-NUM-07` (Multiplikativa och kollektiva räkneord: doppio, triplo; plural på -a paio/paia, centinaio/centinaia, migliaio/migliaia; di-konstruktion)
- `IT-NUM-08` (Talens nominala syntax: kanonisk plats efter artikel/possessiv; substantivering il sette; partitivreduktion med ne och obligatorisk participkongruens)

Elva hela moduler är därmed **100 % klara**: **MET (10/10)**, **FON (14/14)**, **ORT (12/12)**, **NOM (12/12)**, **ART (12/12)**, **VRB (16/16)**, **ADJ (12/12)**, **DET (12/12)**, **PRO (12/12)**, **CLI (16/16)** och **NUM (8/8)**.  
Totalt är **142 artiklar** (**35,9 %** av hela referensgrammatiken) producerade och validerade med **0 fel och 0 varningar**.  
Databasen innehåller **360 claims**, **455 språkexempel**, **270 övningar** och **60 källor**.

---

## 2. Exakt nästa uppgift: Fas 4, Batch 23 (Modul AUX Del 1: IT-AUX-01 t.o.m. IT-AUX-06)

Modul AUX (Hjälpverb och perifraser) omfattar 12 artiklar. En artikel är redan klar sedan tidigare (`IT-AUX-08`: *Particip med objektklitiker*).  
I Batch 23 produceras de 6 första artiklarna:

1. **`IT-AUX-01` (Essere eller avere: principerna):**
   - *Täckning:* Grundregeln för val av hjälpverb i sammansatta tempus; transitiva verb (avere); intransitiva verb (delning); reflexiva verb (essere).
2. **`IT-AUX-02` (Inackusativa och inergativa verb):**
   - *Täckning:* Den inackusativa hypotesen (Burzio/Perlmutter); inackusativa verb tar *essere* (subjektet har objektsegenskaper; ne-extraktion); inergativa verb tar *avere* (aktiv handling).
3. **`IT-AUX-03` (Växlande hjälpverb):**
   - *Täckning:* Verb med dubbla hjälpverb beroende på transitivitet och aspekt (*salire, scendere, correre, passare, cambiare*); betydelseskillnader.
4. **`IT-AUX-04` (Modalverbens hjälpverb):**
   - *Täckning:* Hjälpverbsval vid *potere, dovere, volere* + infinitiv (*ha potuto mangiare* vs *è potuto andare*); klitisk klättring och hjälpverbsattraktion.
5. **`IT-AUX-05` (Reflexiva och pronominala hjälpverb):**
   - *Täckning:* Direkta, indirekta, reciproka och intrinsiska reflexiva verb; obligatoriskt *essere*; participkongruens med subjekt eller inkorporerat objekt.
6. **`IT-AUX-06` (Particip med essere):**
   - *Täckning:* Den obligatoriska kongruensregeln för perfektparticip i sammansatta tempus med *essere* (genus och numerus med subjektet).

---

## 3. Handlingsplan för Batch 23
1. Bygg claims, examples och exercises för IT-AUX-01 t.o.m. IT-AUX-06 i `content/claims/AUX.json`, `content/examples/AUX.json` och `content/exercises/AUX.json`.
2. Författa MDX-filerna för `IT-AUX-01.mdx` t.o.m. `IT-AUX-06.mdx` enligt tiopunktskontraktet.
3. Uppdatera status till `drafted` och intern review i `content/registry/articles.json`.
4. Kör validering (`node scripts/validate-content.js`) — målsättning: 148 artiklar, 0 fel, 0 varningar.
5. Uppdatera `STATUS.md` och `NEXT.md`, samt committa till git.
