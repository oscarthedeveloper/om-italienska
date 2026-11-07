# Om-Italienska — Projektstatus (STATUS.md)

Uppdaterad: 7 november 2026 · Etapp: Fas 3 (Produktionsvåg 1, Batch 12: Modul VRB Del 1 fullbordad)

## 1. Övergripande lägesbild

- **Arbetsyta:** `/Users/oscarpagerup/Desktop/Git Repo/Om-Italienska`
- **Git-status:** Versionskontrollerat, automatisk validering aktiv (`scripts/validate-content.js`).
- **Totalt planerade artiklar:** 396 artiklar fördelade på 31 moduler i 5 produktionsvågor.
- **Aktuell fas:** **Fas 3 (Produktionsvåg 1: Grundsystem)**. **75 artiklar** färdigställda och validerade.
- **Fullbordade moduler (100 % klara):**
  - **Modul MET (Läsanvisning, grammatiska begrepp och metod):** 10 av 10 klara (**100 %**)
  - **Modul FON (Fonetik och prosodi):** 14 av 14 klara (**100 %**)
  - **Modul ORT (Ortografi och interpunktion):** 12 av 12 klara (**100 %**)
  - **Modul NOM (Substantiv: genus, numerus och lexikal klass):** 12 av 12 klara (**100 %**)
  - **Modul ART (Artikelsystemet och referens):** 12 av 12 klara (**100 %**)
- **Pågående modul i Våg 1:**
  - **Modul VRB (Verbmorfologi och fullständiga paradigm):** 7 av 16 klara (`IT-VRB-01` t.o.m. `IT-VRB-07`).
- **Återstår i Våg 1:**
  - **Modul VRB Del 2:** 9 artiklar (`IT-VRB-08` t.o.m. `IT-VRB-16`).
- **Valideringsresultat:** 0 fel, 0 varningar (75 artiklar, 159 claims, 254 exempel, 136 övningar, 50 källor).

## 2. Status per artikelgrupp och fas

| Fas / Modulgrupp | Omfattning | Planerat | Utkastat | Källkontrollerat | Språkgranskat (Internt) | Validerat |
| :--- | :--- | ---: | ---: | ---: | ---: | ---: |
| **Piloterna (Fas 2)** | 12 specificerade artiklar | 12 | 12 | 12 | 12 | 12 |
| **Våg 1: MET (Metod & begrepp)** | IT-MET-01 t.o.m. IT-MET-10 (**100 % KLAR**) | 10 | 10 | 10 | 10 | 10 |
| **Våg 1: FON (Fonetik & prosodi)** | IT-FON-01 t.o.m. IT-FON-14 (**100 % KLAR**) | 14 | 14 | 14 | 14 | 14 |
| **Våg 1: ORT (Ortografi)** | IT-ORT-01 t.o.m. IT-ORT-12 (**100 % KLAR**) | 12 | 12 | 12 | 12 | 12 |
| **Våg 1: NOM (Nominalmorfologi)** | IT-NOM-01 t.o.m. IT-NOM-12 (**100 % KLAR**) | 12 | 12 | 12 | 12 | 12 |
| **Våg 1: ART (Artikelsystem)** | IT-ART-01 t.o.m. IT-ART-12 (**100 % KLAR**) | 12 | 12 | 12 | 12 | 12 |
| **Våg 1: VRB (Verbmorfologi)** | IT-VRB-01 t.o.m. IT-VRB-16 (7 av 16 klara) | 16 | 7 | 7 | 7 | 7 |
| **Våg 2 (rest)** | ADJ, DET, PRO, CLI, NUM, AUX, TAM, VAL, PRE, ADV | 125 | 4 | 4 | 4 | 4 |
| **Våg 3 (rest)** | MOD, SI, INF, SYN, AGR, SUB, REL, HYP | 97 | 4 | 4 | 4 | 4 |
| **Våg 4** | SEM, DIS, WOR, VAR, SVE | 62 | 0 | 0 | 0 | 0 |
| **Våg 5** | HIS, REF | 20 | 0 | 0 | 0 | 0 |
| **TOTALT** | 31 moduler | **396** | **75** | **75** | **75** | **75** |

## 3. Grindstatus (Quality Gates)

- **G0: Ägarskap och schema:** PASS. Alla 396 ID:n validerade utan dubbletter; modulberoenden cykelfria; JSON-scheman etablerade.
- **G1: Faktisk täckning:** PASS för samtliga 75 producerade artiklar. Täckningen omfattar hela Modul MET (10), FON (14), ORT (12), NOM (12), ART (12), VRB Del 1 (7), samt 8 övriga pilotartiklar.
- **G2: Källor:** PASS. 50 källor registrerade. Renzi et al. (GGIC), Salvi & Vanelli, Serianni, Maiden & Robustelli, Palermo, Canepari, Sabatini, Treccani m.fl.
- **G3: Språk:** PASS (internt granskat av assistenten). Extern expertgranskning redovisas ärligt som *pending*.
- **G4: Exempel och facit:** PASS. Samtliga 254 exempel och 136 övningsuppgifter har kanonisk koppling, motiverade distraktorer och pedagogisk återkoppling.
- **G5: Integration:** PASS. Valideringssviten (`scripts/validate-content.js`) körs med **0 fel och 0 varningar**.
- **G6: Användning:** Förberett för webbapplikation.
- **G7: Jämförelse och release:** Planerad till slutrevision.

## 4. Nyckeltal (Kumulativt efter Fas 3, Batch 12)

- Verifierade källor i bibliografi: **50 st**.
- Registrerade påståenden (`claimId`): **159 st**.
- Granskade språkexempel (`exampleId`): **254 st**.
- Granskade övningar (`exerciseId`): **136 st**.
- Fullständigt författade MDX-artiklar: **75 st**.
