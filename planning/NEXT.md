# Om-Italienska — Nästa steg och återupptagningspunkt (NEXT.md)

Detta dokument anger den exakta återupptagningspunkten för nästa session/etapp.

---

## 1. Aktuell etapp: Fas 4, Batch 25 avslutad (Modul TAM Del 1: IT-TAM-01 t.o.m. IT-TAM-06 klara!)

Sex artiklar om italienskans nutids- och dåtidstempus i **Modul TAM (Tempus, aspekt och aktionsart)** är nu fullständigt författade och validerade:
- `IT-TAM-01` (Presente: deiktisk nutid, habituell nutid, presente storico, presente pro futuro, presente gnomico)
- `IT-TAM-02` (Passato prossimo: perfektiv dåtid med psykologisk/materiell nutidsrelevans, neo-standardens expansion, adverbialkoppling)
- `IT-TAM-03` (Imperfetto: imperfektivitet, narrativ bakgrund vs. förgrund, vanor, modala tillämpningar: cortesia, ludico, ipotetico, onirico)
- `IT-TAM-04` (Passato remoto: historisk aorist utan nutidsanknytning, skönlitterärt bärande tempus, geografisk variation mellan nord och syd)
- `IT-TAM-05` (Trapassato prossimo: förtidighet i förfluten tid i relation till en referenspunkt, kausal och narrativ bakgrund, upphävt resultat)
- `IT-TAM-06` (Trapassato remoto: omedelbar förtidighet i litterär stil bunden till tidsbisatser med huvudsats i passato remoto)

Tillsammans med pilotartikeln `IT-TAM-09` (*Perfektivitet och imperfektivitet*) är **7 av 18 artiklar i Modul TAM** nu klara.  
Totalt är **159 artiklar** (**40,2 %** av hela referensgrammatiken) producerade och validerade med **0 fel och 0 varningar**.  
Databasen innehåller **411 claims**, **506 språkexempel**, **304 övningar** och **63 källor**.

---

## 2. Exakt nästa uppgift: Fas 4, Batch 26 (Modul TAM Del 2: IT-TAM-07, 08, 10, 11, 12 — Framtid, aktionsart och aspektuella perifraser)

I Batch 26 produceras fem artiklar (`IT-TAM-09` är redan klar sedan Fas 2):

1. **`IT-TAM-07` (Futuro semplice):**
   - *Täckning:* Temporalt futurum; epistemisk framtid (gissning, antagande: *Avrà trent'anni*); deontisk framtid (påbud: *Non ruberai*); konsessiv framtid (*Sarà anche intelligente, ma...*).
2. **`IT-TAM-08` (Futuro anteriore):**
   - *Täckning:* Förtidighet i framtiden (*Quando avrò finito, ti chiamerò*); epistemisk dåtidsförmodan (*A quest'ora sarà già arrivato*).
3. **`IT-TAM-10` (Aktionsart och telicitet):**
   - *Täckning:* Vendlers verbklasser (states, activities, accomplishments, achievements); semantiska tester med tidsadverbial (*in un'ora* vs. *per un'ora*); durativitet och telicitet.
4. **`IT-TAM-11` (Progressiv perifras: stare + gerundio):**
   - *Täckning:* Fokaliserat skeende *in fieri*; restriktioner med stativa och punktuella verb; kompatibilitet med tempus (*sta leggendo, stava leggendo, starà leggendo*); kontrast mot engelska *be + -ing*.
5. **`IT-TAM-12` (Aspektuella perifraser: stare per, iniziare a, finire di, continuare a):**
   - *Täckning:* Inkoativa perifraser (*stare per + inf*, *accingersi a*); ingressiva perifraser (*cominciare/iniziare a*); kontinuativa perifraser (*continuare a, seguitare a*); terminativa perifraser (*finire di, smettere di, cessare di*).

---

## 3. Handlingsplan för Batch 26
1. Skapa claims, examples och exercises för IT-TAM-07, IT-TAM-08, IT-TAM-10, IT-TAM-11, IT-TAM-12 i `content/claims/TAM.json`, `content/examples/TAM.json` och `content/exercises/TAM.json`.
2. Författa MDX-filerna för de 5 artiklarna enligt tiopunktskontraktet.
3. Uppdatera status till `drafted` och intern review i `content/registry/articles.json`.
4. Kör validering (`node scripts/validate-content.js`) — målsättning: 164 artiklar, 0 fel, 0 varningar.
5. Uppdatera `STATUS.md` och `NEXT.md`, samt committa till git.
