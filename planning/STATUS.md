# Om-Italienska — Projektstatus (STATUS.md)

Uppdaterad: 8 november 2026 · Etapp: **PROJEKTET 100 % SLUTFÖRT — UTGÅVA 1.0 LÅST OCH VALIDERAD!** (Innehållsproduktion Fas 0–7: 396/396 artiklar klara · Designproduktion Etapp D0–D6: 14 volymer, 1 247 bokuppslag, 2 494 boksidor, Startsida v1.2, Bokhylla, Öppen bok och Samlad revision godkända med 0 fel och 0 varningar).

## 1. Övergripande lägesbild

- **Arbetsyta:** `/Users/oscarpagerup/Desktop/Git Repo/Om-Italienska`
- **Utgåva:** `OM-ITALIENSKA-EDITION-1.0` ([planning/RELEASE-1.0.md](file:///Users/oscarpagerup/Desktop/Git%20Repo/Om-Italienska/planning/RELEASE-1.0.md))
- **Innehållsproduktion (Fas 0–7):** **100,0 % KLAR** — Samtliga **396 artiklar** över **31 moduler** i 5 produktionsvågor är färdigställda, källverifierade och validerade (**1 122 claims, 1 217 exempel, 778 övningar, 73 källor**).
- **Designproduktion (Designplan 1.2 · Etapper D0–D6):** **100,0 % KLAR**
  - **D0 · Lås referensläsningen:** **100 % KLAR** — De 7 referensbilderna (`01-l01.jpg`–`07-l07.jpg`) är SHA-256-verifierade i `content/registry/layouts.json`. De 31 modulerna och 396 artiklarna är mappade till **14 volymer** (`G01–G11`, `V01`, `H01`, `R01`) + planerad serie `Italiensk kultur` i `content/registry/books.json`.
  - **D1 · Bokobjekt och navigation:** **100 % KLAR** — Läsvyn med det öppna bokuppslaget, tre läslägen (**Uppslag**, **En sida**, **Löpande läsning**), samt den permanenta kompakta innehållsförteckningen under boken.
  - **D2 · Layoutbibliotek (L01–L07):** **100 % KLAR** — Provsättning och implementation av alla sju layoutprinciper (`L01–L07`) enligt `Sattningsspecifikation.md` v1.1 och `content/registry/typography.json` (1040 px skala, 15/52/27%-grid).
  - **D3 · Startsida v1.2 och Bokhylla:** **100 % KLAR** — Den färgstarka, interaktiva startsidan v1.2 (4 huvudingångar, responsiv bokbläddring 4/2/1 omslag utan timer, öppningsbar titelförteckning, interaktiv språkfråga, lärstigsval och temalänkar) samt Bokhyllan med samtliga 14 volymer.
  - **D4 · Verklig pilot:** **100 % KLAR** — De 12 pilotartiklarna + `IT-REF-08` (6 moderna textgenrer i `L06`) satta i 42 bokuppslag / 84 boksidor i `content/pagination/pilot-manifest.json` med boktypografiska bredtabeller och 0 faktabortfall.
  - **D5 · Slutligt sidmanus:** **100 % KLAR** — Samtliga 14 volymer, 31 moduler och 396 artiklar paginerade i `content/pagination/edition-manifest.json` och `content/pagination/books/*.json` (**1 247 bokuppslag / 2 494 numrerade boksidor**, 477 tabeller, 0 omotiverade tomsidor, 0 överfulla sidor).
  - **D6 · Samlad revision:** **100 % KLAR** — Samlad läsbarhets-, navigations- (kanoniska URL-delningslänkar `#oi-share-link`, `hashchange`-historik, `localStorage`-återupptagning, tangentbordsbläddring `ArrowLeft`/`ArrowRight`/`Escape`), tillgänglighets-, språk- och innehållskontroll samt utgivningsrapport [planning/RELEASE-1.0.md](file:///Users/oscarpagerup/Desktop/Git%20Repo/Om-Italienska/planning/RELEASE-1.0.md).

## 2. Slutstatus för Designplan 1.2 (Etapper D0–D6)

| Designetapp | Omfattning | Status | Validering |
| :--- | :--- | :--- | :--- |
| **D0 · Lås referensläsningen** | `Designplan.md`, `books.json` (14 volymer), `layouts.json` (7 SHA-256-referenser, dublett 5/6 dokumenterad), `DECISIONS.md` | **100 % KLAR** | `validate-design.js` (0 fel) |
| **D1 · Bokobjekt och navigation** | Öppen bok, 3 läslägen (`spread`, `single`, `flow`), permanent innehållsförteckning undertill, sidhopp & kapitelsökning | **100 % KLAR** | `validate-design.js` (0 fel) |
| **D2 · Layoutbibliotek** | Provsättning av `L01–L07` enligt `Sattningsspecifikation.md` v1.1 och `typography.json` (1040 px skala, 15/52/27%-grid) | **100 % KLAR** | `validate-design.js` (0 fel) |
| **D3 · Startsida v1.2 & Bokhylla** | Interaktiv innehållsöversikt, bokbläddring (14 volymer), titelförteckning, Verkstaden, Lärstigen, Anteckningar & Bokhyllan | **100 % KLAR** | `validate-design.js` (0 fel) |
| **D4 · Verklig pilot** | De 12 pilotartiklarna + `IT-REF-08` (6 moderna textgenrer i `L06`) satta i 42 bokuppslag / 84 boksidor (folio `024–107`) | **100 % KLAR** | `validate-design.js` (0 fel) |
| **D5 · Slutligt sidmanus** | Komplett redaktionell paginering (`L01–L07`) för alla 14 böcker och 396 artiklar (**1 247 uppslag / 2 494 sidor**) | **100 % KLAR** | `validate-design.js` (0 fel) |
| **D6 · Samlad revision** | Delningslänkar, läspositionsminne, tangentbordsstyrning, tillgänglighet och utgivningsrapport `RELEASE-1.0.md` | **100 % KLAR** | `validate-design.js` (0 fel) |
