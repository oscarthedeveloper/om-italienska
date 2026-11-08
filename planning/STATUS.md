# Om-Italienska — Projektstatus (STATUS.md)

Uppdaterad: 8 november 2026 · Etapp: **Innehållsproduktion 100 % klar (396/396 artiklar) + Designetapp D0–D4 slutförd!** (`Om-Italienska-designpaket` v1.2 integrerat; bokregister, layoutbibliotek L01–L07, Startsida v1.2, Bokhylla samt **Etapp D4 · Verklig pilot** med 42 bokuppslag / 84 boksidor, bredtabeller och L06-textanalys validerade).

## 1. Övergripande lägesbild

- **Arbetsyta:** `/Users/oscarpagerup/Desktop/Git Repo/Om-Italienska`
- **Git-status:** Versionskontrollerat, automatisk validering aktiv (`npm test` kör både `validate-content.js` och `validate-design.js` med 0 fel och 0 varningar).
- **Innehållsproduktion (Fas 0–7):** **100,0 % KLAR** — Samtliga **396 artiklar** över **31 moduler** i 5 produktionsvågor är färdigställda, källverifierade och validerade (1 122 claims, 1 217 exempel, 778 övningar, 73 källor).
- **Designproduktion (Designplan 1.2 · Etapper D0–D6):**
  - **D0 · Lås referensläsningen:** **KLAR** — De 7 referensbilderna (`01-l01.jpg`–`07-l07.jpg`) är SHA-256-verifierade i `content/registry/layouts.json` (inklusive dokumentation av att bild 5 och 6 är byteidentiska och ger två innehållsvarianter `L05` och `L06` av samma 15/52/27%-geometri). De 31 modulerna och 396 artiklarna är mappade till **14 volymer** (`G01–G11`, `V01`, `H01`, `R01`) + planerad serie `Italiensk kultur` i `content/registry/books.json`.
  - **D1 · Bokobjekt och navigation:** **KLAR** — Läsvyn med det öppna bokuppslaget, sidkanter, falsskugga, folio, tre läslägen (**Uppslag**, **En sida**, **Löpande läsning**), samt den permanenta kompakta innehållsförteckningen under boken.
  - **D2 · Layoutbibliotek (L01–L07):** **KLAR** — Provsättning och implementation av alla sju layoutprinciper (`L01–L07`) enligt `Sattningsspecifikation.md` v1.1 och `content/registry/typography.json` (1040 px referensskala, 15/52/27%-grid).
  - **D3 · Startsida v1.2 och Bokhylla:** **KLAR** — Den färgstarka, interaktiva startsidan v1.2 (4 huvudingångar **Bokhyllan · Lärstigen · Verkstaden · Anteckningar**, responsiv bokbläddring 4/2/1 omslag utan timer, öppningsbar titelförteckning, interaktiv språkfråga, lärstigsval och temalänkar) samt Bokhyllan med samtliga 14 volymer och planerad kulturserie.
  - **D4 · Verklig pilot:** **KLAR** — Samtliga **12 pilotartiklar** (`IT-FON-04`, `IT-ORT-06`, `IT-NOM-07`, `IT-ART-08`, `IT-CLI-02`, `IT-CLI-07`, `IT-AUX-08`, `IT-TAM-09`, `IT-MOD-07`, `IT-SI-06`, `IT-VAL-10`, `IT-SYN-07`) samt `IT-REF-08` (*Fullständigt analyserade moderna texter* över 6 genrer i `L06`) är satta i äkta fleruppslagsform i `content/pagination/pilot-manifest.json` (**42 uppslag / 84 boksidor**, folio `024–107`, **130 av 130 sektioner = 100 % faktabevarande**, boktypografiska bredtabeller `.oi-book-table` med fokuserad tabellvy, valbar svensk parallellöversättning i `L06` och interaktiva bokövningar).
  - **D5 · Slutligt sidmanus:** **NÄSTA ETAPP** — Tilldela varje färdig sida i alla 14 volymer (samtliga 396 artiklar) en layoutprincip (`L01–L07`), definiera uppslag och låsa den första utgåvans kompletta sidmanifest (`content/pagination/edition-manifest.json`).
  - **D6 · Samlad revision:** Planerad — Slutgiltig läsbarhets-, navigations-, tillgänglighets-, språk- och innehållskontroll.

## 2. Status för Designplan 1.2 (Etapper D0–D6)

| Designetapp | Omfattning | Status | Validering |
| :--- | :--- | :--- | :--- |
| **D0 · Lås referensläsningen** | `Designplan.md`, `books.json` (14 volymer), `layouts.json` (7 SHA-256-referenser, dublett 5/6 dokumenterad), `DECISIONS.md` (ADR-005..008) | **100 % KLAR** | `validate-design.js` (0 fel) |
| **D1 · Bokobjekt och navigation** | Öppen bok, 3 läslägen (`spread`, `single`, `flow`), permanent innehållsförteckning undertill, sidhopp & kapitelsökning | **100 % KLAR** | `validate-design.js` (0 fel) |
| **D2 · Layoutbibliotek** | Provsättning av `L01–L07` enligt `Sattningsspecifikation.md` v1.1 och `typography.json` (1040 px skala, 15/52/27%-grid) | **100 % KLAR** | `validate-design.js` (0 fel) |
| **D3 · Startsida v1.2 & Bokhylla** | Interaktiv innehållsöversikt, bokbläddring (14 volymer), titelförteckning, Verkstaden, Lärstigen, Anteckningar & Bokhyllan | **100 % KLAR** | `validate-design.js` (0 fel) |
| **D4 · Verklig pilot** | De 12 pilotartiklarna + `IT-REF-08` (6 moderna textgenrer i `L06`) satta i 42 bokuppslag / 84 boksidor (folio `024–107`) med bredtabeller, 0 faktabortfall | **100 % KLAR** | `validate-design.js` (0 fel) |
| **D5 · Slutligt sidmanus** | Komplett redaktionell paginering och layouttilldelning (`L01–L07`) för samtliga 14 böcker och 396 artiklar | **Nästa etapp** | Planerad |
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
