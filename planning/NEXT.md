# Om-Italienska — Nästa steg och återupptagningspunkt (NEXT.md)

Detta dokument anger den exakta återupptagningspunkten för nästa session/etapp.

---

## 1. Aktuell etapp: Fas 4, Batch 20 avslutad (Modul CLI Del 1: IT-CLI-01 t.o.m. IT-CLI-08)

8 av 16 artiklar i **Modul CLI (Klitiska pronomen och kluster)** är nu författade och validerade:
- `IT-CLI-01` (Proklis och enklis: placering vid finita verb vs infinitiv, gerundium och imperativ; enklis med troncamento och dubblering)
- `IT-CLI-02` (Klitikernas kombinationsmatris: ordningsföljd dativ/reflexiv + ackusativ; glie-fusion; ne i slutposition)
- `IT-CLI-03` (Mi blir me: kombinationsformer: fonologisk dissimilation -i $\rightarrow$ -e; me lo, te la, ce li, ve ne)
- `IT-CLI-04` (Klitisk klättring / risalita del clitico: modala, aspektuella och rörelseverb; semantisk ekvivalens och stilistiska skillnader)
- `IT-CLI-05` (Ci som lokativ och anafor: rumsadverbial, komplement med a/in/su; vi som skriftspråklig variant)
- `IT-CLI-06` (Ci i lexikaliserade konstruktioner: volerci, metterci, entrarci, averci / c'è / ci sono; ci attualizzante)
- `IT-CLI-07` (Ne som partitiv: kvantitetsuttryck, nollkvantitet och obligatorisk participkongruens med ackusativ-ne)
- `IT-CLI-08` (Ne med di och da: tematiskt di questo/quello och ablativt därifrån; frånvaro av participkongruens)

Totalt är **126 artiklar** (31,8 % av referensgrammatiken) producerade och validerade med **0 fel och 0 varningar**.  
Databasen innehåller **312 claims**, **407 språkexempel**, **238 övningar** och **59 källor**.

---

## 2. Exakt nästa uppgift: Fas 4, Batch 21 (Modul CLI Del 2: IT-CLI-09 t.o.m. IT-CLI-16 — Fullbordande av Modul CLI!)

Batch 21 fullbordar hela Modul CLI (16 av 16 artiklar) genom att författa de 8 återstående artiklarna:

1. **`IT-CLI-09` (Ci och ne i kluster):**
   - *Täckning:* Kombinationen *ce n'è*, *ce ne sono*; ordningsföljden lokativ/anafor *ci* (som blir *ce*) + partitiv/genitiv *ne*; idiomatiska uttryck (*non ce ne importa niente*).
2. **`IT-CLI-10` (Klitiker och imperativets stavning):**
   - *Täckning:* Enstaviga imperativer (*da', fa', va', sta', di'*); konsonantdubblering (*dammelo, fammi, vacci, stagli, dillo*); undantaget med *gli* (*dagli, digli* utan dubblerat g).
3. **`IT-CLI-11` (Pronominala verb och fasta kluster):**
   - *Täckning:* Verbi pronominali con due clitici (*andarsene, cavarsela, prendersela, farsela, passarsela*); böjning i sammansatta tempus (*se l'è cavata*, *se ne sono andati*).
4. **`IT-CLI-12` (Etisk och affektiv dativ):**
   - *Täckning:* Klitiska pronomen utan syntaktisk valens (*mi bevo una birra*, *che mi combini?*, *non mi fare tardi*); pragmatisk funktion, empati och stilnivå.
5. **`IT-CLI-13` (Klitisk återupptagning och dubblering):**
   - *Täckning:* *Dislocazione a sinistra* med obligatorisk ackusativ/partitiv-klitika (*Il libro, l'ho letto*; *Di mele, ne ho comprate tre*); *dislocazione a destra* (*L'ho letto, il libro*); clitic doubling i regionala varianter.
6. **`IT-CLI-14` (Klitiker i negativa och komplexa kedjor):**
   - *Täckning:* Negationens placering före klitikan (*Non me lo dire*, *Non glielo abbiamo dato*); samspel med negativa polaritetselement (*non me lo dà mai nessuno*); kedjor vid bisatser och infinitiver.
7. **`IT-CLI-15` (Klitikernas analys och gränsfall):**
   - *Täckning:* Teoretisk status: affix eller postlexikala klitiker; koordinationsförbud (\**lo e la vedo* vs *vedo lui e lei*); interpunktion och bindestreck i äldre italienska vs modern standard.
8. **`IT-CLI-16` (Svensk–italienska ersättningsproblem):**
   - *Täckning:* Systematisk jämförelse mellan svenskans betonade/obetonade pronomen, reflexiva partiklar och prepositionsadverb ("dit", "därifrån", "på det") mot italienskans *ci, ne, si, lo*; vanliga interferensfällor för svensktalande.

---

## 3. Handlingsplan för Batch 21
1. Bygg claims, examples och exercises för IT-CLI-09 t.o.m. IT-CLI-16 i `content/claims/CLI.json`, `content/examples/CLI.json` och `content/exercises/CLI.json`.
2. Författa MDX-filerna för `IT-CLI-09.mdx` t.o.m. `IT-CLI-16.mdx` enligt tiopunktskontraktet.
3. Uppdatera status till `drafted` och intern review i `content/registry/articles.json`.
4. Kör validering (`node scripts/validate-content.js`) — målsättning: 134 artiklar, 0 fel, 0 varningar.
5. Uppdatera `STATUS.md` och `NEXT.md`, samt committa till git. Hela Modul CLI blir då 100 % klar!
