# Om-Italienska — Nästa steg och återupptagningspunkt (NEXT.md)

Detta dokument anger den exakta återupptagningspunkten för nästa session/etapp.

---

## 1. Aktuell etapp: Fas 3, Batch 6 avslutad (ORT 01..05 klara, ORT-06 klar sedan tidigare)

Följande artiklar i Modul ORT (Ortografi och interpunktion) har författats och validerats:
- `IT-ORT-01` (Alfabet och skrivtecken)
- `IT-ORT-02` (Hårda och mjuka konsonanter: c och g)
- `IT-ORT-03` (Digrafer och trigrafer)
- `IT-ORT-04` (Bokstaven H och dess funktioner)
- `IT-ORT-05` (Bokstaven Q och sekvenserna qu, cu, cqu)
- `IT-ORT-06` (Troncamento och apokope — pilot)

Totalt är **40 artiklar** nu producerade och validerade med **0 fel och 0 varningar** (6 av 12 klara i Modul ORT).

---

## 2. Exakt nästa uppgift: Fas 3, Batch 7 (Fullborda Modul ORT: ORT-07 t.o.m. ORT-12)

I nästa etapp slutförs hela **Modul ORT (Ortografi och interpunktion)** genom att producera de sex återstående artiklarna:

1. **`IT-ORT-07` (Elision och apostrof):**
   - *Obligatorisk täckning:* Obligatorisk vs fakultativ elision; artiklar (*l'amico, un'amica*), klitiker och fasta uttryck; åtskillnad från troncamento (*qual è* utan apostrof vs *un po'* med apostrof).
2. **`IT-ORT-08` (Accenttecken i skrift):**
   - *Obligatorisk täckning:* Akut (´) vs grav (`) accent; monosyllaber med accent (*dà, dì, è, là, lì, né, sé, sì, tè*); flerstaviga ord och sammansättningar (*ventitré*).
3. **`IT-ORT-09` (Interpunktion: komma och semikolon):**
   - *Obligatorisk täckning:* Kommaregler (samordning, inskjutna satser, vokativ, dislokationer); förbud mot komma mellan subjekt och predikat; semikolonets syntaktiska roll.
4. **`IT-ORT-10` (Interpunktion: kolon, tankstreck och citattecken):**
   - *Obligatorisk täckning:* Kolon för förklaring och replik; tankstreck vs bindestreck; citattecken (*virgolette caporali* « » vs höga citattecken " "); dialogkonventioner.
5. **`IT-ORT-11` (Avstavning och radbrytning):**
   - *Obligatorisk täckning:* Officiella avstavningsregler vid radslut; konsonantkluster, s impura (*pa-sta*), digrafer (*fi-glio*), dubbelkonsonanter (*gat-to*), vokalmöten.
6. **`IT-ORT-12` (Vanliga stavfel och normosäkerhet):**
   - *Obligatorisk täckning:* Frekventa ortografiska fel bland infödda och inlärare (*qual'è*, *pò*, *dò*, *avvolte*, *c'è ne*); redaktionell norm vs vardagligt nätbruk.

---

## 3. Förberedelser inför Batch 7
- Filer som berörs:
  - `content/claims/ORT.json` (claims för ORT-07..12)
  - `content/examples/ORT.json` (exempel och analyser)
  - `content/exercises/ORT.json` (pedagogiska uppgifter)
  - `content/articles/ORT/IT-ORT-07.mdx` t.o.m. `12.mdx`
  - `content/registry/articles.json`
- Valideringskommando: `node scripts/validate-content.js`.
