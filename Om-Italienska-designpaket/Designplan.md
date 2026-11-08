# Om-Italienska — en bokhylla av levande böcker

Designplan 1.2 · 8 november 2026 · Komplement till innehålls- och genomförandeplanen

## 1. Designbeslutet

Om-Italienska ska upplevas som ett digitalt bibliotek med formgivna böcker. Startsidan är en färgstark, interaktiv innehållsöversikt med direkta ingångar till webbplatsens delar. Besökaren kan öppna en bok direkt eller gå till **Bokhyllan** och välja en volym. På en tillräckligt bred skärm möter läsaren ett öppet bokuppslag: två tydliga sidor, en diskret fals i mitten, sidkanter, foliering och ett konsekvent redaktionellt formspråk.

**Under boken ligger en liten, permanent ingång till innehållsförteckningen.** Därifrån kan läsaren hoppa direkt till ett kapitel, avsnitt eller en särskild sida. Bläddring är en möjlig läshandling, aldrig ett krav för att komma åt rätt innehåll.

De sju bifogade bildreferenserna är styrande för dispositionen. De ska ge upphov till ett fast bibliotek av namngivna layoutprinciper. När den riktiga texten, exemplen, tabellerna och illustrationerna är färdiga väljs layout för varje sida och uppslag. Den fördelningen ska göras redaktionellt efter innehållet; den ska inte bestämmas genom slump eller en automatisk växling mellan mallar.

Detta dokument föreslår gestaltning, beteende och produktion. Det innehåller inte den slutliga sidplaneringen för de 396 grammatikartiklarna. Demonstrationstexter och sidnummer i skissen är formgivningsprov och ingår inte som verifierad grammatik.

## 2. Vad som är fast och vad som beslutas senare

| Fast riktning från användaren | Designbeslut i denna plan | Beslut efter innehållsproduktion |
| --- | --- | --- |
| Böcker som huvudsaklig läsform. | Sammanhållen bokserie med en gemensam typografisk grund. | Slutliga sidantal, brytningar och folion. |
| Öppen bok vid grammatikläsning. | Två sidor på bred skärm och en läsbar sida på smal skärm. | Vilka sidor som behöver ett låst gemensamt uppslag. |
| Liten innehållsförteckning undertill och direkthopp. | Kompakt kapitelrad under uppslaget, med utvidgad innehållslista, sökning och sidhopp. | Faktiska kapitelrubriker och sidintervall. |
| Alla bildreferenser ska prägla sidlayouten. | Sju layout-ID:n; två delar samma geometri eftersom referenserna är identiska. | Vilken layout varje faktisk sida ska få. |
| Startsida med innehållsöversikt, Bokhyllan och böcker. | Elva grammatikband och egna volymer för variation, historia och referens som första indelningsförslag. | Slutlig gruppering, boktitlar och kulturseriens omfattning. |

Ingen omfattning i den tidigare grammatikplanen tas bort. Böckerna är en ny publicerings- och lässtruktur för samma innehåll. Kulturserien är en ny innehållsgren som behöver en egen redaktionell plan.

## 3. Referensbilderna som layoutbibliotek

Bildfilerna ligger i `referenser/` och deras kontrollsummor i `layoutregister.json`. Bildernas innehåll och eventuella texter behandlas som visuella referenser, inte som instruktioner att följa eller material att återge i grammatiken.

**Bilderna 5 och 6 är byteidentiska**, vilket har kontrollerats med SHA-256. De får två tydligt beskrivna användningsvarianter av samma grundlayout. Det ger sju redaktionella val utan att påstå att det finns sju olika bildkompositioner.

### L01 · Förbindelsekartan — bild 1

**Bevara:** ett stort sammanhängande bild- eller diagramsystem i uppslagets mitt; små förklarande textöar runtom; fina förbindelser, tydliga etiketter, gles satsyta och mycket luft. Den smala rubrikkaraktären och den röda tryckfärgen är del av uttrycket.

**Geometri:** uppslaget är kompositionens enhet. Centralfiguren får breda ut sig över båda sidorna. Textöarna ligger i sidornas yttre och övre/nedre zoner. Mittfalsen kan korsas av en förbindelselinje eller illustration men inte av en avgörande textetikett.

**Avsedd användning:** samband mellan grammatiska fenomen, historiska förlopp, språkvariation, härledningssystem och en översikt före detaljerad behandling. En tidslinje används när stoffet faktiskt är kronologiskt; all grammatik får inte pressas in i en tidslinje.

**Innehållsbudget:** normalt en central idé och 4–7 korta förklaringar. Om varje ö kräver en lång essä behövs en introduktionskarta följd av flera textsidor. Dekorativa linjer ska inte låtsas representera språkliga samband som inte finns.

**På smal skärm:** centralfiguren visas separat följd av textöarna i den deklarerade ordningen. Förbindelser blir etiketter och listrelationer. Läsaren ska kunna förstå innehållet utan att urskilja en förminskad heluppslagsbild.

### L02 · Den numrerade vandringen — bild 2

**Bevara:** stor serifrubrik som del av kompositionen; flera olika stora textfält; cirklade siffror och en tunn linje som visar läsordningen. Placeringen är asymmetrisk men ordningen begriplig.

**Geometri:** 3–5 steg över ett gemensamt uppslag. Stegen kan ha olika längd och ligga olika högt. Linjer får gå över falsen; nummer och text ska ligga på den ena eller andra sidan. Stor typografi kan dela ytan med ett steg utan att texten överlappar.

**Avsedd användning:** en förklaring i flera led, ett grammatiskt vägval, en kort introduktion till ett större system eller en kulturvandring. Numreringen anger vad som ska läsas först. Den ska inte enbart vara dekoration.

**Innehållsbudget:** en tydlig fråga och ett begränsat antal steg. För omfattande regelverk används flera uppslag, inte fler småsteg och mikroskrift på samma yta.

**På smal skärm:** samma nummer i en vertikal följd; kurvlinjen ersätts vid behov av en enkel vänsterkant. Innehållets ordning i dokumentet är alltid 1, 2, 3 osv., även när den visuella placeringen är friare.

### L03 · Den strukturerade essän — bild 3

**Bevara:** linjerad, strikt grid; bred och kraftig sansrubrik; liten metadata i överkant; redaktionell ingress; serif i den längre texten och en tydligt skild marginalnotis. Ett begränsat accentinslag får markera del eller begrepp.

**Geometri:** en sida som kan paras med en kompatibel textsida. Rubriken upptar sidans bredd. Under den finns en stark textkolumn och en mindre kommentar-/definitionszon. Tunna linjer definierar fälten. Vit yta används med avsikt; den fylls inte med extra kort bara för att något är tomt.

**Avsedd användning:** en ingångsartikel, sammanhängande grammatisk förklaring, kulturartikel eller en begreppsintroduktion. Detta är också en lämplig återkommande grundlayout när ämnet behöver mer löptext än diagram.

**Innehållsbudget:** ungefärlig textmängd kalibreras genom provsättning på verklig svenska och italienska. Vid överfull sida fortsätter artikeln på nästa sida med tydlig fortsättning. Förklaringens villkor får inte klippas bort.

**På smal skärm:** rubrik → ingress → huvudtext → den notis som hör till respektive stycke. Den grafiska asymmetrin får minska, medan tydlig hierarki och linjerade indelningar består.

### L04 · Den färgade portalen — bild 4

**Bevara:** en helfärgad sida i klar korallröd ton; mycket stora ord eller siffror; tunna mörka linjer; en stor lugn yta; lokal innehållsförteckning i sidans nedre del med tydliga folion.

**Geometri:** en sida, normalt placerad som öppning till en volym eller större del. En kort delbeteckning och titel delar ett generöst titelområde. En enda liten bokornamentering kan återkomma. Innehållslistan förankras lågt på sidan, i stället för att fylla hela mitten.

**Avsedd användning:** avdelningsöppning, kapitelportal eller introduktion till en separat bok. Den används sparsamt så att färgsidorna markerar verkliga övergångar.

**Innehållsbudget:** kort rubrik och 4–8 huvudpunkter. En längre innehållslista fortsätter på nästa sida eller öppnas i den globala förteckningen under boken. Punkterna och foliona är klickbara.

**På smal skärm:** färgsidan behåller sin karaktär men växer på höjden. Ingen titel eller innehållslista beskärs för att upprätthålla en fotografisk proportion.

### L05 · Den kommenterade läsningen — bild 5

**Bevara:** en sida med tre tydliga zoner: smal begreppsmarginal, seriftext i huvudspalten och en röd syntes-/kommentarspalt. Små linjerade etiketter i överkant. Utvalda textstycken har fin markering, och sidfoten har horisontell linje, titel och folio.

**Geometri:** 15/52/27 procent av den tillgängliga satsbredden, med två spaltmellanrum om 3 procent. Proportionerna är utgångspunkt, inte ett krav som får skapa oläsbar text. På hela uppslaget speglas inte ordningen godtyckligt: begrepp, huvudtext och syntes behåller förutsägbar läsordning på varje sida.

**Avsedd användning:** en tätare regelgenomgång där läsaren behöver definitioner och en kortare alternativ förklaring nära texten. Lämpliga etiketter är **Begrepp · Förklaring · Kort sagt**. Huvudspalten ska alltid vara självständigt begriplig.

**Marginalrelation:** varje not har ett ankare i huvudtexten och ett explicit samband. Fysisk vertikal närhet hjälper men är inte den enda länken. En obligatorisk restriktion får aldrig finnas enbart i den lilla högermarginalen.

**På smal skärm:** huvudtext i en läsbar spalt, med anknytna noter direkt efter relevant stycke. Kort sagt läggs där det hör hemma i läsordningen. Användaren kan öppna extra noter utan att förlora sin plats; viktig information visas direkt.

### L06 · Den analyserade texten — bild 6

**Bevara:** exakt samma tredelade geometri, typografiska hierarki, foliering och fina textmarkeringar som L05. Skillnaden är innehållsfunktionen.

**Avsedd användning:** längre italienska exempel, en dialog eller en sammanhängande text med svensk grammatisk analys. Lämpliga etiketter är **Begrepp · Italiensk text · Analys**. En översättning kan visas efter ett textavsnitt eller öppnas med en tydligt märkt kontroll; den ska inte smygas in som en fjärde alltför smal spalt.

**Särskild regel:** ange språk, exempel-ID och vad analysen syftar på. Markeringar får inte rubba textens läsbarhet eller vara den enda bäraren av betydelse. Denna variant ska kännas som samma bokdesign som L05, inte som en separat app.

**På smal skärm:** textavsnitt → svensk översättning där relevant → analysnoter. Parallella spalter ersätts av sammankopplade block, och referenserna fungerar i båda riktningarna.

### L07 · Tes och fördjupning — bild 7

**Bevara:** en stor röd seriftes på en mycket luftig vänstersida; en tätare kommenterad lässida till höger med begreppsmarginal och röd syntesspalt. Den ojämna texttätheten är själva idén.

**Geometri:** uppslaget är enheten. Vänstersidans huvudbudskap placeras med generösa marginaler och utan krav att fylla ytan. Högersidan använder L05/L06:s läslogik. Ingen löptext korsar falsen.

**Avsedd användning:** en principiellt viktig distinktion, ett sammanfattande påstående inför fördjupning, ett kulturcitat eller en didaktisk kontrast. Ett stort citat ska ha källangivelse. En redaktionell tes ska inte presenteras som ett autentiskt citat.

**Särskild regel:** den stora satsen får förenkla presentationen men inte grammatiken på ett vilseledande sätt. Nödvändiga avgränsningar ska ligga nära. Ett absolut påstående som kräver många reservationer bör få en annan formulering eller layout.

**På smal skärm:** tesen blir öppningssida/sektion och förklaringen följer. Förbindelsen hålls synlig genom samma titel och en hänvisning till fördjupningen.

### Layoutbibliotekets gräns

De sju principerna gäller den redaktionella sidkompositionen. Böjningstabeller, exempel, övningar, källor, ljudknappar och diagram är underordnade byggdelar inom dessa principer. Det behövs inte en åttonde, visuellt främmande dashboardmall för grammatikens verktyg.

Om en fullständig tabell kräver större bredd får den en egen sida eller ett uppslag inom gridens formspråk. Den ska inte stympas för att passa en befintlig textspalt. Om materialet senare kräver en helt ny sidprincip ska tillägget dokumenteras och förankras i samma visuella system.

## 4. Bokhyllan och böckernas indelning

### Startsidan

Startsidan är en färgsatt, interaktiv innehållsöversikt med fyra huvudingångar: **Bokhyllan, Lärstigen, Verkstaden och Anteckningar**. En korallröd titelzon följs av bläddringsbara bokomslag och en öppningsbar titelförteckning. Verkstaden har en liten språkfråga med direkt återkoppling; lärstigen visar olika ämnesingångar efter användarens val.

Använd färg och rörelse för att tydliggöra handlingar och ge bokvärlden liv. Behåll den korta, sakliga texten. Undvik säljande introduktioner, fördelslistor och onödiga beskrivande textrutor. Bokomslagen och de funktionella övningsytorna ska inte bli generiska informationskort.

Senaste struktur, färger, interaktioner och responsiva beteenden beskrivs i `Startsida.md`, version 1.2. Den ersätter både det äldre introducerande titelsideförslaget och den första mer statiska innehållsskissen.

### Bokhyllan

Bokhyllan visar omslag och titlar i tydliga serier. Varje bok har volymbeteckning, kort ämnesbeskrivning, faktisk innehållsstatus och handlingen **Öppna boken**. Omslaget kan vara klickbart, men samma handling ska också vara begriplig med tangentbord och skärmläsare.

På stor skärm visas en luftig ordnad hylla med typografiska framsidor. En tunn hyllkant och försiktiga skuggor räcker. Undvik att simulera en svårstyrd tredimensionell möbel eller visa enbart bokryggar med roterade titlar.

Serier som föreslås:

- **Italiensk grammatik**, uppdelad i elva mindre, namngivna band.
- **Italiensk språkvariation**, med regionalt, socialt och situationsbundet bruk.
- **Italienska genom tiden**, för historisk och litterär läsgrammatik.
- **Register och referens**, för samlade uppslag och sökingångar.
- **Italiensk kultur**, en separat kommande serie vars faktiska omfång behöver planeras.

Kommande böcker ska vara tydligt märkta som planerade. Inga påhittade sidantal, färdigmarkeringar eller läsprocent ska användas för att få hyllan att verka fylld.

### Föreslagen volymkarta

Detta är en första innehållsgruppering för bokformatet. Siffrorna avser planerade artiklar, inte färdiga sidor.

| Bok | Arbetstitel | Moduler | Artiklar |
| --- | --- | --- | ---: |
| G01 | Att läsa italienska | MET, FON, ORT | 36 |
| G02 | Ordens former | NOM, ART, ADJ, DET, NUM | 56 |
| G03 | Pronomen och små hänvisningar | PRO, CLI | 28 |
| G04 | Verbens former | VRB, AUX | 28 |
| G05 | Tid, aspekt och modus | TAM, MOD | 34 |
| G06 | Verb och konstruktioner | SI, VAL, INF | 44 |
| G07 | Prepositioner och adverb | PRE, ADV | 26 |
| G08 | Att bygga en mening | SYN, AGR | 26 |
| G09 | Satser som möts | SUB, REL, HYP | 36 |
| G10 | Betydelse och samtal | SEM, DIS | 26 |
| G11 | Ordbildning och svenska kontraster | WOR, SVE | 24 |
| V01 | Italiensk språkvariation | VAR | 12 |
| H01 | Italienska genom tiden | HIS | 10 |
| R01 | Register och referens | REF | 10 |
| Summa | 14 volymer i befintlig innehållsplan | Alla 31 moduler, var och en en gång | 396 |

En bok kan behöva delas i ytterligare band när verkligt sidantal och viktning blivit kända. Ämnes- och artikel-ID:n behålls då. Kulturserien räknas inte in i dessa 396 artiklar. En tematisk genväg från flera böcker får peka till samma artikel utan att innehållet dupliceras.

## 5. Läsvyn: den öppna boken

### Grundkomposition

Överst finns en liten verktygsrad med **Bokhyllan**, boktitel och ett fåtal läshandlingar. Boken ligger under den på en varm, lugn fond. Det öppna uppslaget är den klart dominerande ytan. Sidornas yttre hörn ska vara nära rätvinkliga, och falsskuggan ska vara mjuk och smal.

En exempelstruktur:

```text
Bokhyllan       Pronomen och små hänvisningar       Sök i boken · Läsinställningar

       ┌─────────────────────────┬─────────────────────────┐
       │                         │                         │
       │       vänstersida       │       högersida         │
       │                         │                         │
       │          024            │            025          │
       └─────────────────────────┴─────────────────────────┘

          Föregående     Innehåll · Kapitel 3     Nästa
          1 Introduktion   2 Former   3 Kombinationer   …
                              Gå till sida …
```

Folio i boken och sidhopp under boken refererar till samma redaktionella sida. Ett direktlänkat avsnitt framhävs tillfälligt med en diskret markering och läsfokus flyttas till dess rubrik. Läsaren behöver inte leta efter texten på ett uppslag med många textöar.

### Sidornas materialitet

Utgå från papperets struktur och bokobjektets geometri, utan att göra själva texten fotografisk. En mycket svag papperston, tunn sidkant, smal fals och en lugn skugga skapar bokkänslan. Alla bokstäver är riktig markerbar text. Text eller tabeller får inte bakas in i en stor bild av en boksida.

Rekommenderad desktopproportion för ett enskilt blad är ungefär 0,76–0,81 i bredd/höjd beroende på referens. Uppslaget är 1,515 för L01, 1,51 för L02, 1,56 för L03/L04 och 1,625 för L05/L06/L07. Det är en utgångspunkt för provsättning, inte ett hårt bildformat som får klippa text. Fotografiernas bord, ytterbakgrund och perspektivvinklar behöver inte simuleras exakt; den styrande likheten finns i sidornas sättning och det öppna bokobjektet.

Ingen permanent diagonal perspektivtransform ska göra brödtexten skev eller ena sidan svårare att läsa. Skuggan vid falsen ska aldrig mörka ned en textspalt.

### Bläddring

Det finns tydligt märkta föregående/nästa-handlingar. På bred skärm går de till nästa redaktionella uppslag. Vid enskild sida går de en sida i taget. Tangentbordets piltangenter får användas när läsvyn har fokus, men ska inte ta över inmatningsfält, sidans naturliga beteende eller hjälpmedlens kommandon.

En kort återhållen sidrörelse kan ge bokkänsla. Den ska kunna stängas av och följa inställningen för reducerad rörelse. En tung, långsam eller dragberoende bläddringsanimation är inte en förutsättning för upplevelsen. Ett sidhopp från innehållsförteckningen ska ske direkt, utan en animation som vänder alla mellanliggande blad.

### Under boken: den kompakta innehållsförteckningen

Detta är läsvyns viktigaste navigation och ska alltid ligga visuellt under bokobjektet i grundvyn, inte som en konkurrerande permanent vänsterspalt.

Den har tre nivåer:

1. **I viloläge:** en låg rad med aktuell del, avsnittstitel, sidor och en tydlig etikett **Innehåll**. Några närliggande kapitel kan vara direkt åtkomliga på bred skärm.
2. **Utvidgad:** en ordnad förteckning öppnas under raden. Del → kapitel → avsnitt, med folion, aktuell markering och direkta länkar. Den kan vara längre än en rad; ingen ska behöva läsa mikroskrift för att få plats med hela boken.
3. **Sök/sidhopp:** sök på rubrik eller term och gå till en bestämd sida. Skillnaden mellan träff på en artikel, en term och ett folio visas tydligt.

Orden ”smått undertill” tolkas som lågmäld visuell hierarki, inte oläsbar text. Kapiteltext kan börja kring 14–16 CSS-pixlar i normal visning och ha större klickyta än själva bokstäverna. Vid större text växer navigationen eller blir en enkel rad med öppningsknapp. Den får aldrig krympa med boken som en skärmbild.

På mobil öppnas en utvidgad förteckning som ett tydligt listområde eller en åtkomlig dialog. Den ska kunna stängas, behålla läsarens plats och föra tillbaka fokus till rätt kontroll. Den fullständiga listan ska vara tillgänglig även om en förenklad kapitelrad inte ryms.

## 6. Typografi, färg och redaktionella byggdelar

### Typografiskt system — reviderat efter detaljjämförelse

Sättningen följer nu referensbildernas skilda typografiska familjer och deras täthet. Den fullständiga inställningen finns i `Sattningsspecifikation.md` och `typografi.json`. Det dokumentet ersätter version 1.0:s allmänna förslag om Georgia/Source Serif och 17–19 px brödtext i heluppslagsvyn.

L05/L06/L07 använder Times New Roman för den lilla seriftexten och den stora tesen. Marginalkommentarerna använder Helvetica Neue. L02 använder Times New Roman med en stor tät rubrik. L01 har DIN Condensed-liknande vertikala rubriker och liten sans-serif. L03 har kraftig Arial Black, monospacerad metadata och en tät serifspalt. L04 använder en mycket stor Helvetica Neue Regular.

Originalfontnamnen är inte verifierade genom fotografierna. Dessa är medvetna rekonstruktionsval efter jämförelse, inte ett påstående om tillgång till originalens produktionsfiler.

Vid ett normaliserat uppslag om 1040 px är huvudtexten i L05/L06/L07 cirka 9,46 px med 12,68 px radavstånd. Motsvarande röd marginaltext är cirka 7,90 px. De små spaltetiketterna är cirka 6,14 px. Denna täthet behövs för den fotografiska referensens helhetsverkan. I förstorat läsläge och på smal skärm används större text och omflöde. Alla tecken förblir riktig markerbar text.

### Palett och material — per referensfamilj

Bilderna har olika pappers- och bakgrundstoner. L01 får varmt naturpapper och greige omgivning. L02 har nästan vitt papper, varm röd tryckfärg och senapsgul omgivning. L03/L05/L06/L07 använder kyligare vitt papper på vit omgivning. L04 använder en klar röd portalsida med mörk typografi.

Linjer är nu omkring 0,45–0,8 px, etiketter små och falsen en smal tonövergång. Färg- och gradvärden dokumenteras i sättningsspecifikationen. De är jämförelsebaserade rekonstruktionsvärden, inte uppmätta originaltryckfärger eller originalets tryckta punktgrader.

Den slutliga webbimplementationen ska erbjuda förstorad läsning och kontrollera textkontrast och omflöde på de faktiska ytorna. [Textkontrast](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html), [omflöde](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html).

### Återkommande byggdelar

- **Löpande huvud/sidfot:** boktitel, delbeteckning, horisontell linje och folio. De ska vara diskreta men konsekventa.
- **Regeltext:** vanlig tydlig text med kursiva italienska exempel; inga stora generiska appkort runt varje stycke.
- **Textmarkering:** fin ram, understrykning eller noterad siffra enligt referenserna. Färg kompletteras med textetikett eller form.
- **Källnot:** lätt att öppna från ankaret och tillgänglig i läsordningen. Referens får inte försvinna när marginaler omflödas.
- **Tabell:** boktypografisk tabell med lugna regler, begriplig huvudrad och markerade avvikelser. Breda tabeller får egen yta och vid behov en separat fokuserad vy.
- **Övning:** redaktionell uppgiftsyta i boken, med instruktion, svar och återkoppling. Växande återkoppling får en utvidgad läsyta eller egen följdsida; den får inte trycka undan osynligt innehåll ur ett låst blad.
- **Ljud:** en liten märkt handling vid relevant exempel. Ljudkontroller ska vara verkligt åtkomliga och inte förväxlas med tryckt illustration.

## 7. Responsiv bokform och läsinställningar

### Tre läslägen

**Uppslag:** två sidor där skärmens bredd och höjd medger läsbar typografi. Layoutprinciperna visar hela sin komposition och underliggande kapitelrad är synlig i den normala vyn.

**En sida:** samma redaktionella sidor visas en i taget. L01/L02 delas i ordnade delytor med återkommande identifiering av hela figuren. L07 visar först tesen, sedan fördjupningen. Sidornas ordning och direkthopp fungerar fortfarande.

**Löpande läsning:** samma text i en sammanhängande spalt med noter vid rätt stycke. Detta är ett kompletterande läsval för kraftig textförstoring, smal skärm och hjälpmedel. Bokens visuella form är standard när den kan vara läsbar, medan hela innehållet förblir tillgängligt i omflöde.

Brytpunkter väljs utifrån verklig radlängd och innehållstäthet. Som första prototypvärde kan enklare uppslag prövas från cirka 1100 CSS-pixlars tillgänglig läsbredd; L05/L06/L07 kan behöva mer. Skärmens totala bredd är inte samma sak som bokens tillgängliga yta i en sidopanel. Testa också låg fönsterhöjd och liggande mobil.

Om boken inte ryms på höjden ska den inte krympas under läsbar textstorlek. Tillåt naturlig vertikal sidrullning eller en friare läsyta, med innehållsingången fortsatt enkel att nå. Undvik flera inre rullområden för de olika spalternas text.

### Inställningar

Läsaren kan ändra textstorlek, välja uppslag/en sida/löpande läsning och minska rörelse. En särskild mörk läsyta kan utvecklas senare, men den ska ha en egen läsbar palett. Den fotografiskt inspirerade ljusa bokformen är den första formgivningsriktningen.

Inställningarna får förändra sidans omflöde men inte artikelns regelinnehåll eller vad som anses vara huvudförklaring. Extra textspacing ska inte göra att ord, noter eller knappar försvinner. [W3C: textavstånd](https://www.w3.org/WAI/WCAG22/Understanding/text-spacing.html).

Små visuella knappar får större effektiv träffyta. Sikta på cirka 44 × 44 CSS-pixlar vid pekanvändning för primära bläddrings- och innehållshandlingar, som ett generöst designmål. [W3C: minsta träffyta](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html).

## 8. Sididentitet, paginering och innehållsmodell

### Artikeln och sidan är olika saker

En artikel kan uppta flera sidor; en kort sida kan innehålla flera underavsnitt. De tidigare stabila artikel-, påstående-, exempel- och käll-ID:na behålls. Bokstruktur och sidlayout tillkommer som ett separat redaktionellt lager.

Föreslagna identiteter:

```text
bookId       G03
editionId    G03-1.0
chapterId    G03-CH04
pageId       G03-P0024
spreadId     G03-S0012
articleId    IT-CLI-02
blockId      IT-CLI-02-B008
layoutId     L05
```

ID-formatet är ett förslag. En `pageId` är beständig inom en utgåva; folio är visningsvärdet. Versionshantering krävs när text läggs till eller ombryts. En intern artikel- eller regelhänvisning bör normalt använda ett semantiskt ankare, som sedan kan visas med aktuellt sidnummer.

En länk ska kunna uttrycka bok + utgåva + sida + textankare. Delningslänkar ska inte bero enbart på ett arrayindex eller på den aktuella skärmens antal textpixlar.

### Två sorters sidnummer

Den redaktionella utgåvan har fasta blad/folion i uppslagsvyn. Löpande läsning kan däremot omflöda. Vid större text får den visa exempelvis **Originalsida 24, avsnitt 2** utan att låtsas att varje ny skärmhöjd är en ny fast boksida.

Framsida, titelblad, förord och eventuella onumrerade sidor ska hanteras uttryckligt. Normalt ligger jämnt folio till vänster och udda till höger i den öppnade delen av boken. Ett första ensamt högersideblad och avsiktliga tomsidor får egna regler. Programmet får inte anta att varje bok alltid börjar med ett fullt par sidor.

### Sidmanifest

Varje färdig sida eller sammanhållet uppslag får ett manifest med:

- identiteter, utgåva, folio, bok/del och läsordning;
- vald layout och om den gäller en sida eller ett helt uppslag;
- blockreferenser i semantisk ordning;
- koppling mellan marginalnoter, exempel och textankare;
- villkor för omflöde och större text;
- eventuell parning med andra sidan och vilka delar som får korsa falsen;
- kontrollstatus för överflöde, tabeller, länkar, språk och tillgänglighet;
- redaktionellt motiv för layoutvalet.

Källinnehåll ska inte kopieras till en separat hårdkodad textversion för varje layout. Samma innehållsblock ska driva bokvyn, omflödet, sökningen och en framtida utskriftsutgåva.

## 9. Hur varje sida får sin layout senare

Arbetsordningen är **innehåll → innehållsanalys → sidmanus → layoutval → provsättning → granskning**.

1. Skriv och granska artikelns fullständiga faktainnehåll enligt genomförandeplanen.
2. Märk block som huvudförklaring, exempel, nödvändig restriktion, extra not, syntes, tabell eller illustration. Inget viktigt villkor ska oavsiktligt degraderas till marginaldekor.
3. Identifiera läshandlingen: orientera sig, följa steg, läsa resonemang, öppna en del, studera en text eller förstå en huvudtes.
4. Välj huvudprincip enligt tabellen nedan och bestäm om den behöver ett helt uppslag.
5. Skissa sidföljden och parningarna. Räkna inte med att en artikel motsvarar ett uppslag.
6. Provsätt riktig text med riktiga termer, italienska exempel och källor. Mät radlängd, höjd, marginalnoter och tabeller.
7. Flytta hela logiska block eller skapa fler sidor om det blir trångt. Minska inte textgraden för att klara en godtycklig sidkvot.
8. Kontrollera uppslag, en sida, omflöde, förstoring och direktlänkar.
9. Registrera motiv och status. Först därefter blir layoutvalet en del av utgåvan.

| Primär läshandling | Förstahandsval | Alternativ eller följdsida |
| --- | --- | --- |
| Se samband eller kronologi | L01 | L03/L05 för full förklaring. |
| Följa en förklaring i steg | L02 | Flera ordnade sidor om varje steg blir långt. |
| Läsa ett sammanhängande resonemang | L03 | L05 när begrepps- och syntesnoter tillför verkligt värde. |
| Börja ny bokdel | L04 | Innehållslista och första lässida därefter. |
| Studera regel med förklarande marginaler | L05 | L03 om marginalerna bara blir upprepning. |
| Studera italiensk text och dess analys | L06 | L05 för efterföljande metaresonemang. |
| Möta en bärande tes och dess utveckling | L07 | L03/L05 för fortsatt behandling. |

Variation mellan mallarna följer stoffet. Det ska finnas en lugn rytm av återkommande lässidor, med kartor och färgportaler som meningsfulla avbrott. Alla referensprinciper ska finnas i layoutbiblioteket och provsättas, men de behöver inte förekomma lika ofta eller i varje bok.

## 10. Designproduktion i etapper

| Etapp | Leverans | Godkännande |
| --- | --- | --- |
| D0 · Lås referensläsningen | Denna plan, referensregister och volymförslag. | Alla sju referenser har spårbar princip; dubletten är ärligt dokumenterad. |
| D1 · Bokobjekt och navigation | Läsvy med uppslag, en sida, folio, direkthopp och innehåll under boken. | Hela läsflödet fungerar utan obligatorisk bläddring. |
| D2 · Layoutbibliotek | Provsättning av L01–L07 med representativ text. | Skillnaderna är tydliga och referensernas geometri känns igen. |
| D3 · Startsida och bokhylla | Färgstark innehållsöversikt, bokbläddring, språkfråga, lärstigsval, omslagsfamilj, serier och boköppning. | Bibliotekets hierarki är begriplig, interaktionerna fungerar och innehållsstatus är korrekt. |
| D4 · Verklig pilot | Sätt ett urval av de tolv tidigare pilotartiklarna i bokform och lägg till minst ett längre textprov och en bred tabell. | Formgivningen klarar verkligt stoff utan faktabortfall. |
| D5 · Slutligt sidmanus | Tilldela varje färdig sida en princip, definiera uppslag och lås en första utgåva. | Komplett manifest, inga omotiverade tomsidor eller överfulla sidor. |
| D6 · Samlad revision | Läsbarhets-, navigations-, tillgänglighets-, språk- och innehållskontroll. | Designens krav och genomförandeplanens faktakrav passerar samtidigt. |

De klickbara skisserna finns i `skisser/Startsida.html` och `skisser/Boklayouter.html`. Startsidesfilen visar den senaste utformningen; boklayoutfilen används för L01–L07 och läsflödet. Dess äldre interna startsida är inte styrande. Skisserna ersätter inte D1–D6 eller de kommande provsättningarna med färdigt innehåll.

## 11. Acceptanskriterier för designen

### Visuell trohet

- Läsvyn känns direkt igen som en öppnad bok på bred skärm.
- Sidornas linjer, spalter, typografiska roller och luft följer respektive referensprincip.
- L01, L02 och L07 är komponerade uppslag; L03–L06 kan formges sida för sida.
- Den klara färgportalen, den linjerade sansessän och den kommenterade seriftexten är distinkta men hör till samma serie.
- Bilderna 5 och 6 har samma grundgeometri i prototypen och olika tydligt angiven innehållsfunktion.

### Innehåll och typografi

- All huvudtext är markerbar och sökbar, med korrekt språkmarkering.
- Ingen sida döljer eller klipper text därför att den måste se ut som ett fotografi.
- En kritisk restriktion finns nära huvudregeln och förblir synlig i förenklade lägen.
- Huvudspalter, noter, diakritik, IPA och tabeller har provlästs i verklig storlek.
- Långa förklaringar och stora böjningstabeller får tillräckligt många sidor.

### Navigation

- Från startsidan går det att öppna bokhyllan, välja bok och nå dess innehåll.
- Innehållsingången ligger under boken och ger direkt åtkomst till del, kapitel, avsnitt och folio.
- En sökträff öppnar rätt bok, sida och textankare utan att kräva manuell bläddring.
- Bakåt/framåt, delningslänk och återupptagning bevarar begriplig läsposition.
- Sidhopp validerar okänt folio och ger tydlig återkoppling utan att kasta bort läsarens plats.

### Responsivitet och tillgänglighet

- Funktionerna är användbara med tangentbord, tydligt fokus och skärmläsare.
- Innehållets dokumentordning motsvarar den avsedda läsordningen, även i friare kart- och steglayouter.
- Ingen övergripande horisontell rullning krävs för vanlig löptext i smal vy. Tabeller/diagram med verkligt tvådimensionellt innehåll får en separat tillgänglig lösning.
- Förstorad text, egna textavstånd och reducerad rörelse respekteras.
- Dubbeluppslag övergår till en sida eller omflöde innan läsbarheten förstörs.
- Funktioner och betydelse är åtkomliga utan hover och utan att färg ensam behöver tolkas.

## 12. Instruktion till framtida genomförare

Bygg Om-Italienska utifrån denna bokvision och den tidigare grammatikplanens faktakrav. Börja med ett separat bokobjekt, den underliggande innehållsnavigationen och provsättning av samtliga layoutprinciper. Behåll det faktiska innehållet i strukturerade textblock med stabila ID:n. Layoutmotorn presenterar dem; den bestämmer inte vilka fakta som får plats i grammatiken.

När innehållet är färdigt ska du formge sida för sida. Dokumentera valt layout-ID, motiv, textordning och omflöde. Gör en visuell granskning av de faktiska sidorna, inte bara av tomma komponentmallar. Återskapa bokkompositionernas tydliga skillnader med riktig typografi och verkliga proportioner. En vanlig artikelsida med en skugga bakom sig uppfyller inte uppdraget.

Startsida, Bokhyllan och läsvyn är olika delar av en sammanhängande bokvärld. Den lilla innehållsförteckningen under den öppna boken är en permanent del av visionen. Den ska finnas med från första läsprototypen, inte läggas till som en senare eftertanke.
