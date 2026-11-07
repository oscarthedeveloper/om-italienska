# Om-Italienska — Nästa steg och återupptagningspunkt (NEXT.md)

Detta dokument anger den exakta återupptagningspunkten för nästa session/etapp.

---

## 1. Aktuell etapp: Fas 3, Batch 10 avslutad (Modul ART Del 1 klar: IT-ART-01..06)

De första sex artiklarna i **Modul ART (Artikelsystemet)** är nu fullständigt författade och validerade:
- `IT-ART-01` (Bestämd artikel: hela paradigmet)
- `IT-ART-02` (Obestämd artikel)
- `IT-ART-03` (Preposition och artikel)
- `IT-ART-04` (Partitiv artikel)
- `IT-ART-05` (Nollartikel)
- `IT-ART-06` (Definithet och specificitet)
- (`IT-ART-08` [Possessiv och släktskap] författades redan i pilotfasen).

Därmed är **7 av 12 artiklar i Modul ART klara (58 %)** och totalt är **63 artiklar** producerade och validerade i hela projektet med **0 fel och 0 varningar**. Fyra hela moduler (**MET**, **FON**, **ORT**, **NOM**) är sedan tidigare 100 % fullbordade.

---

## 2. Exakt nästa uppgift: Fas 3, Batch 11 (Fullborda Modul ART: IT-ART-07 samt IT-ART-09 t.o.m. IT-ART-12)

I nästa etapp slutförs hela **Modul ART** till 100 % genom att författa de fem återstående artiklarna:

1. **`IT-ART-07` (Generisk referens):**
   - *Obligatorisk täckning:* Art-, individ- och massläsning; varför italienskan kräver bestämd artikel vid universella satser (*Il cane è fedele*, *I gatti amano il caldo*); jämförelse med nollartikel och plural.
2. **`IT-ART-09` (Artikel vid namn och geografi):**
   - *Obligatorisk täckning:* Fördjupning i geografisk och historisk onomastik: länder, öar, sjöar, floder, bergskedjor, stadsnamn med inbyggd artikel (*l'Aquila*, *la Spezia*), och efternamn.
3. **`IT-ART-10` (Tid, kroppsdelar och vardagskonstruktioner):**
   - *Obligatorisk täckning:* Veckodagar (*il lunedì* = varje måndag vs *lunedì* = på måndag); klockslag (*sono le tre*); inalienabel possession vid kroppsdelar och klädesplagg (*mi lavo le mani*, inte *\*le mie mani*; *si toglie il cappotto*).
4. **`IT-ART-11` (Artikelns skopus och återupptagning):**
   - *Obligatorisk täckning:* Samordning av nominalfraser (*il padre e la madre* vs *i padri e madri*); upprepad artikel för distinkta referenter vs delad artikel för en och samma entitet (*l'amico e collega* = samma person).
5. **`IT-ART-12` (Svensk bestämdhet jämförd med italiensk):**
   - *Obligatorisk täckning:* Kontrastiv genomgång av svenskans dubbla bestämdhet (*den stora boken*), efterställd slutartikel (*boken*), och italienskans strikt prenominala enkla determinanter; felanalys och översättningsstrategier.

---

## 3. Handlingsplan för Batch 11

1. Lägg till claims, exempel och övningar för de fem artiklarna i `content/claims/ART.json`, `content/examples/ART.json` och `content/exercises/ART.json`.
2. Författa de fem MDX-artiklarna i `content/articles/ART/` enligt tiopunktskontraktet.
3. Uppdatera status till `drafted` i `content/registry/articles.json`.
4. Kör valideringssviten `export PATH="/usr/local/bin:$PATH" && node scripts/validate-content.js`.
5. Uppdatera `STATUS.md` och `NEXT.md` och committa till git.
6. Efter Batch 11 är Modul ART 100 % klar och turen i Våg 1 kommer till den stora verbmodulen **VRB (Verbsystemets kärna)**!
