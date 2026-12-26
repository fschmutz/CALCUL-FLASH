# Architecture

Static GitHub Pages from the **repo root** (not `docs/`). The app URL is `/`. Do not move Pages to `docs/` or the live URL breaks.

```
index.html          cabinet screens, CSP
css/                arcade UI (Bungee, Fredoka, DM Mono)
js/app.js           round loop, level picker (6e–3e), pad, tap choices, inline SVG figures, recap explanations, records
js/generate.js      6e–3e generator router + mix per level
js/sources.js       official 2026–2027 BO registry & source-to-level mapping
js/gen-util.js      shared helpers: fr(), seeded picks, difficulty tiers
js/copy-6e.js       French / English wording of the 6e families
js/gen-6e-div.js    6e division (vocabulaire, critères, division euclidienne)
js/gen-6e-geom.js   6e geometry (cercles, polygones, triangles, quadrilatères)
js/college-gen.js   collège family table (prop6 + 5e/4e/3e), one module per grade below
js/college-6e.js … college-3e.js   chapter generators; explanations (FR/EN) live in js/i18n.js EXP
js/college-util.js  collège helpers (signs, fractions, powers, choices)
js/geom-svg.js      CSP-safe inline SVG figures & French geometry codages
js/fx.js            canvas fireworks
js/store.js         the only module that touches localStorage; never a name
js/reload.js        the reload button: latest build through the service worker
js/i18n.js          EN / FR: UI strings (STR) and recap explanations (EXP)
js/version.js       APP_VERSION
sw.js               cache flash-<version>, deletes only flash-*; version.json is never precached
wiki/               source of truth → GitHub wiki, published by the wiki workflow
test/               node --test (no browser)
```

GitHub wiki is a separate git repo (`CALCUL-FLASH.wiki.git`). Edit `wiki/*.md` here; on every push to the default branch that touches `wiki/`, `scripts/wiki-sync.sh` or the workflow, the `wiki` workflow (`.github/workflows/wiki.yml`, calling `scripts/wiki-sync.sh`) mirrors them, once the repository variable `WIKI_SYNC` is `true`. Nobody publishes the wiki by hand. Edits in the GitHub wiki UI are overwritten.
