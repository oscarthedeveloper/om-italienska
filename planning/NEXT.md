# Om-Italienska — Nästa steg och återupptagningspunkt (NEXT.md)

Detta dokument anger den exakta återupptagningspunkten för nästa session/etapp.

---

## 1. Aktuell etapp: Pilot Batch 1 avslutad

Pilot Batch 1 (4 artiklar) är färdigställd med fullständiga MDX-artiklar, datadrivna claims, exempel, övningar och automatisk validering:
- `IT-FON-04` (Enkla och långa konsonanter)
- `IT-ORT-06` (Troncamento och apokope)
- `IT-NOM-07` (Oregelbunden och dubbel plural)
- `IT-ART-08` (Possessiv och släktskapsord)

## 2. Exakt nästa uppgift: Pilot Batch 2

I nästa etapp ska de följande 4 pilotartiklarna produceras enligt samma strikta kvalitetskontrakt:

1. **`IT-CLI-02` (Klitikernas kombinationsmatris):**
   - *Krav:* Tillåtna kluster, allomorfi (*mi* -> *me*, *ti* -> *te* före ackusativklitiker/ne), ordning, blockerade kombinationer (*gliene*, blockerade *ci*/*vi*-kombinationer).
   - *Källor:* Treccani (*Pronomi clitici*), GGIC vol 1 (Kapitel om klitiker), Maiden & Robustelli kap 6.
2. **`IT-CLI-07` (Ne som partitiv):**
   - *Krav:* Mängduttryck, underförstått nominalt led, semantisk referens, obligatorisk participkongruens i sammansatta tider (*Ne ho comprati due*).
   - *Källor:* Treccani (*Partitivo*), Serianni VII.62–67, Maiden & Robustelli 6.8.
3. **`IT-AUX-08` (Particip med objektklitiker):**
   - *Krav:* Obligatorisk kongruens med *lo, la, li, le* och partitivt *ne*; fakultativ/modern norm med 1:a/2:a person (*mi, ti, ci, vi*); blockerade/avrådda konstruktioner.
   - *Källor:* Serianni XI.18–25, Accademia della Crusca (*Accordo del participio passato*), Maiden & Robustelli 9.5.
4. **`IT-TAM-09` (Perfektivitet och imperfektivitet):**
   - *Krav:* Händelseperspektiv, temporal avgränsning vs pågående process, minimala kontextpar med samma lexikala verb (*ho saputo* vs *sapevo*, *ho conosciuto* vs *conoscevo*).
   - *Källor:* Bertinetto (*Tempo e aspetto nel verbo italiano*), Treccani (*Aspetto verbale*), GGIC vol 2.

## 3. Förberedda filer och resurser

- Datafiler att uppdatera:
  - `content/claims/CLI.json`, `content/claims/AUX.json`, `content/claims/TAM.json`
  - `content/examples/CLI.json`, `content/examples/AUX.json`, `content/examples/TAM.json`
  - `content/exercises/CLI.json`, `content/exercises/AUX.json`, `content/exercises/TAM.json`
  - `content/articles/CLI/IT-CLI-02.mdx`, `content/articles/CLI/IT-CLI-07.mdx`
  - `content/articles/AUX/IT-AUX-08.mdx`, `content/articles/TAM/IT-TAM-09.mdx`
- Valideringskommando: `node scripts/validate-content.js`
