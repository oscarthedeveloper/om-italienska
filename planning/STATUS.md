# Om-Italienska — Projektstatus (STATUS.md)

Uppdaterad: 7 november 2026 · Etapp: Fas 0–2 (Initiering, Schemavalidering & Pilot Batch 1)

## 1. Övergripande lägesbild

- **Arbetsyta:** `/Users/oscarpagerup/Desktop/Git Repo/Om-Italienska`
- **Git-status:** Initierat tomt repository (`git init`), planpaket uppackat och verifierat.
- **Totalt planerade artiklar:** 396 artiklar fördelade på 31 moduler i 5 produktionsvågor.
- **Aktuell fas:** Fas 0–2 (Projektstart, register, scheman, validerare och Pilot Batch 1).

## 2. Status per artikelgrupp och fas

| Fas | Omfattning | Planerat | Utkastat | Källkontrollerat | Språkgranskat (Internt) | Validerat |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| **Pilot Batch 1** | FON-04, ORT-06, NOM-07, ART-08 | 4 | 4 | 4 | 4 | 4 |
| **Pilot Batch 2** | CLI-02, CLI-07, AUX-08, TAM-09 | 4 | 0 | 0 | 0 | 0 |
| **Pilot Batch 3** | MOD-07, SI-06, VAL-10, SYN-07 | 4 | 0 | 0 | 0 | 0 |
| **Våg 1 (rest)** | MET, FON, ORT, NOM, ART, VRB (72 kvar) | 72 | 0 | 0 | 0 | 0 |
| **Våg 2 (rest)** | ADJ, DET, PRO, CLI, NUM, AUX, TAM, VAL, PRE, ADV (129 kvar) | 129 | 0 | 0 | 0 | 0 |
| **Våg 3 (rest)** | MOD, SI, INF, SYN, AGR, SUB, REL, HYP (100 kvar) | 100 | 0 | 0 | 0 | 0 |
| **Våg 4** | SEM, DIS, WOR, VAR, SVE (62 artiklar) | 62 | 0 | 0 | 0 | 0 |
| **Våg 5** | HIS, REF (20 artiklar) | 20 | 0 | 0 | 0 | 0 |
| **TOTALT** | 31 moduler | **396** | **4** | **4** | **4** | **4** |

## 3. Grindstatus (Quality Gates)

- **G0: Ägarskap och schema:** PASS. Alla 396 ID:n validerade utan dubbletter; modulberoenden cykelfria; JSON-scheman etablerade.
- **G1: Faktisk täckning:** Pågående. Pilot Batch 1 täcker samtliga föreskrivna minimikrav för IT-FON-04, IT-ORT-06, IT-NOM-07, IT-ART-08.
- **G2: Källor:** PASS för Pilot Batch 1. Treccani specialistartiklar (Maturi, Marotta, Serianni, D'Achille, Cerruti) och Accademia della Crusca (Setti, Paoli) kontrollerade och refererade.
- **G3: Språk:** PASS för Pilot Batch 1 (internt granskat av assistenten). Extern modersmåls-/expertgranskning är ärligt markerad som *pending*.
- **G4: Exempel och facit:** PASS för Pilot Batch 1. Exempel- och övningsdata har explicita distraktormotiveringar och kanonisk koppling.
- **G5: Integration:** PASS. Automatisk valideringssvit (`scripts/validate-content.js`) körs felfritt med Node v24.
- **G6: Användning:** Planerad till gränssnittsimplementation.
- **G7: Jämförelse och release:** Planerad till fas 8.

## 4. Nyckeltal (Pilot Batch 1)

- Verifierade källor i bibliografi: 12 st.
- Registrerade påståenden (`claimId`): 16 st i pilotbatch 1.
- Granskade exempel (`exampleId`): 42 st (minst 10 per artikel).
- Granskade övningar (`exerciseId`): 16 st (4 per artikel).
