# Nästa etapp: Designetapp D5 — Slutligt sidmanus (Komplett paginering av alla 14 volymer och 396 artiklar)

## Mål
Genomföra **Etapp D5 · Slutligt sidmanus** enligt `Designplan.md` avsnitt 8–10:
> *"Tilldela varje färdig sida en princip, definiera uppslag och lås en första utgåva. Godkännande: Komplett manifest, inga omotiverade tomsidor eller överfulla sidor."*

## Omfattning i Etapp D5
1. **Fullständigt utgåvemanifest (`content/pagination/edition-manifest.json` och volymfiler `content/pagination/books/<BOOK_ID>.json`):**
   - Paginera samtliga **14 volymer** (`G01–G11`, `V01`, `H01`, `R01`) och samtliga **396 validerade artiklar** (3 960 sektioner, 1 122 claims, 1 217 exempel, 778 övningar) i numrerade bokuppslag och boksidor med beständiga identiteter (`bookId`, `editionId`, `chapterId`, `spreadId`, `pageId`, `folio`, `articleId`, `blockId`, `layoutId`).
   - Tilldela varje bok en tydlig inledningsstruktur (titeluppslag, delportaler i `L04`, översiktskarta i `L01` eller metodvandring i `L02`) följt av artiklarnas flersidiga boksättning i `L07`, `L05`, `L06` och `L03`.
2. **Fullständig integration i Den öppna boken (`scripts/build-site.js` & `site/index.html`):**
   - Gör så att öppning av valfri bok (`G01–G11`, `V01`, `H01`, `R01`) eller valfri artikel ur de 396 i `site/index.html` öppnar dess fullständigt paginerade bokuppslag med äkta sidfolion, boktypografiska tabeller, `L06`-textanalys och interaktiva bokövningar.
3. **Utökad validering i `scripts/validate-design.js`:**
   - Verifiera att samtliga 14 böcker och 396 artiklar är tilldelade giltiga uppslag och folion i `edition-manifest.json`, utan omotiverade tomsidor, överfulla sidor eller faktabortfall.
