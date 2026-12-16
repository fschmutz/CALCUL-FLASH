# Architecture

Static GitHub Pages from the **repo root** (not `docs/`). The app URL is `/`. Do not move Pages to `docs/` or the live URL breaks.

```
index.html          cabinet screens, CSP
css/                arcade UI (Bungee, Fredoka, DM Mono)
js/app.js           round loop, level picker (6e–3e), pad, tap choices, inline SVG figures, recap explanations, records
js/generate.js      6e–3e generator router + mix per level
js/sources.js       official 2026–2027 BO registry & source-to-level mapping
js/college-gen.js   parameterized 6e ext + 5e/4e/3e chapter generators with French explanations
js/geom-svg.js      CSP-safe inline SVG figures & French geometry codages
js/fx.js            canvas fireworks
js/i18n.js          EN / FR
js/version.js       APP_VERSION
sw.js               cache flash-v6; version.json is never precached
wiki/               source of truth → GitHub wiki via scripts/wiki-sync.sh
test/               node --test (no browser)
```

GitHub wiki is a separate git repo (`calcul-flash.wiki.git`). Edit `wiki/*.md` here; `scripts/wiki-sync.sh` mirrors them. Edits in the GitHub wiki UI are overwritten. There is no `wiki.yml` Action — the token has no `workflow` scope; run the script locally after the wiki tab exists.
