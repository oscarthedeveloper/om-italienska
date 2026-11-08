# Om-Italienska — Nästa steg och återupptagningspunkt (NEXT.md)

Detta dokument anger den exakta återupptagningspunkten för nästa session/etapp.

---

## 1. Aktuell etapp: Fas 4, Batch 15 avslutad (Hela Modul ADJ 100 % klar: IT-ADJ-01 t.o.m. IT-ADJ-12)

Samtliga 12 artiklar i **Modul ADJ (Adjektivmorfologi och syntax)** är nu fullständigt författade och validerade:
- `IT-ADJ-01` (Adjektivens böjningsklasser: fyrändelse-, tvåändelse-, treändelse- och invariabla klassen, pluralregler för -co/-go)
- `IT-ADJ-02` (Attributiv och predikativ funktion: kopulativa verb, sekundär predikation, samordningskongruens)
- `IT-ADJ-03` (Placering före och efter substantivet: restriktiv kontra deskriptiv position, objektivitet/subjektivitet, tema/rema)
- `IT-ADJ-04` (Betydelseskiftande adjektiv: grande, povero, vecchio, nuovo, certo, diverso – figurativ kontra bokstavlig tolkning)
- `IT-ADJ-05` (Bello, buono, grande och santo: allomorfi analogt med bestämd/obestämd artikel, apokope och elision)
- `IT-ADJ-06` (Relationella och kvalificerande adjektiv: syntaktiska restriktioner, icke-gradbarhet, metaforisk omtolkning)
- `IT-ADJ-07` (Komparativ: maggioranza, minoranza, uguaglianza, samt den exakta regeln för valet mellan di och che)
- `IT-ADJ-08` (Superlativ: relativ och absolut superlativ, -issimo, velarbevarande h, latinska -errimo och prefix som stra-/arci-)
- `IT-ADJ-09` (Oregelbunden och analytisk gradböjning: organisk migliore/ottimo, maggiore/minore för ålder kontra plus grande för fysik)
- `IT-ADJ-10` (Adjektivets komplement: syntaktisk valens, rektion med di, a, per, in, samt infinitiv kontra konjunktivbisats)
- `IT-ADJ-11` (Samordning och adjektivordning: skopushierarki, kommatecken, konjunktionen e och sandwich-strukturer)
- `IT-ADJ-12` (Substantivering och nominal ellips: personell substantivering, abstrakt neutralt il + adjektiv, samt anaforisk kongruens)

Sju hela moduler är därmed **100 % klara**: **MET (10/10)**, **FON (14/14)**, **ORT (12/12)**, **NOM (12/12)**, **ART (12/12)**, **VRB (16/16)** och **ADJ (12/12)**.  
Totalt är **96 artiklar** producerade och validerade med **0 fel och 0 varningar**.  
Databasen innehåller **222 claims**, **317 språkexempel**, **178 övningar** och **53 källor**.

---

## 2. Exakt nästa uppgift: Fas 4, Batch 16 (Modul DET Del 1: IT-DET-01 t.o.m. IT-DET-06)

I nästa etapp påbörjas **Modul DET (Determinativ och kvantifikatorer: possessiver, demonstrativer, indefiniter och kvantorord)**. Denna modul omfattar 12 artiklar. Batch 16 täcker de sex första artiklarna:

1. **`IT-DET-01` (Possessivernas former):**
   - *Täckning:* Person, numerus, genus (*mio, tuo, suo, nostro, vostro, loro*); det invariabla *loro*; vad kongruensen syftar på (ägda föremålet, inte ägaren).
2. **`IT-DET-02` (Possessivernas syntax):**
   - *Täckning:* Obligatorisk artikel (*il mio libro*); undantag för släktskapsord i singularis (*mio padre*, men *il mio caro padre*, *la mia sorellina*, *i miei fratelli*); efterställd position (*casa mia*, *mamma mia!*); predikativ användning (*questo libro è mio*).
3. **`IT-DET-03` (Proprio och altrui):**
   - *Täckning:* Reflexivt possessiv *proprio* och dess obligatoriska användning vid opersonliga satser (*bisogna fare il proprio dovere*); det invariabla possessivet *altrui* (andras/någons).
4. **`IT-DET-04` (Demonstrativer):**
   - *Täckning:* *Questo* (närhet till talaren) kontra *quello* (avstånd från talare och lyssnare); allomorfa former av *quello* framför substantiv (*quel, quello, quell', quei, quegli, quelle*); pronominell användning (*questi, quegli* i litterär stil); det toskanska/regionala *codesto* (närhet till lyssnaren).
5. **`IT-DET-05` (Tale, stesso och medesimo):**
   - *Täckning:* Identitet (*lo stesso giorno*), likhet (*un tale uomo*), anaforisk återupptagning och förstärkande emfas (*lui stesso*); placering och betydelseskiftningar.
6. **`IT-DET-06` (Ogni, ciascuno och tutti):**
   - *Täckning:* Universell och distributiv kvantifiering; invariabla *ogni* (alltid singular utan artikel); *ciascuno* (singular, allomorfi som *uno*); *tutti* (plural med obligatorisk artikel: *tutti i giorni*); räckvidd och skopus.

---

## 3. Handlingsplan för Batch 16
1. Skapa `content/claims/DET.json`, `content/examples/DET.json` och `content/exercises/DET.json` med claims, exempel och övningar för `IT-DET-01..06`.
2. Författa de 6 MDX-artiklarna (`IT-DET-01.mdx` t.o.m. `IT-DET-06.mdx`) med fullständigt tiopunktskontrakt.
3. Uppdatera status till `"drafted"` i `content/registry/articles.json`.
4. Kör valideringssviten `scripts/validate-content.js` och bekräfta 0 fel, 0 varningar (totalt 102 validerade artiklar – tresiffrigt!).
5. Uppdatera `STATUS.md` och `NEXT.md`, samt committa till git.
