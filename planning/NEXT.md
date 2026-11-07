# Om-Italienska — Nästa steg och återupptagningspunkt (NEXT.md)

Detta dokument anger den exakta återupptagningspunkten för nästa session/etapp.

---

## 1. Aktuell etapp: Fas 3, Batch 12 avslutad (Modul VRB Del 1 klar: IT-VRB-01 t.o.m. IT-VRB-07)

De sju första artiklarna i **Modul VRB (Verbmorfologi och fullständiga paradigm)** är nu fullständigt författade och validerade:
- `IT-VRB-01` (Verbsystemets struktur: finita/infinita lägen, person, numerus, tempus, aspekt, modus)
- `IT-VRB-02` (Konjugation på -are: temavokal a, regelbundenhet, stammorfologi och ortografiska anpassningar)
- `IT-VRB-03` (Konjugation på -ere: två stavelsebetoningar, rhizotoni vs arrhizotoni, historiskt ursprung)
- `IT-VRB-04` (Konjugation på -ire: klyvningen enkel klass vs inkoativ klass med infixet -isc-)
- `IT-VRB-05` (Essere och avere: fullständiga paradigm, suppletion ur tre rötter, ortografiskt stumt h, synkoperat futurum)
- `IT-VRB-06` (Andare, dare, fare och stare: suppletion vadere/andare, obligatorisk accent på dà, latinska facere, trunkerad imperativ)
- `IT-VRB-07` (Dire, bere, porre och trarre: kontraherade infinitiver, konsonantstammar dic-, bev-, pon-, tra-, velarinskotten pongo/traggo)

Totalt är nu **75 artiklar** producerade och validerade med **0 fel och 0 varningar**.  
Databasen innehåller **159 claims**, **254 språkexempel**, **136 övningar** och **50 källor**.

---

## 2. Exakt nästa uppgift: Fas 3, Batch 13 (Modul VRB Del 2: IT-VRB-08 t.o.m. IT-VRB-16 — Fullborda hela Produktionsvåg 1!)

I nästa etapp färdigställs de nio sista artiklarna i Modul VRB, vilket slutför hela Modul VRB och därmed hela **Produktionsvåg 1 (Grundsystemet)**:

1. **`IT-VRB-08` (Modala och högfrekventa oregelbundna verb):**
   - *Täckning:* Dovere, potere, volere, sapere, venire, uscire, tenere och rimanere.
2. **`IT-VRB-09` (Stamväxling och ortografisk växling):**
   - *Täckning:* Diftongering (uo/ie), c/g, i och betoning; lista klasser och lexikala undantag.
3. **`IT-VRB-10` (Passato remoto: formfamiljer):**
   - *Täckning:* Starka stammar, dubbelmönster, -etti/-ei och källstödda varianter.
4. **`IT-VRB-11` (Particip: regelbundna och oregelbundna):**
   - *Täckning:* Verbala och adjektiviska former; dubbla particip och betydelse/register.
5. **`IT-VRB-12` (Defekta och överflödande verb):**
   - *Täckning:* Saknade celler, sovrabbondanti och bruklighetsbegränsningar.
6. **`IT-VRB-13` (Reflexiv och pronominal böjning):**
   - *Täckning:* Klitikens funktion, hjälpverb och komplexa kluster; användning ägs av CLI/SI.
7. **`IT-VRB-14` (Sammensatta verbformer):**
   - *Täckning:* Hjälpverb plus particip; hela tempusmatrisen och realiseringsvillkor.
8. **`IT-VRB-15` (Verbdatabasens lexikala struktur):**
   - *Täckning:* Kanoniskt lemma, betydelse-ID, valens, hjälpverb, variant och form-ID.
9. **`IT-VRB-16` (Paradigmöversikt och uppslag):**
   - *Täckning:* Alla modus inklusive condizionale samt infinita former; saknad form skiljs från ej granskad.

---

## 3. Handlingsplan för Batch 13
1. Förbered claims, exempel och övningar för `IT-VRB-08` t.o.m. `IT-VRB-16` och appenda i `content/claims/VRB.json`, `content/examples/VRB.json` och `content/exercises/VRB.json`.
2. Författa de 9 MDX-artiklarna (`IT-VRB-08.mdx` t.o.m. `IT-VRB-16.mdx`) med fullständigt tiopunktskontrakt.
3. Uppdatera status till `"drafted"` i `content/registry/articles.json`.
4. Kör valideringssviten `scripts/validate-content.js` och säkerställ 0 fel, 0 varningar (totalt 84 validerade artiklar).
5. Uppdatera `STATUS.md` och `NEXT.md`, samt committa till git.
