# ADR 0005: Prerendered pages for two language versions

## Status

Accepted (2026-11-25). Amended on 2026-12-23 by [ADR 0009](0009-static-page-with-one-small-script.md): the pages are still prerendered, but the client does not hydrate them and there is one theme. Supersedes [ADR 0002](0002-vite-react-typescript-spa.md) and [ADR 0004](0004-theme-class-and-localstorage.md).

## Context

A recruiter opens the page from a link in a CV and must see who the author is within seconds, also without JavaScript and in the language of the CV. Search engines and link previews read the HTML, not the rendered app. GitHub Pages serves static files only.

## Decision

- `src/content.ts` holds the whole text in two versions, `en` and `pl`.
- `npm run build` builds the client, builds `src/entry-server.tsx` with `vite build --ssr` and runs `scripts/prerender.mjs`. The script renders `App` with `renderToString` and writes `dist/index.html` (`en`) and `dist/pl/index.html` (`pl`). Each file has its own `<html lang>`, title, description, canonical link, two hreflang links, Open Graph tags and a schema.org `Person` block.
- The client calls `hydrateRoot`. The language switch is a plain link to the other document; a cross-document view transition animates the change.
- An inline script in `<head>` sets `data-theme` on `<html>` (the saved choice in `localStorage`, else `prefers-color-scheme`) and the `js` class before the first paint. Without JavaScript the theme follows `prefers-color-scheme` through CSS.

## Consequences

- Positive: the HTML of each page contains the whole content; `test/dist.test.mjs` checks it after every build.
- Positive: no flash of the wrong theme on load.
- Negative: the build has three steps, and `npm run dev` shows a client-rendered page without the prerendered head tags.
- Negative: both language versions ship in the client bundle (`src/content.ts`).

## Evidence

- `package.json`: script `build`.
- `scripts/prerender.mjs`, `src/entry-server.tsx`, `src/main.tsx`, `index.html`.
