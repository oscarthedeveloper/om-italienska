# Om-Italienska — Projektstatus (STATUS.md)

Uppdaterad: 7 november 2026 · Etapp: Fas 3 (Produktionsvåg 1, Batch 2: Modul MET fullbordad)

## 1. Övergripande lägesbild

- **Arbetsyta:** `/Users/oscarpagerup/Desktop/Git Repo/Om-Italienska`
- **Git-status:** Versionskontrollerat, automatisk validering aktiv (`scripts/validate-content.js`).
- **Totalt planerade artiklar:** 396 artiklar fördelade på 31 moduler i 5 produktionsvågor.
- **Aktuell fas:** **Fas 3 (Produktionsvåg 1: Grundsystem)**. **22 artiklar** färdigställda och validerade (12 piloter + hela Modul MET om 10 artiklar).
- **Valideringsresultat:** 0 fel, 0 varningar.

## 2. Status per artikelgrupp och fas

| Fas / Modulgrupp | Omfattning | Planerat | Utkastat | Källkontrollerat | Språkgranskat (Internt) | Validerat |
| :--- | :--- | ---: | ---: | ---: | ---: | ---: |
| **Piloterna (Fas 2)** | 12 specificerade artiklar | 12 | 12 | 12 | 12 | 12 |
| **Våg 1: MET (Metod & begrepp)** | IT-MET-01 t.o.m. IT-MET-10 (**100 % KLAR**) | 10 | 10 | 10 | 10 | 10 |
| **Våg 1: FON (rest)** | 13 artiklar (FON-04 klar i pilot) | 13 | 0 | 0 | 0 | 0 |
| **Våg 1: ORT (rest)** | 11 artiklar (ORT-06 klar i pilot) | 11 | 0 | 0 | 0 | 0 |
| **Våg 1: NOM (rest)** | 13 artiklar (NOM-07 klar i pilot) | 13 | 0 | 0 | 0 | 0 |
| **Våg 1: ART (rest)** | 11 artiklar (ART-08 klar i pilot) | 11 | 0 | 0 | 0 | 0 |
| **Våg 1: VRB (Verbsystem)** | 14 artiklar | 14 | 0 | 0 | 0 | 0 |
| **Våg 2 (rest)** | ADJ, DET, PRO, CLI, NUM, AUX, TAM, VAL, PRE, ADV | 125 | 0 | 0 | 0 | 0 |
| **Våg 3 (rest)** | MOD, SI, INF, SYN, AGR, SUB, REL, HYP | 97 | 0 | 0 | 0 | 0 |
| **Våg 4** | SEM, DIS, WOR, VAR, SVE | 62 | 0 | 0 | 0 | 0 |
| **Våg 5** | HIS, REF | 20 | 0 | 0 | 0 | 0 |
| **TOTALT** | 31 moduler | **396** | **22** | **22** | **22** | **22** |

## 3. Grindstatus (Quality Gates)

- **G0: Ägarskap och schema:** PASS. Alla 396 ID:n validerade utan dubbletter; modulberoenden cykelfria; JSON-scheman etablerade.
- **G1: Faktisk täckning:** PASS för samtliga 22 producerade artiklar. Hela Modul MET (omfattning/läsvägar, form/funktion/betydelse, morfem/allomorfi, frasstruktur/konstituens, valens/argument, språkliga bedömningar, källkritik/korpusmetod, teoretiska modeller, tvåspråkig terminologi och integrerad textanalys) täcks fullständigt.
- **G2: Källor:** PASS. 28 källor registrerade. Renzi et al. (GGIC), Salvi & Vanelli, Serianni, Maiden & Robustelli, Berruto, D'Achille, Bertinetto, CORIS, KIParla, Treccani och Crusca.
- **G3: Språk:** PASS (internt granskat av assistenten). Extern expertgranskning redovisas ärligt som *pending*.
- **G4: Exempel och facit:** PASS. Samtliga 119 exempel och 54 övningsuppgifter har kanonisk koppling, motiverade distraktorer och pedagogisk återkoppling.
- **G5: Integration:** PASS. Valideringssviten (`scripts/validate-content.js`) körs med **0 fel och 0 varningar**.
- **G6: Användning:** Förberett för webbapplikation.
- **G7: Jämförelse och release:** Planerad till slutrevision.

## 4. Nyckeltal (Kumulativt efter Fas 3, Batch 2)

- Verifierade källor i bibliografi: **28 st**.
- Registrerade påståenden (`claimId`): **48 st**.
- Granskade språkexempel (`exampleId`): **119 st**.
- Granskade övningar (`exerciseId`): **54 st**.
- Fullständigt författade MDX-artiklar: **22 st**.
