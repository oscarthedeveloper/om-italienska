# Om-Italienska — Nästa steg och återupptagningspunkt (NEXT.md)

Detta dokument anger den exakta återupptagningspunkten för nästa session/etapp.

---

## 1. Aktuell etapp: Fas 4, Batch 27 avslutad (Hela Modul TAM 100 % fullbordad: IT-TAM-01 t.o.m. IT-TAM-18!)

Samtliga 18 artiklar i **Modul TAM (Tempus, aspekt och aktionsart)** är nu fullständigt författade och validerade:
- `IT-TAM-01` (Presente: deiktisk nutid, habituell nutid, presente storico, presente pro futuro, presente gnomico)
- `IT-TAM-02` (Passato prossimo: perfektiv dåtid med nutidsrelevans, neo-standardens expansion, adverbialkoppling)
- `IT-TAM-03` (Imperfetto: imperfektivitet, narrativ bakgrund vs. förgrund, vanor, modala tillämpningar: cortesia, ludico, ipotetico, onirico)
- `IT-TAM-04` (Passato remoto: historisk aorist, skönlitterärt bärande tempus, geografisk variation mellan nord och syd)
- `IT-TAM-05` (Trapassato prossimo: förtidighet i förfluten tid före en dåtida referenspunkt, kausal bakgrund)
- `IT-TAM-06` (Trapassato remoto: omedelbar förtidighet i litterär stil bunden till tidsbisatser under passato remoto)
- `IT-TAM-07` (Futuro semplice: temporalt futurum, futuro epistemico för gissningar i nuet, futuro deontico och concessivo)
- `IT-TAM-08` (Futuro anteriore: framtida förtidighet i temporala bisatser med quando/appena/dopo che, epistemisk dåtidsförmodan)
- `IT-TAM-09` (Perfektivitet och imperfektivitet: global avgränsning vs. öppet förlopp — *pilot*)
- `IT-TAM-10` (Aktionsart och telicitet: Vendlers verbklasser, tester med in X tempo vs. per X tempo)
- `IT-TAM-11` (Progressiv perifras: stare + gerundio, fokalisering in fieri, lexikala restriktioner mot stativa verb)
- `IT-TAM-12` (Aspektuella fasperifraser: inkoativt stare per, ingressivt iniziare/cominciare a, kontinuativt continuare a, terminativt finire/smettere di)
- `IT-TAM-13` (Aspektuell koercion: tvingad anpassning av lexikal aktionsart i grammatisk miljö, inkoativa stativverb, iterativa punktuella verb)
- `IT-TAM-14` (Consecutio temporum i indikativ: binärt ankarsystem med presensankare och dåtidsankare för samtidighet, förtidighet och eftertidighet)
- `IT-TAM-15` (Framtid i dåtid: condizionale composto som obligatoriskt standardval, imperfetto i talad neo-standard)
- `IT-TAM-16` (Tempus och textbindning: diskursiv struktur i narrativ, förgrund med perfektiva tempus vs. bakgrund med imperfetto)
- `IT-TAM-17` (Diatopisk och sociolingvistisk variation i TAM: norditaliensk passato prossimo-dominans vs. syditaliensk passato remoto-vitalitet)
- `IT-TAM-18` (Systemmatris för tempus, aspekt och aktionsart: fullständig referensmatris, Reichenbachska koordinater och 4-stegs beslutsalgoritm)

Tretton hela moduler är därmed **100 % klara**: **MET (10/10)**, **FON (14/14)**, **ORT (12/12)**, **NOM (12/12)**, **ART (12/12)**, **VRB (16/16)**, **ADJ (12/12)**, **DET (12/12)**, **PRO (12/12)**, **CLI (16/16)**, **NUM (8/8)**, **AUX (12/12)** och **TAM (18/18)**.  
Totalt är **170 artiklar** (**42,9 %** av hela referensgrammatiken) producerade och validerade med **0 fel och 0 varningar**.  
Databasen innehåller **444 claims**, **539 språkexempel**, **326 övningar** och **64 källor**.

---

## 2. Exakt nästa uppgift: Fas 4, Batch 28 (Modul VAL Del 1: IT-VAL-02 t.o.m. IT-VAL-06 — Argumentstruktur och transitivitet)

Modul VAL (Valens, transitivitet och argumentstruktur) omfattar 12 artiklar, varav 1 redan är pilot (`IT-VAL-01`: *Verbens valensklasser: nollvalenta till tetravalenta verb*).  
I Batch 28 produceras 5 artiklar:

1. **`IT-VAL-02` (Direkta och indirekta objekt: ackusativ och dativ):**
   - *Täckning:* Transitivitet, ackusativtilldelning utan preposition, indirekta objekt med prepositionen *a*, pronominalisering med direkta (*lo/la/li/le*) och indirekta (*gli/le/loro*) klitika.
2. **`IT-VAL-03` (Dubbla transitiva konstruktioner och ditransitiva verb):**
   - *Täckning:* Verb med två kärnargument (*dare, inviare, regalare*), alternering mellan direkt och indirekt objekt, kombinerade klitiska kluster (*glielo, me la*).
3. **`IT-VAL-04` (Inackusativitet och argumentstruktur):**
   - *Täckning:* Den inackusativa hypotesen (Burzio), syntaktiska diagnostiska test (partitivt *ne*, absolut participkonstruktion), kontrast mot inergativa intransitiver.
4. **`IT-VAL-05` (Valensminskning och valensökning):**
   - *Täckning:* Morfologiska och syntaktiska operationer som förändrar verbets argumentantal: passivering, reflexivering, antipassiv, inkoativisering.
5. **`IT-VAL-06` (Kausativa konstruktioner med fare och lasciare):**
   - *Täckning:* Kausativkompaktering: *fare/lasciare + infinitiv*; agentens dativtilldelning vid transitiv infinitiv (*faccio riparare la macchina a Marco*) vs. ackusativ vid intransitiv infinitiv (*faccio venire Marco*).

---

## 3. Handlingsplan för Batch 28
1. Skapa claims, examples och exercises för IT-VAL-02 t.o.m. IT-VAL-06 i `content/claims/VAL.json`, `content/examples/VAL.json` och `content/exercises/VAL.json`.
2. Författa MDX-filerna för de 5 artiklarna enligt tiopunktskontraktet.
3. Uppdatera status till `drafted` och intern review i `content/registry/articles.json`.
4. Kör validering (`node scripts/validate-content.js`) — målsättning: 175 artiklar, 0 fel, 0 varningar.
5. Uppdatera `STATUS.md` och `NEXT.md`, samt committa till git.
