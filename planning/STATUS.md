# Om-Italienska — Projektstatus (STATUS.md)

Uppdaterad: 7 november 2026 · Etapp: Fas 2 fullbordad (Samtliga 12 pilotartiklar färdiga och validerade)

## 1. Övergripande lägesbild

- **Arbetsyta:** `/Users/oscarpagerup/Desktop/Git Repo/Om-Italienska`
- **Git-status:** Versionskontrollerat, automatisk validering aktiv (`scripts/validate-content.js`).
- **Totalt planerade artiklar:** 396 artiklar fördelade på 31 moduler i 5 produktionsvågor.
- **Aktuell fas:** **Fas 2 fullbordad** (12 av 12 pilotartiklar färdigställda). Redo för storskalig produktion (Fas 3: Våg 1).

## 2. Status per artikelgrupp och fas

| Fas | Omfattning | Planerat | Utkastat | Källkontrollerat | Språkgranskat (Internt) | Validerat |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| **Pilot Batch 1** | FON-04, ORT-06, NOM-07, ART-08 | 4 | 4 | 4 | 4 | 4 |
| **Pilot Batch 2** | CLI-02, CLI-07, AUX-08, TAM-09 | 4 | 4 | 4 | 4 | 4 |
| **Pilot Batch 3** | MOD-07, SI-06, VAL-10, SYN-07 | 4 | 4 | 4 | 4 | 4 |
| **PILOT SUMMA** | **De 12 specificerade piloterna** | **12** | **12** | **12** | **12** | **12** |
| **Våg 1 (rest)** | MET, FON, ORT, NOM, ART, VRB (72 kvar) | 72 | 0 | 0 | 0 | 0 |
| **Våg 2 (rest)** | ADJ, DET, PRO, CLI, NUM, AUX, TAM, VAL, PRE, ADV (125 kvar) | 125 | 0 | 0 | 0 | 0 |
| **Våg 3 (rest)** | MOD, SI, INF, SYN, AGR, SUB, REL, HYP (97 kvar) | 97 | 0 | 0 | 0 | 0 |
| **Våg 4** | SEM, DIS, WOR, VAR, SVE (62 artiklar) | 62 | 0 | 0 | 0 | 0 |
| **Våg 5** | HIS, REF (20 artiklar) | 20 | 0 | 0 | 0 | 0 |
| **TOTALT** | 31 moduler | **396** | **12** | **12** | **12** | **12** |

## 3. Grindstatus (Quality Gates)

- **G0: Ägarskap och schema:** PASS. Alla 396 ID:n validerade utan dubbletter; modulberoenden cykelfria; JSON-scheman etablerade.
- **G1: Faktisk täckning:** PASS för samtliga 12 pilotartiklar. Alla stipulerade fenomen (gemination, troncamento, dubbelplural, släktskap, kluster, ne, participkongruens, aspekt, congiuntivo, si passivante, kausativ och vänsterdislokation) täcks fullständigt utan förenklingar.
- **G2: Källor:** PASS. 23 källor registrerade. Renzi, Salvi, Cardinaletti (GGIC), Serianni, Maiden & Robustelli, Bertinetto, Treccani samt Accademia della Crusca konsulterade och explicit refererade med avsnitt/kapitel.
- **G3: Språk:** PASS (internt granskat av assistenten). Extern expertgranskning redovisas ärligt som *pending*.
- **G4: Exempel och facit:** PASS. Samtliga 98 exempel och 44 övningsuppgifter har kanonisk koppling, motiverade distraktorer och pedagogisk återkoppling.
- **G5: Integration:** PASS. Valideringssviten (`scripts/validate-content.js`) körs med **0 fel och 0 varningar**.
- **G6: Användning:** Förberett för webbgränssnitt / Next.js-app.
- **G7: Jämförelse och release:** Planerad till slutrevision.

## 4. Nyckeltal (Efter pilotens fullbordande)

- Verifierade källor i bibliografi: **23 st**.
- Registrerade påståenden (`claimId`): **38 st**.
- Granskade språkexempel (`exampleId`): **98 st** (~8,2 exempel/artikel, rikligt med minimala par).
- Granskade övningar (`exerciseId`): **44 st** (fleravalsfrågor, luckor, transformation och felanalys).
- Fullständigt författade MDX-artiklar: **12 st** (100 % av piloten).
