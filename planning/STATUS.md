# Om-Italienska — Projektstatus (STATUS.md)

Uppdaterad: 8 november 2026 · Etapp: Fas 4 (Produktionsvåg 2: Modul ADJ 100 % fullbordad!)

## 1. Övergripande lägesbild

- **Arbetsyta:** `/Users/oscarpagerup/Desktop/Git Repo/Om-Italienska`
- **Git-status:** Versionskontrollerat, automatisk validering aktiv (`scripts/validate-content.js`).
- **Totalt planerade artiklar:** 396 artiklar fördelade på 31 moduler i 5 produktionsvågor.
- **Aktuell fas:** **Fas 4 (Produktionsvåg 2: Syntaktiska kategorier och predikatsstruktur)**.
- **Producerade artiklar:** **96 artiklar** färdigställda och validerade (76 artiklar i Våg 1 + 12 artiklar i Modul ADJ + 8 tidigare pilotartiklar i Våg 2 och 3).
- **Fullbordade moduler (100 % klara):**
  - **Modul MET (Läsanvisning, grammatiska begrepp och metod):** 10 av 10 klara (**100 %**)
  - **Modul FON (Fonetik och prosodi):** 14 av 14 klara (**100 %**)
  - **Modul ORT (Ortografi och interpunktion):** 12 av 12 klara (**100 %**)
  - **Modul NOM (Substantiv: genus, numerus och lexikal klass):** 12 av 12 klara (**100 %**)
  - **Modul ART (Artikelsystemet och referens):** 12 av 12 klara (**100 %**)
  - **Modul VRB (Verbmorfologi och fullständiga paradigm):** 16 av 16 klara (**100 %**)
  - **Modul ADJ (Adjektivmorfologi och syntax):** 12 av 12 klara (**100 %**)
- **Kommande moduler i Våg 2:**
  - **Modul DET (Determinativ och kvantifikatorer):** 12 artiklar (`IT-DET-01` t.o.m. `IT-DET-12`).
  - **Modul PRO (Pronomina: personliga, demonstrativa, interrogativa):** 14 artiklar.
  - **Modul CLI (Klitiska pronomen och kluster):** 14 artiklar (varav 2 redan är piloter).
  - **Modul NUM (Räkneord och numeriska konstruktioner):** 8 artiklar.
  - **Modul AUX (Hjälpverb och perifraser):** 12 artiklar (varav 1 pilot).
  - **Modul TAM (Tempus, aspekt och aktionsart):** 16 artiklar (varav 1 pilot).
  - **Modul VAL (Valens, transitivitet och argumentstruktur):** 12 artiklar (varav 1 pilot).
  - **Modul PRE (Prepositioner och prepositionsfraser):** 15 artiklar.
  - **Modul ADV (Adverb och adverbial):** 10 artiklar.
- **Valideringsresultat:** **0 fel, 0 varningar** (96 artiklar, 222 claims, 317 exempel, 178 övningar, 53 källor).

## 2. Status per artikelgrupp och fas

| Fas / Modulgrupp | Omfattning | Planerat | Utkastat | Källkontrollerat | Språkgranskat (Internt) | Validerat |
| :--- | :--- | ---: | ---: | ---: | ---: | ---: |
| **Piloterna (Fas 2)** | 12 specificerade artiklar | 12 | 12 | 12 | 12 | 12 |
| **Våg 1: MET (Metod & begrepp)** | IT-MET-01 t.o.m. IT-MET-10 (**100 % KLAR**) | 10 | 10 | 10 | 10 | 10 |
| **Våg 1: FON (Fonetik & prosodi)** | IT-FON-01 t.o.m. IT-FON-14 (**100 % KLAR**) | 14 | 14 | 14 | 14 | 14 |
| **Våg 1: ORT (Ortografi)** | IT-ORT-01 t.o.m. IT-ORT-12 (**100 % KLAR**) | 12 | 12 | 12 | 12 | 12 |
| **Våg 1: NOM (Nominalmorfologi)** | IT-NOM-01 t.o.m. IT-NOM-12 (**100 % KLAR**) | 12 | 12 | 12 | 12 | 12 |
| **Våg 1: ART (Artikelsystem)** | IT-ART-01 t.o.m. IT-ART-12 (**100 % KLAR**) | 12 | 12 | 12 | 12 | 12 |
| **Våg 1: VRB (Verbmorfologi)** | IT-VRB-01 t.o.m. IT-VRB-16 (**100 % KLAR**) | 16 | 16 | 16 | 16 | 16 |
| **Våg 2: ADJ (Adjektiv)** | IT-ADJ-01 t.o.m. IT-ADJ-12 (**100 % KLAR**) | 12 | 12 | 12 | 12 | 12 |
| **Våg 2 (rest)** | DET, PRO, CLI, NUM, AUX, TAM, VAL, PRE, ADV | 113 | 4 | 4 | 4 | 4 |
| **Våg 3 (Satslära & komplex struktur)** | MOD, SI, INF, SYN, AGR, SUB, REL, HYP | 97 | 4 | 4 | 4 | 4 |
| **Våg 4 (Semantik, pragmatik & kontrast)**| SEM, DIS, WOR, VAR, SVE | 62 | 0 | 0 | 0 | 0 |
| **Våg 5 (Diakroni & metakällor)** | HIS, REF | 20 | 0 | 0 | 0 | 0 |
| **TOTALT** | 31 moduler | **396** | **96** | **96** | **96** | **96** |

## 3. Grindstatus (Quality Gates)

- **G0: Ägarskap och schema:** PASS. Alla 396 ID:n validerade utan dubbletter; cykelfria beroenden; JSON-scheman etablerade.
- **G1: Faktisk täckning:** PASS för samtliga 96 producerade artiklar. Täckningen omfattar hela Våg 1 (76), hela Modul ADJ (12), samt 8 övriga pilotartiklar.
- **G2: Källor:** PASS. 53 vetenskapliga källor i bibliografin (Renzi et al./GGIC, Serianni, Salvi & Vanelli, Maiden & Robustelli, Bertinetto, Canepari, Treccani m.fl.).
- **G3: Språk:** PASS (internt språkgranskad av assistenten). Extern expertgranskning redovisas ärligt som *pending*.
- **G4: Exempel och facit:** PASS. Samtliga 317 exempel och 178 övningsuppgifter har kanonisk koppling, motiverade distraktorer och pedagogisk svarsfeedback.
- **G5: Integration:** PASS. Valideringssviten (`scripts/validate-content.js`) körs med **0 fel och 0 varningar**.
- **G6: Användning:** Förberett för webbapplikation och digital uppslagning.
- **G7: Jämförelse och release:** Planerad till slutrevision.

## 4. Nyckeltal (Kumulativt efter Fas 4, Batch 15 — Modul ADJ fullbordad)

- Verifierade källor i bibliografi: **53 st**.
- Registrerade påståenden (`claimId`): **222 st**.
- Granskade språkexempel (`exampleId`): **317 st**.
- Granskade övningar (`exerciseId`): **178 st**.
- Fullständigt författade MDX-artiklar: **96 st**.
