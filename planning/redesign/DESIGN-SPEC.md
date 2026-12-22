# Om Italienska · Visuell specifikation G1

## Tre referenser

A · Axiom styr rytmen på startsidan. En ljus mintfärgad yta bär serifrubriken till vänster. Skogssiluetten höjer sig åt höger. Introduktionen leder till grammatiken och lärstigen. På små skärmar får navigeringen en egen rad ovanför bilden så att den kan växa med texten.

B · AgrixAI styr arbetsytorna. Den mörka panelen samlar en komplex artikel, Verbdrillen, textanalys och anteckningar. I Verbdrillen ligger filtren vid sidan av uppgiften och flyttar upp ovanför den vid högst 900 px. Svar och rättning ligger på en täckande yta. Behåll riktiga verb, räknare, facit och återkoppling med text även vid fel.

C · Taranis styr avslutningen. Språkprovet och arkivet övergår i ett brett bildband med länk till övningarna. Den nästan svarta sidfoten samlar textanalys, repetition och webbplatsens ämne.

## Byggdelar och gränser

Se src/design/pilot.css som läggs efter italo.css av scripts/build-site.js. Det gemensamma skalet påverkar fler vyer än pilotens tre. Ingen ny datamodell eller AI-tjänst.

| Roll | Ljust | Mörkt |
|---|---|---|
| Text och läsyta | #10261E på #F2F5EF | #E9F4E9 på #0A1913 |
| Aktiv färg | #176344 | #B7F2CF |
| Linje | #728A7B | #749482 |
| Felmarkering | #982F38 | #FFB4B1 |

Beräknad kontrast för täckande textpar är 14,48 respektive 16,0 mot 1. Aktiv färg på läsytan ger 6,57 respektive 14,31 mot 1. Kontrollera bildytor separat.

Skal upp till 1440 px, 20 px bildradie, rundade fält, tydlig fokusram. Stora rubriker använder projektets lokala visningstypsnitt. Den korta huvudrubriken tillåts växa till 7,5 rem. Systemets sans-serif används för kontroller och artikeltext. Läsytan har högst 72 ch och radavstånd 1,7. Behåll volymmeny, artikel och disposition i läsaren med lokalt rullbara, förstoringsbara tabeller. Smal vy har en kolumn och öppningsbara menyer. Genvägarna går från fyra till två och sedan en kolumn.

Rörelser aktiveras med prefers-reduced-motion och no-preference. Bilden går från skala 1,025 till 1 på 850 ms. Vy, formulär och återkoppling tonas in över 9 px på 300 ms. Knapprespons tar 160 ms. Ingen kontinuerlig rörelse. Kontrollera den äldre stilmallen separat vid sluttest.

Skogsmotivet är nygenererat för piloten utifrån de tre bilderna. Lokala WebP-filer i 640, 960 och 1920 px. Ingen extern bildbank eller separat tredjepartslicens. Befintliga typsnitt behåller sina licensfiler.
