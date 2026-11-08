# Om-Italienska — Projektstatus (STATUS.md)

Uppdaterad: 8 november 2026 · Etapp: **Innehållsproduktion 100 % klar (396/396 artiklar) + Designetapp D0–D3 slutförd!** (`Om-Italienska-designpaket` v1.2 integrerat; bokregister, layoutbibliotek L01–L07, den öppna boken med permanent innehållsförteckning undertill, tre läslägen samt Startsida v1.2 och Bokhylla validerade).

## 1. Övergripande lägesbild

- **Arbetsyta:** `/Users/oscarpagerup/Desktop/Git Repo/Om-Italienska`
- **Git-status:** Versionskontrollerat, automatisk validering aktiv (`npm run validate`: både `validate-content.js` och `validate-design.js`).
- **Innehållsproduktion (Fas 0–7):** **100,0 % KLAR** — Samtliga **396 artiklar** över **31 moduler** i 5 produktionsvågor är färdigställda, källverifierade och validerade (1 122 claims, 1 217 exempel, 778 övningar, 73 källor).
- **Designproduktion (Designplan 1.2 · Etapper D0–D6):**
  - **D0 · Lås referensläsningen:** **KLAR** — De 7 referensbilderna (`01-l01.jpg`–`07-l07.jpg`) är SHA-256-verifierade i `content/registry/layouts.json` (inklusive dokumentation av att bild 5 och 6 är byteidentiska och ger två innehållsvarianter `L05` och `L06` av samma 15/52/27%-geometri). De 31 modulerna och 396 artiklarna är mappade till **14 volymer** (`G01–G11`, `V01`, `H01`, `R01`) + planerad serie `Italiensk kultur` i `content/registry/books.json`.
  - **D1 · Bokobjekt och navigation:** **KLAR** — Läsvyn med det öppna bokuppslaget, sidkanter, falsskugga, folio, tre läslägen (**Uppslag**, **En sida**, **Löpande läsning**), samt den permanenta kompakta innehållsförteckningen under boken (viloläge, utvidgad vy över både layoutbiblioteket och bokens verkliga kapitel/artiklar, samt sidhopp och kapitelsökning).
  - **D2 · Layoutbibliotek (L01–L07):** **KLAR** — Provsättning och implementation av alla sju layoutprinciper (`L01` Förbindelsekartan, `L02` Den numrerade vandringen, `L03` Den strukturerade essän, `L04` Den färgade portalen, `L05` Den kommenterade läsningen, `L06` Den analyserade texten, `L07` Tes och fördjupning) enligt `Sattningsspecifikation.md` v1.1 och `content/registry/typography.json` (1040 px referensskala, `Times New Roman`, `Helvetica Neue`, `Arial Black`, `DIN Condensed`, `Andale Mono`).
  - **D3 · Startsida v1.2 och Bokhylla:** **KLAR** — Den färgstarka, interaktiva startsidan v1.2 (`#F45B65` korallröd titelzon, 4 huvudingångar **Bokhyllan · Lärstigen · Verkstaden · Anteckningar**, responsiv bokbläddring 4/2/1 omslag utan timer, öppningsbar titelförteckning, interaktiv språkfråga i Verkstaden `#EDC54B`, lärstigsval `#C4D1BB` och temalänkar `#D7CFE4`) samt den kompletta Bokhyllan med samtliga 14 volymer och planerad kulturserie i `site/index.html`.
  - **D4 · Verklig pilot:** **NÄSTA ETAPP** — Sätta de tolv pilotartiklarna i bokform med verkligt strukturerat sidmanus, längre italienskt textprov (`L06`) och breda böjningstabeller utan faktabortfall.
  - **D5 · Slutligt sidmanus:** Planerad — Tilldela varje färdig sida i alla 14 volymer (396 artiklar) en layoutprincip (`L01–L07`), definiera uppslag och låsa den första utgåvans kompletta sidmanifest (`content/pagination/`).
  - **D6 · Samlad revision:** Planerad — Slutgiltig läsbarhets-, navigations-, tillgänglighets-, språk- och innehållskontroll.

## 2. Status för Designplan 1.2 (Etapper D0–D6)

| Designetapp | Omfattning | Status | Validering |
| :--- | :--- | :--- | :--- |
| **D0 · Lås referensläsningen** | `Designplan.md`, `books.json` (14 volymer), `layouts.json` (7 SHA-256-referenser, dublett 5/6 dokumenterad), `DECISIONS.md` (ADR-005..008) | **100 % KLAR** | `validate-design.js` (0 fel) |
| **D1 · Bokobjekt och navigation** | Öppen bok, 3 läslägen (`spread`, `single`, `flow`), permanent innehållsförteckning undertill, sidhopp & kapitelsökning | **100 % KLAR** | `validate-design.js` (0 fel) |
| **D2 · Layoutbibliotek** | Provsättning av `L01–L07` enligt `Sattningsspecifikation.md` v1.1 och `typography.json` (1040 px skala, 15/52/27%-grid) | **100 % KLAR** | `validate-design.js` (0 fel) |
| **D3 · Startsida v1.2 & Bokhylla** | Interaktiv innehållsöversikt, bokbläddring (14 volymer), titelförteckning, Verkstaden, Lärstigen, Anteckningar & Bokhyllan | **100 % KLAR** | `validate-design.js` (0 fel) |
| **D4 · Verklig pilot** | Provsättning av de 12 pilotartiklarna i bokform + längre italienskt textprov (`L06`) och bred tabell | **Nästa etapp** | Planerad |
| **D5 · Slutligt sidmanus** | Komplett redaktionell paginering och layouttilldelning (`L01–L07`) för samtliga 14 böcker och 396 artiklar | Planerad | Planerad |
| **D6 · Samlad revision** | Samlad kvalitets-, tillgänglighets-, responsivitets- och innehållsrevision | Planerad | Planerad |

## 3. Volymkarta i Bokhyllan (14 volymer · 31 moduler · 396 artiklar)

| Volym | Titel | Serie | Moduler | Validerade artiklar |
| :--- | :--- | :--- | :--- | ---: |
| **G01** | Att läsa italienska | Grammatik | `MET`, `FON`, `ORT` | 36 |
| **G02** | Ordens former | Grammatik | `NOM`, `ART`, `ADJ`, `DET`, `NUM` | 56 |
| **G03** | Pronomen och små hänvisningar | Grammatik | `PRO`, `CLI` | 28 |
| **G04** | Verbens former | Grammatik | `VRB`, `AUX` | 28 |
| **G05** | Tid, aspekt och modus | Grammatik | `TAM`, `MOD` | 34 |
| **G06** | Verb och konstruktioner | Grammatik | `SI`, `VAL`, `INF` | 44 |
| **G07** | Prepositioner och adverb | Grammatik | `PRE`, `ADV` | 26 |
| **G08** | Att bygga en mening | Grammatik | `SYN`, `AGR` | 26 |
| **G09** | Satser som möts | Grammatik | `SUB`, `REL`, `HYP` | 36 |
| **G10** | Betydelse och samtal | Grammatik | `SEM`, `DIS` | 26 |
| **G11** | Ordbildning och svenska kontraster | Grammatik | `WOR`, `SVE` | 24 |
| **V01** | Italiensk språkvariation | Variation | `VAR` | 12 |
| **H01** | Italienska genom tiden | Historia | `HIS` | 10 |
| **R01** | Register och referens | Referens | `REF` | 10 |
| **K** | Italiensk kultur | Kultur | *Planerad serie (utanför de 396)* | — |
| **Summa** | **14 färdiga innehållsvolymer** | **Alla 31 moduler** | **Exakt en huvudägare per modul** | **396** |
