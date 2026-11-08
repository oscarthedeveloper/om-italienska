# Om-Italienska — Nästa steg och återupptagningspunkt (NEXT.md)

Detta dokument anger den exakta återupptagningspunkten för nästa session/etapp.

---

## 1. Aktuell etapp: Fas 4, Batch 18 avslutad (Modul PRO Del 1 klar: IT-PRO-01 t.o.m. IT-PRO-07)

De 7 första artiklarna i **Modul PRO (Pronomina och anafor)** är nu fullständigt författade och validerade:
- `IT-PRO-01` (Personliga subjektpronomen: io, tu, lui/lei/loro; italienska som pro-drop-språk; pragmatiska villkor för utskrivet subjekt vid kontrast, emfas och synkretism)
- `IT-PRO-02` (Starka objektpronomen: me, te, lui, lei, noi, voi, loro; obligatoriska efter prepositioner; kontrastiv fokusering efter verbet; samordning och ellips)
- `IT-PRO-03` (Svaga objektpronomen: klitiska ackusativ- och dativformer; proklis vid finita verb vs enklis vid infinitiv/gerundium/imperativ; obligatorisk elision och participkongruens för lo/la)
- `IT-PRO-04` (Reflexiva och reciproka pronomen: klitiskt si för 3:e person singular och plural; toniskt sé med obligatorisk accent; debatten om sé stesso / se stesso; reciprok disambiguering)
- `IT-PRO-05` (Lei, voi och Loro som tilltal: artighetstilltalets grammatik i 3:e person singular femininum; kongruensasymmetri mellan predikativ och klitiska La; historiskt voi och ceremoniellt Loro)
- `IT-PRO-06` (Gli, le och loro: dativsingularis gli vs le; dativpluralis loro i traditionell standard vs gli i neo-standard; loros unika syntaktiska särställning)
- `IT-PRO-07` (Neutralt lo och propositionsreferens: lo som predikat- och egenskapssubstitut oavsett genus/numerus; referens till hela satser; lo vs ci; invariabilitet i sammansatta tempus)

Projektet omfattar nu **115 artiklar** fullständigt författade och validerade med **0 fel och 0 varningar** (29,0 % av hela referensgrammatiken).  
Databasen innehåller **279 claims**, **374 språkexempel**, **216 övningar** och **57 källor**.

---

## 2. Exakt nästa uppgift: Fas 4, Batch 19 (Modul PRO Del 2: IT-PRO-08 t.o.m. IT-PRO-14)

I nästa etapp slutförs **Modul PRO (Pronomen och anafor)** genom författandet av de resterande 7 artiklarna (`IT-PRO-08` t.o.m. `IT-PRO-14`):

1. **`IT-PRO-08` (Demonstrativa pronomen):**
   - *Täckning:* *Questo, quello, ciò, costui/costei/costoro, colui/colei/coloro*; neutralt *ciò* och dess prepositionella syntagmer (*a ciò, di ciò*).
2. **`IT-PRO-09` (Interrogativa och exklamativa pronomen):**
   - *Täckning:* *Chi, che, che cosa, cosa, quale, quanto*; regional och stilistisk variation (*cosa* i norr vs *che* i Rom/söder vs *che cosa* i standard).
3. **`IT-PRO-10` (Relativpronomen: che, cui och il quale):**
   - *Täckning:* Det invariabla subjektet/direkta objektet *che*; prepositionsstyrt *cui*; flekterat *il quale / la quale / i quali / le quali* för entydighet och stil.
4. **`IT-PRO-11` (Dubbla och fria relativpronomen: chi, quanto och quello che):**
   - *Täckning:* Syntaktiskt sammansatta pronomen (*chi* = colui che; *quanto* = tutto quello che; *quello che / ciò che*).
5. **`IT-PRO-12` (Possessiva pronomen):**
   - *Täckning:* Pronominal användning av possessiver med bestämd artikel (*il mio, la tua, i nostri*); elliptiska substantiverade former (*i miei* = mina föräldrar; *la sua* = sin vilja).
6. **`IT-PRO-13` (Indefinita pronomen):**
   - *Täckning:* Självständiga indefinita pronomen (*uno, alcuno, ciascuno, ognuno, chiunque, niente, nulla*).
7. **`IT-PRO-14` (Pronominal anafor, katafor och koreferens):**
   - *Täckning:* Textbindning och referentiella kedjor; pronominal anafor (tillbakasyftning), katafor (framåtsyftning), och nollanafor i satssammanhang.

---

## 3. Handlingsplan för Batch 19
1. Utöka `content/claims/PRO.json`, `content/examples/PRO.json` och `content/exercises/PRO.json` med data för `IT-PRO-08..14`.
2. Författa de 7 MDX-artiklarna (`IT-PRO-08.mdx` t.o.m. `IT-PRO-14.mdx`) med fullständigt tiopunktskontrakt.
3. Uppdatera status till `drafted` och intern review i `content/registry/articles.json`.
4. Validera med `scripts/validate-content.js` (förväntat: 122 artiklar, 0 fel, 0 varningar).
5. Uppdatera `STATUS.md` och `NEXT.md`, och committa till git.
