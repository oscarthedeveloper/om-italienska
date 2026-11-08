# Nästa etapp: Batch 69 — Modul REF Del 1 (IT-REF-01..05: Verbparadigm, rektionsindex, klitik- och si-index, konstruktionsregister, termregister svenska–italienska — SISTA MODULEN INLEDS!)

## Mål
Inleda **Modul REF (Referensverktyg och syntes)** — projektets allra sista modul (Modul 31 av 31)!
I Batch 69 författas och valideras de första 5 artiklarna: `IT-REF-01` t.o.m. `IT-REF-05`.
Projektet tar klivet från 386 till **391 validerade artiklar (98,7 %)**, vilket lämnar endast 5 artiklar (Batch 70) till 100 % fullbordan av hela Om-Italienska!

## Omfattning i Batch 69
1. **IT-REF-01: Verbparadigm och böjningsindex** (*Indice dei paradigmi verbali*: systematisk korsmatris över modala och temporala paradigmvarianter, rot- och stambetonade former, defektiva verb och hjälpverbsval).
2. **IT-REF-02: Rektions- och valensindex** (*Repertorio della reggenza e valenza*: sökbart index över transitivitet, prepositionella rektionsmönster [*a, di, da, per, con, su, in*], nollkomplementering och svensk kontrastiv funktion).
3. **IT-REF-03: Klitik- och si-index** (*Tavola analitica dei clitici e del sistema si*: syntaktisk och morfologisk guide över enkla klitiker, klusterkombinationer, si impersonale/passivante/riflessivo, undantag och restriktioner).
4. **IT-REF-04: Konstruktionsregister** (*Repertorio delle costruzioni morfosintattiche*: form- och funktionsbaserad katalog över idiomatiserade syntaktiska strukturer [causativa, infinita perifraser, pseudoklyvning, klyvsatser, dislokationer]).
5. **IT-REF-05: Termregister svenska–italienska** (*Glossario bilingue della terminologia grammaticale*: tvåspråkigt begreppslexikon med vetenskapliga definitioner, terminologiska ekvivalenter och korsreferenser till samtliga moduler).

## Arbetsmoment i Batch 69
1. Skapa `content/claims/REF.json` med 15 atomära claims för `IT-REF-01..05` (totalt 1107 claims i projektet).
2. Skapa `content/examples/REF.json` med 15 representativa referensexempel (totalt 1202 exempel i projektet).
3. Skapa `content/exercises/REF.json` med 10 diagnostiska och tillämpade övningar (totalt 768 övningar i projektet).
4. Författa de 5 MDX-artiklarna i `content/articles/REF/` enligt tiopunktskontraktet.
5. Sätta status till `"drafted"` och uppdatera review-metadata i `content/registry/articles.json`.
6. Köra valideraren `scripts/validate-content.js` (Mål: 391 artiklar, 98,7 %, 0 fel, 0 varningar).
7. Uppdatera `planning/STATUS.md` och committa till git.
