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
5. ⏭️ **Nästa steg (`A4`):**
   - **`A4` · Gör om sidmanuset efter faktisk text (`F05`, `F07`, `F12–F13`, `F16`):**
     - Slopa det stela kravet på exakt 3 uppslag / 2 494 sidor.
     - Paginera dynamiskt efter uppmätt DOM-höjd för artiklar med omfattande tabeller eller långa textmassor.
     - Bygg automatiserad geometrikontroll i headless Chrome (inklusive ett avsiktligt överflödande negativt testprov som måste lysa rött).
6. ⏳ **Därefter (`A5` → `A6` → `A7`):**
   - `A5`: Förenklad läsarkontrollrad, dialogsemantik för tabellvy, säkra kortkommandon, URL-validering, fokusbevarande interaktion och definierad utskrift.
   - `A6`: Riktad pilot och regressionsmatris vid `320, 375, 768, 1024, 1440, 1920, 2560 px`.
   - `A7`: Fullskanning över hela utgåvan, separat italienskspråklig sakkontroll (`F28`) och slutlig utgivningsrapport.
