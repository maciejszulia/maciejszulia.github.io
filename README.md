# maciejszulia.github.io

Source of my personal site at <https://maciejszulia.github.io/>: the systems I have built, what one of them does in a day and what I can do for a company. The page exists in English (`/`) and Polish (`/pl/`) and is complete without JavaScript.

![First screen of the page: the headline and a blue board with the daily timetable of the campsite system](public/og.png)

## Results

Measured on 2026-12-23 on a Linux laptop with Lighthouse 13.4.1 and headless Chromium, against the built site on a local server.

| Page | Lighthouse preset | Performance | Accessibility | Best practices | SEO | Layout shift |
|---|---|---|---|---|---|---|
| `/` | mobile | 94 | 100 | 100 | 100 | 0 |
| `/pl/` | mobile | 96 | 100 | 100 | 100 | 0 |
| `/` | desktop | 100 | 100 | 100 | 100 | 0 |

The browser loads 1.3 kB of JavaScript (0.8 kB after `gzip -9`).

## Run locally

Requirements: Node.js 22 (the version the deploy workflow uses) and npm.

```bash
git clone https://github.com/maciejszulia/maciejszulia.github.io.git
cd maciejszulia.github.io
npm install
npm run dev       # development server
npm run build     # type check, client build, server build, prerender of both pages
npm test          # checks of dist/, of the board and of this README
npm run lint      # ESLint, the same check the deploy workflow runs
npm run preview   # serves dist/ at http://localhost:4173
```

## How it works

1. `src/content.ts` holds every text in two versions, `en` and `pl`. Components hold no content text.
2. `npm run build` renders the React components in `src/App.tsx` once, in Node.js. `scripts/prerender.mjs` writes the two HTML pages with the title, the description, the language links, the Open Graph tags and a schema.org `Person` block. No React reaches the browser.
3. `src/board.ts` is the only code in the browser. It shows the time in Olsztyn and marks the next daily job on the board.
4. `.github/workflows/deploy.yml` runs lint, build and test on every push to `main`, then publishes `dist/` to GitHub Pages.

The site uses TypeScript, React 19 as a build-time template language, Vite, plain CSS in `src/index.css` and the Overpass typeface, served from the site itself.

## Limits

- The board is a timetable, not a live status feed. When a job at the campsite moves to another hour, `src/content.ts` needs an edit.
- The screenshots in `public/shots/` show the day they were taken.
- There is no CMS: a content change is a commit and a deploy.

## Documentation

- [Architecture and decision records](docs/architecture/README.md)

## License and author

Author: Maciej Szulia. The repository has no license file, so no license is granted.

Support the project (voluntary): [wallet addresses](https://maciejszulia.github.io/wallets/).
