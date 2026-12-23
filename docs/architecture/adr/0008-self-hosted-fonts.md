# ADR 0008: Self-hosted fonts

## Status

Accepted (2026-11-25). Amended on 2026-12-23 by [ADR 0009](0009-static-page-with-one-small-script.md): Overpass Variable replaces the three typefaces; the fonts are still served from the site.

## Context

The previous page loaded DM Serif Display and DM Mono from Google Fonts. A request to another host at view time adds a connection, exposes the reader to a third party and fails offline. The text must show the Polish letters ą, ć, ę, ł, ń, ó, ś, ź and ż.

## Decision

Fonts come from Fontsource packages and are bundled by Vite into `dist/assets/`: Instrument Serif (regular and italic) for headings, Geist Variable for text and Geist Mono Variable for labels and dates. Each font ships a `latin-ext` subset selected by `unicode-range`, so the Polish letters render in the same font.

## Consequences

- Positive: no request to another host; `test/dist.test.mjs` fails the build check if an asset points to another host.
- Positive: `font-display: swap` from Fontsource keeps the text visible while the fonts load.
- Negative: font files are part of the repository's dependencies and must be updated with npm.

## Evidence

- `package.json`: `@fontsource/instrument-serif`, `@fontsource-variable/geist`, `@fontsource-variable/geist-mono`.
- `src/index.css`: the four font imports.
