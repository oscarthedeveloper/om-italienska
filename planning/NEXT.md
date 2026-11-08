# Om-Italienska — Nästa steg och återupptagningspunkt (NEXT.md)

Detta dokument anger den exakta återupptagningspunkten för nästa session/etapp.

---

## 1. Aktuell etapp: Fas 4, Batch 17 avslutad (Hela Modul DET 100 % klar: IT-DET-01 t.o.m. IT-DET-12)

Samtliga 12 artiklar i **Modul DET (Determinativ och kvantifikatorer: possessiver, demonstrativer, indefiniter och kvantorord)** är nu fullständigt författade och validerade:
- `IT-DET-01` (Possessivernas former: person, numerus, genus; kongruens med ägda föremålet; loro som oböjligt; determinativ vs pronomen)
- `IT-DET-02` (Possessivernas syntax: obligatorisk artikel il mio; nollartikel vid släktskapsord i singularis mio padre; artikelns återkomst vid plural, diminutiv, adjektiv och loro; efterställt casa mia; predikativt è mio)
- `IT-DET-03` (Proprio och altrui: reflexivt proprio vid 3:e person och obligatoriskt vid opersonliga satser; invariabelt altrui; entydighet gentemot suo)
- `IT-DET-04` (Demonstrativer: questo/quello, allomorfa former av quello som artikeln il/lo/l'/i/gli, pronominellt bruk, byråkratiskt/toskanskt codesto)
- `IT-DET-05` (Tale, stesso och medesimo: identitet före substantiv lo stesso, emfatisk förstärkning "själv" efter pronomen/substantiv io stesso, anaforiskt tale i sakprosa)
- `IT-DET-06` (Ogni, ciascuno och tutti: invariabelt ogni med singular utan artikel; distributivt ciascuno; kollektivt tutti med obligatorisk artikel tutti i giorni)
- `IT-DET-07` (Qualche, alcuni och certi: oböjligt qualche med singularis; flekterat alcuni i plural; specifik och pejorativ indetermination med certi)
- `IT-DET-08` (Qualunque, qualsiasi och chiunque: fritt val-indefinita; placering före/efter substantiv; obligatorisk konjunktiv i bisatser)
- `IT-DET-09` (Molto, poco, tanto, troppo och parecchio: determinativ böjs som klass 1; adverb invariabla på -o; velarbevarande plural pochi/poche; trunkerat un po' med apostrof)
- `IT-DET-10` (Nessuno, niente och nulla: allomorfi för nessun/nessuno analogt med uno; preverbal enkel negation kontra postverbal obligatorisk dubbel negation med non)
- `IT-DET-11` (Altro, certo och tale i indefinita funktioner: alteritet; ortografi un altro utan apostrof vs un'altra med apostrof; reciprok l'un l'altro; neutralt altro och idiomet tutt'altro)
- `IT-DET-12` (Kvantifikatorernas syntax, ordningsföljd och skopus: den treledade determinatorhierarkin pre-det -> central det -> post-det; un mio amico; logisk negation och skopus)

Åtta hela moduler är därmed **100 % klara**: **MET (10/10)**, **FON (14/14)**, **ORT (12/12)**, **NOM (12/12)**, **ART (12/12)**, **VRB (16/16)**, **ADJ (12/12)** och **DET (12/12)**.  
Totalt är **108 artiklar** (27,3 % av referensgrammatiken) producerade och validerade med **0 fel och 0 varningar**.  
Databasen innehåller **258 claims**, **353 språkexempel**, **202 övningar** och **55 källor**.

---

## 2. Exakt nästa uppgift: Fas 4, Batch 18 (Modul PRO Del 1: IT-PRO-01 t.o.m. IT-PRO-07)

I nästa etapp påbörjas **Modul PRO (Pronomina: personliga, demonstrativa, interrogativa och relativa)**. Denna modul omfattar 14 artiklar. Batch 18 täcker de sju första artiklarna:

1. **`IT-PRO-01` (Personliga pronomen: subjektsformer):**
   - *Täckning:* Paradigmet (*io, tu, lui/lei/Lei, noi, voi, loro*); pronomenfällning (pro-drop) och pragmatiska villkor för utskrivet subjekt (emfas, kontrast, förtydligande).
2. **`IT-PRO-02` (Egli, ella, esso, essa, essi, esse):**
   - *Täckning:* Det klassiska litterära paradigmet för tredje person; historisk bakgrund; diakronisk övergång till lui/lei/loro; nutida användningsområden i lagtext och högre sakprosa.
3. **`IT-PRO-03` (Starka betonade objekts- och prepositionsformer):**
   - *Täckning:* Toniska pronomen (*me, te, lui, lei, noi, voi, loro*); distribution efter prepositioner (*con me, per te*); kontrast och fokus (*hanno chiamato me, non te*).
4. **`IT-PRO-04` (Reflexiva pronomen: starka och emfas):**
   - *Täckning:* *sé* (med accent) och *sé stesso / sé medesimo*; reflexiv referens till subjektet; accentregeln för se / sé.
5. **`IT-PRO-05` (Hövlighetstilltalets pronominalsystem):**
   - *Täckning:* *dare del Lei* (femininum 3 sing med maskulin/feminin predikatskongruens); *dare del voi* (historiskt/regionalt); formellt pluralt *Loro*.
6. **`IT-PRO-06` (Demonstrativa och deiktiska pronomen):**
   - *Täckning:* Pronominal användning av *questo/quello*; persondeiktiska *costui/costei/costoro*; korrelativa *colui/colei/coloro che*; neutralt *ciò*.
7. **`IT-PRO-07` (Interrogativa och exklamativa pronomen):**
   - *Täckning:* *Chi, che, che cosa, cosa, quale, quanto*; syntaktiska distributionsvillkor och regional variation (*cosa* i norr vs *che* i Rom/söder vs *che cosa* i standard).

---

## 3. Handlingsplan för Batch 18
1. Skapa `content/claims/PRO.json`, `content/examples/PRO.json` och `content/exercises/PRO.json` med claims, exempel och övningar för `IT-PRO-01..07`.
2. Författa de 7 MDX-artiklarna (`IT-PRO-01.mdx` t.o.m. `IT-PRO-07.mdx`) med fullständigt tiopunktskontrakt.
3. Uppdatera status till `drafted` och intern review i `content/registry/articles.json`.
4. Validera med `scripts/validate-content.js` (förväntat: 115 artiklar, 0 fel, 0 varningar).
5. Uppdatera `STATUS.md` och `NEXT.md`, och committa till git.
