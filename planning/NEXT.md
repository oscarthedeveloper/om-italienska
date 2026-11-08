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
3. ⏭️ **Nästa steg (`A2` + `A3`):**
   - **`A2` · Koppla alla läsvyer till hela innehållet (`F01`, `F14–F19`, `F22`):** Ersätt den reducerade vägen i `renderEditionSpread` så att både pilot och utgåva läser det kanoniska dokumentträdet i källordning (inkl. samtliga sektioner, tabeller, källor, övningar och ämnesspecifika marginalnoter, utan `glossB`/`synthB` eller interna filsökvägar).
   - **`A3` · Revidera skalan med referenstrogen komposition (`F07–F11`, `F20`, `F29`):** Inför de tre visningskontrakten (`Uppslagsöverblick`, `En sida`, `Löpande läsning`), sammanhållen tabell-/brödtextskala och redaktionell budget för `L07`-teser.
4. ⏳ **Därefter (`A4` → `A5` → `A6` → `A7`):**
   - `A4`: Dynamiskt sidmanus efter faktiskt uppmätt text + geometrisk DOM-kontroll (inkl. rött överflödesprov).
   - `A5`: Förenklad läsarkontrollrad, dialogsemantik för tabellvy, säkra kortkommandon, URL-validering, fokusbevarande interaktion och definierad utskrift.
   - `A6`: Riktad pilot och regressionsmatris vid `320, 375, 768, 1024, 1440, 1920, 2560 px`.
   - `A7`: Fullskanning över hela utgåvan, separat italienskspråklig sakkontroll (`F28`) och slutlig utgivningsrapport.
