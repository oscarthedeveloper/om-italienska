# Nästa etapp: Batch 62 — Modul WOR Del 2 (IT-WOR-07..12: Sammansättning, konversion, lånord och frasologi — FINAL FÖR MODUL WOR!)

## Mål
Fullborda **Modul WOR (Ordbildning: avledning, sammansättning och alterering)** genom att författa och validera de sista 6 artiklarna: `IT-WOR-07` t.o.m. `IT-WOR-12`.
Modul WOR blir därmed projektets **27:e fullbordade modul (12 av 12 artiklar, 100 %)**, och projektet når **352 validerade artiklar (88,9 %)**.

## Omfattning i Batch 62
1. **IT-WOR-07: Sammansättningar** (*Composizione*: endocentriska och exocentriska sammansättningar, verb+substantiv [*portacenere, lavastoviglie*], substantiv+substantiv [*capostazione*], substantiv+adjektiv [*terrasferma*], bindning och pluralböjning).
2. **IT-WOR-08: Konversion och substantivering** (*Conversione e sostantivazione*: ordklassbyte utan affix, infinitiver som substantiv [*il dovere, il potere*], particip och adjektiv som substantiv [*il cantante, i giovani*], adverb som substantiv).
3. **IT-WOR-09: Förkortning och nybildning** (*Accorciamento, sigle e neologia*: akronymer, initialförkortningar [*FIAT, ISTAT, RAI*], avkortningar [*auto, moto, foto, bici*], teleskopord / portmanteau [*apericena, ristobar*]).
4. **IT-WOR-10: Lånord och integration** (*Prestiti e integrazione*: anpassade och oanpassade lånord [*prestiti adattati e non adattati*], fonologisk och morfologisk anpassning, genus- och pluraltilldelning hos lånord från engelska, franska och spanska).
5. **IT-WOR-11: Morfologisk allomorfi** (*Allomorfia e suppletivismo*: stamskiften vid avledning, latinska dubbletter [*fiume/fluviale, cavallo/equestre, cuore/cardiaco*], rotallomorfi och historisk fonetik).
6. **IT-WOR-12: Lexikala konstruktioner och idiom** (*Costruzioni lessicali e fraseologia*: fasta fraser, kollokationer, idiomatiserade syntagmer [*a furia di, a squarciagola, a gambe levate*], icke-kompositionell semantik).

## Arbetsmoment i Batch 62
1. Berika `content/claims/WOR.json` med 18 atomära claims för `IT-WOR-07..12` (totalt 36 claims i WOR).
2. Berika `content/examples/WOR.json` med 18 autentiska språk- och lexikonexempel (totalt 36 exempel i WOR).
3. Berika `content/exercises/WOR.json` med 12 pedagogiska flervalsuppgifter (totalt 24 övningar i WOR).
4. Författa de 6 MDX-artiklarna i `content/articles/WOR/` enligt tiopunktskontraktet.
5. Sätta status till `"drafted"` och uppdatera review-metadata i `content/registry/articles.json`.
6. Köra valideraren `scripts/validate-content.js` (Mål: 352 artiklar, 0 fel, 0 varningar).
7. Uppdatera `planning/STATUS.md` och committa till git.
