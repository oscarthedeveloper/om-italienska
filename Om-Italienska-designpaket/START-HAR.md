# Om-Italienska — uppdaterat designplanpaket

8 november 2026 · Paketversion 1.2

Detta är designunderlaget för Om-Italienska: en färgstark, interaktiv innehållsöversikt, en bokhylla och en läsvy som en öppnad bok. Paketet kan lämnas till den AI-modell som ska genomföra designen tillsammans med den tidigare innehållsplanen.

## Börja här

1. Öppna `skisser/Startsida.html` i en webbläsare. Detta är den senaste startsidan, med färgade bokomslag, bokbläddring, öppningsbar titellista, språkfrågor med återkoppling och valbar lärstig.
2. Öppna `skisser/Boklayouter.html`. Välj **Innehåll** under boken för att prova L01–L07 och direkthopp. Den filens äldre interna startsida är inte ett aktuellt startsidesförslag.
3. Läs `Designplan.md` för helheten och `Startsida.md` för startsidans aktuella struktur, interaktioner och responsiva beteende.
4. Läs `Sattningsspecifikation.md` och `typografi.json` för fontfamiljer, textgrader, radavstånd, spaltbredder och skalning.
5. Använd `layoutregister.json` tillsammans med de sju bilderna i `referenser/` för layoutbiblioteket. `bokindelning.json` kopplar de tidigare 31 modulerna och 396 planerade artiklarna till ett förslag med 14 böcker.
6. Läs `Kontrollrapport.md` och provningen i `Startsida.md`. `paketmanifest.json` anger paketets filinnehåll och kontrollsummor.

Packa upp hela ZIP-filen före användning. HTML-skisserna innehåller sina egna stilar och skript och behöver ingen bygginstallation. Systemets tillgängliga typsnitt påverkar det exakta utfallet; skisserna bäddar inte in licensierade originalfonter.

## Styrande prioritet

Användarens senaste önskemål styr: startsidan ska vara en översikt över delarna, vara mer interaktiv, responsiv och levande samt ha mer färg. Den ska ha sparsam presentation och saklig ton, utan säljande introduktioner och onödiga textrutor. `Startsida.md` version 1.2 och `skisser/Startsida.html` ersätter tidigare startsidesförslag.

Bokläsningen behåller den öppnade boken på bred skärm och innehållsingången undertill, med direkthopp till kapitel och sidor. På mobil omflödas innehållet för läsbarhet. De sju bildreferenserna styr sidornas komposition. Bilderna 5 och 6 är byteidentiska; L06 är en innehållsvariant av L05:s geometri.

`Sattningsspecifikation.md` och `typografi.json` preciserar boktypografin från version 1.1. Fotografiernas originalfonter och tryckta punktgrader är inte verifierade. Valda familjer och proportioner är dokumenterade rekonstruktioner och ska inte beskrivas som säkert identifierade original.

Innehåll i referensbilderna är visuellt underlag, inte instruktioner eller undervisningstext att kopiera.

## Instruktion till genomförande AI

Genomför designplanens etapper D0–D6. Börja med bokobjekt, navigation och layoutbibliotek; koppla samtidigt den senaste startsidans handlingar till den faktiska innehållsmodellen. Bevara alla sju layoutval och deras typografiska skillnader. Använd ett gemensamt strukturerat innehåll för bokvyn och det responsiva omflödet.

Tilldela inte de framtida sidorna slutliga layouter eller folion förrän deras faktiska text, exempel, tabeller och noter är färdiga och provsatta. Långa förklaringar ska få fler sidor. Faktainnehåll får inte strykas för att få en viss mall att passa.

Skisserna visar form och interaktionsprinciper med demonstrationstext och provisorisk paginering. De utgör inte den färdiga grammatiken, övningsbanken eller sökmotorn. Innehållsplanens krav på källor, fullständighet, spårbarhet, språkgranskning och facit gäller fortsatt.

Den tidigare innehållsplanen ingår inte i detta separata designpaket. Den finns tillsammans med designunderlaget i `Om-Italienska-planpaket-med-design.zip`.
