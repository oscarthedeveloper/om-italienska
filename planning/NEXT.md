# Om-Italienska — Nästa steg och återupptagningspunkt (NEXT.md)

Detta dokument anger den exakta återupptagningspunkten för nästa session/etapp.

---

## 1. Aktuell etapp: Fas 4, Batch 28 avslutad (Modul VAL Del 1: IT-VAL-01 t.o.m. IT-VAL-06 klara!)

Sex artiklar om argumentstruktur, transitivitet och verbrektion i **Modul VAL (Valens, transitivitet och argumentstruktur)** är nu fullständigt författade och validerade:
- `IT-VAL-01` (Argumentstruktur och semantiska roller: valensklasser 0–4, kärnargument vs. omständigheter, tematisk rollhierarki)
- `IT-VAL-02` (Transitiva och intransitiva användningar: direkt ackusativ utan preposition, passivering, absolut användning, kognat objekt)
- `IT-VAL-03` (Ditransitivitet och dativ: trivalenta verb, indirekt objekt med a, klitiska pronomen och kombinerade kluster som glielo)
- `IT-VAL-04` (Verbrektion med a och di: semantisk polaritet mellan riktning/mål [a] och ursprung/innehåll [di], infinitivstyrning och pronominalisering)
- `IT-VAL-05` (Verbrektion med övriga prepositioner: da för ursprung/separation, su för tillit/ämne, con för samverkan, per för ändamål, in för innehåll)
- `IT-VAL-06` (Rektionsväxling och betydelse: pensare a vs. pensare di, mancare di vs. mancare a, servire transitivt vs. ändamål)

Tillsammans med pilotartikeln `IT-VAL-10` (*Kausativ med fare*) är **7 av 18 artiklar i Modul VAL** nu klara.  
Totalt är **176 artiklar** (**44,4 %** av hela referensgrammatiken) producerade och validerade med **0 fel och 0 varningar**.  
Databasen innehåller **462 claims**, **557 språkexempel**, **338 övningar** och **64 källor**.

---

## 2. Exakt nästa uppgift: Fas 4, Batch 29 (Modul VAL Del 2: IT-VAL-07, 08, 09, 11, 12 — Psykologiska verb, kopulor, predikativ, lasciare och perceptionsverb)

I Batch 29 produceras fem artiklar (`IT-VAL-10` är redan klar sedan Fas 2):

1. **`IT-VAL-07` (Piacere och psykologiska verb):**
   - *Täckning:* Psykologiska verb med dativkonstruktion (*piacere, dispiacere, importare, sembrare, bastare*); omvänd syntaktisk struktur där stimulit är subjekt och erfararen är dativkomplement; kongruens och ordföljd.
2. **`IT-VAL-08` (Essere, stare och andra kopulor):**
   - *Täckning:* Kopulativa och semikopulativa verb (*essere, stare, sembrare, apparire, diventare, restare*); predikatsfyllnadens kongruens; skiljelinjen mellan kopula och hjälpvärd/autonomt verb.
3. **`IT-VAL-09` (Predikativ och småsatser):**
   - *Täckning:* Subjektspredikativ och objektspredikativ (*complemento predicativo del soggetto / dell'oggetto*); småsatser (*small clauses*); verb som *nominare, eleggere, ritenere, considerare*.
4. **`IT-VAL-11` (Lasciare och tillåtelsekonstruktioner):**
   - *Täckning:* Permissiva konstruktioner med *lasciare + infinitiv*; kontrast mot kausativt *fare*; agentens och patientens kasus; passiv förmåga och klitisk klättring.
5. **`IT-VAL-12` (Perceptionsverb):**
   - *Täckning:* Perceptionsverb (*vedere, sentire, ascoltare, guardare*) med infinitiv eller pseudorelativa bisatser (*Ho visto Marco uscire / Ho visto Marco che usciva*); argumentdelning och aspektuell fokalitet.

---

## 3. Handlingsplan för Batch 29
1. Skapa claims, examples och exercises för IT-VAL-07, 08, 09, 11, 12 i `content/claims/VAL.json`, `content/examples/VAL.json` och `content/exercises/VAL.json`.
2. Författa MDX-filerna för de 5 artiklarna enligt tiopunktskontraktet.
3. Uppdatera status till `drafted` och intern review i `content/registry/articles.json`.
4. Kör validering (`node scripts/validate-content.js`) — målsättning: 181 artiklar, 0 fel, 0 varningar.
5. Uppdatera `STATUS.md` och `NEXT.md`, samt committa till git.
