# Om-Italienska — Projektstatus (STATUS.md)

Uppdaterad: 8 november 2026 · Etapp: Fas 3 (Produktionsvåg 1 fullbordad! Hela Modul VRB 100 % klar)

## 1. Övergripande lägesbild

- **Arbetsyta:** `/Users/oscarpagerup/Desktop/Git Repo/Om-Italienska`
- **Git-status:** Versionskontrollerat, automatisk validering aktiv (`scripts/validate-content.js`).
- **Totalt planerade artiklar:** 396 artiklar fördelade på 31 moduler i 5 produktionsvågor.
- **Aktuell fas:** **Fas 3 (Produktionsvåg 1: Grundsystem)** är nu **100 % FULLBORDAD**!
- **Producerade artiklar:** **84 artiklar** färdigställda och validerade (76 artiklar i Våg 1 + 8 pilotartiklar i Våg 2 och 3).
- **Fullbordade moduler (100 % klara):**
  - **Modul MET (Läsanvisning, grammatiska begrepp och metod):** 10 av 10 klara (**100 %**)
  - **Modul FON (Fonetik och prosodi):** 14 av 14 klara (**100 %**)
  - **Modul ORT (Ortografi och interpunktion):** 12 av 12 klara (**100 %**)
  - **Modul NOM (Substantiv: genus, numerus och lexikal klass):** 12 av 12 klara (**100 %**)
  - **Modul ART (Artikelsystemet och referens):** 12 av 12 klara (**100 %**)
  - **Modul VRB (Verbmorfologi och fullständiga paradigm):** 16 av 16 klara (**100 %**)
- **Valideringsresultat:** **0 fel, 0 varningar** (84 artiklar, 186 claims, 281 exempel, 154 övningar, 50 källor).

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
| **Våg 2 (Syntaktiska kategorier)** | ADJ, DET, PRO, CLI, NUM, AUX, TAM, VAL, PRE, ADV | 125 | 4 | 4 | 4 | 4 |
| **Våg 3 (Satslära & komplex struktur)** | MOD, SI, INF, SYN, AGR, SUB, REL, HYP | 97 | 4 | 4 | 4 | 4 |
| **Våg 4 (Semantik, pragmatik & kontrast)**| SEM, DIS, WOR, VAR, SVE | 62 | 0 | 0 | 0 | 0 |
| **Våg 5 (Diakroni & metakällor)** | HIS, REF | 20 | 0 | 0 | 0 | 0 |
| **TOTALT** | 31 moduler | **396** | **84** | **84** | **84** | **84** |

## 3. Grindstatus (Quality Gates)

- **G0: Ägarskap och schema:** PASS. Alla 396 ID:n validerade utan dubbletter; cykelfria beroenden; JSON-scheman etablerade.
- **G1: Faktisk täckning:** PASS för samtliga 84 producerade artiklar. Täckningen omfattar hela Produktionsvåg 1 (MET, FON, ORT, NOM, ART, VRB – totalt 76 artiklar) samt 8 pilotartiklar i Våg 2 och 3.
- **G2: Källor:** PASS. 50 vetenskapliga källor i bibliografin (Renzi et al./GGIC, Serianni, Salvi & Vanelli, Maiden & Robustelli, Bertinetto, Canepari, Treccani, Crusca m.fl.).
- **G3: Språk:** PASS (internt språkgranskad av assistenten). Extern expertgranskning redovisas ärligt som *pending*.
- **G4: Exempel och facit:** PASS. Samtliga 281 exempel och 154 övningsuppgifter har kanonisk koppling, motiverade distraktorer och pedagogisk svarsfeedback.
- **G5: Integration:** PASS. Valideringssviten (`scripts/validate-content.js`) körs med **0 fel och 0 varningar**.
- **G6: Användning:** Förberett för webbapplikation och digital uppslagning.
- **G7: Jämförelse och release:** Planerad till slutrevision.

## 4. Nyckeltal (Kumulativt efter Fas 3, Batch 13 — Våg 1 fullbordad)

- Verifierade källor i bibliografi: **50 st**.
- Registrerade påståenden (`claimId`): **186 st**.
- Granskade språkexempel (`exampleId`): **281 st**.
- Granskade övningar (`exerciseId`): **154 st**.
- Fullständigt författade MDX-artiklar: **84 st**.
