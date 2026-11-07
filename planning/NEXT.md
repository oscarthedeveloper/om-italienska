# Om-Italienska — Nästa steg och återupptagningspunkt (NEXT.md)

Detta dokument anger den exakta återupptagningspunkten för nästa session/etapp.

---

## 1. Aktuell etapp: Fas 3, Batch 7 avslutad (Hela Modul ORT 100 % klar)

Samtliga 12 artiklar i **Modul ORT (Ortografi och interpunktion)** är nu fullständigt författade och validerade:
- `IT-ORT-01` (Alfabet och skrivtecken)
- `IT-ORT-02` (Hårda och mjuka konsonanter: c och g)
- `IT-ORT-03` (Digrafer och trigrafer)
- `IT-ORT-04` (Bokstaven H och dess funktioner)
- `IT-ORT-05` (Bokstaven Q och sekvenserna qu, cu, cqu)
- `IT-ORT-06` (Troncamento och apokope — pilot)
- `IT-ORT-07` (Elision och apostrof)
- `IT-ORT-08` (Accenttecken i skrift)
- `IT-ORT-09` (Interpunktion: komma och semikolon)
- `IT-ORT-10` (Interpunktion: kolon, tankstreck och citattecken)
- `IT-ORT-11` (Avstavning och radbrytning)
- `IT-ORT-12` (Vanliga stavfel och normosäkerhet)

Totalt är **46 artiklar** nu producerade och validerade med **0 fel och 0 varningar** (Modul MET, Modul FON och Modul ORT är samtliga 100 % fullbordade).

---

## 2. Exakt nästa uppgift: Fas 3, Batch 8 (Modul NOM: Nominalmorfologi, Del 1)

I nästa etapp påbörjas produktionen av **Modul NOM (Nominalmorfologi: genus, numerus och böjningsklasser)**. `IT-NOM-07` (Oregelbunden och dubbel plural) är redan klar sedan pilotfasen. Batch 8 omfattar de sex första artiklarna:

1. **`IT-NOM-01` (Genus som grammatisk kategori):**
   - *Obligatorisk täckning:* Det tvåkönade systemet (maskulinum och femininum); semantiskt kontra formellt genus; animata varelser mot döda ting.
2. **`IT-NOM-02` (Böjningsklass 1: -o / -i och -a / -e):**
   - *Obligatorisk täckning:* De två mest regelbundna och produktiva nominalklasserna; maskuliner på *-o* $\rightarrow$ *-i* (*ragazzo/ragazzi*) och femininer på *-a* $\rightarrow$ *-e* (*ragazza/ragazze*).
3. **`IT-NOM-03` (Böjningsklass 2: -e / -i):**
   - *Obligatorisk täckning:* Den tvåkönade klassen på *-e* med plural på *-i* (*il cane/i cani*, *la notte/le notti*); kriterier och igenkänningstecken.
4. **`IT-NOM-04` (Böjningsklass 3: Invariabla substantiv):**
   - *Obligatorisk täckning:* Substantiv vars form inte ändras i plural: oxitoner (*la città / le città*), enstaviga ord (*il re / i re*), ord som slutar på konsonant (*il film / i film*), ord som slutar på *-i* (*la crisi / le crisi*).
5. **`IT-NOM-05` (Böjningsklass 4: Maskuliner på -a):**
   - *Obligatorisk täckning:* Maskulina substantiv som slutar på *-a* i singular och tar *-i* i plural: grekiska lånord på *-ma, -ta* (*il problema / i problemi*, *il poeta / i poeti*, *il pianeta*); yrkestitlar och ord på *-ista* (*il dentista / i dentisti / le dentiste*).
6. **`IT-NOM-06` (Femininer på -o):**
   - *Obligatorisk täckning:* Feminina ord som slutar på *-o*: trunkerade ord (*la foto, la moto, l'auto*) med invariabel plural (*le foto*), samt det enda inhemska undantaget *la mano* (plural *le mani*).

---

## 3. Förberedelser inför Batch 8
- Filer som berörs:
  - `content/claims/NOM.json` (claims för NOM-01..06)
  - `content/examples/NOM.json` (nominala minimipar och klassanalyser)
  - `content/exercises/NOM.json` (genus- och numerusuppgifter)
  - `content/articles/NOM/IT-NOM-01.mdx` t.o.m. `06.mdx`
  - `content/registry/articles.json`
- Valideringskommando: `node scripts/validate-content.js`.
