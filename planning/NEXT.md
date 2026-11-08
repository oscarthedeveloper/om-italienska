# Nästa etapp: Batch 67 — Modul HIS Del 1 (IT-HIS-01..05: Från latin till italienska, historiska stadier, historisk nominalmorfologi, historisk verbmorfologi, historisk klitiksyntax — VÅG 5 INLEDS!)

## Mål
Inleda **Produktionsvåg 5 (Fas 7: Historisk och litterär italienska samt referensregister)** — projektets sista våg!
I Batch 67 författas och valideras de första 5 artiklarna i **Modul HIS (Historisk och litterär italienska)**: `IT-HIS-01` t.o.m. `IT-HIS-05`.
Projektet tar därmed klivet från 376 till **381 validerade artiklar (96,2 %)**.

## Omfattning i Batch 67
1. **IT-HIS-01: Från latin till italienska: ljudlagar och systemskifte** (*Dal latino all'italiano: fonetica storica e mutamento sistemico*: vokalsystemets omvandling från kvantitet till kvalitet, diftongering i öppen stavelse [*bonum > buono*, *pedem > piede*], konsonantsystemets omvandling, palatalisering, anafonesi fiorentina).
2. **IT-HIS-02: Italienskans historiska stadier och periodisering** (*Le fasi storiche della lingua italiana: dalle origini al Novecento*: vulgärlatin, Medeltid/Dugento-Trecento, Renässans/Questione della lingua, Bembos norm, 1800-talets Manzoni-reform och nationell enhet).
3. **IT-HIS-03: Historisk nominalmorfologi: kasusbortfall och artikelframväxt** (*Morfologia nominale storica: caduta dei casi e nascita dell'articolo*: ackusativ som basform för romanska substantiv, kasusbortfall, neutrums öde och spår, determinativa demonstrativers övergång till bestämd artikel [*ille > il/lo*]).
4. **IT-HIS-04: Historisk verbmorfologi: oregelbundenheter och nybildningar** (*Morfologia verbale storica: forme forti e deboli*: ursprung till oregelbundna passati remoti [*feci, dissi, venni*], framväxten av sammansatt tempus (*habere dictum*) och det nya romanska futurumet och konditionalis (*cantare habui / habebam / habui*)).
5. **IT-HIS-05: Historisk klitiksyntax: Tobler-Mussafia och enklis** (*Sintassi storica dei clitici: la legge Tobler-Mussafia*: obligatorisk enklis i satsbörjan i fornitalienska [*Rispuosegli*, *Evvi*], enklis efter *e* och *ma*, och övergången mot modern proclis vid finita verb).

## Arbetsmoment i Batch 67
1. Skapa `content/claims/HIS.json` med 15 atomära claims för `IT-HIS-01..05`.
2. Skapa `content/examples/HIS.json` med 15 autentiska historiska språkexempel (Dante, Boccaccio, Petrarca, Machiavelli m.fl.).
3. Skapa `content/exercises/HIS.json` med 10 pedagogiska övningar.
4. Författa de 5 MDX-artiklarna i `content/articles/HIS/` enligt tiopunktskontraktet.
5. Sätta status till `"drafted"` och uppdatera review-metadata i `content/registry/articles.json`.
6. Köra valideraren `scripts/validate-content.js` (Mål: 381 artiklar, 96,2 %, 0 fel, 0 varningar).
7. Uppdatera `planning/STATUS.md` och committa till git.
