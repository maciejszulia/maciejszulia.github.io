# maciejszulia.github.io

Source of my personal site at <https://maciejszulia.github.io/>: who I am, what I run in production and how I work, in English (`/`) and Polish (`/pl/`), readable without JavaScript.

![Hero of the page: name, three-line manifesto and the shader background](public/og.png)

## Results

Measured on 2026-11-25 against `npm run preview` on a Linux laptop, with Lighthouse 13.4.1 and headless Chromium.

| Page | Lighthouse preset | Performance | Accessibility | Best practices | SEO |
|---|---|---|---|---|---|
| `/` | mobile | 95 | 100 | 100 | 100 |
| `/` | desktop | 100 | 100 | 100 | 100 |
| `/pl/` | mobile | 93 | 100 | 100 | 100 |

JavaScript loaded at start-up: 107.9 kB after `gzip -9` (`index-*.js` and `jsx-runtime-*.js` in `dist/assets/`). Three chunks load later and only where they are needed: Motion features (20.8 kB), Lenis (5.4 kB) and the WebGL background (242.1 kB). Headless Chromium reports no hover-capable pointer, so the Lighthouse runs above measure the page without the WebGL background.

## Run locally

Requirements: Node.js 22 (the version the deploy workflow uses) and npm.

```bash
git clone https://github.com/maciejszulia/maciejszulia.github.io.git
cd maciejszulia.github.io
npm install
npm run dev       # development server; renders on the client from an empty shell
npm run build     # type check, client build, server build, prerender of dist/index.html and dist/pl/index.html
npm test          # node --test checks of dist/ and of the README
npm run lint      # ESLint, the same check the deploy workflow runs
npm run preview   # serves dist/ at http://localhost:4173
```

## How it works

1. `src/content.ts` holds every text in two versions, `en` and `pl`. Components hold no content text.
2. `npm run build` builds the client, builds `src/entry-server.tsx` for Node.js and runs `scripts/prerender.mjs`. The script writes `dist/index.html` and `dist/pl/index.html` with the whole page in HTML: title, description, canonical and hreflang links, Open Graph tags and a schema.org `Person` block.
3. In the browser, `hydrateRoot` attaches React to the prerendered HTML. A script in `<head>` sets the theme (the saved choice, else `prefers-color-scheme`) and the `js` class before the first paint. Reveal animations run only with that class, so the content stays visible without JavaScript.
4. Effects load in steps: Motion features after the first render, Lenis on demand, and the WebGL background only on a screen at least 900px wide with a hover-capable pointer, without reduced motion and without Save-Data.
5. `prefers-reduced-motion: reduce` turns off the animations, Lenis, the WebGL background and the view transitions.
6. `.github/workflows/deploy.yml` runs lint, build and test, then publishes `dist/` to GitHub Pages.

| Layer | Tools |
|---|---|
| Base | React 19, TypeScript, Vite |
| Styles | Tailwind CSS 4 with OKLCH tokens in `@theme`, two themes, an A4 print stylesheet |
| Motion | Motion (navigation highlight with `layoutId`, scroll progress, cards, counters, timeline), Lenis, View Transitions API, `IntersectionObserver` |
| WebGL | three.js and React Three Fiber: one fragment shader in a lazily loaded component |
| Fonts | Instrument Serif, Geist and Geist Mono from Fontsource, served from this site |

## Limits

- There is no CMS: a content change is a change of `src/content.ts` and a deploy.
- Phones, tablets and readers with reduced motion get a CSS gradient instead of the WebGL background.
- `npm run dev` does not prerender; only `npm run build` produces the pages that GitHub Pages serves.

## Documentation

- [Architecture documentation (arc42, diagrams, ADRs)](docs/architecture/README.md)

## License and author

Author: Maciej Szulia. The repository has no license file, so no license is granted.
