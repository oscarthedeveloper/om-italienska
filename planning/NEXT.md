# Om-Italienska — Nästa steg och återupptagningspunkt (NEXT.md)

Detta dokument anger den exakta återupptagningspunkten för nästa session/etapp.

---

## 1. Aktuell etapp: Fas 4, Batch 23 avslutad (Modul AUX Del 1 klar: IT-AUX-01 t.o.m. IT-AUX-06 samt IT-AUX-08)

7 av 12 artiklar i **Modul AUX (Hjälpverb och perifraser)** är nu författade och validerade:
- `IT-AUX-01` (Essere eller avere: principerna; transitiva verb tar avere; intransitiva verb delas; reflexiva och pronominala tar essere)
- `IT-AUX-02` (Inackusativa och inergativa verb: Burzios generalisering; partitiv ne-extraktion; attributivt perfektparticip)
- `IT-AUX-03` (Växlande hjälpverb: telicitet vid rörelseverb correre/volare; väderverb piovere/nevicare; transitiv/intransitiv alternans salire/cambiare/finire)
- `IT-AUX-04` (Modalverbens hjälpverb: pomoc vid potere, dovere, volere; kanoniskt överförande från infinitiv; klitisk klättring styr obligatoriskt essere)
- `IT-AUX-05` (Reflexiva och pronominala hjälpverb: direkta, indirekta, reciproka och intrinsiska verb tar alltid essere; participkongruens med subjekt eller objekt)
- `IT-AUX-06` (Particip med essere: obligatorisk subjektkongruens -o/-a/-i/-e; maskulin plural vid blandade genus; passiva kedjor)
- `IT-AUX-08` (Particip med objektklitiker: obligatorisk kongruens med lo/la/li/le och ne; fakultativitet vid mi/ti/ci/vi — *pilot sedan Fas 2*)

Totalt är **148 artiklar** (**37,4 %** av hela referensgrammatiken) producerade och validerade med **0 fel och 0 varningar**.  
Databasen innehåller **378 claims**, **473 språkexempel**, **282 övningar** och **62 källor**.

---

## 2. Exakt nästa uppgift: Fas 4, Batch 24 (Modul AUX Del 2: IT-AUX-07, 09, 10, 11, 12 — Fullbordande av Modul AUX!)

Batch 24 fullbordar hela Modul AUX (12 av 12 artiklar) genom att författa de 5 återstående artiklarna:

1. **`IT-AUX-07` (Particip med avere och direkt objekt):**
   - *Täckning:* Kanonisk invariabilitet på *-o* (*ho comprato la mela*); fakultativ kongruens i litterär stil och historisk prosa (*ho comprate le mele*); regler och rekommendationer i modern standard.
2. **`IT-AUX-09` (Particip i passiv och resultativ):**
   - *Täckning:* Hjälpverben *essere*, *venire* och *andare* i passiv syntax; dynamisk passiv (*la porta viene aperta*) vs tillståndspassiv (*la porta è aperta*); modalpassiv med *andare* (*va fatto* = måste göras).
3. **`IT-AUX-10` (Kongruens i opersonliga konstruktioner):**
   - *Täckning:* *Si impersonale* och dess participkongruens; adjektiv och particip i maskulin pluralis vid *essere* (*si è partiti, si è stati contenti*); *ci si è lavati*.
4. **`IT-AUX-11` (Infinitivkedjor och kongruens):**
   - *Täckning:* Kausativa konstruktioner med *fare / lasciare + infinitiv* (*li ho fatti entrare, l'ho fatta piangere*); perceptionsverb (*l'ho vista partire* vs *l'ho visto partire*); klitisk placering och kasusfördelning.
5. **`IT-AUX-12` (Beslutsmatris för hjälpverb och kongruens):**
   - *Täckning:* Syntetisk algoritm och beslutsmatris för alla hjälpvärdessituationer; snabbreferens för transitivitet, inackusativitet, modalitet och klitiker.

---

## 3. Handlingsplan för Batch 24
1. Skapa claims, examples och exercises för IT-AUX-07, 09, 10, 11, 12 i `content/claims/AUX.json`, `content/examples/AUX.json` och `content/exercises/AUX.json`.
2. Författa MDX-filerna för `IT-AUX-07.mdx`, `IT-AUX-09.mdx`, `IT-AUX-10.mdx`, `IT-AUX-11.mdx`, `IT-AUX-12.mdx` enligt tiopunktskontraktet.
3. Uppdatera status till `drafted` och intern review i `content/registry/articles.json`.
4. Kör validering (`node scripts/validate-content.js`) — målsättning: 153 artiklar, 0 fel, 0 varningar.
5. Uppdatera `STATUS.md` och `NEXT.md`, samt committa till git. Hela Modul AUX (modul 12) blir då 100 % klar!
