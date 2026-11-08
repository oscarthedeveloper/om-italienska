# Om-Italienska — Nästa steg och återupptagningspunkt (NEXT.md)

Detta dokument anger den exakta återupptagningspunkten för nästa session/etapp.

---

## 1. Aktuell etapp: Fas 4, Batch 26 avslutad (Modul TAM Del 2: IT-TAM-07..12 klara!)

Fem artiklar om italienskans framtid, aktionsart och aspektuella perifraser i **Modul TAM (Tempus, aspekt och aktionsart)** är nu fullständigt författade och validerade:
- `IT-TAM-07` (Futuro semplice: temporalt futurum, futuro epistemico, deontiskt futurum och konsessivt futurum)
- `IT-TAM-08` (Futuro anteriore: framtida förtidighet i temporala bisatser med quando/appena/dopo che, epistemisk dåtidsförmodan)
- `IT-TAM-10` (Aktionsart och telicitet: Vendlers verbklasser, diagnostiska test med in X tempo vs. per X tempo, aspektuell koercion vid stativverb)
- `IT-TAM-11` (Progressiv perifras: stare + gerundio, fokalisering in fieri, lexikala restriktioner mot stativa verb, förbud mot passato prossimo/remoto)
- `IT-TAM-12` (Aspektuella fasperifraser: inkoativt stare per, ingressivt iniziare/cominciare a, kontinuativt continuare a, terminativt finire/smettere di)

Tillsammans med Del 1 (`IT-TAM-01..06`) och pilotartikeln `IT-TAM-09` (*Perfektivitet och imperfektivitet*) är **12 av 18 artiklar i Modul TAM** nu klara.  
Totalt är **164 artiklar** (**41,4 %** av hela referensgrammatiken) producerade och validerade med **0 fel och 0 varningar**.  
Databasen innehåller **426 claims**, **521 språkexempel**, **314 övningar** och **63 källor**.

---

## 2. Exakt nästa uppgift: Fas 4, Batch 27 (Modul TAM Del 3: IT-TAM-13 t.o.m. IT-TAM-18 — Slutför hela Modul TAM!)

I Batch 27 produceras de sista sex artiklarna i Modul TAM, vilket gör Modul TAM till den **13:e fullbordade modulen (100 % klar)**:

1. **`IT-TAM-13` (Aspektuell koercion):**
   - *Täckning:* Hur kontext och grammatisk form tvingar fram en ändrad aktionsart (t.ex. stativa verb som blir inkoativa i perfektiv dåtid; punktuella händelser som blir iterativa i durativ kontext).
2. **`IT-TAM-14` (Consecutio temporum i indikativ):**
   - *Täckning:* Tempusföljd i indikativ; samtidighet, förtidighet och eftertidighet i relation till överordnad sats i presens eller dåtid.
3. **`IT-TAM-15` (Framtid i dåtid: condizionale composto):**
   - *Täckning:* Hur eftertidighet i relation till ett dåtidsankare uttrycks med dåtidsbetingad konditionalis (*Disse che sarebbe venuto*); kontrast mot konjunktiv och presens.
4. **`IT-TAM-16` (Tempus och textbindning):**
   - *Täckning:* Tempusens diskursiva roller i narrativ; växling mellan förgrund (passato prossimo/remoto) och bakgrund (imperfetto); dramatiskt presens i textflödet.
5. **`IT-TAM-17` (Diatopisk och sociolingvistisk variation i TAM):**
   - *Täckning:* Regionala skillnader i tempusval: norditaliensk expansion av passato prossimo, syditaliensk vitalitet för passato remoto, imperfetto i stället för konditionalis.
6. **`IT-TAM-18` (Systemmatris för tempus, aspekt och aktionsart):**
   - *Täckning:* Fullständig sammanfattande matris och beslutsalgoritm för alla indikativtempus och perifraser; diagnostiskt schema och referensöversikt.

---

## 3. Handlingsplan för Batch 27
1. Skapa claims, examples och exercises för IT-TAM-13 t.o.m. IT-TAM-18 i `content/claims/TAM.json`, `content/examples/TAM.json` och `content/exercises/TAM.json`.
2. Författa MDX-filerna för de 6 artiklarna enligt tiopunktskontraktet.
3. Uppdatera status till `drafted` och intern review i `content/registry/articles.json`.
4. Kör validering (`node scripts/validate-content.js`) — målsättning: 170 artiklar, 0 fel, 0 varningar.
5. Uppdatera `STATUS.md` och `NEXT.md`, samt committa till git.
