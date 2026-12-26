# Changelog

## 2026.12.26.2

- An update of this game no longer empties the offline copy of the other games on the same site: only its own old caches are deleted.
- **Reload latest version** loads the new build at once, keeps every game playable offline, and works with no network: the stored game opens again. It used to remove the service worker of every game of the site.

## 2026.12.26.1

- The first name starts empty, and the game reads well without one. A typed name stays in the tab: it is never written to the device, and a name kept by an earlier version is removed the first time this one runs, and again if a tab left open on that version writes it back.
- Records are now one best score per difficulty for the device, not one table per name. The best score of each difficulty is kept from the earlier tables. Two tabs no longer overwrite each other's best score. Language, school level and age are still remembered.
- `js/store.js` is the only module that touches `localStorage`, and a test fails if a name is ever written there.
- An update no longer keeps files of the previous build: the service worker fetches the new ones past the browser's cache.

## 2026.12.18.1

- Canonical, `og:url`, README, wiki and issue-template links now use the case-sensitive `/CALCUL-FLASH/` path; a test fails on any self-URL spelled otherwise.

## 2026.12.14.1

Calcul Flash now covers the **entire French collège mathematics programme (6e → 3e)** with a persistent level picker (`6e / 5e / 4e / 3e`, default `6e`), per-level mode lists, per-level `mix`, step-by-step French explanations in the recap, and an authoritative `SOURCES` registry (`js/sources.js`) mapping every single emitted item to its official 2026–2027 Bulletin officiel reference:

- **6e (Cycle 3 — BO n° 16 du 17 avril 2025, MENE2504620A + cahier déc. 2026)**: adds `addsub` left-to-right chains, `div` (vocabulaire, critères 2/3/4/5/9/10, division euclidienne), `geom` (cercles/disques, polygones, triangles & quadrilatères particuliers avec SVG codés), and `prop6` (proportionnalité, probabilités, angles/symétrie/médiatrice, pensée informatique).
- **5e (Cycle 4 — BO n° 10 du 5 mars 2026, MENE2602912A, nouveau programme rentrée 2026–2027)**: `rel5` (relatifs & priorités), `frac5` (rationnels, nombre premier en prolongement), `lit5` (calcul littéral), `ogd5` (échelles, %, moyenne, probas), `geom5` (180°, construction de triangles, symétrie centrale, parallélogrammes, aires/volumes), `algo5` (variables, si… alors… sinon).
- **4e (Cycle 4 — BO n° 31 du 30 juillet 2020 & Repères BO n° 22 du 29 mai 2019)**: `rel4` (×/÷ relatifs, fractions, puissances de 10 & écriture scientifique), `lit4` (développement, factorisation, équations du 1er degré), `ogd4` (vitesse `v = d/t`, km/h ↔ m/s, médiane, probas), `pyth4` (Pythagore, réciproque, cosinus avec SVG codés), `geom4` (translations, rotations, agrandissement, pyramides), `algo4` (accumulateurs & boucles).
- **3e (Cycle 4 — BO n° 31 du 30 juillet 2020 & Repères BO n° 22 du 29 mai 2019)**: `arith3` (facteurs premiers, PGCD, racines carrées, puissances), `lit3` (`a² − b²`, équation produit nul, `x² = a`, inéquations), `fonc3` (images/antécédents, fonctions linéaires & affines, coefficients multiplicateurs ±t %, étendue, probas à 2 épreuves), `thal3` (Thalès classique & papillon, réciproque, trigonométrie sin/cos/tan avec SVG codés), `geom3` (homothéties `k / k² / |k|³`, sphère/boule, sections, repérage terrestre), `algo3` (programmes de calcul).

## 2026.09.24.1

Comparing two decimals is now a tap, not a typing exercise. `Le plus grand : 7,39 ou 7,425 ?` already prints
both numbers, so the pad and the typing display step aside and the two decimals become two big buttons in
random order; one tap answers, with the same fireworks, the same score and the same seconds lost on a miss.
Generators may now attach `choices` — `{ v, label }` options, exactly one worth the answer — and the round
loop wires them up once, so the next pick-one item needs no UI work. Everything else is still typed on the
six-key pad, keyboard included. Keys `1` and `2` pick a choice, and the buttons are real buttons: Tab to
them, Enter or Space to answer.

## 2026.09.23.2

`deci` grows past place value: *arrondi / troncature* now also cut at the dixième and the centième, × and
÷ by 0,1 / 0,01 / 0,001 are first-class items, and four new families join the mix — euros ↔ centimes, the
gap between two ragged decimals (`87,9 − 86,989`), the midpoint of two decimals, and a fraction bridge
whose denominators are never powers of ten (`0,75 = ? / 4`).

`mes` is rebuilt into four capped buckets — units, money, time, geometry. Time goes beyond `h + m → min`:
minutes ↔ hours in quarters, minutes ↔ seconds, added durations (`1 h 45 + 35 min = ? min`) and the gap
between two clock times (`De 14 h 37 à 15 h = ? min`). Geometry adds rectangle area and perimeter,
triangle perimeter, and half-base-times-height at the top tier. Every answer is still one number on the
numeric pad, ≤ 6 characters, and every family is graded across ages 8–14, levels 1–6, FR and EN.

## 2026.09.23.1

`deci` now covers the French 6ème decimal place-value programme: *chiffre des* vs *nombre de*, writing a number from
its places, comparing decimals of different lengths, decimal fraction numerators, and *arrondi / troncature à
l'unité*. Graded across ages 8–14 and levels 1–6, FR and EN, answers still numeric-pad only. `comp` gets more
*complément à 1*. Worded prompts scale down instead of spilling off the question card.

## 2026.08.24.1

First public GitHub Pages app: arcade mental math, EN/FR, self-hosted fonts, PWA, local records, MIT.
