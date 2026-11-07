# Om-Italienska — Projektstatus (STATUS.md)

Uppdaterad: 7 november 2026 · Etapp: Fas 0–2 (Pilot Batch 2 slutförd)

## 1. Övergripande lägesbild

- **Arbetsyta:** `/Users/oscarpagerup/Desktop/Git Repo/Om-Italienska`
- **Git-status:** Rent arkiv, automatisk validering aktiv (`scripts/validate-content.js`).
- **Totalt planerade artiklar:** 396 artiklar fördelade på 31 moduler i 5 produktionsvågor.
- **Aktuell fas:** Fas 0–2 (Pilotproduktion). 8 av 12 pilotartiklar färdigställda.

## 2. Status per artikelgrupp och fas

| Fas | Omfattning | Planerat | Utkastat | Källkontrollerat | Språkgranskat (Internt) | Validerat |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| **Pilot Batch 1** | FON-04, ORT-06, NOM-07, ART-08 | 4 | 4 | 4 | 4 | 4 |
| **Pilot Batch 2** | CLI-02, CLI-07, AUX-08, TAM-09 | 4 | 4 | 4 | 4 | 4 |
| **Pilot Batch 3** | MOD-07, SI-06, VAL-10, SYN-07 | 4 | 0 | 0 | 0 | 0 |
| **Våg 1 (rest)** | MET, FON, ORT, NOM, ART, VRB (72 kvar) | 72 | 0 | 0 | 0 | 0 |
| **Våg 2 (rest)** | ADJ, DET, PRO, CLI, NUM, AUX, TAM, VAL, PRE, ADV (125 kvar) | 125 | 0 | 0 | 0 | 0 |
| **Våg 3 (rest)** | MOD, SI, INF, SYN, AGR, SUB, REL, HYP (100 kvar) | 100 | 0 | 0 | 0 | 0 |
| **Våg 4** | SEM, DIS, WOR, VAR, SVE (62 artiklar) | 62 | 0 | 0 | 0 | 0 |
| **Våg 5** | HIS, REF (20 artiklar) | 20 | 0 | 0 | 0 | 0 |
| **TOTALT** | 31 moduler | **396** | **8** | **8** | **8** | **8** |

## 3. Grindstatus (Quality Gates)

- **G0: Ägarskap och schema:** PASS. Alla 396 ID:n validerade utan dubbletter; modulberoenden cykelfria; JSON-scheman etablerade.
- **G1: Faktisk täckning:** PASS för Pilot Batch 1 och Batch 2. Samtliga obligatoriska delfenomen för de 8 artiklarna behandlas fullständigt.
- **G2: Källor:** PASS för producerade artiklar. Treccani, Crusca, Bertinetto, GGIC, Serianni och Maiden & Robustelli refererade med avsnitt/kapitel.
- **G3: Språk:** PASS för producerade artiklar (internt granskat). Extern expertgranskning är ärligt redovisad som *pending*.
- **G4: Exempel och facit:** PASS. Samtliga 71 exempel och 28 övningsuppgifter har kanonisk koppling, motiverade distraktorer och regellänkar.
- **G5: Integration:** PASS. Valideringssviten (`scripts/validate-content.js`) körs med 0 fel och 0 varningar.
- **G6: Användning:** Planerad till gränssnittsimplementation.
- **G7: Jämförelse och release:** Planerad till fas 8.

## 4. Nyckeltal (Kumulativt efter Batch 2)

- Verifierade källor i bibliografi: **18 st**.
- Registrerade påståenden (`claimId`): **26 st**.
- Granskade språkexempel (`exampleId`): **71 st** (i genomsnitt ~9 per artikel, med minimala kontextpar).
- Granskade övningar (`exerciseId`): **28 st** (fleravalsfrågor, luckor, meningsomvandling och felanalys).
- Fullständigt författade MDX-artiklar: **8 st**.
