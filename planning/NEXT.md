# Nästa etapp: Batch 65 — Modul SVE Del 1 (IT-SVE-01..06: Svensk–italiensk kontrast och felanalys)

## Mål
Inleda **Modul SVE (Svensk–italiensk kontrast och felanalys)** genom att författa och validera de första 6 artiklarna: `IT-SVE-01` t.o.m. `IT-SVE-06`.
Modul SVE är den femte och sista modulen i **Produktionsvåg 4** och fungerar som projektets unika kontrastiva nav för svensktalande inlärare av italienska, med djupgående analyser av svensk V2-ordföljd, subjektstvång, dubbel bestämdhet, genusöverföring, aspektuella dåtidsval samt partiklarna "att, om och som".
Projektet når efter Batch 65 **370 validerade artiklar (93,4 %)**!

## Omfattning i Batch 65
1. **IT-SVE-01: Subjektstvång och ordföljd** (*Soggetto obbligatorio e ordine V2*: svenskans obligatoriska subjekt och V2-ordföljd vid fundamentering kontra italienskans pro-drop och informationsstrukturella ordföljd [SVO/VSO/OVS]).
2. **IT-SVE-02: Bestämdhet och nominalfras** (*Determinatezza e sintagma nominale*: svensk dubbel bestämdhet [*den stora boken*] kontra italiensk enkel artikel [*il grande libro*], artikelbruk vid possessiv och kroppsdelar samt generisk referens).
3. **IT-SVE-03: Genus och kongruens** (*Genere e accordo*: svenskans utrum/neutrum kontra italienskans maskulinum/femininum, felaktig överföring av svenskt "det", semantiskt vs grammatiskt genus).
4. **IT-SVE-04: Dåtid och aspekt** (*Passato e aspetto verbale*: svenskt preteritum och perfekt kontra italienska val i samma situation: imperfetto, passato prossimo och passato remoto, aktionsart och tidsliga markörer).
5. **IT-SVE-05: Framtid, skulle och modalitet** (*Futuro, condizionale e modalità*: svenskans "ska / kommer att / skulle" och deras mångfaldiga italienska ekvivalenter [futuro semplice, condizionale, dovere, imperfetto modale]).
6. **IT-SVE-06: Att, om och som** (*Le particelle polivalenti: att, om e som*: infinitivmärke [*di/a/ø*], komplementerare [*che*], villkors-/frågepartikel [*se*], relativpronomen [*che/cui/il quale*] och jämförelsepartikel [*come*]).

## Arbetsmoment i Batch 65
1. Skapa `content/claims/SVE.json` med 18 atomära claims för `IT-SVE-01..06`.
2. Skapa `content/examples/SVE.json` med 18 autentiska kontrastiva språkexempel med detaljerad felanalys och svensk spegling.
3. Skapa `content/exercises/SVE.json` med 12 pedagogiska övningar inriktade på typiska svensk-italienska interferensfällor.
4. Författa de 6 MDX-artiklarna i `content/articles/SVE/` enligt tiopunktskontraktet.
5. Sätta status till `"drafted"` och uppdatera review-metadata i `content/registry/articles.json`.
6. Köra valideraren `scripts/validate-content.js` (Mål: 370 artiklar, 93,4 %, 0 fel, 0 varningar).
7. Uppdatera `planning/STATUS.md` och committa till git.
