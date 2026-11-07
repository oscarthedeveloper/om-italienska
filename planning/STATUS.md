# Om-Italienska — Projektstatus (STATUS.md)

Uppdaterad: 7 november 2026 · Etapp: Fas 3 (Produktionsvåg 1, Batch 11: Modul ART 100 % fullbordad)

## 1. Övergripande lägesbild

- **Arbetsyta:** `/Users/oscarpagerup/Desktop/Git Repo/Om-Italienska`
- **Git-status:** Versionskontrollerat, automatisk validering aktiv (`scripts/validate-content.js`).
- **Totalt planerade artiklar:** 396 artiklar fördelade på 31 moduler i 5 produktionsvågor.
- **Aktuell fas:** **Fas 3 (Produktionsvåg 1: Grundsystem)**. **68 artiklar** färdigställda och validerade.
- **Fullbordade moduler (100 % klara):**
  - **Modul MET (Läsanvisning, grammatiska begrepp och metod):** 10 av 10 klara (**100 %**)
  - **Modul FON (Fonetik och prosodi):** 14 av 14 klara (**100 %**)
  - **Modul ORT (Ortografi och interpunktion):** 12 av 12 klara (**100 %**)
  - **Modul NOM (Substantiv: genus, numerus och lexikal klass):** 12 av 12 klara (**100 %**)
  - **Modul ART (Artikelsystemet och referens):** 12 av 12 klara (**100 %**)
- **Återstår i Våg 1:**
  - **Modul VRB (Verbsystemets kärna):** 14 artiklar (IT-VRB-01 t.o.m. IT-VRB-14).
- **Valideringsresultat:** 0 fel, 0 varningar.

## 2. Status per artikelgrupp och fas

| Fas / Modulgrupp | Omfattning | Planerat | Utkastat | Källkontrollerat | Språkgranskat (Internt) | Validerat |
| :--- | :--- | ---: | ---: | ---: | ---: | ---: |
| **Piloterna (Fas 2)** | 12 specificerade artiklar | 12 | 12 | 12 | 12 | 12 |
| **Våg 1: MET (Metod & begrepp)** | IT-MET-01 t.o.m. IT-MET-10 (**100 % KLAR**) | 10 | 10 | 10 | 10 | 10 |
| **Våg 1: FON (Fonetik & prosodi)** | IT-FON-01 t.o.m. IT-FON-14 (**100 % KLAR**) | 14 | 14 | 14 | 14 | 14 |
| **Våg 1: ORT (Ortografi)** | IT-ORT-01 t.o.m. IT-ORT-12 (**100 % KLAR**) | 12 | 12 | 12 | 12 | 12 |
| **Våg 1: NOM (Nominalmorfologi)** | IT-NOM-01 t.o.m. IT-NOM-12 (**100 % KLAR**) | 12 | 12 | 12 | 12 | 12 |
| **Våg 1: ART (Artikelsystem)** | IT-ART-01 t.o.m. IT-ART-12 (**100 % KLAR**) | 12 | 12 | 12 | 12 | 12 |
| **Våg 1: VRB (Verbsystem)** | 14 artiklar | 14 | 0 | 0 | 0 | 0 |
| **Våg 2 (rest)** | ADJ, DET, PRO, CLI, NUM, AUX, TAM, VAL, PRE, ADV | 125 | 4 | 4 | 4 | 4 |
| **Våg 3 (rest)** | MOD, SI, INF, SYN, AGR, SUB, REL, HYP | 97 | 4 | 4 | 4 | 4 |
| **Våg 4** | SEM, DIS, WOR, VAR, SVE | 62 | 0 | 0 | 0 | 0 |
| **Våg 5** | HIS, REF | 20 | 0 | 0 | 0 | 0 |
| **TOTALT** | 31 moduler | **396** | **68** | **68** | **68** | **68** |

## 3. Grindstatus (Quality Gates)

- **G0: Ägarskap och schema:** PASS. Alla 396 ID:n validerade utan dubbletter; modulberoenden cykelfria; JSON-scheman etablerade.
- **G1: Faktisk täckning:** PASS för samtliga 68 producerade artiklar. Täckningen omfattar hela Modul MET (10 artiklar), hela Modul FON (14 artiklar), hela Modul ORT (12 artiklar), hela Modul NOM (12 artiklar), hela Modul ART (12 artiklar), samt 8 övriga pilotartiklar.
- **G2: Källor:** PASS. 48 källor registrerade. Renzi et al. (GGIC), Salvi & Vanelli, Serianni, Maiden & Robustelli, Palermo, Canepari, Sabatini, Robustelli m.fl.
- **G3: Språk:** PASS (internt granskat av assistenten). Extern expertgranskning redovisas ärligt som *pending*.
- **G4: Exempel och facit:** PASS. Samtliga 233 exempel och 122 övningsuppgifter har kanonisk koppling, motiverade distraktorer och pedagogisk återkoppling.
- **G5: Integration:** PASS. Valideringssviten (`scripts/validate-content.js`) körs med **0 fel och 0 varningar**.
- **G6: Användning:** Förberett för webbapplikation.
- **G7: Jämförelse och release:** Planerad till slutrevision.

## 4. Nyckeltal (Kumulativt efter Fas 3, Batch 11)

- Verifierade källor i bibliografi: **48 st**.
- Registrerade påståenden (`claimId`): **138 st**.
- Granskade språkexempel (`exampleId`): **233 st**.
- Granskade övningar (`exerciseId`): **122 st**.
- Fullständigt författade MDX-artiklar: **68 st**.
