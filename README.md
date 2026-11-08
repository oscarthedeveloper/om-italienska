# Om-Italienska

**Om-Italienska** är en självständigt författad, heltäckande digital referensgrammatika över modern och historisk italienska för svensktalande inlärare, studenter, lärare och forskare. Verket är formgivet som **en bokhylla av levande böcker** enligt `Om-Italienska-designpaket` (version 1.2) och kombinerar vetenskaplig precision, korpusverifiering och källkritik med boktypografisk omsorg.

---

## Projektets omfattning och status

- **Innehållsproduktion (100 % KLAR):** **396 validerade huvudartiklar** över **31 moduler** i 5 produktionsvågor, med **1 122 atomära claims**, **1 217 exempel**, **778 övningar** och **73 källor**.
- **Bokindelning (14 volymer + planerad kulturserie):**
  - **Italiensk grammatik (`G01–G11`):** 11 volymer (364 artiklar)
  - **Italiensk språkvariation (`V01`):** 1 volym (12 artiklar)
  - **Italienska genom tiden (`H01`):** 1 volym (10 artiklar)
  - **Register och referens (`R01`):** 1 volym (10 artiklar)
  - **Italiensk kultur (`K`):** Planerad serie (tydligt märkt som kommande)
- **Designproduktion (Designplan 1.2):**
  - **Etapp D0–D3 (SLUTFÖRDA):** Referensregister med SHA-256 (`content/registry/layouts.json`), volymregister (`content/registry/books.json`), sättningsspecifikation v1.1 (`content/registry/typography.json`), Startsida v1.2, Bokhyllan och Den öppna boken med alla 7 layoutprinciper (`L01–L07`), tre läslägen (*Uppslag*, *En sida*, *Löpande läsning*) och permanent innehållsförteckning under boken (`site/index.html`).
  - **Nästa etapp:** **Etapp D4 (Verklig pilot)** — Provsättning av de 12 pilotartiklarna, längre italienskt textprov (`L06`) och breda tabeller i bokform.

---

## Datamodell, bokvärld och verifierbarhet

1. `content/registry/articles.json`: Kanoniskt innehållsregister över samtliga 396 artiklar.
2. `content/registry/books.json`: De 14 bokvolymerna (`G01–R01`) och kopplingen till modulerna och artiklarna.
3. `content/registry/layouts.json`: De 7 layoutprinciperna (`L01–L07`) och SHA-256-referenserna (inklusive dokumentation av att bild 5 och 6 är byteidentiska).
4. `content/registry/typography.json`: Sättningsspecifikation v1.1 vid 1040 CSS-pixlars satscontainerbredd.
5. `content/sources/bibliography.json`: 73 primära och sekundära källor (GGIC, Serianni, Salvi-Vanelli, Berruto, Patota, Rohlfs, CORIS, KIParla, Crusca m.fl.).
6. `content/claims/<MODULE>.json`, `content/examples/<MODULE>.json`, `content/exercises/<MODULE>.json`: Atomära regelpåståenden, språkexempel och övningar.
7. `content/articles/<MODULE>/<ID>.mdx`: De 396 artiklarna enligt tiopunktskontraktet.
8. `site/index.html`: Den byggda interaktiva webbapplikationen (Startsida v1.2, Bokhylla, Öppen bok och L01–L07).

---

## Bygg och validering

```bash
# Bygg webbapplikationen (site/index.html & site/data/catalog.json)
npm run build

# Kör både innehålls- och designvalidering
npm test
# eller separat:
npm run validate:content
npm run validate:design
```
