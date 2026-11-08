# Om-Italienska — Utgivningsrapport för Utgåva 1.0 (RELEASE-1.0.md)

**Datum:** 8 november 2026  
**Utgåva:** `OM-ITALIENSKA-EDITION-1.0` (Designplan v1.2 · Innehållsplan Fas 0–7 + Designetapper D0–D6)  
**Valideringsstatus:** **GODKÄND (0 fel, 0 varningar i både `validate-content.js` och `validate-design.js`)**

---

## 1. Sammanfattning av verket

**Om-Italienska** är en självständigt författad digital vetenskaplig och pedagogisk referensgrammatik över det italienska språket på svenska, utformad som ett digitalt bibliotek av 14 formgivna böcker. Verket förenar den moderna italienska lingvistikens mest auktoritativa källor (Renzi/Salvi/Cardinalettis *Grande grammatica italiana di consultazione*, Luca Seriannis *Grammatica italiana*, *Enciclopedia dell'Italiano Treccani*, *Accademia della Crusca* och Gaetano Berrutos sociolingvistik) med en systematisk svensk kontrastiv analys och en boktypografisk läsupplevelse.

---

## 2. Kvantitativ och kvalitativ omfattning

| Mätpunkt | Resultat | Källfil / Register |
| :--- | ---: | :--- |
| **Färdigställda bokvolymer** | **14 volymer** (`G01–G11`, `V01`, `H01`, `R01`) + planerad serie `Italiensk kultur` | `content/registry/books.json` |
| **Grammatiska moduler** | **31 moduler** across 5 produktionsvågor (100 % unikt modulägarskap) | `content/registry/articles.json` |
| **Fullständiga artiklar (MDX)** | **396 av 396 artiklar (100,0 %)** med 10 obligatoriska sektioner var | `content/articles/<MOD>/<ID>.mdx` |
| **Bevarade boksektioner** | **3 961 sektioner** (100,0 % faktakompletthet, 0 strukna regler) | `content/pagination/edition-manifest.json` |
| **Verifierade grammatiska påståenden** | **1 122 atomära claims** med primärkällankare | `content/claims/*.json` |
| **Analyserade italienska exempel** | **1 217 exempel** med svensk översättning och morfosyntaktisk kommentar | `content/examples/*.json` |
| **Interaktiva diagnostiska övningar** | **778 övningsuppgifter** med svarsförklaringar | `content/exercises/*.json` |
| **Primär- och sekundärkällor** | **73 bibliografiska poster** | `content/sources/bibliography.json` |
| **Paginerade bokuppslag (Utgåva 1.0)** | **1 247 bokuppslag (2 494 numrerade boksidor)** | `content/pagination/books/*.json` |
| **Boktypografiska tabeller** | **477 tabeller** (varav **396 bredtabeller** med fokuserad tabellvy `⤢`) | `content/pagination/edition-manifest.json` |
| **Pilotutgåva D4 (djupprovsättning)** | **42 uppslag (84 boksidor, folio `024–107`)** inkl. 6 moderna textgenrer i `L06` | `content/pagination/pilot-manifest.json` |
| **Referensbaserade layoutprinciper** | **7 principer (`L01–L07`)** med SHA-256-verifierade förlagor | `content/registry/layouts.json` |
| **Typografiska roller (1040 px skala)** | **16 roller** + 15 / 52 / 27 %-spaltgeometri | `content/registry/typography.json` |

---

## 3. De 14 volymerna i Bokhyllan

1. **`G01` · Att läsa italienska** (`MET`, `FON`, `ORT`) — 36 artiklar · 113 uppslag · 226 sidor (`folio 001–226`)
2. **`G02` · Ordens former** (`NOM`, `ART`, `ADJ`, `DET`, `NUM`) — 56 artiklar · 175 uppslag · 350 sidor (`folio 001–350`)
3. **`G03` · Pronomen och små hänvisningar** (`PRO`, `CLI`) — 28 artiklar · 88 uppslag · 176 sidor (`folio 001–176`)
4. **`G04` · Verbens former** (`VRB`, `AUX`) — 28 artiklar · 88 uppslag · 176 sidor (`folio 001–176`)
5. **`G05` · Tid, aspekt och modus** (`TAM`, `MOD`) — 34 artiklar · 106 uppslag · 212 sidor (`folio 001–212`)
6. **`G06` · Verb och konstruktioner** (`SI`, `VAL`, `INF`) — 44 artiklar · 137 uppslag · 274 sidor (`folio 001–274`)
7. **`G07` · Prepositioner och adverb** (`PRE`, `ADV`) — 26 artiklar · 82 uppslag · 164 sidor (`folio 001–164`)
8. **`G08` · Att bygga en mening** (`SYN`, `AGR`) — 26 artiklar · 82 uppslag · 164 sidor (`folio 001–164`)
9. **`G09` · Satser som möts** (`SUB`, `REL`, `HYP`) — 36 artiklar · 113 uppslag · 226 sidor (`folio 001–226`)
10. **`G10` · Betydelse och samtal** (`SEM`, `DIS`) — 26 artiklar · 82 uppslag · 164 sidor (`folio 001–164`)
11. **`G11` · Ordbildning och svenska kontraster** (`WOR`, `SVE`) — 24 artiklar · 76 uppslag · 152 sidor (`folio 001–152`)
12. **`V01` · Italiensk språkvariation** (`VAR`) — 12 artiklar · 39 uppslag · 78 sidor (`folio 001–078`)
13. **`H01` · Italienska genom tiden** (`HIS`) — 10 artiklar · 33 uppslag · 66 sidor (`folio 001–066`)
14. **`R01` · Register och referens** (`REF`) — 10 artiklar · 33 uppslag · 66 sidor (`folio 001–066`)
- **`K` · Italiensk kultur** — Redovisas ärligt i bokhyllan och titelförteckningen som *Planerad serie*.

---

## 4. Samlad revision av acceptanskriterier (`Designplan.md` §11)

### 4.1 Visuell trohet (§11.1)
- Läsvyn är formgiven som ett öppet bokuppslag med sidkanter, mittfals, löpande sidhuvud och sidfot med folio.
- De sju layoutprinciperna (`L01` Förbindelsekartan, `L02` Den numrerade vandringen, `L03` Den strukturerade essän, `L04` Den färgade portalen, `L05` Den kommenterade läsningen, `L06` Den analyserade texten, `L07` Tes och fördjupning) följer referensbildernas geometri och färgprofiler.
- Referensbilderna 5 och 6 är dokumenterade som byteidentiska (`sha256: 79c6328f643300a31210d2dee1212a5db05e59053b655b3b45f777d124155e05`) och ger två innehållsligt skilda varianter (`L05` för grammatisk regelkommentar och `L06` för italiensk primärtext med analys) av samma 15 / 52 / 27 %-spaltgeometri.

### 4.2 Innehåll och typografi (§11.2)
- All text är riktig, markerbar och sökbar DOM-text med korrekt språkmarkering (`lang="sv"` och `lang="it"`).
- Varje artikel tilldelas tre sammanhållna bokuppslag (sex boksidor) så att inget faktainnehåll, villkor eller undantag någonsin stryks eller klipps.
- Breda tabeller (såsom klitikmatrisen i `IT-CLI-02` och dubbel plural i `IT-NOM-07`) presenteras som boktypografiska tabeller (`.oi-book-table`) med en dedikerad **Fokuserad tabellvy (`⤢`)** i fullbredd.

### 4.3 Navigation (§11.3)
- Från Startsidan v1.2 nås Bokhyllan, Lärstigen, Verkstaden, Anteckningar och alla 14 volymer.
- Den permanenta kompakta innehållsförteckningen ligger alltid direkt under boken (`#oi-controlbar` / `#oi-toc`) och ger direktåtkomst till Utgåva 1.0 (1 247 uppslag), Pilotutgåva D4 (42 uppslag), Referensbiblioteket (`L01–L07`), fritextsökning (`#oi-article-search`) och validerat sidhopp (`#oi-folio`).
- Kanoniska delningslänkar (`#oi-share-link`, t.ex. `#view=reader&mode=edition&book=G03&edition=G03-1.0&folio=015&article=IT-CLI-02&readMode=spread`), `hashchange`-historik (Bakåt/Framåt) och `localStorage`-återupptagning bevarar exakt läsposition.

### 4.4 Responsivitet och tillgänglighet (§11.4)
- Tre läslägen (**Uppslag**, **En sida**, **Löpande läsning**) och steglös textförstoring (`A−` / `A+`) säkerställer full läsbarhet från 320 px mobilskärm till bred skrivbordsskärm.
- Fullt tangentbordsstöd (`ArrowLeft` / `ArrowRight` för sidbläddring, `Escape` för att stänga tabellvy/innehållspanel, `Enter` för sidhopp) samt `prefers-reduced-motion`-respekt.

---

## 5. Bygg- och valideringskommandon

```bash
# Bygg pilotmanifest (D4), utgåvemanifest (D5) och webbapplikation (site/index.html)
npm run build

# Kör hela innehålls- och designvalideringssviten (Fas 0–7 + Etapp D0–D6)
npm test
```
