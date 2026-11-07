# Om-Italienska — Nästa steg och återupptagningspunkt (NEXT.md)

Detta dokument anger den exakta återupptagningspunkten för nästa session/etapp.

---

## 1. Aktuell etapp: Pilot Batch 2 avslutad

Pilot Batch 2 (4 artiklar) är färdigställd med fullständiga MDX-artiklar, datadrivna claims, exempel, övningar och automatisk validering:
- `IT-CLI-02` (Klitikernas kombinationsmatris)
- `IT-CLI-07` (Ne som partitiv)
- `IT-AUX-08` (Particip med objektklitiker)
- `IT-TAM-09` (Perfektivitet och imperfektivitet)

Totalt är **8 av 12 pilotartiklar** nu färdigställda och validerade.

## 2. Exakt nästa uppgift: Pilot Batch 3 (Sista pilotbatchen)

I nästa etapp ska de avslutande 4 pilotartiklarna produceras för att fullborda Fas 2:

1. **`IT-MOD-07` (Indikativ–congiuntivo-växling):**
   - *Modul:* MOD (Våg 3)
   - *Obligatorisk täckning:* Assertion, negation, fråga, register och betydelse; undvik "konjunktiv = osäkerhet" som förenklad pseudo-regel.
   - *Källor:* Serianni XIV.40–65, Treccani (*Congiuntivo*), GGIC vol 2.
2. **`IT-SI-06` (Si passivante):**
   - *Modul: SI (Våg 3)
   - *Obligatorisk täckning:* Transitivitet, subjekt/objektanalys, numeruskongruens och konkurrerande konstruktioner (si impersonale vs si passivante).
   - *Källor:* Treccani (*Si impersonale e passivante*), Accademia della Crusca (*Usi e funzioni del pronome clitico si*), GGIC vol 2.
3. **`IT-VAL-10` (Kausativ med fare):**
   - *Modul:* VAL (Våg 2)
   - *Obligatorisk täckning:* Infinitiv, argumentrealisering, dativ/ackusativ (om det finns direkt objekt blir agenten dativ), agent och klitiker (*fare fare qualcosa a qualcuno*).
   - *Källor:* Treccani (*Costruzioni causative*), Serianni XI.82–88, GGIC vol 2.
4. **`IT-SYN-07` (Vänsterdislokation):**
   - *Modul:* SYN (Våg 3)
   - *Obligatorisk täckning:* Tema/topik, klitisk återupptagning (resumptive clitic), preposition och diskurskontext (*Il libro, l'ho letto ieri*).
   - *Källor:* Treccani (*Dislocazioni*), GGIC vol 3, Maiden & Robustelli 14.2.

## 3. Förberedda filer och resurser

- Datafiler att skapa/uppdatera:
  - `content/claims/MOD.json`, `content/claims/SI.json`, `content/claims/VAL.json`, `content/claims/SYN.json`
  - `content/examples/MOD.json`, `content/examples/SI.json`, `content/examples/VAL.json`, `content/examples/SYN.json`
  - `content/exercises/MOD.json`, `content/exercises/SI.json`, `content/exercises/VAL.json`, `content/exercises/SYN.json`
  - `content/articles/MOD/IT-MOD-07.mdx`, `content/articles/SI/IT-SI-06.mdx`
  - `content/articles/VAL/IT-VAL-10.mdx`, `content/articles/SYN/IT-SYN-07.mdx`
- Valideringskommando: `node scripts/validate-content.js`
