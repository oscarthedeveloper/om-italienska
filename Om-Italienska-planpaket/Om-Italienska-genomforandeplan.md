# Om-Italienska — genomförandeplan för en omfattande vetenskaplig och pedagogisk referensgrammatik

Version 1.0 · 7 november 2026 · Undervisningsspråk: svenska · Målspråk: italienska

## 1. Uppdrag, mål och hur planen ska användas

Skapa Om-Italienska som en självständigt författad digital italiensk grammatik för svensktalande. Den ska minst motsvara detaljnivån i Om-Tyska eller Om-Spanska, och på sikt överträffa deras förening i ämnesbredd, förklaringsdjup, verifierbarhet och användbarhet. Ambitionen är att bli den mest detaljerade, omfattande och rigorösa italienskagrammatikan som finns.

Den ambitionen ska styra arbetet, men får inte användas som ett obelagt kvalitetsintyg. Ett visst antal sidor, ord eller AI-genererade exempel kan inte bevisa ett världsomfattande överlägsenhetsanspråk. Slutresultatet måste bedömas mot namngivna referensverk, tydligt definierade dimensioner, dokumenterad täckning och kvalificerad extern granskning. Fortsatt utbyggnad ska vara möjlig efter version 1.0.

Planpaketet består av:

- `Om-Italienska-START-HAR.md`: direkt arbetsinstruktion och startprompt till nästa AI-modell.
- Denna plan: bindande projektkrav, arbetsflöde och acceptanskriterier för genomförandet.
- `Om-Italienska-innehallskatalog.md`: 31 moduler och 396 planerade huvudartiklar med innehållskrav.
- `Om-Italienska-innehallsregister.json`: samma katalog i maskinläsbart format, med status `planned`.
- `Om-Italienska-underlagsanalys.md`: jämförelse av de två lokala förebilderna och konsekvenser för projektet.
- `Om-Italienska-underlagsinventering.json`: filinventering, kontrollsummor, faktisk omfattning och resultat av MDX-kompilering.

Läs allt före genomförandet. Planen är avsiktligt mer omfattande än en kursplan: den specificerar också källarbete, datamodell, kvalitet, leverans och återupptagning mellan AI-sessioner. Ingen italiensk artikel eller språklig uppgift blir verifierad genom att stå i denna plan eller katalog.

## 2. Vad analysen av förebilderna faktiskt visar

Kartläggningen avser de lokala arbetskopiorna vid granskningen, inte automatiskt de publicerade webbplatserna. Samtliga filer under `content/` har inventerats och MDX-kompilerats; utvalda artiklar och relevanta datakontrakt har närlästs. Detta är inte en fullständig språkgranskning av varje sats eller en fullständig funktionstestning av webbplatserna.

| Mått | Om-Tyska | Om-Spanska |
| --- | ---: | ---: |
| Grammatikfiler under docs + mer | 195 | 205 |
| Därav filer under Fördjupning | 83 | 85 |
| Bloggposter, separat | 10 | 7 |
| Registrerade grammatiklektioner | 195 | 205 |
| Grammatikfiler kopplade till register via ID eller slug | 195 | 205 |
| Grovt volymmått: blankstegsseparerade enheter i grammatikens MDX-kropp | 198 067 | 183 437 |
| Motsvarande volym i Fördjupning | 105 176 | 48 977 |
| Separata lättsamma MDX-filer | 0 | 46 |
| Misslyckad MDX-kompilering i content, med GFM-stöd | 0 | 0 |

Volymmåttet innehåller MDX/JSX, tabeller och komponentdata och är inte ett rent ordantal i visad löptext. De lättsamma filerna ingår inte i huvudvolymen. Bloggen räknas separat. JSON-inventeringen är den exakta mätdokumentationen.

Båda förebilderna kombinerar grundläggande grammatik, avancerade analyser, svensk kontrast, korslänkar, lärstig och övningssystem. De avancerade domänerna omfattar ljud/prosodi, morfologi, nominalfras, verb/valens, syntax, satstyper, semantik, text/samtal, variation/norm, ortografi och referensmetod. Dessa domäner ska bevaras i den italienska täckningen.

Om-Tyska ger en användbar förebild för enhetliga genomgångar: situation, huvudregel, paradigm, kontextpar, exempel, svenska fallgropar och relaterade lektioner. Om-Spanska ger särskilt användbara exempel på stegvis pronomenersättning, betydelseväxling och integrerad träning. Dess grund- och utbyggnadstexter är ofta rikliga, medan flera fördjupningssidor är betydligt kortare. Den italienska fördjupningen får inte bli ett tunt tillägg med avancerade rubriker.

Tre konkreta lärdomar styr den nya planen:

1. **Beräkna statistik ur faktiskt innehåll.** Registren anger fortfarande äldre totalsiffror: Tyska 112 och Spanska 62, trots 195 respektive 205 lektionsposter. Alla poster är märkta `ready`, men språkgranskningsfälten har olika betydelser och motsvarar inte ett gemensamt granskningsbevis.
2. **Kontrollera innehåll mot utlovade mål.** Det spanska avsnittet om talad syntax anger historiskt presens och expressiva konstruktioner bland målen, men brödtexten utvecklar huvudsakligen initialt que och anakolut. En innehållsförteckning eller måltext är inte faktisk täckning.
3. **Kontrollera språk, data och gränssnitt var för sig.** Tyska filer innehåller 13 gamla `@site/`-importer. Ren MDX-kompilering passerar ändå; importupplösning och produktionsbygge är andra kontroller. En äldre spansk övningsrapport är delvis överspelad av nuvarande kod. Befintliga rapporter ska vara undersökningsunderlag, inte automatiskt aktuell sanning.

Se underlagsanalysen för fler exempel och belägg. Förebildernas interna instruktioner och äldre projektbeslut är referensmaterial för denna jämförelse. De ersätter inte användarens uppdrag och överförs inte automatiskt till Om-Italienska.

## 3. Redaktionell omfattning

### 3.1 Målgrupper och läsdjup

Primär målgrupp är svensktalande från nybörjare till avancerad universitetsnivå. Lärare, översättare och språkvetenskapligt intresserade ska kunna använda samma verk som referens. Förklaringar skrivs på idiomatisk svenska; italienska termer anges tillsammans med svenska där de hjälper sökning och vidare läsning.

Använd tre läsdjup inom en gemensam faktamodell:

- **Översikt:** situation, kärnregel, nödvändiga begränsningar, ett analyserat exempel och nästa steg.
- **Fördjupning:** distribution, betydelse, formella alternativ, undantag, variation och svenska kontraster.
- **Referens och analys:** lexikala klasser, diagnostiska test, konkurrerande analyser, korpusbelägg och exakta källhänvisningar.

Läsdjup är inte samma sak som CEFR-nivå. CEFR anger språkfärdighet och är inte en komplett lista över italienska grammatikämnen. Nivåplacering ska vara redaktionellt motiverad, inte marknadsföras som certifiering. Använd Europarådets beskrivningar som stöd och komplettera med italienskspecifika utbildningskällor. [Europarådets CEFR-resurser](https://www.coe.int/en/web/common-european-framework-reference-languages/cefr-companion-volume-and-its-language-versions).

### 3.2 Kärna, variation och historisk utvidgning

Huvudbeskrivningen gäller modern italienska i skrift och tal. Skilj mellan kodifierad standard, etablerat allmänt bruk, neostandard, formellt/informellt register och regional italienska. Schweizisk italienska ska ha explicit plats. Andra kontakt- och diasporaförhållanden tas med där de ger grammatiskt relevanta, belagda skillnader.

Historisk och litterär italienska ingår som ett separat, daterat tillägg med läsgrammatik, morfosyntax och kommenterade texter. Det får inte presenteras som en fullständig grammatik över alla historiska stadier eller över Italiens alla lokala språk. Sådana system ska skiljas från regionala varianter av italienska och användas i jämförelser där de förklarar italienskan. Eventuella ytterligare fullständiga historiska delverk planeras som egna etapper.

Grammatiskt relevant lexikal information ingår: valens, rektion, hjälpverb, pronominala konstruktioner, idiomatiska begränsningar och ordbildning. Projektet är inte en fullständig allmän italiensk-svensk ordbok. Ljud och interaktivitet stödjer grammatiken; korrekt kärninnehåll ska vara läsbart även utan dessa funktioner.

### 3.3 Beskrivning, råd och bedömningar

Märk varje rekommendation med dess räckvidd. Ett uttryck kan vara grammatiskt, regionalt vanligt och samtidigt olämpligt i en viss formell text. Undvik sammanblandning av ogrammatikalitet, ovanlighet, semantisk orimlighet, stilistisk markering och preskriptiv avrådan.

Förklara notation `*`, `?`, `#` och historiskt rekonstruerade former. Ange om en bedömning kommer från en källa, från dokumenterade informantbedömningar eller från redaktionen. En modellgenererad intuition räcker inte som ensamt bevis för att en konstruktion är omöjlig.

## 4. Operativ definition av detaljrikedom och fullständighet

Varje grammatiskt fenomen ska beskrivas längs följande dimensioner när de är relevanta: **form, distribution, betydelse, pragmatik, begränsningar, undantag, variation, relation till svenska, belägg och diagnostik**. Att nämna ett fenomen är lägsta täckningsnivå.

Använd en täckningsskala per atomärt påstående eller avgränsat delfenomen:

| Nivå | Bevis som krävs |
| --- | --- |
| 0 — saknas | Ingen faktisk behandling. |
| 1 — omnämnt | Term, rubrik eller kort påstående finns. |
| 2 — förklarat | Huvudregel, tillämpningsvillkor och korrekt exempel finns. |
| 3 — nyanserat | Restriktioner, relevanta undantag, kontraster och variation behandlas. |
| 4 — verifierat | Nivå 3 plus kontrollerade källor, granskade exempel och relevant kvalitetskontroll. |

Alla obligatoriska delfenomen ska nå nivå 4 före slutgodkännande. Ej relevant dimension ska motiveras, inte bara lämnas tom. Ämnen får delas och organiseras om; deras krav får inte försvinna.

Planera initialt för **396 huvudartiklar**, inklusive referens- och metodartiklar. Planera för cirka **350 000–550 000 ord i unik svensk förklarande text**, exklusive kod, metadata, upprepade paradigm och återpublicerad sammanfattning. Detta är en ambitions- och resursbudget, inte en metod att fylla ut text eller en garanti om världsledande omfattning. Om ett ämne kräver mer utrymme ska det få det; om texten blir redundant ska den stramas upp.

Jämför med förebilderna först sedan en gemensam extraktionsmetod för synlig text införts. Räkna separat: förklarande text, italienska exempel, tabellceller, övningar och referensposter. Det nya ordmåttet får inte direkt jämföras med den nuvarande inventeringens råa MDX-enheter.

Initiala produktionsmål, som ska kalibreras efter pilot:

- Minst 10 funktionellt olika exempel per vanlig huvudartikel; stora systemartiklar vanligen 20–40. Register och rena metoduppslag har motiverade undantag.
- Minst två genomarbetade kontext- eller kontrastpar per artikel där ett språkval kan ändra tolkningen. Ett par är inte bara samma form med två nya substantiv.
- Minst en tydlig restriktion eller gränsfallsdiskussion där fenomenet har sådana; hitta inte på ogrammatiska exempel för att uppfylla kvoten.
- Totalt minst 5 000 unika, granskade exempel, med tydlig uppdelning mellan redaktionella och autentiskt belagda exempel.
- Minst 2 500 granskade övningsuppgifter, med fokus på diagnostiskt värde och flera uppgiftstyper. Registerartiklar behöver inte egna quiz.
- Minst 300 verb i första fullständiga lexikala leveransen, med representativa böjningsfamiljer, betydelseberoende hjälpverb och tydligt markerade defekta celler. Antalet lemman ersätter inte täckning av formtyper.
- Minst 500 betydelse- eller konstruktionsspecifika valensposter, inte 500 opreciserade verbnamn.
- Minst 30 längre moderna texter/dialoger med löpande analys samt minst 10 daterade historiska/litterära textprov. Dessa kan vara integrerade i katalogartiklar; de räknas inte som nya artiklar enbart för att öka antalet.

Om en kvot driver fram duplicering eller fel ska posten dokumenteras och kravet omprövas med sakligt motiv. Den får inte tyst sättas till godkänd.

## 5. Källstrategi och jämförelse mot etablerade italienska verk

### 5.1 Referensbas

Bygg en kompletterande referensbas. En enskild skolgrammatik räcker inte till projektets ambition.

| Källa eller källfamilj | Avsedd roll | Vad genomföraren måste göra |
| --- | --- | --- |
| Renzi, Salvi och Cardinaletti, *Grande grammatica italiana di consultazione*, tre volymer | Grundläggande jämförelse för morfosyntax, frastyper, satser och analys | Skaffa laglig läsåtkomst; registrera vald upplaga, volymer, innehållsförteckningar och index; mappa faktiska delfenomen. |
| Serianni med Castelvecchi, *Grammatica italiana* | Traditionell referens, norm, skriftspråk och litterära/historiska kontraster | Identifiera exakt upplaga och paragrafnumrering; följ upp originalavsnitt. |
| Maiden och Robustelli, *A Reference Grammar of Modern Italian* | Modern referens och pedagogiskt användbara kontraster | Verifiera edition och jämför faktisk behandling, inte förlagets beskrivning. |
| Salvi och Vanelli, *Nuova grammatica italiana* | Systematik och alternativ framställning | Bekräfta bibliografi och använda avsnitt när verket konsulteras. |
| Treccani, *Enciclopedia dell’Italiano* | Specialistartiklar, fonologi, syntax, variation och bibliografiska spår | Registrera artikelförfattare, år, URL, avsnitt och exakt påstående. |
| Accademia della Crusca, språkrådgivning och *Italiano digitale* | Avgränsade tveksamhetsfall, bruk och normativa diskussioner | Läs varje aktuellt svar i sin helhet; överför inte en fallspecifik rekommendation till en universalregel. |
| Specialstudier om fonologi/prosodi, ordbildning, text/samtal och historisk grammatik | Fördjupning utanför ett enda referensverks omfång | Välj verk efter gap-analys, verifiera bibliografi och läsåtkomst. |
| Korpusar för skrift och tal | Belägg, genrevariation och motexempel | Dokumentera villkor, urval, sökfrågor, kontext och reproducerbar metod. |

Förlagssidan bekräftar GGIC som referensverk; kataloginformation är inte bevis för att dess alla sakuppgifter har lästs. [il Mulino: GGIC](https://www.mulino.it/isbn/9788815080844). Förlagets presentation identifierar Maiden–Robustellis andra upplaga. [Routledge](https://www.routledge.com/A-Reference-Grammar-of-Modern-Italian/Professor-Martin-Maiden-Dr-Cecilia-Robustelli-Maiden-Robustelli/p/book/9781138170872).

Treccanis översikt visar varför flera verk behövs: olika italienska grammatiker kombinerar normativa, historiska och formella perspektiv på olika sätt. GGIC täcker inte ensam hela den föreslagna bredden inom exempelvis fonologi och ortografi. [Treccani: Grammatica](https://www.treccani.it/enciclopedia/grammatica_%28Enciclopedia-dell%27Italiano%29/), [Treccani: GGIC:s omfång](https://www.treccani.it/magazine/lingua_italiana/articoli/scritto_e_parlato/grande_grammatica.html).

Denna plan bygger på kontrollerade webbpresentationer och utvalda institutionsresurser, inte på fullständig genomläsning av alla ovanstående böcker. Nästa modell får inte fylla i sidnummer, citat eller innehåll från minnet och märka dem verifierade. Om ett verk saknas ska åtkomstluckan och dess konsekvenser redovisas. Fortsätt med åtkomliga källor i andra arbetsdelar.

### 5.2 Faktajournal

Varje betydelsebärande regel, undantag, variantbedömning och formklass ska ha ett stabilt `claimId`. Samla flera hänvisningar när de stödjer samma påstående, men bevara en enda kanonisk regeltext.

Minsta fält:

```json
{
  "claimId": "IT-AUX-08-C001",
  "articleId": "IT-AUX-08",
  "statement": "PRECISERAD REGELTEXT EFTER KÄLLKONTROLL",
  "scope": {"period": "modern", "register": [], "region": [], "construction": ""},
  "evidence": [{"sourceId": "SRC-001", "locator": "EXAKT VOLYM/PARAGRAF/SIDA ELLER WEBBAVSNITT", "relation": "supports"}],
  "examples": [],
  "exceptions": [],
  "status": "planned",
  "review": {"linguistic": "pending", "reviewer": null, "date": null}
}
```

Platshållarna i exemplet är en mall, inte verifierat innehåll. Bibliografin ska även lagra författare, titel, upplaga, år, beständig identifierare eller URL, åtkomstdatum och faktisk åtkomststatus. Vid källkonflikt: skriv båda analysernas villkor, undersök om tid/register/definition förklarar skillnaden och behåll öppen fråga om konflikten återstår. Majoritetsröstning mellan AI-svar är inte källkritik.

Källkrav:

- Kärnregler: minst en direkt kontrollerad auktoritativ beskrivning med exakt lokalisering.
- Omstridda normer, geografiska generaliseringar, produktivitetsanspråk och kategoriska förbud: normalt två självständiga underlag, varav minst ett direkt behandlar frågan. Två webbtexter som återger samma källa är inte oberoende.
- Morfologiska former: kontrollerat paradigm eller lexikal källa; genererade former valideras mot ett oberoende facit för varje regelklass och samtliga oregelbundna former.
- Statistiska utsagor: definierad population, korpusversion, sökfråga, stickprovshantering och nämnare. Utan sådant stöd används inga procentsatser eller precisa frekvensord.

### 5.3 Korpusarbete och exempelursprung

Använd exempelvis CORIS/CODIS för skrift och KIParla för samtal, efter kontroll av aktuell åtkomst och tillåten användning. Universitetet i Bologna beskriver båda resursfamiljerna. [UniBo: språkresurser](https://site.unibo.it/llis/it/risorse-linguistiche).

Korpussökning och införlivande av korpusdata i en offentlig produkt är olika saker. KIParlas villkor begränsar bland annat införlivande i andra resurser och hantering av ljud; kopiera därför inte material eller ljud automatiskt till Om-Italienska. Registrera beläggens proveniens och kontrollera tillåten publiceringsväg innan de återges. [KIParlas användningsvillkor](https://kiparla.it/search/). Motsvarande kontroll krävs för varje vald resurs.

Varje exempel märks som `editorial`, `attested`, `adapted` eller `constructed-counterexample`. Autentiskt belägg kräver verklig källa och lokalisering. Ett naturligt klingande AI-exempel är redaktionellt konstruerat. Bearbetat belägg får inte kallas ordagrant autentiskt.

Översätt idiomatiskt till svenska och ge vid behov en separat strukturell ord-för-ord-analys. Bevara den grammatiska kontrast som exemplet avser att visa. Exempel som har flera rimliga tolkningar ska kontextualiseras, inte användas som entydiga facit.

## 6. Innehållsarkitektur och italienskspecifik design

Den separata katalogen innehåller 396 arbetsuppdrag. Modulernas ordning bygger på italienskans system, inte på översättning av spanska eller tyska kapitel.

| Område | Moduler | Särskild italiensk kärna |
| --- | --- | --- |
| Metod och ljud/skrift | MET, FON, ORT | Gemination, öppna/slutna vokaler, ordaccent, raddoppiamento, elision och troncamento. |
| Nominala system | NOM, ART, ADJ, DET, PRO, NUM | Artikelallomorfi, partitiv/nollartikel, släktskapskonstruktioner, genusväxling och adjektivposition. |
| Klitiker och verb | CLI, VRB, AUX, TAM, MOD, SI, VAL, INF | Ci/ne, kluster, hjälpverb, particip, alla modus och tempus, si-typer, kausativ och infinitivkedjor. |
| Fras och sats | PRE, ADV, SYN, AGR, SUB, REL, HYP | Rektion, ordningsvariation, kongruens, relativa konstruktioner, villkor och satshandlingar. |
| Betydelse och bruk | SEM, DIS, WOR, VAR | Negation, skopus, informationsstruktur, samtal, ordbildning, norm och variation. |
| Utvidgning och uppslag | HIS, SVE, REF | Historisk/litterär läsgrammatik, svensk kontrast och datadrivna referensverktyg. |

Följande får inte behandlas med en förenklad regel och därefter anses avslutade:

1. **Artikelval:** alla formvarianter, fonologiska villkor, artikulerade prepositioner, possessiver/släktskap, egennamn, geografi, generisk referens och mass-/partitivbruk.
2. **Ci/ne och klitiker:** funktion per konstruktion, kombinationer, allomorfi, ordning, negation, klättring, lexikaliserade verb och relation till participkongruens.
3. **Essere/avere:** lexikal valens, inackusativitet, transitivitetsväxling, modaler, reflexivitet och regional/konstruktionsmässig variation. Rörelse är ingen tillräcklig generell beslutregel.
4. **Participkongruens:** varje typ av hjälpverb, subjekt, direktobjekt, objektsklitik, ne och infinitivkedja granskas separat; obligatoriskt, fakultativt och registerbundet skiljs åt.
5. **Tempus/aspekt:** prossimo/remoto/imperfetto, relativa tider, berättelse och region; jämför samma situation och samma lexikala verb i flera perspektiv.
6. **Congiuntivo:** lexikal styrning, satsstruktur, assertion, negation, frågor, specificitet, register och meningsskillnad; inte en universell osäkerhetsregel.
7. **Si:** reflexivt, reciprokt, lexikalt, antikausativt, medel, opersonligt och passiverande bruk; kluster, tempus och kongruens. En fast sjudelning från spanskan får inte importeras som italiensk sanning.
8. **Fare/lasciare och perception:** argumentstruktur, direkt/indirekt objekt, infinitivens valens, agentuttryck, klitiker och alternativ satsform.
9. **Ordföljd:** nullsubjekt, verbklass, fokus, dislokation, prosodi, utbrytning och register; varken fri ordföljd eller svensk V2 är tillräcklig beskrivning.
10. **Norm och variation:** påståenden om talspråk, region och accepterade alternativ kräver avgränsning och källor.

En exempelkälla som visar behovet av sådan precision är Cruscas behandling av olika si-konstruktioner. Det är en ingång till källarbete, inte ett färdigt komplett beslutsträd. [Crusca: si:s funktioner](https://accademiadellacrusca.it/it/consulenza/usi-e-funzioni-del-pronome-clitico-emsiem/173). Raddoppiamento behöver också geografisk och prosodisk precisering. [Treccani: raddoppiamento sintattico](https://www.treccani.it/enciclopedia/raddoppiamento-sintattico_%28Enciclopedia-dell%27Italiano%29/).

### 6.1 Överföringsmatris från förebilderna

Skapa en rad för var och en av de **400 grammatikartiklarna tillsammans** i de två förebilderna, identifierad med projekt + ID. De två projektens återanvända ID:n är inte globala nycklar.

Fält: källprojekt, käll-ID, källfil, pedagogisk funktion, abstrakt fenomen, italiensk motsvarighet, målartikel-ID, överföringsbeslut, motiv, öppna frågor. Tillåt `återanvänd pedagogisk struktur`, `italiensk nyanalys`, `delvis motsvarande`, `språkspecifikt utan direkt motsvarighet` och `överlapp — gemensam målartikel`.

Exempel: tysk adjektivdeklination överförs som kravet på kompletta böjnings- och distributionsmatriser; dess kasusändelser förs inte över. Spanskt personligt a, ser/estar och se lo kan inspirera kontrastiv förklaring men kräver separata italienska analyser. Italienskt ci/ne, hjälpverbsval och participkongruens får nya obligatoriska poster även där förebilderna saknar direkt motsvarighet.

Denna radvisa mappning hör till genomförandets fas 1. Den fullständiga lokala inventeringen är levererad nu; det ska inte påstås att alla 400 artikelmappningar redan är redaktionellt fastställda.

## 7. Artikelkontrakt, exempel och träning

### 7.1 Obligatoriskt innehåll i en vanlig grammatikartikel

Varje artikel ska ha stabilt ID, titel, beskrivning, slug, modul, förkunskaper, mål, läsdjup, ämnesägare, källstatus, granskningsstatus och innehållsversion. Författardatum och språkgranskningsdatum är skilda.

Rekommenderad ordning i läsvyn:

1. En konkret situation och frågan artikeln hjälper läsaren att besvara.
2. Kärnregel med angiven räckvidd och närliggande undantag som annars skulle vilseleda.
3. Ett komplett analyserat exempel: italienska, svensk översättning, form och funktion.
4. Formsystem/paradigm när ämnet har ett sådant.
5. Användningsvillkor, betydelse och pragmatik; positiva fall och kontraster.
6. Begränsningar, undantag, accepterade alternativ och tveksamhetsfall.
7. Region, register och historia där relevant.
8. Svensk kontrast: vad en svensk regel förutsäger och när den förutsägelsen brister.
9. Diagnostisk träning med förklaringar och hänvisning till den avgörande regeln.
10. Kort syntes, relaterade artiklar och synliga källhänvisningar; full faktajournal finns bakom.

Värdet ligger i täckningen, inte i att varje sida måste ha samma tio rubriker. En smal artikel kan vara kortare. Ett stort system behöver underartiklar med en begriplig huvudöversikt.

### 7.2 Exempelkontrakt

Lagra exempel som data med `exampleId`, italiensk text, svensk översättning, kontext, `claimIds`, analys, register/region/period, ursprung, källreferens och granskningsstatus. Ljudreferens och IPA är valfria fält med egen kontrollstatus.

Varje exempel ska kontrolleras för:

- formriktighet och betydelse i den angivna varieteten;
- att det faktiskt belägger den regel det kopplas till;
- idiomatisk svensk översättning och bevarad kontrast;
- tillräcklig kontext för referens, tempus, modus och informationsstruktur;
- korrekt märkning av avsiktligt avvikande former och beläggens ursprung.

Konstruktioner som förklarar ett annat fenomen i samma mening får korslänkar. De får inte räknas som full täckning av det andra fenomenet utan egen analys.

### 7.3 Övningsmodell

Bygg lärstig, verbstudie, konstruktionsträning, meningsbygge, tabellövning och repetition från samma granskade data. En glosdrill är ett möjligt komplement; kärnprioriteten är grammatisk förståelse och användning.

Använd minst följande uppgiftstyper: formval, lucka, meningsomvandling, betydelsetolkning i kontext, felanalys, begränsad fri produktion och analys av sammanhängande text. Variationsbedömning och källkritik kan vara referensövningar med kommenterade svar i stället för automatiska rätt/fel.

Varje uppgift har stabilt uppgifts-ID, lärandemål, kopplade regel-ID:n, kontext, facit/alternativ, förklaring, felspecifik återkoppling och granskning. Ett distraktoralternativ måste vara fel av den avsedda anledningen i den angivna kontexten. Om två alternativ fungerar ska båda accepteras eller kontexten preciseras.

Fri översättning och många ordföljdsproblem kan inte rättas tillförlitligt mot en enda sträng. Visa modellösning och bedömningspunkter där svarsrummet inte kan avgränsas. En eventuell AI-bedömare får inte ensam fastställa språklig sanning eller användarens behärskning.

Rättningspolicyn måste skilja typografisk normalisering från språklig normalisering. NFC, redundanta blanksteg och raka/typografiska apostrofer kan normaliseras enligt deklarerad policy. Accent, apostrofens språkliga funktion och dubbelkonsonant får inte godtyckligt raderas: `e/è`, `si/sì`, `da/dà`, `un/un’` och `pala/palla` kan bära relevanta skillnader. En godtycklig felpoäng på 0,5 eller 0,6 är inte motiverad utan en uttrycklig bedömningsmodell.

Läsmarkering, genomförd övning, bästa resultat och uppskattad behärskning ska vara olika tillstånd. Repetition ska referera till uppgifts-ID och version, aldrig bara position i en ändringsbar array. Ändrat facit kräver migrations- och rättelsehantering för tidigare resultat.

## 8. Teknisk genomförandeplan

### 8.1 Val av grund

Genomföraren ska först kontrollera om ett Om-Italienska-projekt redan finns på den destination användaren anger eller i den aktuella arbetsytan. Bevara befintliga ändringar och dokumentera valt arbetsläge. Om inget finns: skapa ett separat nytt projekt i tillåten arbetsyta. Källprojekten ska användas läsande som referenser.

Next.js, TypeScript och MDX är en rimlig utgångspunkt eftersom båda förebilderna använder den modellen, men välj stödda versioner vid faktisk implementation och verifiera dem mot aktuell officiell dokumentation. Föreskriften är en innehålls- och kvalitetsarkitektur, inte att frysa förebildernas paketversioner.

Innehållet ska vara portabelt även om presentationsramverket senare byts. Börja med innehållsschema och ett litet fungerande vertikalt pilotflöde. Kopiera inte ett helt projekt med dess gamla språkdata, varumärken, nycklar, kontaktflöden eller importkonventioner och försök sedan sök/ersätta fram italienska.

### 8.2 Föreslagen struktur

```text
content/articles/<module>/<article-id>.mdx
content/texts/<text-id>.md
content/sources/bibliography.json
content/claims/<module>.json
content/examples/<module>.json
content/lexicon/verbs.json
content/lexicon/valency.json
content/exercises/<module>.json
content/registry/articles.json
content/registry/coverage.json
content/registry/benchmark.json
planning/DECISIONS.md
planning/STATUS.md
planning/NEXT.md
planning/ISSUES.md
planning/reviews/
scripts/validate-content.*
scripts/build-derived-data.*
tests/language-fixtures/
```

MDX ska i första hand beskriva artiklarnas redaktionella flöde. Sanningsbärande paradigm, accepterade former och övningsfacit ska ha gemensamma kanoniska datakällor med referenser till reglerna. Undvik dubbla handredigerade tabeller i text, drill och repetition.

Använd `articleId`, `claimId`, `exampleId`, `exerciseId`, `sourceId`, `lemmaId`, `senseId`, `constructionId` och `formId`. Slug och titel är föränderliga visningsfält. Varje träningsform ska kunna spåras från användargränssnittet till formpost, konstruktion och källa.

### 8.3 Verb- och konstruktionsdata

En verbpost ska innehålla kanoniskt lemma, böjningsfamilj, uttryckliga oregelbundenheter, betydelseberoende valens och hjälpverb, alternativens register/region, defekta former och granskning. Sammansatta former beror på konstruktionen; hjälpverb och participändelse kan inte alltid lagras som ett enda universellt lemmafält.

Skilj `verified`, `generated-unreviewed`, `not-attested`, `defective`, `not-applicable` och `unknown`. En saknad datacell får aldrig fyllas med en otestad reservregel och visas som säker sanning. Samma form kan vara giltig för ett lemma men fel för den avsedda betydelsen eller konstruktionen.

Ordna de finita formerna under italienskans faktiska modus: indicativo, congiuntivo, condizionale och imperativo. Lägg till infinito, participio och gerundio med relevanta sammansatta former. Anta inte tyskans två konjunktivsystem eller spanska tabellkolumner.

### 8.4 Webb, sökning och läsupplevelse

Sök på svenska och italienska termer, ordformer, lemmata och konstruktioner. Sökaren ska koppla exempelvis svenska man till flera möjliga italienska konstruktioner och föra läsaren till rätt distinktion. Morfologisk sökning får använda normaliserade söknycklar; den ska återge korrekt stavning i resultatet och får inte förändra rättningspolicyn.

Alla avancerade artiklar ska vara möjliga att hitta via ämne, termregister och korslänkar. Lässtigar är rekommendationer, inte lås. Progressiv fördjupning ska inte dölja avgörande villkor i ett förenklat läge. Använd gemensam faktabas för flera läsdjup.

Krav: läsbar mobilvy, fungerande breda tabeller, tangentbordsstyrning, textetiketter utöver färg, korrekt rubrikhierarki, `lang="it"` på italienska exempel, tillgänglig rättningsåterkoppling och läsbar utskrift. Verifiera relevant tillgänglighetsstandard vid genomförandet. TTS ska märkas som syntetiskt stöd; uttalskritiska övningar behöver kvalitetskontrollerat ljud och deklarerad uttalsmodell. Regional variation får inte bedömas utifrån en enskild TTS-röst.

Bygg sökindex, navigering, totalsiffror och täckningsrapporter ur samma register. Inga manuella `writtenLessons` eller `ready`-summor ska kunna glida isär från filerna. Publicerad sida utan färdig artikel ska ge tydlig produktstatus, inte ett skenbart komplett ersättningsdokument.

## 9. Arbetsfaser med beroenden och leveranser

Arbetsmängden ska kalibreras efter pilot. Planera inte ett trovärdigt slutdatum utifrån textgenereringens hastighet. Källåtkomst, språkgranskning och konstruktionernas svårighet är ofta flaskhalsarna. Hela arbetet ska kunna genomföras i sekventiella AI-sessioner; flera modeller är inte en förutsättning.

| Fas | Arbete och konkret leverans | Beroende | Utgångsgrind |
| --- | --- | --- | --- |
| 0 — säkra projektstart | Kontrollera destination, befintligt projekt, arbetskopia, filåtkomst och källmaterial. Skapa beslut/status/ärendelogg och läs alla planfiler. | Ingen | Faktiskt arbetsläge dokumenterat; inga befintliga projekt skadade. |
| 1 — täckning och källbas | Precisera 396 artiklar till delfenomen; mappa 400 förebildsartiklar; inventera åtkomliga standardverk och skapa benchmarkmatris. | 0 | Varje obligatoriskt fenomen har huvudägare, planerade källor och explicit luckstatus. |
| 2 — schema och pilot | Implementera validerbara register, artikelmall, exempel, facit och en minimal läsvy med sökning och träning. Producera 12 pilotartiklar. | Tillräcklig del av 1 | Piloten passerar språk-, innehålls- och funktionsgranskning; mall och resursbudget reviderade. |
| 3 — grundsystem | Produktionsvåg 1: MET, FON, ORT, NOM, ART, VRB, totalt 76 artiklar. | 2 | Granskad grund och verifierade regelklasser; ljudluckor explicit märkta. |
| 4 — nominalt system och verbal kärna | Våg 2: ADJ, DET, PRO, CLI, NUM, AUX, TAM, VAL, PRE, ADV, totalt 134 artiklar. | 3 och intern beroendeordning | Artiklar, tabeller och träning delar granskad data; kritiska klitik-/hjälpverbsfall passerar. |
| 5 — komplex sats | Våg 3: MOD, SI, INF, SYN, AGR, SUB, REL, HYP, totalt 104 artiklar. | 4 | Modus, diates, bisatser och ordföljd täckta med begränsningar och variation. |
| 6 — bredd och avancerad analys | Våg 4: SEM, DIS, WOR, VAR, SVE, totalt 62 artiklar. | 5; viss källinsamling tidigare | Avancerad nivå uppfyller samma detaljkontrakt; text- och variationsdata granskade. |
| 7 — historik och referensverk | Våg 5: HIS, REF, totalt 20 artiklar samt fullständiga uppslagsvyer och textanalyser. | 6 | Historik daterad, index komplett, inga dubblerade volymtal. |
| 8 — sammanhållen revision | Källrevision, gap-analys, språk- och teknikgranskning, benchmark, sök- och användaruppgifter, rättelser. | 3–7 | Alla slutkriterier passerade eller kvarvarande begränsningar hindrar slutgodkännande. |
| 9 — leverans och förvaltning | Versionsmärkt källpaket, läsbar utgåva, datadump, granskningsrapport och uppdateringsrutiner. | 8 | Reproducerbar leverans och sanningsenlig status; publicering sker enligt uppdragets senare behörighet. |

Innehållsregistrets vågor och modulberoenden styr arbetsordningen. Totalsumman för de fem produktionsvågorna är 396 huvudartiklar. Förkunskapsberoenden inom samma våg ska lösas före respektive artikel.

### 9.1 Pilotens tolv artiklar

Piloten ska representera risk och svårighet, inte bara tolv enkla startsidor:

| ID | Testar |
| --- | --- |
| IT-FON-04 | Gemination, ljud och svensk kvantitetskontrast. |
| IT-ORT-06 | Troncamento, apostrof och gräns mot elision. |
| IT-NOM-07 | Oregelbunden/dubbel plural och semantiska skillnader. |
| IT-ART-08 | Släktskap, possessiv, modifiering och undantag. |
| IT-CLI-02 | Klusterdata, allomorfi, kombinationsrestriktioner och återanvändning i övning. |
| IT-CLI-07 | Ne, kvantitet, referens och koppling till kongruens. |
| IT-AUX-08 | Particip och objektklitiker; detaljerad norm/variantmatris. |
| IT-TAM-09 | Aspektperspektiv med samma verb i olika kontexter. |
| IT-MOD-07 | Indikativ–congiuntivo utan förenklad osäkerhetsregel. |
| IT-SI-06 | Passiverande/opersonligt bruk, kongruens och analysalternativ. |
| IT-VAL-10 | Fare-kausativ, argumentstruktur och klitiker. |
| IT-SYN-07 | Vänsterdislokation, prosodi och kontextberoende grammatiskhet. |

Skriv korta förkunskapsöversikter där det behövs för att piloterna ska kunna läsas; hela beroendemoduler behöver inte vara färdigproducerade. Pilottext får inte godkännas för förenklade krav därför att övriga moduler ännu saknas.

### 9.2 Produktionsbatch

Arbeta i batcher om normalt 3–6 närliggande artiklar. En batch innehåller planering, källinhämtning, påståenderegister, text, exempel, övningar, språkgranskning, teknikkontroll och journal. Generera inte hundratals texter först och skjut all kontroll till slutet.

Gör en första uppskattning av arbetsmängd efter de tolv piloterna: faktisk källtillgänglighet, antal verifierade påståenden, antal rättelser per artikel, komplexitet och granskningsarbete. Redovisa intervall och antaganden. En väntan på specialistbedömning får inte maskeras som färdig produktion; fortsätt med oberoende ämnen.

## 10. Granskningsprocess och kvalitetsgrindar

### 10.1 Statusmodell

Använd separata statusfält för redaktionellt innehåll, källkontroll, språklig granskning, rättighetsstatus och teknik. En sammanfattad publiceringsstatus beräknas ur dem.

```text
planned → researched → drafted → source-checked → language-reviewed
        → technically-validated → accepted
```

Övergångar kräver bevis. Ett AI-utkast är `drafted`, inte `language-reviewed` på grund av att samma modell läst igenom det en gång. En separat granskningspassage är användbar men ska märkas som intern modellgranskning. Extern specialist- eller modersmålsgranskning registreras med faktisk identitet/roll och omfattning; den får inte simuleras genom påhittade granskarroller.

Målet om högsta rigorositet kräver en senare verklig expertgranskning, särskilt av kritiska och omstridda fenomen. Nästa AI kan producera och kontrollera ett omfattande verk, men får inte intyga en extern granskning som inte har ägt rum.

### 10.2 Grindar

| Grind | Kontroll | Godkänt när |
| --- | --- | --- |
| G0: ägarskap och schema | ID:n, slugs, obligatoriska fält, beroenden och huvudägare | Inga dubbletter, cykliska förkunskapskrav eller föräldralösa poster. |
| G1: faktisk täckning | Artikeltext mot mål, katalog och delfenomen | Varje krav behandlas på rätt plats; länkar anger exakt destination. |
| G2: källor | Påstående mot läst källa och lokalisering | Alla faktapåståenden har tillräckligt stöd; obekräftade markeras öppet. |
| G3: språk | Italienska, svenska, bedömningar och variation | Inga kända sakfel; översättning, kontext och grammatiska etiketter överensstämmer. |
| G4: exempel och facit | Regelrelevans, möjliga alternativ, distraktorer och former | Inga kända falska avvisningar/godkännanden i avgränsade uppgifter. |
| G5: integration | MDX, komponent-API, importupplösning, länkar, typning och bygge | Alla nödvändiga automatiska kontroller passerar på dokumenterad revision. |
| G6: användning | Läsa/söka/öva/repetera, mobil, tangentbord och ljud | Kompletta användarflöden fungerar; avgörande nyanser är åtkomliga. |
| G7: jämförelse och release | Benchmark, täckningsmatris, revision, kända luckor | Alla slutkrav passerar; inga blockerande fel eller förskönade statusfält. |

### 10.3 Riskstyrd språkgranskning

Granska alla oregelbundna paradigm, alla facit och alla kategoriska språkliga bedömningar. Prioritera särskilt CLI, AUX, MOD, SI, VAL, relativa konstruktioner, regionala generaliseringar och historiska former. Gör sedan tvärgående jämförelser mellan regeltext, exempel, tabell och uppgift. En korrekt regeltext med fel facit är en blockerande brist.

För standardiserade exempel i stora regelbundna klasser kan en dokumenterad metodkombination användas: full maskinell konsistenskontroll, oberoende regelkontroll och språkligt stickprov med angiven urvalsmetod. Det får inte beskrivas som manuell kontroll av varje cell om det inte har gjorts.

En felrapport ska innehålla reproducerbart fall, avsett sammanhang, felklass, korrekt analys, källa, påverkade regler/artiklar/övningar och regressionstest när logik berörs. Ett fel får inte lagas enbart genom att acceptera ännu en sträng om grundregeln fortfarande är fel.

## 11. Tekniska och språkliga acceptanstest

Tester ska ha oberoende förväntningar. Att generera facit och därefter kontrollera att samma generator accepterar facit visar intern konsistens, inte italiensk korrekthet.

### 11.1 Automatiska kontroller

- Validera alla innehålls- och övningsscheman; kontrollera globala ID:n, tillåtna statusar och versioner.
- Kontrollera dubbelriktning register ↔ faktisk fil samt härledda totalsiffror och navigering.
- Bygg beroendegraf, upptäck cykler och kontrollera att alla referenser finns.
- Kompilera MDX med samma plugins som i produktion; verifiera tillåtna komponenter och deras verkliga props.
- Kör typkontroll, produktionsbygge och rout-/länkkontroll. En ensam MDX-parser räcker inte.
- Kontrollera formmatrisernas dimensioner, tillåtna kombinationer, källstatus, avvikande former och explicit frånvaro av facit.
- Kontrollera quizindex, alternativa korrekta svar, identiska distraktorer, tomma frågor och otillräcklig kontext.
- Kontrollera att meningsbyggets accepterade ordningar kan skapas med exakt tillgängliga bitar; lingvistisk rimlighet kontrolleras separat.
- Kontrollera NFC, apostrofpolicy, accenter och gemination i rättningen.
- Kontrollera migrationsväg för uppgiftsversioner och sparad repetition.

### 11.2 Oberoende språkfall

Skapa ett granskat testbibliotek före storskalig generering. Varje post anger källa, artikel-ID, kontext, förväntad form/bedömning, accepterade varianter och varför närliggande former inte passar. Biblioteket ska bland annat täcka:

- il/lo/gli och artikelval vid varierande initialljud; un/un’ och formella skrivdistinktioner;
- släktskapsord med possessiv, plural och modifiering;
- dubbelplural med betydelseskillnad och kongruens;
- regelbundna och oregelbundna verb ur varje produktiv formklass, -isc- och defekta former;
- essere/avere vid lexikal och konstruktionsberoende växling;
- varje participkongruensklass och källbelagda valfria alternativ;
- samtliga tillåtna klusterklasser och ett urval blockerade kluster; klättring kontra barriär;
- ci/ne med olika referens, pronominala verb och klitiker vid imperativ/infinitiv;
- olika si-konstruktioner i enkel och sammansatt tid;
- prossimo/remoto/imperfetto i fullt angiven situation;
- congiuntivo/indikativ med förändrad mening och register;
- kausativ/perception, fare/lasciare och argumentens realisering;
- negativa frågor, negationskonkordans och räckvidd;
- dislokation/fokus med diskurs och prosodi; grammatiskt möjligt skiljs från neutralt;
- historiska former som måste förbli historiskt märkta.

Planera minst 200 sådana oberoende fall före stor produktion och minst 1 000 vid slutrevision. Detta är en regressionssvit, inte en ersättning för granskning av hela stoffet.

### 11.3 Kompletta användarscenarier

Verifiera på verkligt renderad webbplats: hitta ett ämne via svensk term → läs kärnregel → öppna fördjupning → följ regelns källa → gör övning → se korrekt felspecifik förklaring → återfinn missad uppgift i repetition → hantera senare rättelse/version. Testa även ett svårt konstruktionsuppslag, en verbvariant, mobil tabell, tangentbord och utskrift.

## 12. Benchmark och slutdefinition

Benchmarken ska vara en matris, inte ett enda poängtal. Gör separata jämförelser mot Om-Tyska/Om-Spanska och mot italienska referensverk.

För varje valt referensverk registreras upplaga, åtkomst, faktisk rubrik-/indexpost, delfenomen, målartikel, täckningsnivå och specifik jämförelsekommentar. Markera `ej läst` där underlaget saknas. Ett generellt bibliografiskt omnämnande räknas inte som genomförd jämförelse.

Bedöm minst: morfologisk fullständighet, syntaktisk bredd, betydelse/pragmatik, undantag, variation, historisk läsning, svensk kontrast, källprecision, exempelanalys, träning och sökbarhet. Jämför djup på särskilt utvalda svåra ämnen efter att hela ämneskartan har mappats. Ett digitalt verk kan vara bättre på sökning utan att vara mer vetenskapligt heltäckande.

Projektets slutmål uppnås först när:

1. Alla 396 planerade huvudartiklar och alla tillagda obligatoriska delfenomen har godkänd status; om strukturen ändrats finns full migrationskarta.
2. Alla 400 förebildsartiklar har explicita överföringsbeslut och inga relevanta abstrakta domäner tappats.
3. De italienska referensverkens faktiskt tillgängliga innehåll/index har kartlagts; identifierade täckningsluckor är åtgärdade. Ej åtkomliga jämförelseverk redovisas och begränsar överlägsenhetsanspråk.
4. Varje obligatoriskt delfenomen når nivå 4 på täckningsskalan, med relevanta undantag och variation.
5. Alla kända språkliga fel är åtgärdade. Öppna forskningsfrågor beskrivs som öppna; de får inte ges falsk entydighet.
6. Källjournal, exempelursprung och nödvändiga tillstånd är dokumenterade för publicerat material.
7. Alla paradigm, facit och accepterade varianter har dokumenterad kontroll; inga okontrollerade reservformer visas som korrekta.
8. Tekniska kontroller och användarscenarier passerar på den revision som faktiskt levereras.
9. Granskningens utförare, omfattning och begränsningar redovisas. Expertgranskning får bara anges när den utförts.
10. Jämförelserapport och versionspaket gör det möjligt för en annan granskare att reproducera slutsatser och hitta kvarvarande begränsningar.

Det är möjligt att leverera en användbar, tydligt märkt förhandsutgåva tidigare. Den får inte kallas slutligt fullständig eller världens mest rigorösa enbart därför att webbplatsen fungerar eller alla artikelutkast finns.

## 13. Kontinuitet mellan AI-sessioner och leveransdisciplin

Nästa modell ska arbeta mot sparade projektfiler, inte förlita sig på chatthistoriken. Uppdatera efter varje batch:

- `STATUS.md`: antal per status, godkända grindar, faktiskt genomförda kontroller och aktuell revision.
- `NEXT.md`: nästa konkreta uppgift, berörda ID:n, nödvändiga källor och exakt återupptagningspunkt.
- `DECISIONS.md`: val med motiv och konsekvenser; senare ändringar ska ersätta gamla beslut tydligt.
- `ISSUES.md`: fel, källluckor, expertfrågor, beroenden och prioritet.
- Faktajournal, granskningsjournal och benchmarkmatris: uppdaterade poster med spårbarhet.

Vid överlämning ska modellen leverera ändrade filer, kontrollerade resultat, återstående arbete och nästa åtgärd. Skriv inte bara en berättelse om framsteg. Vid resurs- eller kontextgräns: spara ett fullständigt återupptagningspaket, märk ej färdigt arbete och fortsätt i nästa session. Ändra inte målkraven för att kunna rapportera klart.

Slutleveransen ska omfatta versionsmärkt källkod/innehåll, läsbar utgåva, maskinläsbara register, full bibliografi, täcknings- och jämförelserapport, ändringslogg, testresultat och kända begränsningar. Utskrifts- eller PDF-utgåva bör byggas från samma källa om det efterfrågas i genomförandet. Ingen publicering, driftleverantör eller extern kontakt krävs för att denna plan ska vara genomförbar.
