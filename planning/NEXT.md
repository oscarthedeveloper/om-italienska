# Nästa etapp: Designetapp D4 — Verklig pilot i bokform (De 12 pilotartiklarna, längre textprov L06 och breda böjningstabeller)

## Mål
Genomföra **Etapp D4 · Verklig pilot** enligt `Designplan.md` avsnitt 9–10:
> *"Sätt ett urval av de tolv tidigare pilotartiklarna i bokform och lägg till minst ett längre textprov och en bred tabell. Godkännande: Formgivningen klarar verkligt stoff utan faktabortfall."*

## Omfattning i Etapp D4
1. **Strukturerat sidmanus (`content/pagination/pilot-pages.json`):**
   - Bryt ned och provsätt de **12 pilotartiklarna** (`IT-FON-04`, `IT-ORT-06`, `IT-NOM-07`, `IT-ART-08`, `IT-CLI-02`, `IT-CLI-07`, `IT-AUX-08`, `IT-TAM-09`, `IT-MOD-07`, `IT-SI-06`, `IT-VAL-10`, `IT-SYN-07`) i äkta boksidor och bokuppslag med beständiga `pageId`, `spreadId`, `layoutId` (`L01–L07`), redaktionellt motiv för layoutvalet och koppling mellan huvudtext, begreppsmarginal (`gloss`), syntesspalt (`synthesis`), exempel och källnoter.
   - Långa artiklar tilldelas flera sidor/uppslag så att **inget faktainnehåll, villkor eller undantag någonsin stryks eller klipps**.
2. **Längre sammanhängande italienskt textprov i `L06` (*Den analyserade texten*):**
   - Provsätt fullständigt analyserade italienska textpassager (med `Begrepp · Italiensk text · Analys`, exempel-ID, morfosyntaktiska ankare `①`–`④` och valbar svensk översättning).
3. **Breda boktypografiska tabeller i uppslagsform:**
   - Provsätt den fullständiga klitikmatrisen (`IT-CLI-02`), oregelbundna och dubbla pluralparadigm (`IT-NOM-07`) samt verb-/aspektöversikter (`IT-TAM-09`) som boktypografiska tabeller med lugna linjer, tydliga huvudrader och tillgänglig visning både på bred skärm och i smal mobilvy.
4. **Uppdatera läsvyn (`scripts/build-site.js` & `site/index.html`) och valideraren (`scripts/validate-design.js`):**
   - Gör samtliga provsatta pilotsidor direkt bläddringsbara och sökbara med riktiga sidnummer/folion i `site/index.html`, och validera att 0 faktapåståenden saknas och 0 sidor överflödar.
