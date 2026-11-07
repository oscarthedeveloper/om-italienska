# Om-Italienska — Arkitektur- och redaktionella beslut (DECISIONS.md)

Detta dokument registrerar bindande projektbeslut, bakgrund, konsekvenser och ersatta beslut i enlighet med `Om-Italienska-genomforandeplan.md`.

---

## ADR-001: Skapande av Om-Italienska som självständigt verk
- **Datum:** 2026-11-07
- **Status:** Fastställt
- **Kontext:** Användaren har beställt skapandet av projektet Om-Italienska baserat på planpaketet i flera etapper i mappen `/Users/oscarpagerup/Desktop/Git Repo/Om-Italienska`.
- **Beslut:** 
  1. Om-Italienska etableras som ett självständigt git-arkiv och digital referensgrammatika för svensktalande.
  2. Källprojekten `Om-Tyska` och `Om-Spanska` används strikt som referens- och jämförelsematerial. Inga gamla instruktioner eller språkspecifika regler från förebilderna övertas mekaniskt.
  3. Den initiala ämneskartan omfattar 31 moduler och 396 huvudartiklar enligt `Om-Italienska-innehallsregister.json`.
- **Konsekvenser:** Allt italienskt språkinnehåll ska härledas från verifierade italienska källor med egna regel- och exempel-ID:n.

---

## ADR-002: Innehålls- och datamodell för verifierbarhet
- **Datum:** 2026-11-07
- **Status:** Fastställt
- **Kontext:** Förebilderna hade delvis diskrepanser mellan registeruppgifter och faktiska filer, samt brist på spårbar källkoppling för enskilda regler och facit.
- **Beslut:** 
  1. Separera innehåll i redaktionell framställning (MDX) och kanonisk strukturerad data (JSON).
  2. Varje atomär regel eller grammatiskt påstående tilldelas ett stabilt `claimId` i `content/claims/<module>.json`.
  3. Varje exempel tilldelas ett `exampleId` i `content/examples/<module>.json` med klassificering (`editorial`, `attested`, `adapted`, `constructed-counterexample`).
  4. Varje övningsuppgift tilldelas ett `exerciseId` i `content/exercises/<module>.json` med explicita distraktormotiveringar och koppling till regelsystemet.
  5. Bygg och sökindex ska härledas deterministiskt ur registret och datafilerna, inte ur manuellt underhållna summor.
- **Konsekvenser:** Inga osynliga ad-hoc-undantag i övningar. Full spårbarhet från elevvy till källreferens.

---

## ADR-003: Genomförandeordning och batchprincip
- **Datum:** 2026-11-07
- **Status:** Fastställt
- **Kontext:** Uppdraget omfattar 396 artiklar och är större än vad en enskild modellinteraktion kan hantera utan att kompromissa med kvalitet eller källkontroll.
- **Beslut:** 
  1. Arbetet genomförs strikt fasvis: Fas 0 (Säkra projektstart), Fas 1 (Täckning & källbas), Fas 2 (Schema, validering & de 12 piloterna), följt av produktionsvågorna 1–5 (Fas 3–7) och slutrevision (Fas 8–9).
  2. Arbete sker i batcher om normalt 3–6 artiklar.
  3. Pilotens tolv artiklar delas in i hanterliga batcher:
     - **Pilot Batch 1 (Nuvarande):** `IT-FON-04` (Gemination), `IT-ORT-06` (Troncamento), `IT-NOM-07` (Oregelbunden/dubbel plural), `IT-ART-08` (Possessiv och släktskap).
     - **Pilot Batch 2:** `IT-CLI-02` (Klitikmatris), `IT-CLI-07` (Ne som partitiv), `IT-AUX-08` (Particip med klitiker), `IT-TAM-09` (Aspektperspektiv).
     - **Pilot Batch 3:** `IT-MOD-07` (Indikativ/congiuntivo), `IT-SI-06` (Si passivante), `IT-VAL-10` (Fare-kausativ), `IT-SYN-07` (Vänsterdislokation).
  4. Efter varje batch uppdateras status, källor, påståenden, exempel, övningar och återupptagningspunkt.
- **Konsekvenser:** Garanterar kontinuitet över AI-sessioner utan kontextförlust eller ytlig summarisk textgenerering.

---

## ADR-004: Rättnings- och normaliseringspolicy
- **Datum:** 2026-11-07
- **Status:** Fastställt
- **Kontext:** I italienska bär accenter, apostrofer och dubbelkonsonanter distinkt betydelse (t.ex. *e* vs *è*, *da* vs *dà*, *un* vs *un'*, *fato* vs *fatto*).
- **Beslut:** 
  1. Unicode NFC normaliseras.
  2. Redundanta inledande/avslutande blanksteg trimmas.
  3. Raka och typografiska apostrofer normaliseras typografiskt till standardapostrof `'`.
  4. Språklig distinktion raderas **aldrig**: Grav och akut accent, apostrofens grammatiska närvaro (elision vs troncamento) och geminata konsonanter är distinkta och felaktigt utelämnande bedöms som fel med pedagogisk förklaring.
- **Konsekvenser:** Elever lär sig korrekt skrift utan att frustreras av osynliga citatteckens-skillnader, men utan att tolerera felaktig italiensk ortografi.
