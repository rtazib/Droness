# DRONESS website: ontwerp- en codebeslissingen

Dit document legt uit **wat** er gebouwd is en vooral **waarom**.

## 1. Designrichting

| Bron | Wat ik heb overgenomen | Waarom |
|---|---|---|
| Logo DRONESS | Monochroom; labels en knoppen in hoofdletters met ruime letterafstand | De site moet aanvoelen als een verlengstuk van het logo |
| ooda.eu | Warme off-white achtergrond (`#FAF9F6`), grote serif-titel met knipperende cursor, kleine mono-labels, horizontale strip met projecten | Dit was een van de sites die je het meest aantrokken. Die rust en dat redactionele gevoel horen bij beelden van hoge kwaliteit |
| bovenbouw.be | Grote serif, veel wit, horizontaal door het werk scrollen met pijlen | Het werk staat centraal en de tekst blijft ondergeschikt |
| bogdan.design | Weinig tekst, beeld als inhoud | Hetzelfde principe: beelden verkopen, tekst ondersteunt |
| vooruitzicht.be | Hoekige knoppen in hoofdletters, een duidelijke afspraak- of offerte-CTA, een gestructureerd formulier | De site moet ook leads opleveren en niet alleen mooi zijn |
| zeemeeuwdrone.be | Opbouw per dienst, vermelding "gecertificeerde piloot" | Dezelfde sector. Hun zwakte (geen offerteknop) lossen we op met een vaste CTA in de header |

### Kleuren (`src/styles/tokens.css`)
- Zwart, wit en grijs volgen het logo en alle referenties.
- **Eén accent: `#FF4F00` (international orange).** Dat is de signaalkleur uit de luchtvaart en past dus bij drones. Op zwart-witfoto's springt ze er meteen uit.
- Het accent wordt alleen gebruikt voor kleine dingen: de cursor in de hero, de puntjes bij labels, de actieve menulink, de hover op hoofdknoppen en de focusrand. Zo blijft het een accent en wordt het geen thema.
- Het accent wordt nooit gebruikt voor lopende tekst. Oranje op lichte achtergrond heeft te weinig contrast om goed leesbaar te zijn (WCAG).
- Een andere accentkleur kies je door **één variabele** (`--c-accent`) aan te passen.

### Lettertypes
- **Instrument Serif**: titels. Een gratis alternatief voor de serifs van OODA en Bovenbouw.
- **Archivo (variabel)**: lopende tekst. Het font heeft een breedte-as, zodat knoppen en menu een bredere variant krijgen die op het DRONESS-woordmerk lijkt.
- **IBM Plex Mono**: kleine labels, zoals bij OODA.
- De fonts worden **lokaal** meegeleverd via npm (`@fontsource`) en niet via Google Fonts. Dat is sneller en de bezoeker maakt geen verbinding met Google. Dat is beter voor GDPR en er is geen cookiebanner voor nodig.

### Foto's in zwart-wit via CSS
Alle beelden krijgen de class `.bw` (`filter: grayscale(1)`). Je kunt dus gewoon kleurfoto's uploaden en de site blijft consistent. Wil je later één foto in kleur tonen, haal dan bij die foto de class weg.

## 2. Waarom HTML + CSS + TypeScript met Vite

- **Vite** compileert TypeScript, laat de pagina live herladen tijdens het ontwikkelen en bouwt een geoptimaliseerde map `dist/`. Zonder Vite zou je zelf `tsc`, een lokale server en minificatie moeten regelen.
- Het is een **multi-page**-site: elke pagina is een echt `.html`-bestand. Dat is eenvoudig, goed voor SEO en werkt zonder router.
- React (Vite + React) en Angular gebruiken dezelfde soort tooling. De overstap is dus klein.

## 3. Structuur die klaar is voor React of Angular

```
src/
  types.ts              ← domeinmodellen (Service, PortfolioItem, QuoteRequest)
  config.ts             ← bedrijfsgegevens op één plek
  data/                 ← inhoud (diensten, portfolio), los van de opmaak
  services/             ← logica zonder DOM (validatie, offerte versturen)
  components/           ← functies die een HTMLElement teruggeven = "componenten"
  pages/                ← één entry-script per pagina
  styles/               ← tokens, basis, componenten
```

| Nu (vanilla) | React | Angular |
|---|---|---|
| `Header(path)` geeft een element terug | `<Header path=... />` | `HeaderComponent` |
| `h('a', {...}, ...)` | JSX | Template |
| `data/services.ts` | Blijft identiek | Blijft identiek |
| `types.ts` | Props / types | Interfaces |
| `QuoteService` (interface) | Custom hook of API-module | `@Injectable() QuoteService` |
| `validateQuote()` | Blijft identiek | Blijft identiek (of Reactive Forms validators) |
| `tokens.css` | Blijft identiek | Blijft identiek |

De belangrijkste regel is dat **logica en data geen DOM aanraken**. Daardoor kopieer je `types.ts`, `data/`, `services/` en `styles/` bij de overstap bijna ongewijzigd. Alleen de componenten herschrijf je.

## 4. Offerteformulier

- De vragen volgen jouw uitgangspunt: naam, e-mail, bedrijf, dienst en bericht. Daarnaast vraagt het formulier **wat** de klant nodig heeft (foto, video of beide), **waarvoor** (website, verkoop, werfdocumentatie, …), de locatie, de timing en een budgetindicatie. Met die context kun je een offerte maken zonder eerst nog vragen te moeten stellen.
- **Slimme vraag:** kiest de klant "(Ver)bouw", dan verschijnt de vraag "Hoe vaak moeten we vliegen?". Die vraag is alleen bij werfopvolging relevant, en zo blijft het formulier kort voor de andere diensten.
- **Vooraf ingevulde dienst:** "Offerte voor vastgoed" op de dienstenpagina linkt naar `offerte.html?dienst=vastgoed`.
- **Geen kalenderboeking.** Zoals afgesproken stuurt de klant eerst een aanvraag met context, en daarna stel jij een Teams-gesprek voor. Dat staat ook in de werkwijze op de homepage.
- **Er is nog geen backend.** `LocalQuoteService` slaat de aanvragen op in `localStorage` (testen kan via DevTools → Application → Local Storage). Een echte backend aansluiten doe je zo: maak `.env` aan met `VITE_QUOTE_ENDPOINT=https://jouw-api/quotes`, en dan wordt automatisch `HttpQuoteService` gebruikt. De rest van de code verandert niet.
- **Toegankelijkheid:** foutmeldingen staan per veld met `aria-invalid` en `aria-describedby`, de focus springt naar het eerste foute veld en de bevestiging wordt voorgelezen.

## 5. Overige keuzes
- **Video per dienst:** in `data/services.ts` staat `video: null`. Zet er een pad in (bv. `/videos/vastgoed.mp4`) en de placeholder "Video volgt" wordt automatisch een videospeler. `preload="none"` zorgt ervoor dat de video's de pagina niet vertragen.
- **Portfolio:** een selectie met filter. De filter staat in de URL, zodat je een link als `?filter=bouw` kunt delen. Klik op een foto om de lightbox te openen (native `<dialog>`, bediening met ← → en Esc).
- **Animaties** zijn subtiel (fade-in bij scrollen, typing-effect, een langzaam draaiend icoon in de footer) en worden uitgeschakeld bij `prefers-reduced-motion`.
- **Placeholders (TODO):** de beelden in `public/images` zijn gegenereerde voorbeelden, en de contactgegevens in `src/config.ts` zijn fictief.
