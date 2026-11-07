# Om-Italienska — Nästa steg och återupptagningspunkt (NEXT.md)

Detta dokument anger den exakta återupptagningspunkten för nästa session/etapp.

---

## 1. Aktuell etapp: Fas 3, Batch 11 avslutad (Hela Modul ART 100 % fullbordad)

Samtliga 12 artiklar i **Modul ART (Artikelsystemet och referens)** är nu fullständigt författade och validerade:
- `IT-ART-01` (Bestämd artikel: hela paradigmet)
- `IT-ART-02` (Obestämd artikel)
- `IT-ART-03` (Preposition och artikel)
- `IT-ART-04` (Partitiv artikel)
- `IT-ART-05` (Nollartikel)
- `IT-ART-06` (Definithet och specificitet)
- `IT-ART-07` (Generisk referens)
- `IT-ART-08` (Possessiv och släktskapsord — pilot)
- `IT-ART-09` (Artikel vid namn och geografi)
- `IT-ART-10` (Tid, kroppsdelar och vardagskonstruktioner)
- `IT-ART-11` (Artikelns skopus och återupptagning)
- `IT-ART-12` (Svensk bestämdhet jämförd med italiensk)

Fem hela moduler är därmed **100 % klara**: **MET (10/10)**, **FON (14/14)**, **ORT (12/12)**, **NOM (12/12)** och **ART (12/12)**.  
Totalt är **68 artiklar** producerade och validerade med **0 fel och 0 varningar**.

---

## 2. Exakt nästa uppgift: Fas 3, Batch 12 (Modul VRB: Verbsystemets kärna, Del 1: IT-VRB-01 t.o.m. IT-VRB-07)

I nästa etapp påbörjas den sista modulen i Produktionsvåg 1: **Modul VRB (Verbsystemets kärna: böjningsklasser, finita/infinita former och regelbunden morfologi)**. Denna modul omfattar 14 artiklar. Batch 12 täcker de sju första artiklarna:

1. **`IT-VRB-01` (De tre regelbundna konjugationerna: -are, -ere, -ire):**
   - *Obligatorisk täckning:* Temavokaler (*a*, *e*, *i*), personändelser i presens indikativ, stammorfologi.
2. **`IT-VRB-02` (Verben på -ire med infixet -isc-):**
   - *Obligatorisk täckning:* Inkoativa verb (*finire*, *capire*, *preferire* vs *dormire*, *partire*); betoningsmönster i presens indikativ och konjunktiv.
3. **`IT-VRB-03` (Ortografiska anpassningar vid verbstamsändelser: -care, -gare, -ciare, -giare):**
   - *Obligatorisk täckning:* Bevarande av velar (*pagare* $\rightarrow$ *paghi*) och bortfall av överflödigt *i* (*mangiare* $\rightarrow$ *mangi*).
4. **`IT-VRB-04` (Verben essere och avere: fullständigt paradigm och funktion):**
   - *Obligatorisk täckning:* Suppletiv morfologi, rötter från latin (*esse*, *sedere*, *habere*), autonom användning som huvudverb.
5. **`IT-VRB-05` (Passato prossimo med regelbundna particip):**
   - *Obligatorisk täckning:* Bildning av perfekt particip på *-ato*, *-uto*, *-ito*; val av hjälpverb med transitiva och intransitiva verb.
6. **`IT-VRB-06` (Imperfetto: bildning och morfologi):**
   - *Obligatorisk täckning:* De karaktäristiska v-ändelserna (*-avo*, *-evo*, *-ivo*); regelbundenhet kontra de historiska oregelbundna (*ero*, *facevo*, *dicevo*, *bevevo*).
7. **`IT-VRB-07` (Futuro semplice: bildning och stamförändringar):**
   - *Obligatorisk täckning:* Framtida ändelser (*-rò, -rai, -rà...*); synkope (*andare* $\rightarrow$ *andrò*, *dovere* $\rightarrow$ *dovrò*); assimilerade dubbelkonsonanter (*venire* $\rightarrow$ *verrò*, *volere* $\rightarrow$ *vorrò*).

---

## 3. Handlingsplan för Batch 12

1. Skapa claims, exempel och övningar för `IT-VRB-01` t.o.m. `IT-VRB-07` i `content/claims/VRB.json`, `content/examples/VRB.json` och `content/exercises/VRB.json`.
2. Författa MDX-artiklarna i `content/articles/VRB/` enligt det strikta tiopunktskontraktet.
3. Uppdatera status till `drafted` i `content/registry/articles.json`.
4. Kör valideringssviten `export PATH="/usr/local/bin:$PATH" && node scripts/validate-content.js`.
5. Uppdatera `STATUS.md` och `NEXT.md` och committa till git.
