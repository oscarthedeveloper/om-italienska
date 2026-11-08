# Om-Italienska — Nästa steg och återupptagningspunkt (NEXT.md)

Detta dokument anger den exakta återupptagningspunkten för nästa session/etapp.

---

## 1. Aktuell etapp: Fas 4, Batch 14 avslutad (Modul ADJ Del 1 klar: IT-ADJ-01 t.o.m. IT-ADJ-06)

De sex första artiklarna i **Modul ADJ (Adjektivmorfologi och syntax)** är nu fullständigt författade och validerade:
- `IT-ADJ-01` (Adjektivens böjningsklasser: fyrändelse-, tvåändelse-, treändelse- och invariabla klassen, pluralregler för -co/-go)
- `IT-ADJ-02` (Attributiv och predikativ funktion: nominalfrasintern ställning, kopulativa verb, sekundär predikation, samordningskongruens)
- `IT-ADJ-03` (Placering före och efter substantivet: restriktiv kontra deskriptiv position, objektivitet/subjektivitet, tema/rema)
- `IT-ADJ-04` (Betydelseskiftande adjektiv: grande, povero, vecchio, nuovo, certo, diverso – figurativ kontra bokstavlig tolkning)
- `IT-ADJ-05` (Bello, buono, grande och santo: allomorfi analogt med bestämd/obestämd artikel, apokope och elision)
- `IT-ADJ-06` (Relationella och kvalificerande adjektiv: syntaktiska restriktioner, icke-gradbarhet, parafrasering med prepositionsfras)

Totalt är nu **90 artiklar** producerade och validerade med **0 fel och 0 varningar**.  
Databasen omfattar **204 claims**, **299 språkexempel**, **166 övningsuppgifter** och **52 källor**.

---

## 2. Exakt nästa uppgift: Fas 4, Batch 15 (Modul ADJ Del 2: IT-ADJ-07 t.o.m. IT-ADJ-12 — Fullborda Modul ADJ!)

I nästa etapp färdigställs de sex återstående artiklarna i Modul ADJ, vilket slutför hela Modul ADJ:

1. **`IT-ADJ-07` (Komparativ):**
   - *Täckning:* Komparativ av överlägsenhet (*più... di/che*), underlägsenhet (*meno... di/che*) och likhet (*tanto... quanto*, *così... come*); reglerna för valet mellan jämförelsepartiklarna **di** (framför substantiv/pronomen) och **che** (framför adjektiv, verb, prepositionsfraser eller vid direkt jämförelse av två egenskaper).
2. **`IT-ADJ-08` (Superlativ):**
   - *Täckning:* Relativ superlativ (*il più bello di...*) kontra absolut superlativ (*bellissimo, arricchito, straricco*); bildning med suffixet *-issimo*, rotförändringar och prefixförstärkning (*stra-, arci-, ultra-, sovra-*).
3. **`IT-ADJ-09` (Oregelbunden och analytisk gradböjning):**
   - *Täckning:* De organiska komparativerna och superlativerna: *buono $\rightarrow$ migliore / ottimo*; *cattivo $\rightarrow$ peggiore / pessimo*; *grande $\rightarrow$ maggiore / massimo*; *piccolo $\rightarrow$ minore / minimo*; register- och betydelseskillnader gentemot de analytiska formerna (*più buono, più grande*).
4. **`IT-ADJ-10` (Adjektivets komplement):**
   - *Täckning:* Valens och rektion hos adjektiv; prepositioner (*contento di, pronto a, abile in, grato per*); infinitiva och finita bisatskomplement.
5. **`IT-ADJ-11` (Samordning och adjektivordning):**
   - *Täckning:* Flera adjektiv knutna till samma substantiv; ordningsföljd mellan relationella, restriktiva och deskriptiva adjektiv; användning av kommatecken och konjunktioner (*una grande e luminosa stanza* vs *una bella macchina sportiva tedesca*).
6. **`IT-ADJ-12` (Substantivering och nominal ellips):**
   - *Täckning:* Adjektiv som substantiv (*il bello, i ricchi, i giovani*); abstrakt neutral referens med bestämd maskulin artikel (*il difficile è...*); nominal ellips där substantivet utelämnas i känd kontext (*preferisco quella rossa*).

---

## 3. Handlingsplan för Batch 15
1. Appenda claims, exempel och övningar för `IT-ADJ-07..12` till `content/claims/ADJ.json`, `content/examples/ADJ.json` och `content/exercises/ADJ.json`.
2. Författa de 6 MDX-artiklarna (`IT-ADJ-07.mdx` t.o.m. `IT-ADJ-12.mdx`) med fullständigt tiopunktskontrakt.
3. Uppdatera status till `"drafted"` i `content/registry/articles.json`.
4. Kör valideringssviten `scripts/validate-content.js` och bekräfta 0 fel, 0 varningar (totalt 96 validerade artiklar).
5. Uppdatera `STATUS.md` och `NEXT.md`, samt committa till git.
