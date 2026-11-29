# DRONESS website

Static website in HTML, CSS and TypeScript (Vite, multi-page). The design and code decisions are explained in [BESLISSINGEN.md](./BESLISSINGEN.md).

## Getting started

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # typecheck + production build in dist/
npm run preview    # serve dist/ locally
```

## Committing changes

Run these commands from the repository root. Replace the example commit message with a short description of your changes.

```bash
git status
git add .
git commit -m "Update the homepage slogan"
git pull --rebase
git push
```

If Git says `nothing to commit`, there are no uncommitted changes; check `git status` to see whether your changes were already committed.

## Pages
- `index.html`: home (hero, selected work, services, approach, CTA)
- `diensten.html`: one block per service, with a video and a quote button
- `portfolio.html`: gallery with a filter and a lightbox
- `contact.html`
- `offerte.html`: quote form with validation

## Replacing content
| What | Where |
|---|---|
| Contact details | `src/config.ts` |
| Services and videos | `src/data/services.ts` + `public/videos/` |
| Portfolio photos | `public/images/portfolio/` + `src/data/portfolio.ts` |
| Colors and fonts | `src/styles/tokens.css` |
| Connect a backend | `.env` → `VITE_QUOTE_ENDPOINT=...` |
