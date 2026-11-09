# Om-Italienska — Nästa etapp (NEXT.md)

Arbetet följer den strikta ordningen i [Atgardsplan-till-genomforande-AI.md](file:///Users/oscarpagerup/Desktop/Git%20Repo/Om-Italienska/Om-Italienska-felsokning-2026-11-08/Atgardsplan-till-genomforande-AI.md):

1. ✅ **`A0` · Frys jämförelseunderlaget och rätta status (`F05–F06`, `F30`):**
   - Baslinje (`eff8ef3`), kontrollsummor, mätdata och 8 baslinjeskärmbilder för `REPRO-01..04` är frysta i `content/audit/`.
   - Etapperna `D4`, `D5` och `D6` är återöppnade i `STATUS.md` och `RELEASE-1.0.md`.
   - Självangivna `"passed"`-konstanter för ej körda kontroller är ersatta med `"not-run"` och separerade i sex kvalitetsdimensioner (`schema`, `contentCoverage`, `layoutGeometry`, `interaction`, `visualReview`, `linguisticReview`).
2. ✅ **`A1` · En publiceringsmodell och explicita schemaadaptrar (`F01–F04`, `F18–F19`, `F30`):**
   - Kanonisk schemaspecifikation i [content/canonical/schema-spec.json](file:///Users/oscarpagerup/Desktop/Git%20Repo/Om-Italienska/content/canonical/schema-spec.json).
   - Fullständigt dokumentträd i [content/canonical/document-tree.json](file:///Users/oscarpagerup/Desktop/Git%20Repo/Om-Italienska/content/canonical/document-tree.json) och per volym i `content/canonical/books/<BOOK_ID>.json`.
   - Explicita schemaadaptrar för alla 4 claim-varianter (`1 122` claims, `0` tomma källor), alla `1 217` exempel och alla `778` övningar (4 uppgiftstyper), verifierade före och efter export i `scripts/validate-canonical.js`.
3. ✅ **`A2` · Koppla alla läsvyer till hela innehållet (`F01`, `F14–F19`, `F22`):**
   - Den reducerade vägen i `renderEditionSpread` är ersatt: både pilot och ordinarie utgåva konsumerar den kanoniska dokumentmodellen.
   - Sektionerna 1–10 renderas i exakt källordning (inkl. situation, förklaring, villkor, undantag, variation, svensk kontrast, samtliga 778 interaktiva övningar och fullständiga källhänvisningar).
   - Generiska demonstrationsnoter (`glossB`/`synthB`) och interna filsökvägar är helt borttagna.
   - Bokspecifika förbindelsekartor (L01), läsanvisningar (L02) och delportaler (L04) visar samtliga poster utan trunkering vid 8 rader.
4. ✅ **`A3` · Revidera skalan med referenstrogen komposition (`F07–F11`, `F20`, `F29`):**
   - Tre uttryckliga visningskontrakt implementerade i DOM och CSS:
     1. `Uppslagsöverblick` (`spread`): Sammanhängande skala för brödtext, tabeller och noter (13.7px brödtext, 12.6px tabeller).
     2. `En sida` (`single`): 16–18 CSS px läsbar brödtext (17.0px uppmätt), läsbar satsbredd (50–65 tecken/rad), 14.4px tabeller, omflödade noter.
     3. `Löpande läsning` (`flow`): 17 CSS px brödtext, semantiskt placerade noter, naturligt flödesdokument.
   - Redaktionell budget för L07-teser: långa regler sätts med anpassad rubrik/tes så varken tesbox eller boksida har något överflöde (0 px overflow).
   - Samtliga fyra reproduktionsfall (`REPRO-01..04`) verifierade och dokumenterade med skärmbilder och DOM-mätningar i headless Chrome.
5. ✅ **`A4` · Gör om sidmanuset efter faktisk text (`F05`, `F07`, `F12–F13`, `F16`):**
   - Det gamla mekaniska kravet på exakt 3 uppslag / 2 494 sidor är avskaffat.
   - Dynamisk sidpaginering implementerad i `scripts/build-edition-pagination.js`: artiklar med omfattande morfologiska paradigm eller stora tabeller (t.ex. `IT-VRB-05`, `IT-VRB-11`, `IT-ORT-01`) expanderas till 4 uppslag med dedikerade uppslag för böjningsmönster och restriktioner. Slutligt sidantal beräknat till **1 597 uppslag (3 194 boksidor)** över 14 volymer.
   - Modulportaler (L04) uppdaterade med exakta dynamiska `startFolio` och `endFolio` för samtliga 396 artiklar.
   - Automatiserad layoutgeometrimätare byggd i `scripts/validate-layout-geometry.js`:
     - **Negativt kontrollprov (Rött test):** Avsiktligt överflöde i headless Chrome fångas och underkänns som förväntat (garanterar att mätaren inte är en tyst pass).
     - **Positiv geometrikontroll (Grönt test):** 13 testsviter över samtliga malltyper och visningskontrakt klarar 0px överflöde, 0 utstickande element och 0 överlappningar.
     - Mätdata sparade i `content/audit/matdata-geometri-a4.json`, och `qualityStatus.layoutGeometry` är verifierad som `passed`.
6. ✅ **`A5` · Förenkla läsflödet och reparera åtkomligheten (`F21–F27`):**
   - **F21 (Ren läslist & redaktionsläge):** Standardläslisten är ren och proportionerlig (`← Föregående`, `Folio`, `Innehåll ↓`, `Nästa →`). Utvecklarverktyg, pilotgenvägar och layoutflikar är flyttade till ett diskret "Redaktionsläge ⚙" (`#oi-editorial-toggle`).
   - **F23 (Tabellmodal med dialogsemantik):** Tabellvyn är ombyggd till en semantisk modal (`role="dialog"`, `aria-modal="true"`, `aria-labelledby="oi-table-modal-title"`). Den sätter `inert` och `aria-hidden="true"` på hela bakgrunden, flyttar initialt fokus till stäng-knappen (`#oi-close-table-modal`), fångar fokus (`Tab`), och återställer fokus till trigger-elementet vid stängning via kryss, Escape eller klick på backdrop.
   - **F24 (Säker tangentbordsnavigering):** Piltangenter blockeras helt när modal är öppen eller när fokus är i inmatningsfält (`INPUT`, `TEXTAREA`, `SELECT`, `isContentEditable`) eller när TOC är öppen. Escape stänger översta lagret (modal först, därefter TOC).
   - **F25 (Strikt URL-hashvalidering):** Samtliga hash-parametrar (`view`, `readMode`, `mode`, `book`, `article`, `sub`, `folio`) valideras strikt mot scheman och enums. Felaktiga böcker och ogiltiga/överskridande folion clampas säkert till volymens giltiga omfång och visar användarvänliga notiser via `#oi-notice`.
   - **F26 (Inkrementella DOM-uppdateringar):** Klick på övningsalternativ (`data-book-ex`) och översättningsväxling (`data-toggle-sv`) uppdaterar enbart den specifika komponenten i DOM, behåller fokus på den klickade knappen och river inte ner `#oi-spread`.
   - **F27 (Utskrifts- och PDF-stilmall):** Ny utskriftsknapp "Skriv ut uppslag / PDF ⎙" samt fullständig `@page { size: A4 landscape; margin: 10mm 12mm; }` och `@media print` som döljer gränssnittskontroller och renderar boksidor och folios rent och proportionerligt.
   - Automatiserad interaktions- och åtkomlighetskontroll byggd i `scripts/validate-interaction-a5.js` (8/8 kontroller godkända i headless Chrome), mätdata sparade i `content/audit/matdata-interaktion-a5.json`, och `qualityStatus.interaction` satt till `passed`.
7. ✅ **`A6` · Riktad pilot före massproduktion (`F01–F27`, `F29–F30`):**
   - **Del 1 (Obligatoriska regressionsartiklar):** Samtliga 9 artiklar (`IT-MET-01`, `IT-NOM-02`, `IT-NOM-07`, `IT-CLI-02`, `IT-CLI-07`, `IT-FON-04`, `IT-MOD-07`, `IT-SYN-07`, `IT-REF-08`) godkända i headless Chrome med 0px överflöde och verifierad tabell-/tesrendering.
   - **Del 2 (Responsiv viewport-matris):** Alla 8 målupplösningar (`320x568`, `375x667`, `768x1024`, `1024x600`, `1024x768`, `1440x900`, `1920x1080`, `2560x1440`) passerar med 0px overflow, 0px horisontell scroll (`body.scrollWidth === clientWidth`) och läsbar typografi (16px mobil, 13–15px uppslag).
   - **Del 3 (Visningskontrakt, skalor och tema):** `Single` (17.0px brödtext), `Flow` (löpande flödestext) och `Dark theme` verifierade med skärmbilder.
   - **Del 4 (Syntetiskt och felåterhämtning):** `SYNTH-LONG-01` (8 sektioner, 2 tabeller, 4 claims, 2 övningar), okända böcker och negativa folios hanteras defensivt utan renderingkrascher.
   - Automatiserad pilotkontroll byggd i `scripts/validate-pilot-regression-a6.js` (23/23 godkända tester), mätdata sparade i `content/audit/matdata-pilot-a6.json`, 20 skärmbilder sparade i `content/audit/screenshots/a6-pilot/`, och `qualityStatus.visualReview` satt till `passed`.
8. ✅ **`A7` · Kvalitetssäkra hela utgåvan och språkstoffet (`F06`, `F28`, `F30`):**
   - **Innehålls- och volymintegritet:** Samtliga 14 volymer, 396 artiklar, 3 961 sektioner (0 bortfall), 1 597 uppslag / 3 194 sidor verifierade mot register och utgåvemanifest.
   - **Italienskspråklig sakkontroll (`F28`):** `IT-NOM-02` `collega` klassificerad under `-a (övriga)` i både tabell och prosatext. Kärnregelns normpåståenden nyanserade med explicit källstöd från Accademia della Crusca (Robustelli 2013), Sabatini (1987), Serianni (§III.31–55) och Thornton (2010). `IT-MET-01` synkad mellan käll-MDX och `content/examples/MET.json` (`alcunché` harmoniserad).
   - **Verkligt användarflöde i webbläsare:** Fullständig användarresa testad i headless Chrome: Startsida v1.2 (4 ingångar) → Bokhylla (14 volymer med omslag) → Öppen bok (Läsare) → Kapitelval via innehållsförteckning (`IT-CLI-07`) → Delningslänk & omladdning (återskapar exakt samma folio och läsläge).
   - **Geometrisvep över 14 volymer:** Stickprov från samtliga 14 volymer (`G01–G11`, `V01`, `H01`, `R01`) och layouter (`L01–L07`) passerar med 0px overflow och 0px horisontell scroll.
   - Automatiserat releasekontrollskript byggt i `scripts/validate-release-a7.js` (26/26 godkända tester), mätdata sparade i `content/audit/matdata-utgava-a7.json`, skärmbilder sparade i `content/audit/screenshots/a7-release/`, och `qualityStatus.linguisticReview` satt till `passed`.

---

## Slutstatus: Åtgärdsplanen A0–A7 är FULLSTÄNDIGT GENOMFÖRD OCH GODKÄND 🏆

Samtliga 30 fynd (`F01–F30`) i [content/audit/problemregister.json](file:///Users/oscarpagerup/Desktop/Git%20Repo/Om-Italienska/content/audit/problemregister.json) är åtgärdade och verifierade.
Samtliga 6 kvalitetsdimensioner i [content/pagination/edition-manifest.json](file:///Users/oscarpagerup/Desktop/Git%20Repo/Om-Italienska/content/pagination/edition-manifest.json) har status `passed`.
Utgåva 1.0 är officiellt godkänd och dokumenterad i [planning/RELEASE-1.0.md](file:///Users/oscarpagerup/Desktop/Git%20Repo/Om-Italienska/planning/RELEASE-1.0.md).
