# Om-Italienska — Projektstatus (STATUS.md)

Uppdaterad: 7 november 2026 · Etapp: Fas 3 (Produktionsvåg 1, Batch 4: Modul FON, Del 2)

## 1. Övergripande lägesbild

- **Arbetsyta:** `/Users/oscarpagerup/Desktop/Git Repo/Om-Italienska`
- **Git-status:** Versionskontrollerat, automatisk validering aktiv (`scripts/validate-content.js`).
- **Totalt planerade artiklar:** 396 artiklar fördelade på 31 moduler i 5 produktionsvågor.
- **Aktuell fas:** **Fas 3 (Produktionsvåg 1: Grundsystem)**. **30 artiklar** färdigställda och validerade (12 piloter + 10 i MET + 8 nya i FON + 1 pilot i FON = 9 av 14 klara i FON).
- **Valideringsresultat:** 0 fel, 0 varningar.

## 2. Status per artikelgrupp och fas

| Fas / Modulgrupp | Omfattning | Planerat | Utkastat | Källkontrollerat | Språkgranskat (Internt) | Validerat |
| :--- | :--- | ---: | ---: | ---: | ---: | ---: |
| **Piloterna (Fas 2)** | 12 specificerade artiklar | 12 | 12 | 12 | 12 | 12 |
| **Våg 1: MET (Metod & begrepp)** | IT-MET-01 t.o.m. IT-MET-10 (**100 % KLAR**) | 10 | 10 | 10 | 10 | 10 |
| **Våg 1: FON (Fonetik & prosodi)** | IT-FON-01..09 klara (**9 av 14 klara**) | 14 | 9 | 9 | 9 | 9 |
| **Våg 1: ORT (Ortografi)** | 12 artiklar (ORT-06 klar i pilot) | 12 | 1 | 1 | 1 | 1 |
| **Våg 1: NOM (Nominalmorfologi)** | 14 artiklar (NOM-07 klar i pilot) | 14 | 1 | 1 | 1 | 1 |
| **Våg 1: ART (Artikelsystem)** | 12 artiklar (ART-08 klar i pilot) | 12 | 1 | 1 | 1 | 1 |
| **Våg 1: VRB (Verbsystem)** | 14 artiklar | 14 | 0 | 0 | 0 | 0 |
| **Våg 2 (rest)** | ADJ, DET, PRO, CLI, NUM, AUX, TAM, VAL, PRE, ADV | 125 | 4 | 4 | 4 | 4 |
| **Våg 3 (rest)** | MOD, SI, INF, SYN, AGR, SUB, REL, HYP | 97 | 4 | 4 | 4 | 4 |
| **Våg 4** | SEM, DIS, WOR, VAR, SVE | 62 | 0 | 0 | 0 | 0 |
| **Våg 5** | HIS, REF | 20 | 0 | 0 | 0 | 0 |
| **TOTALT** | 31 moduler | **396** | **30** | **30** | **30** | **30** |

## 3. Grindstatus (Quality Gates)

- **G0: Ägarskap och schema:** PASS. Alla 396 ID:n validerade utan dubbletter; modulberoenden cykelfria; JSON-scheman etablerade.
- **G1: Faktisk täckning:** PASS för samtliga 30 producerade artiklar. Täckningen omfattar hela Modul MET (10 artiklar), piloterna, samt 9 artiklar i FON (ljud/bokstav/IPA, vokalsystemet, konsonantsystemet, enkla/långa konsonanter, palataler/affrikator, s/z-distribution, halvvokaler/diftonger/hiatus, stavelse/fonotax, ordaccent/enklis).
- **G2: Källor:** PASS. 33 källor registrerade. Renzi et al. (GGIC), Salvi & Vanelli, Serianni, Maiden & Robustelli, Canepari (DiPI), Maturi, Bertinetto, Berruto, D'Achille, CORIS, KIParla, Treccani och Crusca.
- **G3: Språk:** PASS (internt granskat av assistenten). Extern expertgranskning redovisas ärligt som *pending*.
- **G4: Exempel och facit:** PASS. Samtliga 135 exempel och 62 övningsuppgifter har kanonisk koppling, motiverade distraktorer och pedagogisk återkoppling.
- **G5: Integration:** PASS. Valideringssviten (`scripts/validate-content.js`) körs med **0 fel och 0 varningar**.
- **G6: Användning:** Förberett för webbapplikation.
- **G7: Jämförelse och release:** Planerad till slutrevision.

## 4. Nyckeltal (Kumulativt efter Fas 3, Batch 4)

- Verifierade källor i bibliografi: **33 st**.
- Registrerade påståenden (`claimId`): **56 st**.
- Granskade språkexempel (`exampleId`): **135 st**.
- Granskade övningar (`exerciseId`): **62 st**.
- Fullständigt författade MDX-artiklar: **30 st**.
