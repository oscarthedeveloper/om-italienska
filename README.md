# Om Italienska 4.4

Kör `npm run build` med Node.js 24 och öppna site/index.html. Behåll assets och data tillsammans med index.html. Webbpaketet innehåller den körklara versionen.

## Läsning

I IT-SVE-01, avsnitt 04, ligger fem svenska mönster bredvid motsvarande italienska exempel. Knappen Förstora tabellen ger mer läsutrymme. I IT-NOM-03, avsnitt 04, visas en faktaruta med rubriken Observera. Visningsreglerna finns i src/design/lasstod.js. Råmaterialet bevaras för ombyggnad.

Sidan Anteckningar är borttagen. Appen läser, skriver eller raderar inga egna anteckningar från tidigare versioner.

## Kontroll efter bygge

Kör npm test, node scripts/g1-baseline.cjs --check, node scripts/g3-paritet.cjs och node scripts/lasprov.cjs. För webbläsarprov används node scripts/g3-browser.cjs och python3 scripts/g3-bilder.py. Öppna sedan g3-svep.html, g3-resor.html, g3-axe.html och g3-bilder.html under site. Filerna fore.html, etapp2.html och bildprov.html är historiska testunderlag. De ingår inte i webbpaketet.

## Startsidan

Kartdata från Natural Earth via world-atlas 2.0.2. Projektionen förstorar Europa. Se src/design/atlas.js och atlas.css samt scripts/build-site.js för sidmarkup. Kör python3 scripts/atlas-test.py efter bygge och öppna site/atlas-test.html för layoutprov.

## Gemensam navigation

Alla vyer delar sidhuvudet i scripts/navigation.cjs. Menyerna styrs av src/design/atlas.js. IBM Plex Sans levereras lokalt via Fontsource Variable 5.3.1 med licens i src/assets/fonts. Huvudrubrikerna använder Cormorant Garamond. Globens rörelse följer systemets inställning för minskad rörelse och tidigare sparade val.

Fristående länkar på undersidorna utanför navigationsfältet markeras med en ockragul bakgrund vid pekning eller tangentbordsfokus. Knappar och menyplattor använder sin befintliga bakgrund.
