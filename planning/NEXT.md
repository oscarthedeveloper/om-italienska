# Om-Italienska — Nästa steg och återupptagningspunkt (NEXT.md)

Detta dokument anger den exakta återupptagningspunkten för nästa session/etapp.

---

## 1. Aktuell etapp: Fas 4, Batch 19 avslutad (Hela Modul PRO 100 % klar: IT-PRO-01 t.o.m. IT-PRO-12)

Samtliga 12 artiklar i **Modul PRO (Pronomina och anafor)** är nu fullständigt författade och validerade:
- `IT-PRO-01` (Personliga subjektpronomen: io, tu, lui/lei/loro; italienska som pro-drop-språk; pragmatiska villkor för utskrivet subjekt vid kontrast, emfas och synkretism)
- `IT-PRO-02` (Starka objektpronomen: me, te, lui, lei, noi, voi, loro; obligatoriska efter prepositioner; kontrastiv fokusering efter verbet; samordning och ellips)
- `IT-PRO-03` (Svaga objektpronomen: klitiska ackusativ- och dativformer; proklis vid finita verb vs enklis vid infinitiv/gerundium/imperativ; obligatorisk elision och participkongruens för lo/la)
- `IT-PRO-04` (Reflexiva och reciproka pronomen: klitiskt si för 3:e person singular och plural; toniskt sé med obligatorisk accent; debatten om sé stesso / se stesso; reciprok disambiguering)
- `IT-PRO-05` (Lei, voi och Loro som tilltal: artighetstilltalets grammatik i 3:e person singular femininum; kongruensasymmetri mellan predikativ och klitiska La; historiskt voi och ceremoniellt Loro)
- `IT-PRO-06` (Gli, le och loro: dativsingularis gli vs le; dativpluralis loro i traditionell standard vs gli i neo-standard; loros unika syntaktiska särställning)
- `IT-PRO-07` (Neutralt lo och propositionsreferens: lo som predikat- och egenskapssubstitut oavsett genus/numerus; referens till hela satser; lo vs ci; invariabilitet i sammansatta tempus)
- `IT-PRO-08` (Demonstrativa pronomen: fulla pronominalformer questo/quello; neutralt ciò för abstrakta sak- och satsreferenser; costui/costei/costoro och coloro che)
- `IT-PRO-09` (Interrogativa och exklamativa pronomen: personfrågan chi; trevägsvariationen che cosa / cosa / che; urvalsfrågan quale och mängdfrågan quanto; exklamationer)
- `IT-PRO-10` (Relativa pronomen inventarium: invariabelt che som subjekt/objekt; prepositionsstyrt cui; genitiviskt le cui opere = vars; variabelt il quale för entydighet och flerstaviga prepositioner; fria relativpronomenet chi)
- `IT-PRO-11` (Anaforisk bindning: Principio A och lokal reflexivbindning för si och sé; Principio B och pronominal frihet för lui/lei; logoforisk långväga reflexivisering i konjunktivbisatser; suo vs proprio)
- `IT-PRO-12` (Nollsubjekt och referensväxling: diskurspragmatik och subjektkontinuitet vid nollsubjekt; utskrivet lui som markör för referensväxling; quest'ultimo och il primo i sakprosa)

Nio hela moduler är därmed **100 % klara**: **MET (10/10)**, **FON (14/14)**, **ORT (12/12)**, **NOM (12/12)**, **ART (12/12)**, **VRB (16/16)**, **ADJ (12/12)**, **DET (12/12)** och **PRO (12/12)**.  
Totalt är **120 artiklar** (30,3 % av referensgrammatiken) producerade och validerade med **0 fel och 0 varningar**.  
Databasen innehåller **294 claims**, **389 språkexempel**, **226 övningar** och **59 källor**.

---

## 2. Exakt nästa uppgift: Fas 4, Batch 20 (Modul CLI Del 1: IT-CLI-01 t.o.m. IT-CLI-07)

I nästa etapp påbörjas **Modul CLI (Klitiska pronomen och kluster)**. Denna modul omfattar 14 artiklar, varav 2 redan är piloter (`IT-CLI-01` och `IT-CLI-02`). Batch 20 täcker artiklarna `IT-CLI-03` t.o.m. `IT-CLI-08`:

1. **`IT-CLI-03` (Partitivt och genitiviskt ne):**
   - *Täckning:* Kvantitet och urval (*ne ho presi tre*); tematisk/prepositionell funktion (*ne parliamo dopo* = di questo); rörelse från plats (*me ne vado*).
2. **`IT-CLI-04` (Lokativt och instrumentalt ci / vi):**
   - *Täckning:* Rumsadverbial (*ci vado*, *ci sono*); prepositionellt komplement med *a, in, su* (*ci penso*, *ci credo*); *vi* i skriftspråk.
3. **`IT-CLI-05` (Klusterbildning: dativ + ackusativ):**
   - *Täckning:* Vokalväxlingen *-i $\rightarrow$ -e* (*me lo, te lo, ce lo, ve lo*); det sammansmälta *glielo, gliela, glieli, gliele*.
4. **`IT-CLI-06` (Kluster med ne och reflexiver):**
   - *Täckning:* Sekvenser med *ne* (*me ne, te ne, se ne, ce ne, ve ne*); *se ne* i pronominala verb (*andarsene*).
5. **`IT-CLI-07` (Klitisk klättring / Risalita del clitico):**
   - *Täckning:* Placering vid modala, aspektuella och kausativa hjälpverb (*lo posso fare* vs *posso farlo*; *lo comincio a capire*; *farselo dare*).
6. **`IT-CLI-08` (Klitiska pronomen vid passiv och kausativ):**
   - *Täckning:* Fare + infinitiv (*glielo faccio fare*); lasciare + infinitiv; argumentstruktur och kasusväxling.

---

## 3. Handlingsplan för Batch 20
1. Skapa datafiler för claims, examples och exercises för de nya CLI-artiklarna.
2. Författa de 6 MDX-artiklarna (`IT-CLI-03.mdx` t.o.m. `IT-CLI-08.mdx`) med fullständigt tiopunktskontrakt.
3. Uppdatera status till `drafted` och intern review i `content/registry/articles.json`.
4. Validera med `scripts/validate-content.js` (förväntat: 126 artiklar, 0 fel, 0 varningar).
5. Uppdatera `STATUS.md` och `NEXT.md`, och committa till git.
