# DRONESS website

Static website in plain HTML, CSS and JavaScript, written in the style of the Web Technology course (lessons 1–13). No build tools or npm needed.

## Getting started

Open `index.html` in Chrome (double-click it), or use the Live Server extension in VS Code.

## Folder structure

```
index.html, diensten.html, contact.html, offerte.html   (layout follows "website demo.pdf")
css/style.css        one external stylesheet for all pages (mobile first, media queries at the bottom)
js/algemeen.js       on every page: mobile menu
js/lightbox.js       view a portfolio photo full screen (home)
js/home.js           typing slogan + photo accordion + portfolio clicks
js/diensten.js       service tabs (Bouwvooruitgang, Vastgoed, Inspectie, Andere)
js/formulier.js      shared form helpers (show/clear errors), used by contact + offerte
js/contact.js        contact form validation
js/offerte.js        quote form validation
afbeeldingen/        logo, portfolio photos, service posters
```

## Replacing content
| What | Where |
|---|---|
| Contact details | Footer in every `.html` file + `contact.html` |
| Services | `diensten.html` (one tab panel per service) + the accordion on `index.html` |
| Portfolio photos | `afbeeldingen/portfolio/` + a `<button class="card">` in the portfolio section of `index.html` |
| Colors | Palette in the comment at the top of `css/style.css` |
| Contact and quote form | No server yet: the message is logged to the console (F12) |

## Committing changes

```bash
git status
git add .
git commit -m "Update the homepage slogan"
git pull --rebase
git push
```
