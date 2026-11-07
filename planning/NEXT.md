# Om-Italienska — Nästa steg och återupptagningspunkt (NEXT.md)

Detta dokument anger den exakta återupptagningspunkten för nästa session/etapp.

---

## 1. Aktuell etapp: Fas 3, Batch 8 avslutad (Modul NOM Del 1 klar: IT-NOM-01..06)

De första sex artiklarna i **Modul NOM (Nominalmorfologi)** är nu fullständigt författade och validerade:
- `IT-NOM-01` (Genus och böjningsklasser)
- `IT-NOM-02` (Genus hos personbeteckningar)
- `IT-NOM-03` (Epikoina och genusväxlande substantiv)
- `IT-NOM-04` (Genus och betydelseskillnad)
- `IT-NOM-05` (Regelbunden plural)
- `IT-NOM-06` (Plural på -co, -go, -cia och -gia)
- (`IT-NOM-07` [Oregelbunden och dubbel plural] författades redan i pilotfasen).

Därmed är **7 av 12 artiklar i Modul NOM klara (58 %)** och totalt är **52 artiklar** producerade och validerade i hela projektet med **0 fel och 0 varningar**.

---

## 2. Exakt nästa uppgift: Fas 3, Batch 9 (Fullborda Modul NOM: IT-NOM-08 t.o.m. IT-NOM-12)

I nästa etapp slutförs hela **Modul NOM** genom att författa de fem återstående artiklarna:

1. **`IT-NOM-08` (Invariabla substantiv och lånord):**
   - *Obligatorisk täckning:* Oxitoner (*la città*, *il caffè*), enstaviga ord (*il re*, *la gru*), konsonantslutande lånord (*il film*, *lo sport*), latinska ord (*il virus*, *il deficit*), förkortningar (*la moto*, *la foto*, *l'auto*), grekiska ord på obetonat *-i* (*la crisi*, *la tesi*, *l'ipotesi*).
2. **`IT-NOM-09` (Singularia och pluralia tantum):**
   - *Obligatorisk täckning:* Ord som endast används i singular (*la fame*, *la sete*, *il sangue*, *il pepe*) kontra ord som endast existerar i plural (*le nozze*, *le ferie*, *le tenebre*, *i dintorni*, *le forbici*, *gli occhiali*); semantiska restriktioner och kongruens.
3. **`IT-NOM-10` (Räknebarhet och massreferens):**
   - *Obligatorisk täckning:* Räknebara substantiv (*nomi numerabili*) vs icke-räknebara massubstantiv (*nomi massa / non numerabili*); partitiv artikel (*del pane*, *della farina*) och omvandling till räknebarhet (*due caffè*, *due birre*).
4. **`IT-NOM-11` (Kollektiver och mängdsubstantiv):**
   - *Obligatorisk täckning:* Kollektiva substantiv (*la gente*, *la folla*, *il gregge*, *la famiglia*); strikt singular kongruens (*la gente pensa*, ALDRIG *\*la gente pensano*); partitiva konstruktioner med *la maggior parte dei...*.
5. **`IT-NOM-12` (Egennamn och benämningar):**
   - *Obligatorisk täckning:* Personnamn (artikelförbud vid förnamn i modern standard; regionalt bruk i norr); geografiska namn (länder, regioner, öar, floder, städer: varför *la Francia*, *il Po*, men *Roma* utan artikel); titlar och tilltalsord.

---

## 3. Handlingsplan för Batch 9

1. Skapa claims, exempel och övningar för `IT-NOM-08` t.o.m. `IT-NOM-12` i `content/claims/NOM.json`, `content/examples/NOM.json` och `content/exercises/NOM.json`.
2. Författa de fem MDX-artiklarna i `content/articles/NOM/` enligt det strikta tiopunktskontraktet.
3. Uppdatera status till `drafted` i `content/registry/articles.json`.
4. Kör valideringssviten `export PATH="/usr/local/bin:$PATH" && node scripts/validate-content.js` och säkerställ 0 fel, 0 varningar.
5. Uppdatera `STATUS.md` och `NEXT.md` och committa till git.
6. Efter Batch 9 är hela Modul NOM 100 % fullbordad (12/12 artiklar) och turen kommer till **Modul ART (Artikelsystemet)**.
