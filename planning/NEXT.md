# Om-Italienska — Nästa steg och återupptagningspunkt (NEXT.md)

Detta dokument anger den exakta återupptagningspunkten för nästa session/etapp.

---

## 1. Aktuell etapp: Fas 4, Batch 33 avslutad (Modul ADV Del 1: IT-ADV-01 t.o.m. IT-ADV-06 klara!)

Sex artiklar om adverbklassificering, ordföljd och spatial/temporal deixis i **Modul ADV (Adverb och adverbial)** är nu fullständigt författade, granskade och validerade:
- `IT-ADV-01` (Adverbens klasser: semantisk och formell indelning; modifiering av verb, adjektiv, adverb och satser)
- `IT-ADV-02` (Adverb på -mente: härledning från femininum singular, apokope vid -le/-re och semantiska restriktioner)
- `IT-ADV-03` (Adverbiella adjektiv: fasta kollokationer som parlare chiaro, correre forte, costare caro; absolut invariabilitet)
- `IT-ADV-04` (Adverbets placering: obligatorisk interposition mellan hjälpverb och particip vid già/mai/sempre/appena; satsadverb i periferin)
- `IT-ADV-05` (Tidsadverb: deiktiska tidsankare, fasaspekt med già/ancora/appena/ormai samt dubbelnegation med mai)
- `IT-ADV-06` (Plats och riktning: qui/qua vs. lì/là, sammansatta former som lassù/laggiù samt pronominalisering med ci)

**Milstolpe i projektet:**
- Totalt **207 artiklar** av 396 (**52,3 %** av hela referensgrammatiken) är nu producerade och validerade med **0 fel och 0 varningar**.
- **15 av 31 moduler är 100 % klara:** MET, FON, ORT, NOM, ART, VRB, ADJ, DET, PRO, CLI, NUM, AUX, TAM, VAL, PRE.
- Databasen omfattar **555 claims**, **650 språkexempel**, **400 övningar** och **70 källor**.

---

## 2. Exakt nästa uppgift: Fas 4, Batch 34 (Modul ADV Del 2: IT-ADV-07 t.o.m. IT-ADV-12 — Slutför hela Modul ADV och hela VÅG 2!)

I Batch 34 slutförs Modul ADV med dess återstående 6 artiklar, vilket gör **hela Våg 2 (samtliga 10 syntaktiska moduler) 100 % komplett**:
1. **`IT-ADV-07` (Grad och mängd):**
   - *Täckning:* Gradadverb (*molto, poco, abbastanza, troppo, assai, oltremodo*); komparativa modifierare och skalära strukturer; skillnaden mellan adverb och determinativ.
2. **`IT-ADV-08` (Jämförande adverb):**
   - *Täckning:* *Più, meno, tanto... quanto, così... come*; oregelbundna komparativer (*meglio, peggio*); absolut superlativ på *-issimamente*.
3. **`IT-ADV-09` (Fokuspartiklar):**
   - *Täckning:* *Anche, perfino, persino, neanche, nemmeno, neppure, solo, soltanto, proprio*; räckvidd (*scope*) och informationsstrukturell fokusering.
4. **`IT-ADV-10` (Satsadverb och modalpartiklar):**
   - *Täckning:* Epistemiska och evidensiella adverb (*sicuramente, probabilmente, forse, magari, chissà*); evaluativa adverb (*purtroppo, fortunatamente*); pragmatisk räckvidd.
5. **`IT-ADV-11` (Affirmation, respons och interjektion):**
   - *Täckning:* Jakande, nekande och responsiva partiklar (*sì, no, già, infatti, mica, affatto, appunto*); negativa polaritetsord.
6. **`IT-ADV-12` (Adverbiella fraser och lexikalisering):**
   - *Täckning:* Fasta flerordsuttryck (*a poco a poco, d'un tratto, alla carlona, in fretta e furia*); diakronisk stelning och registerfördelning.

---

## 3. Handlingsplan för Batch 34
1. Berika `content/claims/ADV.json`, `content/examples/ADV.json` och `content/exercises/ADV.json` för `IT-ADV-07` t.o.m. `IT-ADV-12`.
2. Författa de 6 MDX-filerna enligt tiopunktskontraktet.
3. Uppdatera status till `drafted` och intern review i `content/registry/articles.json`.
4. Kör validering (`node scripts/validate-content.js`) — målsättning: 213 artiklar (53,8 %), 0 fel, 0 varningar, 16 moduler 100 % klara och hela Våg 2 fullbordad!
5. Uppdatera `STATUS.md` och `NEXT.md`, samt committa till git.
