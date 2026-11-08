# Om-Italienska — Nästa steg och återupptagningspunkt (NEXT.md)

Detta dokument anger den exakta återupptagningspunkten för nästa session/etapp.

---

## 1. Aktuell etapp: Fas 4, Batch 24 avslutad (Hela Modul AUX 100 % klar: IT-AUX-01 t.o.m. IT-AUX-12!)

Samtliga 12 artiklar i **Modul AUX (Hjälpverb och perifraser)** är nu fullständigt författade och validerade:
- `IT-AUX-01` (Essere eller avere: principerna; transitiva verb tar avere; intransitiva delas; reflexiva och pronominala tar essere)
- `IT-AUX-02` (Inackusativa och inergativa verb: Burzios generalisering; partitiv ne-extraktion; attributivt particip)
- `IT-AUX-03` (Växlande hjälpverb: telicitet vid correre/volare; dubbelt hjälpverb vid piovere/nevicare; transitiv/intransitiv växling vid salire/cambiare/finire)
- `IT-AUX-04` (Modalverbens hjälpverb: modal attraktion; klitisk klättring tvingar fram essere vid inackusativa verb)
- `IT-AUX-05` (Reflexiva och pronominala hjälpverb: direkta, indirekta, reciproka och intrinsiska verb tar alltid essere; participkongruens med subjekt eller objekt)
- `IT-AUX-06` (Particip med essere: obligatorisk subjektkongruens -o/-a/-i/-e; maskulin plural vid blandade genus; passiva kedjor)
- `IT-AUX-07` (Particip med avere och direkt objekt: kanonisk invariabilitet på -o vid postverbalt objekt; arkaiserande litterär kongruens; fakultativitet vid relativt che)
- `IT-AUX-08` (Particip med objektklitiker: obligatorisk kongruens med lo/la/li/le och partitivt ne; fakultativitet vid mi/ti/ci/vi — *pilot*)
- `IT-AUX-09` (Particip i passiv och resultativ: essere för process och tillstånd; venire uteslutande för dynamisk process i enkla tempus; andare för nödvändighet eller förlust)
- `IT-AUX-10` (Kongruens i opersonliga konstruktioner: si impersonale med essere; maskulin plural -i vid inackusativa verb; ci si vid reflexiver)
- `IT-AUX-11` (Infinitivkedjor och kongruens: kausativt fare/lasciare + infinitiv; perceptionsverb; dativtilldelning av agent vid transitiv infinitiv)
- `IT-AUX-12` (Beslutsmatris för hjälpverb och kongruens: hierarkisk femsstegsalgoritm; fullständig kongruensmatris och diagnostik)

Tolv hela moduler är därmed **100 % klara**: **MET (10/10)**, **FON (14/14)**, **ORT (12/12)**, **NOM (12/12)**, **ART (12/12)**, **VRB (16/16)**, **ADJ (12/12)**, **DET (12/12)**, **PRO (12/12)**, **CLI (16/16)**, **NUM (8/8)** och **AUX (12/12)**.  
Totalt är **153 artiklar** (**38,6 %** av hela referensgrammatiken) producerade och validerade med **0 fel och 0 varningar**.  
Databasen innehåller **393 claims**, **488 språkexempel**, **292 övningar** och **62 källor**.

---

## 2. Exakt nästa uppgift: Fas 4, Batch 25 (Modul TAM Del 1: IT-TAM-01 t.o.m. IT-TAM-06 — Nutid och dåtid)

Modul TAM (Tempus, aspekt och aktionsart) omfattar 18 artiklar, varav 1 redan är pilot (`IT-TAM-09`: *Perfektivitet och imperfektivitet*).  
I Batch 25 produceras de sex grundläggande tempusartiklarna:

1. **`IT-TAM-01` (Presente):**
   - *Täckning:* Deiktisk nutid; historiskt presens (*presente storico*); framtida presens (*presente pro futuro*); tidlösa sanningar och gnoma satser.
2. **`IT-TAM-02` (Passato prossimo):**
   - *Täckning:* Psykologisk och materiell relevans för nutiden; avgränsad förflutenhet; aspektuell perfektivitet; kontrast mot passato remoto.
3. **`IT-TAM-03` (Imperfetto):**
   - *Täckning:* Aspektuell imperfektivitet; bakgrundsbeskrivning och pågående handling; habituellt och iterativt bruk; modala användningar (hypotetiskt, artigt, dröm/lek).
4. **`IT-TAM-04` (Passato remoto):**
   - *Täckning:* Historisk och narrativ dåtid utan psykologisk förankring i nutiden; skönlitteraturens bärande tempus; geografisk variation (södra kontra norra Italien).
5. **`IT-TAM-05` (Trapassato prossimo):**
   - *Täckning:* Förtidighet i förfluten tid i förhållande till en annan dåtidshändelse (*avevo mangiato quando arrivò*); relation till passato prossimo och imperfetto.
6. **`IT-TAM-06` (Trapassato remoto):**
   - *Täckning:* Omedelbar förtidighet i skönlitterär narrativ stil efter tidsbindeord (*appena ebbe finito, dopo che fu partito*); strikt bundenhet till huvudsats i passato remoto.

---

## 3. Handlingsplan för Batch 25
1. Bygg claims, examples och exercises för IT-TAM-01 t.o.m. IT-TAM-06 i `content/claims/TAM.json`, `content/examples/TAM.json` och `content/exercises/TAM.json`.
2. Författa MDX-filerna för `IT-TAM-01.mdx` t.o.m. `IT-TAM-06.mdx` enligt tiopunktskontraktet.
3. Uppdatera status till `drafted` och intern review i `content/registry/articles.json`.
4. Kör validering (`node scripts/validate-content.js`) — målsättning: 159 artiklar, 0 fel, 0 varningar.
5. Uppdatera `STATUS.md` och `NEXT.md`, samt committa till git.
