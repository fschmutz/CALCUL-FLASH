# Contributing

PRs welcome. The game must stay in the tab. Do not add analytics, CDNs, or a backend.

## How to run

```bash
python3 -m http.server 8080
npm test            # node --test test/*.test.mjs, every suite under test/
```

## Layout

- `js/generate.js` — router (`generateQuestion`) and the 6e families (tables, +/−, complements, decimals, fractions, measures, calcul malin)
- `js/gen-6e-div.js`, `js/gen-6e-geom.js` — 6e division and geometry; wording in `js/copy-6e.js`, helpers in `js/gen-util.js`
- `js/college-gen.js` — collège family table; one module per grade (`js/college-6e.js` … `js/college-3e.js`) and `js/college-util.js`
- `js/sources.js` — BO references and source tag registry; `js/geom-svg.js` — inline SVG figures
- `js/fx.js` — canvas fireworks / stars / confetti
- `js/app.js` — round loop, pad, records, version check
- `js/store.js` — the only module that touches `localStorage`; a name is never written there
- `js/reload.js` — the reload button; it never unregisters a service worker, the other games of the site have theirs in the same list
- `wiki/` — source of truth for the GitHub wiki, published by the `wiki` workflow on push to the default branch (do not edit pages in the wiki UI; this folder overwrites them)

A new `js/*.js` module must be listed in `SHELL` in `sw.js` (`test/sw.test.mjs` fails otherwise).

A self-URL (Pages, github.com, raw, API) must spell the repo `CALCUL-FLASH` exactly: Pages paths are case-sensitive (`test/self-url.test.mjs` fails otherwise).

If you change the live app, bump `APP_VERSION` in `js/version.js` **and** `CACHE` in `sw.js` together, and `version.json`: `CACHE` is `flash-` and the version, and the reload button loads nothing new without it.
