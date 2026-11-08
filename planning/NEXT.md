# Nästa etapp: Batch 61 — Modul WOR Del 1 (IT-WOR-01..06: Avledning, suffix, prefix och alterati)

## Mål
Inleda **Modul WOR (Ordbildning: avledning, sammansättning och alterering)** genom att författa och validera de första 6 artiklarna: `IT-WOR-01` t.o.m. `IT-WOR-06`.
Projektet avancerar från 340 till **346 validerade artiklar (87,4 %)**.

## Omfattning i Batch 61
1. **IT-WOR-01: Böjning kontra avledning** (*Flessione vs derivazione*: lexikal klassbyte, semantisk förutsägbarhet, produktivitet, suffix- och prefixmorfem samt lexikalisering).
2. **IT-WOR-02: Nominala suffix** (*Suffissazione nominale*: denominala och deverbella substantiv; handlings- och resultatnamn *-zione, -mento, -aggio*; aktörs- och instrumentnamn *-tore, -trice, -ista*; abstrakta namn *-ità, -ezza*).
3. **IT-WOR-03: Adjektiviska suffix** (*Suffissazione aggettivale*: denominala och deverbella adjektiv; potentiella och modala *-abile, -ibile*; relations- och tillhörighetssuffix *-ale, -ico, -are, -ano*; egenskapsbetecknande *-oso, -ivo*).
4. **IT-WOR-04: Verbavledning** (*Derivazione verbale*: första konjugationens produktivitet *-are*; suffixen *-izzare, -eggiare, -ificare*; parasyntetiska verb med prefix och suffix samtidigt: *in-, s-, a- + stam + -ire/-are* som *ingiallire, sdoganare, arricchire*).
5. **IT-WOR-05: Prefixation** (*Prefissazione*: prefixens semantiska klasser; negation och motsats *s-, dis-, in-*; rum och tid *ante-, pre-, post-, retro-, trans-*; grad och intensifiering *stra-, super-, iper-, ultra-*; avsaknad av klassbyte).
6. **IT-WOR-06: Alterati och expressiv morfologi** (*Alterazione ed espressività*: modifierande avledning utan ordklassbyte; diminutiver *-ino, -etto, -ello, -icciolo*; augmentativer *-one*; pejorativer/nedsättande *-accio, -astro, -ucolo*; falska alterati och lexikaliserade former).

## Arbetsmoment i Batch 61
1. Skapa eller berika `content/claims/WOR.json` med 18 atomära claims för `IT-WOR-01..06` med källor (GGIC, Serianni, Grossmann & Rainer, Berretta).
2. Skapa eller berika `content/examples/WOR.json` med 18 autentiska språk- och morfemexempel.
3. Skapa eller berika `content/exercises/WOR.json` med 12 pedagogiska flervalsuppgifter.
4. Författa de 6 MDX-artiklarna i `content/articles/WOR/` enligt tiopunktskontraktet.
5. Sätta status till `"drafted"` och uppdatera review-metadata i `content/registry/articles.json`.
6. Köra valideraren `scripts/validate-content.js` (Mål: 346 artiklar, 0 fel, 0 varningar).
7. Uppdatera `planning/STATUS.md` och committa till git.
