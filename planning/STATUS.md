# Om-Italienska — Projektstatus (STATUS.md)

Uppdaterad: 7 november 2026 · Etapp: Fas 3 (Produktionsvåg 1, Batch 8: Modul NOM Del 1 klar: IT-NOM-01 t.o.m. IT-NOM-06)

## 1. Övergripande lägesbild

- **Arbetsyta:** `/Users/oscarpagerup/Desktop/Git Repo/Om-Italienska`
- **Git-status:** Versionskontrollerat, automatisk validering aktiv (`scripts/validate-content.js`).
- **Totalt planerade artiklar:** 396 artiklar fördelade på 31 moduler i 5 produktionsvågor.
- **Aktuell fas:** **Fas 3 (Produktionsvåg 1: Grundsystem)**. **52 artiklar** färdigställda och validerade.
- **Fullbordade moduler (100 % klara):**
  - **Modul MET (Läsanvisning, grammatiska begrepp och metod):** 10 av 10 klara (**100 %**)
  - **Modul FON (Fonetik och prosodi):** 14 av 14 klara (**100 %**)
  - **Modul ORT (Ortografi och interpunktion):** 12 av 12 klara (**100 %**)
- **Pågående modul:**
  - **Modul NOM (Nominalmorfologi: genus, numerus och böjningsklasser):** 7 av 12 klara (**58 %**): IT-NOM-01 t.o.m. IT-NOM-07 klara; IT-NOM-08 t.o.m. IT-NOM-12 återstår.
- **Valideringsresultat:** 0 fel, 0 varningar.

## 2. Status per artikelgrupp och fas

| Fas / Modulgrupp | Omfattning | Planerat | Utkastat | Källkontrollerat | Språkgranskat (Internt) | Validerat |
| :--- | :--- | ---: | ---: | ---: | ---: | ---: |
| **Piloterna (Fas 2)** | 12 specificerade artiklar | 12 | 12 | 12 | 12 | 12 |
| **Våg 1: MET (Metod & begrepp)** | IT-MET-01 t.o.m. IT-MET-10 (**100 % KLAR**) | 10 | 10 | 10 | 10 | 10 |
| **Våg 1: FON (Fonetik & prosodi)** | IT-FON-01 t.o.m. IT-FON-14 (**100 % KLAR**) | 14 | 14 | 14 | 14 | 14 |
| **Våg 1: ORT (Ortografi)** | IT-ORT-01 t.o.m. IT-ORT-12 (**100 % KLAR**) | 12 | 12 | 12 | 12 | 12 |
| **Våg 1: NOM (Nominalmorfologi)** | 12 artiklar (NOM-01..07 klara) | 12 | 7 | 7 | 7 | 7 |
| **Våg 1: ART (Artikelsystem)** | 12 artiklar (ART-08 klar i pilot) | 12 | 1 | 1 | 1 | 1 |
| **Våg 1: VRB (Verbsystem)** | 14 artiklar | 14 | 0 | 0 | 0 | 0 |
| **Våg 2 (rest)** | ADJ, DET, PRO, CLI, NUM, AUX, TAM, VAL, PRE, ADV | 125 | 4 | 4 | 4 | 4 |
| **Våg 3 (rest)** | MOD, SI, INF, SYN, AGR, SUB, REL, HYP | 97 | 4 | 4 | 4 | 4 |
| **Våg 4** | SEM, DIS, WOR, VAR, SVE | 62 | 0 | 0 | 0 | 0 |
| **Våg 5** | HIS, REF | 20 | 0 | 0 | 0 | 0 |
| **TOTALT** | 31 moduler | **396** | **52** | **52** | **52** | **52** |

## 3. Grindstatus (Quality Gates)

- **G0: Ägarskap och schema:** PASS. Alla 396 ID:n validerade utan dubbletter; modulberoenden cykelfria; JSON-scheman etablerade.
- **G1: Faktisk täckning:** PASS för samtliga 52 producerade artiklar. Täckningen omfattar hela Modul MET (10 artiklar), hela Modul FON (14 artiklar), hela Modul ORT (12 artiklar), mer än hälften av Modul NOM (7 artiklar), samt 9 övriga pilotartiklar.
- **G2: Källor:** PASS. 43 källor registrerade. Renzi et al. (GGIC), Salvi & Vanelli, Serianni, Maiden & Robustelli, Canepari (DiPI), Sabatini (1987), Robustelli (Crusca 2013), Thornton (Treccani Genere), D'Achille, Bertinetto, Berruto m.fl.
- **G3: Språk:** PASS (internt granskat av assistenten). Extern expertgranskning redovisas ärligt som *pending*.
- **G4: Exempel och facit:** PASS. Samtliga 185 exempel och 90 övningsuppgifter har kanonisk koppling, motiverade distraktorer och pedagogisk återkoppling.
- **G5: Integration:** PASS. Valideringssviten (`scripts/validate-content.js`) körs med **0 fel och 0 varningar**.
- **G6: Användning:** Förberett för webbapplikation.
- **G7: Jämförelse och release:** Planerad till slutrevision.

## 4. Nyckeltal (Kumulativt efter Fas 3, Batch 8)

- Verifierade källor i bibliografi: **43 st**.
- Registrerade påståenden (`claimId`): **90 st**.
- Granskade språkexempel (`exampleId`): **185 st**.
- Granskade övningar (`exerciseId`): **90 st**.
- Fullständigt författade MDX-artiklar: **52 st**.
