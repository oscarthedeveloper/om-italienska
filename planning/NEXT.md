# Om-Italienska — Nästa steg och återupptagningspunkt (NEXT.md)

Detta dokument anger den exakta återupptagningspunkten för nästa session/etapp.

---

## 1. Aktuell etapp: Fas 4, Batch 16 avslutad (Modul DET Del 1 klar: IT-DET-01 t.o.m. IT-DET-06)

De första 6 artiklarna i **Modul DET (Determinativ och kvantifikatorer)** är nu fullständigt författade och validerade:
- `IT-DET-01` (Possessivernas former: person, numerus, genus; kongruens med ägda föremålet; loro som oböjligt; determinativ vs pronomen)
- `IT-DET-02` (Possessivernas syntax: obligatorisk artikel il mio; nollartikel vid släktskapsord i singularis mio padre; artikelns återkomst vid plural, diminutiv, adjektiv och loro; efterställt casa mia; predikativt è mio)
- `IT-DET-03` (Proprio och altrui: reflexivt proprio vid 3:e person och obligatoriskt vid opersonliga satser; invariabelt altrui; entydighet gentemot suo)
- `IT-DET-04` (Demonstrativer: questo/quello, allomorfa former av quello som artikeln il/lo/l'/i/gli, pronominellt bruk, byråkratiskt/toskanskt codesto)
- `IT-DET-05` (Tale, stesso och medesimo: identitet före substantiv lo stesso, emfatisk förstärkning "själv" efter pronomen/substantiv io stesso, anaforiskt tale i sakprosa)
- `IT-DET-06` (Ogni, ciascuno och tutti: invariabelt ogni med singular utan artikel; distributivt ciascuno; kollektivt tutti med obligatorisk artikel tutti i giorni)

Projektet har passerat den historiska tresiffriga gränsen: **102 artiklar** är fullständigt författade och validerade med **0 fel och 0 varningar**.  
Databasen innehåller **240 claims**, **335 språkexempel**, **190 övningar** och **55 källor**.

---

## 2. Exakt nästa uppgift: Fas 4, Batch 17 (Modul DET Del 2: IT-DET-07 t.o.m. IT-DET-12)

I nästa etapp slutförs **Modul DET (Determinativ och kvantifikatorer)** genom författandet av de resterande sex artiklarna (`IT-DET-07` t.o.m. `IT-DET-12`):

1. **`IT-DET-07` (Qualche, alcuni och certi):**
   - *Täckning:* Obestämd kvantifiering; invariabla *qualche* (alltid singularis med plural betydelse: *qualche libro*); *alcuni/alcune* (pluralis); *certi/certe* (partikulär eller nedsättande specificitet: *certe persone*).
2. **`IT-DET-08` (Qualunque, qualsiasi och chiunque):**
   - *Täckning:* Fritt val (free-choice indeterminacy); invariabla *qualunque* och *qualsiasi* (före och efter substantiv: *qualsiasi decisione*, *un giorno qualsiasi*); självständiga personpronomenet *chiunque* (med konjunktiv).
3. **`IT-DET-09` (Molto, poco, tanto, troppo och parecchio):**
   - *Täckning:* Skalära gradkvantifikatorer; adjektiviskt bruk med böjning (*molti libri*, *poca voglia*); adverbiellt oböjligt bruk (*lavora molto*, *parla poco*); självständigt pronominellt bruk (*molti pensano che...*).
4. **`IT-DET-10` (Nessuno, niente och nulla):**
   - *Täckning:* Negativa kvantifikatorer och pronomen; allomorfi för *nessuno* (som *uno/un*); dubbel negation i italienskan (*non ho visto nessuno* vs *nessuno ha parlato*); pronomina *niente* och *nulla*.
5. **`IT-DET-11` (Altro, certo och tale i indefinita sammanhang):**
   - *Täckning:* *Altro* (alteritet, ytterligare, förflutet: *l'altro giorno*, *un altro caffè*); kombination med artiklar och kvantifikatorer (*tutt'altro*, *molti altri*); indefinita funktioner av *certo*.
6. **`IT-DET-12` (Kvantifikatorernas syntax, ordningsföljd och skopus):**
   - *Täckning:* Den linjära ordningsföljden för determinativ i italienska nominalfrasen (pre-determinativ, central determinativ, post-determinativ: t.ex. *tutti i miei molti libri*); logiskt skopus och interaktion med negation.

---

## 3. Handlingsplan för Batch 17
1. Utöka `content/claims/DET.json`, `content/examples/DET.json` och `content/exercises/DET.json` med data för `IT-DET-07..12`.
2. Författa de 6 MDX-artiklarna (`IT-DET-07.mdx` t.o.m. `IT-DET-12.mdx`) med fullständigt tiopunktskontrakt.
3. Uppdatera status till `drafted` och intern review i `content/registry/articles.json`.
4. Validera med `scripts/validate-content.js` (förväntat: 108 artiklar, 0 fel, 0 varningar).
5. Uppdatera `STATUS.md` och `NEXT.md`, och committa till git.
