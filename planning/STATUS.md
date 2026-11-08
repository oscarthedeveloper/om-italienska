# Om-Italienska — Projektstatus (STATUS.md)

Uppdaterad: 8 november 2026 · Etapp: **Innehållsproduktion 100 % klar (396/396 artiklar) + Designetapp D0–D5 slutförd!** (`Om-Italienska-designpaket` v1.2 integrerat; bokregister, layoutbibliotek L01–L07, Startsida v1.2, Bokhylla, Verklig pilot D4 samt **Etapp D5 · Slutligt sidmanus** med **1 247 bokuppslag / 2 494 boksidor** över alla 14 volymer och 396 artiklar validerade).

## 1. Övergripande lägesbild

- **Arbetsyta:** `/Users/oscarpagerup/Desktop/Git Repo/Om-Italienska`
- **Git-status:** Versionskontrollerat, automatisk validering aktiv (`npm test` kör både `validate-content.js` och `validate-design.js` med 0 fel och 0 varningar).
- **Innehållsproduktion (Fas 0–7):** **100,0 % KLAR** — Samtliga **396 artiklar** över **31 moduler** i 5 produktionsvågor är färdigställda, källverifierade och validerade (1 122 claims, 1 217 exempel, 778 övningar, 73 källor).
- **Designproduktion (Designplan 1.2 · Etapper D0–D6):**
  - **D0 · Lås referensläsningen:** **KLAR** — De 7 referensbilderna (`01-l01.jpg`–`07-l07.jpg`) är SHA-256-verifierade i `content/registry/layouts.json`. De 31 modulerna och 396 artiklarna är mappade till **14 volymer** (`G01–G11`, `V01`, `H01`, `R01`) + planerad serie `Italiensk kultur` i `content/registry/books.json`.
  - **D1 · Bokobjekt och navigation:** **KLAR** — Läsvyn med det öppna bokuppslaget, sidkanter, falsskugga, folio, tre läslägen (**Uppslag**, **En sida**, **Löpande läsning**), samt den permanenta kompakta innehållsförteckningen under boken.
  - **D2 · Layoutbibliotek (L01–L07):** **KLAR** — Provsättning och implementation av alla sju layoutprinciper (`L01–L07`) enligt `Sattningsspecifikation.md` v1.1 och `content/registry/typography.json`.
  - **D3 · Startsida v1.2 och Bokhylla:** **KLAR** — Den färgstarka, interaktiva startsidan v1.2 (4 huvudingångar, responsiv bokbläddring 4/2/1 omslag utan timer, öppningsbar titelförteckning, interaktiv språkfråga, lärstigsval och temalänkar) samt Bokhyllan med samtliga 14 volymer.
  - **D4 · Verklig pilot:** **KLAR** — De 12 pilotartiklarna + `IT-REF-08` (6 moderna textgenrer i `L06`) satta i 42 bokuppslag / 84 boksidor i `content/pagination/pilot-manifest.json` med boktypografiska bredtabeller och 0 faktabortfall.
  - **D5 · Slutligt sidmanus:** **KLAR** — Samtliga **14 volymer**, **31 moduler** och **396 artiklar** har tilldelats layoutprinciper (`L01–L07`), beständiga sid- och uppslags-ID:n samt folion i `content/pagination/edition-manifest.json` och `content/pagination/books/G01.json`..`R01.json` (**1 247 bokuppslag / 2 494 numrerade boksidor**, **3 961 bevarade sektioner = 100 %**, **477 boktypografiska tabeller** varav 396 bredtabeller, **0 omotiverade tomsidor**, **0 överfulla sidor**).
  - **D6 · Samlad revision:** **NÄSTA ETAPP (SLUTETAPP)** — Samlad läsbarhets-, navigations-, tillgänglighets-, språk- och innehållskontroll över hela verket samt utgivningsrapport (`RELEASE-1.0.md`).

## 2. Status för Designplan 1.2 (Etapper D0–D6)

| Designetapp | Omfattning | Status | Validering |
| :--- | :--- | :--- | :--- |
| **D0 · Lås referensläsningen** | `Designplan.md`, `books.json` (14 volymer), `layouts.json` (7 SHA-256-referenser, dublett 5/6 dokumenterad), `DECISIONS.md` (ADR-005..008) | **100 % KLAR** | `validate-design.js` (0 fel) |
| **D1 · Bokobjekt och navigation** | Öppen bok, 3 läslägen (`spread`, `single`, `flow`), permanent innehållsförteckning undertill, sidhopp & kapitelsökning | **100 % KLAR** | `validate-design.js` (0 fel) |
| **D2 · Layoutbibliotek** | Provsättning av `L01–L07` enligt `Sattningsspecifikation.md` v1.1 och `typography.json` (1040 px skala, 15/52/27%-grid) | **100 % KLAR** | `validate-design.js` (0 fel) |
| **D3 · Startsida v1.2 & Bokhylla** | Interaktiv innehållsöversikt, bokbläddring (14 volymer), titelförteckning, Verkstaden, Lärstigen, Anteckningar & Bokhyllan | **100 % KLAR** | `validate-design.js` (0 fel) |
| **D4 · Verklig pilot** | De 12 pilotartiklarna + `IT-REF-08` (6 moderna textgenrer i `L06`) satta i 42 bokuppslag / 84 boksidor (folio `024–107`) | **100 % KLAR** | `validate-design.js` (0 fel) |
| **D5 · Slutligt sidmanus** | Komplett redaktionell paginering (`L01–L07`) för alla 14 böcker och 396 artiklar (**1 247 uppslag / 2 494 sidor**) | **100 % KLAR** | `validate-design.js` (0 fel) |
| **D6 · Samlad revision** | Samlad kvalitets-, tillgänglighets-, responsivitets- och innehållsrevision inför utgåva 1.0 | **Nästa etapp (Slutetapp)** | Planerad |

## 3. Utgåva 1.0 — Volym- och sidöversikt (Etapp D5 · 1 247 uppslag · 2 494 boksidor)

| Volym | Titel | Moduler | Artiklar | Uppslag | Boksidor (Folio) |
| :--- | :--- | :--- | ---: | ---: | :--- |
| **G01** | Att läsa italienska | `MET`, `FON`, `ORT` | 36 | 113 | `001–226` (226 sidor) |
| **G02** | Ordens former | `NOM`, `ART`, `ADJ`, `DET`, `NUM` | 56 | 175 | `001–350` (350 sidor) |
| **G03** | Pronomen och små hänvisningar | `PRO`, `CLI` | 28 | 88 | `001–176` (176 sidor) |
| **G04** | Verbens former | `VRB`, `AUX` | 28 | 88 | `001–176` (176 sidor) |
| **G05** | Tid, aspekt och modus | `TAM`, `MOD` | 34 | 106 | `001–212` (212 sidor) |
| **G06** | Verb och konstruktioner | `SI`, `VAL`, `INF` | 44 | 137 | `001–274` (274 sidor) |
| **G07** | Prepositioner och adverb | `PRE`, `ADV` | 26 | 82 | `001–164` (164 sidor) |
| **G08** | Att bygga en mening | `SYN`, `AGR` | 26 | 82 | `001–164` (164 sidor) |
| **G09** | Satser som möts | `SUB`, `REL`, `HYP` | 36 | 113 | `001–226` (226 sidor) |
| **G10** | Betydelse och samtal | `SEM`, `DIS` | 26 | 82 | `001–164` (164 sidor) |
| **G11** | Ordbildning och svenska kontraster | `WOR`, `SVE` | 24 | 76 | `001–152` (152 sidor) |
| **V01** | Italiensk språkvariation | `VAR` | 12 | 39 | `001–078` (78 sidor) |
| **H01** | Italienska genom tiden | `HIS` | 10 | 33 | `001–066` (66 sidor) |
| **R01** | Register och referens | `REF` | 10 | 33 | `001–066` (66 sidor) |
| **Summa** | **14 färdigsatta volymer** | **31 moduler** | **396** | **1 247** | **2 494 numrerade sidor** |
