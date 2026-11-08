# Nästa etapp: Batch 70 — Modul REF Del 2 (IT-REF-06..10: Tveksamhetsfall A–Ö, sammanfattande beslutsträd, analyserade moderna texter, forskningsfrågor, bibliografi och granskningshistorik — DEN STORA FINALEN FÖR OMITALIENSKA!)

## Mål
Slutföra **Modul REF (Referensverktyg och syntes)** och därmed **fullborda hela Om-Italienska till 100 %!**
I Batch 70 författas och valideras de sista 5 artiklarna: `IT-REF-06` t.o.m. `IT-REF-10`.
Projektet når sin slutgiltiga milstolpe: **396 av 396 artiklar (100,0 %)**, 31 av 31 fullbordade moduler, en komplett digital referensgrammatika för italienska på svenska!

## Omfattning i Batch 70
1. **IT-REF-06: Tveksamhetsfall A–Ö** (*Prontuario dei dubbi linguistici A–Z*: källstödda alternativ, normrekommendationer, register, geografisk variation och den officiella normens gränsfall).
2. **IT-REF-07: Sammanfattande beslutsträd** (*Alberi decisionali sintetici*: logiska flödesscheman för val av artikel, hjälpverb [essere vs avere], participkongruens, dåtidstempus [prossimo, remoto, imperfetto], konjunktiv och klitikplacering).
3. **IT-REF-08: Fullständigt analyserade moderna texter** (*Corpus di testi contemporanei con analisi integrale*: autentiska texter ur sex textgenrer: dialog/talspråk [KIParla], tidningsnotis [Corriere], essä/argumentation, narrativ skönlitteratur, instruktion/lagtext och affärskorrespondens med fullständig morfosyntaktisk analys).
4. **IT-REF-09: Forskningsfrågor och öppna problem** (*Questioni aperte e problemi della linguistica italiana*: lingvistiska kontroverser, pågående förändringar i neo-standard, könsinkluderande språkfrågor [*schwa*, asterisker], transitivisering av inackusativer och framtida forskningsagendor).
5. **IT-REF-10: Bibliografi och granskningshistorik** (*Bibliografia critica e storia redazionale*: fullständig annoterad bibliografi över verkets 73 källor, granskningsprotokoll, korpusdokumentation [CORIS, KIParla] och revisionshistorik).

## Arbetsmoment i Batch 70
1. Berika `content/claims/REF.json` med de sista 15 atomära claims för `IT-REF-06..10` (totalt 30 claims i REF, 1122 i projektet).
2. Berika `content/examples/REF.json` med de sista 15 autentiska referensexemplen (totalt 30 exempel i REF, 1217 i projektet).
3. Berika `content/exercises/REF.json` med de sista 10 pedagogiska övningarna (totalt 20 övningar i REF, 778 i projektet).
4. Författa de sista 5 MDX-artiklarna i `content/articles/REF/` enligt tiopunktskontraktet.
5. Sätta status till `"drafted"` och uppdatera review-metadata i `content/registry/articles.json` för samtliga kvarvarande artiklar.
6. Köra valideraren `scripts/validate-content.js` (Mål: EXAKT 396 AV 396 ARTIKLAR, 100,0 %, 0 fel, 0 varningar).
7. Uppdatera `planning/STATUS.md` och committa den historiska slutleveransen till git!
