# Nästa etapp: Designetapp D6 — Samlad revision (Slutgranskning av läsbarhet, navigation, tillgänglighet, språk och innehåll inför Utgåva 1.0)

## Mål
Genomföra projektets slutetapp **Etapp D6 · Samlad revision** enligt `Designplan.md` avsnitt 10–11:
> *"Läsbarhets-, navigations-, tillgänglighets-, språk- och innehållskontroll. Godkännande: Designens krav och genomförandeplanens faktakrav passerar samtidigt."*

## Omfattning i Etapp D6
1. **Utökad slutrevisionssvit (`scripts/validate-release.js`):**
   - Automatiserad korskontroll av att samtliga acceptanskriterier i `Designplan.md` §11 (*Visuell trohet*, *Innehåll och typografi*, *Navigation*, *Responsivitet och tillgänglighet*) samt samtliga innehållskrav i genomförandeplanen (396 artiklar, 1 122 claims, 1 217 exempel, 778 övningar, 73 källor, 14 volymer, 1 247 uppslag / 2 494 boksidor) passerar utan avvikelser.
   - Kontroll av språkmarkering (`lang="it"` / `lang="sv"`), tillgänglighetsattribut (`aria-label`, `aria-expanded`, `aria-pressed`, `role`), tangentbordsnavigering, delningslänkar med URL-hash (`#book=G03&folio=032`) och återupptagning av läsposition.
2. **Delningslänkar, tangentbordsbläddring och läspositionsminne i `scripts/build-site.js` & `site/index.html`:**
   - Implementera URL-hash-synkronisering (`#book=G03&folio=15&mode=spread`) och tangentbordsgenvägar (`ArrowLeft` / `ArrowRight` för bläddring när fokus inte ligger i ett textfält, `Escape` för att stänga fokuserad tabellvy eller innehållsförteckning) så att alla navigationskrav i `Designplan.md` §11.3 uppfylls fullt ut.
3. **Slutlig utgivningsrapport (`planning/RELEASE-1.0.md`) & Slutstatus (`STATUS.md` 100 % KLAR):**
   - Sammanställ fullständig redovisning av **Om-Italienska Utgåva 1.0** (innehållsarkitektur, källspårbarhet, boktypografi och valideringsresultat).
