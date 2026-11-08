# Om-Italienska — Nästa steg och återupptagningspunkt (NEXT.md)

Detta dokument anger den exakta återupptagningspunkten för nästa session/etapp.

---

## 1. Aktuell etapp: Fas 3 fullbordad! Hela Produktionsvåg 1 (Grundsystemet) är 100 % KLAR!

Samtliga 6 moduler och 76 artiklar i **Produktionsvåg 1** är nu fullständigt författade, granskade och validerade med 0 fel och 0 varningar:
- **Modul MET (Läsanvisning, begrepp och metod):** 10/10 artiklar (`IT-MET-01..10`)
- **Modul FON (Fonetik och prosodi):** 14/14 artiklar (`IT-FON-01..14`)
- **Modul ORT (Ortografi och interpunktion):** 12/12 artiklar (`IT-ORT-01..12`)
- **Modul NOM (Nominalmorfologi: genus, numerus, klasser):** 12/12 artiklar (`IT-NOM-01..12`)
- **Modul ART (Artikelsystemet och referens):** 12/12 artiklar (`IT-ART-01..12`)
- **Modul VRB (Verbmorfologi och fullständiga paradigm):** 16/16 artiklar (`IT-VRB-01..16`)

Tillsammans med de 8 tidigare pilotartiklarna från Fas 2 har vi nu **84 fullständigt färdigställda MDX-artiklar**, **186 claims**, **281 granskade språkexempel**, **154 övningsuppgifter** och **50 vetenskapliga källor**.

---

## 2. Exakt nästa uppgift: Fas 4, Batch 14 (Produktionsvåg 2 påbörjas: Modul ADJ Del 1: IT-ADJ-01 t.o.m. IT-ADJ-06)

I nästa etapp inleds **Produktionsvåg 2 (Syntaktiska kategorier och predikatsstruktur)**.  
Den första modulen är **Modul ADJ (Adjektivmorfologi och syntax: klasser, placering, funktion och komparation)**. Batch 14 omfattar de sex första artiklarna:

1. **`IT-ADJ-01` (Adjektivens böjningsklasser):**
   - *Täckning:* Fyrändelseklassen (*-o, -a, -i, -e*), tvåändelseklassen (*-e, -i*), treändelseklassen (*-a, -i, -e*) samt invariabla adjektiv (färger som *blu, rosa, viola*, sammansättningar som *antifurto*).
2. **`IT-ADJ-02` (Attributiv och predikativ funktion):**
   - *Täckning:* Adjektivets position i nominalfras kontra predikativ ställning med kopula (*essere/sembrare*); sekundär predikation och kongruensvillkor.
3. **`IT-ADJ-03` (Placering före och efter substantivet):**
   - *Täckning:* Restriktiv kontra icke-restriktiv tolkning; efterställt adjektiv som klassificerande/kontrasterande; föranställt adjektiv som beskrivande, stilistiskt eller affektivt; informationsstruktur.
4. **`IT-ADJ-04` (Betydelseskiftande adjektiv):**
   - *Täckning:* Lexikala par med systematisk betydelseskillnad beroende på placering: *un grande uomo* vs *un uomo grande*; *un pover'uomo* vs *un uomo povero*; *un vecchio amico* vs *un amico vecchio*; *certe notizie* vs *notizie certe*.
5. **`IT-ADJ-05` (Bello, buono, grande och santo: allomorfi och apokope):**
   - *Täckning:* Fonologiskt betingade varianter framför substantiv: *bello* som följer bestämd artikel (*bel, bello, begli, bei, bell'*); *buono* som följer obestämd artikel (*buon, buono, buona*); apokope av *grande* (*gran*) och *santo* (*san, sant'*).
6. **`IT-ADJ-06` (Relationella och kvalificerande adjektiv):**
   - *Täckning:* Distinktionen mellan kvalificerande adjektiv (*aggettivi qualificativi*) som är gradbara och kan stå före/efter, och relationella adjektiv (*aggettivi relazionali*, t.ex. *musicale, presidenziale, solare*) som är icke-gradbara och obligatoriskt efterställda.

---

## 3. Handlingsplan för Batch 14
1. Skapa `content/claims/ADJ.json`, `content/examples/ADJ.json` och `content/exercises/ADJ.json` med claims, exempel och övningar för `IT-ADJ-01..06`.
2. Författa de 6 MDX-artiklarna (`IT-ADJ-01.mdx` t.o.m. `IT-ADJ-06.mdx`) med fullständigt tiopunktskontrakt.
3. Uppdatera status till `"drafted"` i `content/registry/articles.json`.
4. Köra valideringssviten `scripts/validate-content.js` och bekräfta 0 fel, 0 varningar (totalt 90 validerade artiklar).
5. Uppdatera `STATUS.md` och `NEXT.md`, samt committa till git.
