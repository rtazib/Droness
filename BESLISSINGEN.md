# DRONESS website: ontwerp- en codebeslissingen

Dit document legt uit **wat** er gebouwd is en vooral **waarom**.

## 1. Designrichting

| Bron | Wat ik heb overgenomen | Waarom |
|---|---|---|
| Logo DRONESS | Monochroom; labels en knoppen in hoofdletters met ruime letterafstand | De site moet aanvoelen als een verlengstuk van het logo |
| ooda.eu | Warme off-white achtergrond (`#FAF9F6`), grote serif-titel met knipperende cursor, kleine mono-labels, foto's in accordeonstijl (zwart-wit, kleur bij hover) | Dit was een van de sites die je het meest aantrokken. Die rust en dat redactionele gevoel horen bij beelden van hoge kwaliteit |
| bovenbouw.be | Grote serif, veel wit, horizontaal door het werk scrollen met pijlen | Het werk staat centraal en de tekst blijft ondergeschikt |
| bogdan.design | Weinig tekst, beeld als inhoud | Hetzelfde principe: beelden verkopen, tekst ondersteunt |
| vooruitzicht.be | Hoekige knoppen in hoofdletters, een duidelijke afspraak- of offerte-CTA, een gestructureerd formulier | De site moet ook leads opleveren en niet alleen mooi zijn |
| zeemeeuwdrone.be | Opbouw per dienst, vermelding "gecertificeerde piloot" | Dezelfde sector. Hun zwakte (geen offerteknop) lossen we op met een vaste CTA in de header |


### Kleuren (palet bovenaan `css/style.css`)
- Zwart, wit en grijs volgen het logo en alle referenties.
- **Eén accent: `#FF4F00` (international orange).** Dat is de signaalkleur uit de luchtvaart en past dus bij drones. Op zwart-witfoto's springt ze er meteen uit.
- Het accent wordt alleen gebruikt voor kleine dingen: de cursor in de hero, de puntjes bij labels, de actieve menulink, de hover op hoofdknoppen en de focusrand. Zo blijft het een accent en wordt het geen thema.
- Het accent wordt nooit gebruikt voor lopende tekst. Oranje op lichte achtergrond heeft te weinig contrast om goed leesbaar te zijn (WCAG).
- Een andere accentkleur kies je door `#ff4f00` overal in `css/style.css` te vervangen (zoeken en vervangen in VS Code).

### Lettertypes
- **Instrument Serif**: titels. Een gratis alternatief voor de serifs van OODA en Bovenbouw.
- **Archivo**: lopende tekst en knoppen.
- **IBM Plex Mono**: kleine labels, zoals bij OODA.
- De fonts komen uit de cloud via **Google Fonts** (les 4, manier 1). Nadeel: de bezoeker maakt verbinding met Google (GDPR). Wil je dat vermijden, download de fonts dan en laad ze met `@font-face` (les 4, manier 2).

### Foto's in zwart-wit via CSS
Alle beelden krijgen de class `.bw` (`filter: grayscale(1)`). Je kunt dus gewoon kleurfoto's uploaden en de site blijft consistent. Wil je later één foto in kleur tonen, haal dan bij die foto de class weg.

## 2. Werkwijze: zoals in de cursus Web Technology

De site volgt de werkwijze uit de lessen 1–13, zonder build tools:

- **HTML = structuur, CSS = uiterlijk, JS = gedrag.** Alle inhoud (header, footer, diensten, portfolio) staat gewoon in de HTML. JavaScript zorgt enkel voor interactie.
- **Eén externe stylesheet** (`css/style.css`), gelinkt in de `head` van elke pagina.
- **rem-truc:** `:root { font-size: 62.5%; }`, dus 1rem = 10px. Alle maten staan in `rem`.
- **`box-sizing: border-box`** op alle elementen.
- **Mobile first:** eerst de stijlen voor smartphones, daarna `@media (min-width: 600px)` en `@media (min-width: 900px)` **onderaan** het bestand.
- **Grid** voor layouts met rijen én kolommen, **flexbox** voor één rij (menu, knoppen, accordeon).
- **JavaScript:** `let`, `querySelector`, `addEventListener`, en stylen via **`classList`** (voorkeur van de docent), nooit via `style`.
- **Relatieve links** (`offerte.html`, `afbeeldingen/...`), zodat de site werkt door het bestand gewoon te openen in Chrome.
- Wat niet in de cursus staat maar wel nodig was, is in de code gemarkeerd met **`(extra)`**.

## 3. Structuur (volgens "website demo.pdf")

```
index.html      slogan, foto's in accordeonstijl, portfolio
diensten.html   "Service": tabs Bouwvooruitgang, Vastgoed, Inspectie, Andere (info + foto's per dienst)
contact.html    titel, slogan, contactformulier (naam, achternaam, nummer, e-mail, bericht)
offerte.html    offerteformulier in 3 blokken
css/style.css   alle opmaak
js/             algemeen.js (elke pagina), home.js, lightbox.js, diensten.js, formulier.js, contact.js, offerte.js
afbeeldingen/   logo/, portfolio/, diensten/
```

- **Header** op elke pagina: logo | Service, Contact | knop "Offerte aanvragen".
- **Footer** op elke pagina: logo | nummer, mail, btw, LinkedIn | knop "Offerte aanvragen".
- **Geen aparte portfoliopagina** meer: het portfolio staat op de homepage, zoals in de schets.

## 4. Homepage
- **Accordeon (zoals ooda.eu):** vier foto's naast elkaar in zwart-wit. De foto waar je over gaat (of op tikt) wordt breder en krijgt kleur. JavaScript zet de class `open`; CSS doet de rest met `flex-grow` en een `transition`. Op mobiel liggen de foto's onder elkaar.
- **Zwart-wit met kleur:** ook de portfoliofoto's en de foto's op de servicepagina krijgen kleur bij hover.
- Klik op een portfoliofoto om ze groot (in kleur) te bekijken in de lightbox.

## 5. Formulieren
- **Offerte** volgt de blokken uit de schets: *Over u* (naam, bedrijfsnaam, e-mail, telefoon), *Uw project* (dienst met aankruisvakjes, locatie, gewenste datum, eenmalig/terugkerend, levering) en *Details* (omschrijving, bestand).
- **Slimme vragen:** "Eenmalig of terugkerend?" verschijnt enkel als Bouwvooruitgang aangevinkt is. De datumkiezer verschijnt enkel bij "Op een datum" (naast "Zo snel mogelijk" en "Flexibel").
- **Vooraf aangevinkte dienst:** de knop op de servicepagina linkt naar `offerte.html?dienst=vastgoed`, enz. Inspectie valt onder "Extra services / andere".
- De foutmeldingscode staat één keer in `js/formulier.js` en wordt door beide formulieren gebruikt.
- **Er is nog geen backend.** Het bericht of de aanvraag wordt als object in de console getoond (F12 → Console). Een server aansluiten is een volgende stap; pas dan wordt ook het bestand echt verstuurd.

## 6. Overige keuzes
- **Animaties** zijn subtiel (fade-in, typing-effect, accordeon) en worden uitgeschakeld bij `prefers-reduced-motion`.
- **Placeholders (TODO):** de beelden in `afbeeldingen/` zijn gegenereerde voorbeelden (ook de inspectiefoto's), en de contactgegevens in de footer zijn fictief.
