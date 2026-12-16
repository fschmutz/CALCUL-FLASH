/** 3e chapters (BO n° 31 du 30 juillet 2020 and Repères annuels, BO n° 22 du 29 mai 2019). Every item carries `source` and a step-by-step `exp`, worded in js/i18n.js (EXP). No DOM. */

import { svgRightTriangleSides, svgThales } from './geom-svg.js';
import { fr, rint, pick, shuffle } from './gen-util.js';
import { strChoices, ynChoices, sgn, par, sup } from './college-util.js';
import { explain } from './i18n.js';

/* ============================================================================
 * 3e — Cycle 4 (BO n° 31 du 30 juillet 2020 & Repères BO n° 22 du 29 mai 2019)
 * ============================================================================ */

export function gArith3(_level, ctx) {
  const rnd = ctx.rnd;
  const en = ctx.lang === 'en';
  const kind = rint(0, 3, rnd);

  if (kind === 0) {
    // Décomposition en facteurs premiers (choix)
    const bank = [
      [12, '2² × 3', ['2 × 6', '2 × 3²', '4 × 3']],
      [18, '2 × 3²', ['2² × 3', '3 × 6', '2 × 9']],
      [24, '2³ × 3', ['2² × 6', '4 × 6', '2 × 3²']],
      [30, '2 × 3 × 5', ['5 × 6', '2² × 5', '3 × 10']],
      [36, '2² × 3²', ['4 × 9', '2³ × 3', '6²']],
      [45, '3² × 5', ['9 × 5', '3 × 5²', '3 × 15']],
      [60, '2² × 3 × 5', ['4 × 15', '2 × 3² × 5', '6 × 10']],
      [72, '2³ × 3²', ['8 × 9', '2² × 3³', '2³ × 9']]
    ];
    const [n, ok, dist] = pick(bank, rnd);
    return {
      t: en ? `Prime factorization of ${n}:` : `Décomposition en facteurs premiers de ${n} :`,
      a: ok,
      tag: en ? 'Prime factorization' : 'Facteurs premiers',
      choices: strChoices([ok, ...dist], rnd),
      source: '3e-bo2020:arithmetique',
      exp: explain(ctx.lang, 'arith3_1', { n, ok })
    };
  }
  if (kind === 1) {
    // PGCD (plus grand diviseur commun) — pad
    const g = pick([3, 4, 5, 6, 7, 8, 9, 12, 15], rnd);
    const pairs = [[2, 3], [3, 4], [3, 5], [4, 5], [2, 5], [3, 7], [5, 7]];
    const [p, q] = pick(pairs, rnd);
    const a = g * p, b = g * q;
    return {
      t: en ? `GCD(${a}, ${b}) = ?` : `Plus grand diviseur commun de ${a} et ${b} ?`,
      a: g,
      tag: en ? 'GCD' : 'PGCD',
      source: '3e-bo2020:arithmetique',
      exp: explain(ctx.lang, 'arith3_2', { a, g, p, b, q })
    };
  }
  if (kind === 2) {
    // Racines carrées exactes (pad)
    const r = rint(2, 15, rnd);
    if (rnd() < 0.6) {
      return {
        t: `√${r * r}`,
        a: r,
        tag: en ? 'Square root' : 'Racine carrée',
        source: '3e-bo2020:racines',
        exp: explain(ctx.lang, 'arith3_3', { r })
      };
    }
    const r2 = rint(2, 10, rnd);
    return {
      t: `√${r * r} + √${r2 * r2}`,
      a: r + r2,
      tag: en ? 'Square roots' : 'Racines carrées',
      source: '3e-bo2020:racines',
      exp: explain(ctx.lang, 'arith3_4', { r, r2 })
    };
  }
  // Puissances d'exposants relatifs : (10^a)^b ou 10^a / 10^b
  const a = rint(-3, 6, rnd), b = rint(-3, 4, rnd);
  const diff = a - b;
  const ok = `10${sup(diff)}`;
  const dist = [`10${sup(a + b)}`, `10${sup(b - a)}`, `10${sup(diff + 1)}`].filter((x) => x !== ok);
  while (dist.length < 3) dist.push(`10${sup(diff - dist.length - 1)}`);
  return {
    t: `10${sup(a)} / 10${sup(b)} = ?`,
    a: ok,
    tag: en ? 'Power quotient' : 'Puissances',
    choices: strChoices([ok, ...dist.slice(0, 3)], rnd),
    source: '3e-bo2020:racines',
    exp: explain(ctx.lang, 'arith3_5', { a, b, diff })
  };
}

export function gLit3(_level, ctx) {
  const rnd = ctx.rnd;
  const en = ctx.lang === 'en';
  const kind = rint(0, 3, rnd);

  if (kind === 0) {
    // Identité remarquable a² - b² = (a - b)(a + b)
    const b = rint(2, 10, rnd);
    const ok = `(x − ${b})(x + ${b})`;
    const dist = [`(x − ${b})²`, `(x + ${b})²`, `(x − ${b * b})(x + 1)`];
    return {
      t: en ? `Factor x² − ${b * b}:` : `Factoriser x² − ${b * b} :`,
      a: ok,
      tag: en ? 'Difference of squares' : 'Identité remarquable',
      choices: strChoices([ok, ...dist], rnd),
      source: '3e-bo2020:identites',
      exp: explain(ctx.lang, 'lit3_1', { b, ok })
    };
  }
  if (kind === 1) {
    // Équation produit nul (x - a)(x + b) = 0
    const a = rint(1, 9, rnd), b = rint(1, 9, rnd);
    const ok = `${a} et −${b}`;
    const okEn = `${a} and −${b}`;
    const ans = en ? okEn : ok;
    const dist = en
      ? [`−${a} and ${b}`, `${a} and ${b}`, `${a - b} only`]
      : [`−${a} et ${b}`, `${a} et ${b}`, `${a - b} seulement`];
    return {
      t: en ? `Solutions of (x − ${a})(x + ${b}) = 0:` : `Solutions de (x − ${a})(x + ${b}) = 0 :`,
      a: ans,
      tag: en ? 'Zero-product equation' : 'Équation produit nul',
      choices: strChoices([ans, ...dist], rnd),
      source: '3e-bo2020:equations',
      exp: explain(ctx.lang, 'lit3_2', { a, b })
    };
  }
  if (kind === 2) {
    // Équation x² = a (a > 0, a = 0, a < 0)
    const sub = rint(0, 2, rnd);
    if (sub === 0) {
      const r = rint(2, 12, rnd);
      const ans = en ? `${r} and −${r}` : `${r} et −${r}`;
      const dist = en ? [`${r} only`, `−${r} only`, 'No solution'] : [`${r} seulement`, `−${r} seulement`, 'Aucune solution'];
      return {
        t: en ? `Solutions of x² = ${r * r}:` : `Solutions de x² = ${r * r} :`,
        a: ans,
        tag: en ? 'Equation x² = a' : 'Équation x² = a',
        choices: strChoices([ans, ...dist], rnd),
        source: '3e-bo2020:equations',
        exp: explain(ctx.lang, 'lit3_3', { r })
      };
    }
    const neg = -rint(4, 36, rnd);
    const ans = en ? 'No solution' : 'Aucune solution';
    const r = Math.round(Math.sqrt(-neg));
    const dist = en ? [`${r} and −${r}`, `−${r}`, '0'] : [`${r} et −${r}`, `−${r}`, '0'];
    return {
      t: en ? `Solutions of x² = ${sgn(neg)}:` : `Solutions de x² = ${sgn(neg)} :`,
      a: ans,
      tag: en ? 'Equation x² = a' : 'Équation x² = a',
      choices: strChoices([ans, ...dist], rnd),
      source: '3e-bo2020:equations',
      exp: explain(ctx.lang, 'lit3_4', { neg })
    };
  }
  // Inéquation du 1er degré (attention au changement de sens si division par négatif !)
  const flip = rnd() < 0.5;
  const a = flip ? -rint(2, 6, rnd) : rint(2, 6, rnd);
  const sol = rint(-5, 8, rnd);
  const c = a * sol;
  const ok = flip ? `x > ${sgn(sol)}` : `x < ${sgn(sol)}`;
  const dist = [
    flip ? `x < ${sgn(sol)}` : `x > ${sgn(sol)}`,
    `x < ${sgn(-sol)}`,
    `x > ${sgn(-sol)}`
  ].filter((x) => x !== ok);
  while (dist.length < 3) dist.push(`x = ${sgn(sol)}`);
  return {
    t: en ? `Solve ${sgn(a)}x < ${sgn(c)}:` : `Résoudre ${sgn(a)}x < ${sgn(c)} :`,
    a: ok,
    tag: en ? 'Inequality' : 'Inéquation',
    choices: strChoices([ok, ...dist.slice(0, 3)], rnd),
    source: '3e-bo2020:inequations',
    exp: explain(ctx.lang, 'lit3_5', { flip, a, ok })
  };
}

export function gFonc3(_level, ctx) {
  const rnd = ctx.rnd;
  const en = ctx.lang === 'en';
  const kind = rint(0, 3, rnd);

  if (kind === 0) {
    // Image par une fonction affine f(x) = ax + b (pad)
    const a = pick([-4, -3, -2, 2, 3, 4, 5], rnd);
    const b = rint(-8, 10, rnd) || 3;
    const x = rint(-5, 8, rnd);
    const bStr = b > 0 ? `+ ${b}` : `− ${Math.abs(b)}`;
    const y = a * x + b;
    return {
      t: en ? `f(x) = ${sgn(a)}x ${bStr}. Compute f(${sgn(x)}):` : `f(x) = ${sgn(a)}x ${bStr}. Image de ${sgn(x)} ?`,
      a: y,
      tag: en ? 'Affine function' : 'Fonction affine',
      source: '3e-bo2020:fonctions',
      exp: explain(ctx.lang, 'fonc3_1', { x, a, bStr, y })
    };
  }
  if (kind === 1) {
    // Antécédent par une fonction linéaire ou affine (pad)
    const a = rint(2, 6, rnd);
    const b = rint(-6, 9, rnd);
    const x = rint(-5, 9, rnd);
    const y = a * x + b;
    const bStr = b === 0 ? '' : b > 0 ? ` + ${b}` : ` − ${Math.abs(b)}`;
    return {
      t: en ? `f(x) = ${a}x${bStr}. Pre-image of ${sgn(y)}?` : `f(x) = ${a}x${bStr}. Antécédent de ${sgn(y)} ?`,
      a: x,
      tag: en ? 'Pre-image' : 'Antécédent',
      source: '3e-bo2020:fonctions',
      exp: explain(ctx.lang, 'fonc3_2', { a, bStr, y, b, x })
    };
  }
  if (kind === 2) {
    // Pourcentage d'évolution -> coefficient multiplicateur (pad)
    const up = rnd() < 0.5;
    const pct = pick([5, 10, 15, 20, 25, 30, 40, 50], rnd);
    const coeff = Math.round((up ? 1 + pct / 100 : 1 - pct / 100) * 100) / 100;
    return {
      t: en
        ? `${up ? 'Increase' : 'Decrease'} of ${pct}%: multiplier?`
        : `${up ? 'Hausse' : 'Baisse'} de ${pct} % : coefficient multiplicateur ?`,
      a: coeff,
      tag: en ? 'Percent change' : 'Évolution en %',
      source: '3e-bo2020:evolution',
      exp: explain(ctx.lang, 'fonc3_3', { up, pct, coeff })
    };
  }
  // Étendue statistique (pad) ou probabilité à deux épreuves (choix)
  if (rnd() < 0.5) {
    const lo = rint(3, 12, rnd);
    const span = rint(6, 25, rnd);
    const hi = lo + span;
    const vals = shuffle([lo, hi, rint(lo + 1, hi - 1, rnd), rint(lo + 1, hi - 1, rnd), rint(lo + 1, hi - 1, rnd)], rnd);
    return {
      t: en ? `Range of: ${vals.join(', ')}?` : `Étendue de : ${vals.join(' ; ')} ?`,
      a: span,
      tag: en ? 'Range' : 'Étendue',
      source: '3e-bo2020:stats-proba',
      exp: explain(ctx.lang, 'fonc3_4', { hi, lo, span })
    };
  }
  const cases = [
    { fr: '2 lancers de pièce : probabilité de 2 fois Pile ?', en: '2 coin flips: probability of 2 Heads?', ok: '1/4', dist: ['1/2', '1/3', '3/4'], exp: 'fonc3_5' },
    { fr: '2 dés à 6 faces : probabilité d’un double 6 ?', en: '2 six-sided dice: probability of double 6?', ok: '1/36', dist: ['1/12', '2/36', '1/6'], exp: 'fonc3_6' },
    { fr: '2 lancers de pièce : probabilité d’au moins un Face ?', en: '2 coin flips: probability of at least one Tail?', ok: '3/4', dist: ['1/2', '1/4', '2/3'], exp: 'fonc3_7' }
  ];
  const c = pick(cases, rnd);
  return {
    t: en ? c.en : c.fr,
    a: c.ok,
    tag: en ? 'Two-step probability' : 'Probabilités (2 épreuves)',
    choices: strChoices([c.ok, ...c.dist], rnd),
    source: '3e-bo2020:stats-proba',
    exp: explain(ctx.lang, c.exp)
  };
}

export function gThal3(_level, ctx) {
  const rnd = ctx.rnd;
  const en = ctx.lang === 'en';
  const kind = rint(0, 2, rnd);

  if (kind === 0) {
    // Théorème de Thalès (classic ou papillon, pad + SVG)
    const cfg = rnd() < 0.65 ? 'classic' : 'papillon';
    const k = pick([2, 3, 4], rnd);
    const am = rint(2, 6, rnd);
    const ab = am * k;
    const mn = rint(2, 7, rnd);
    const bc = mn * k;
    const askBc = rnd() < 0.5;
    if (askBc) {
      return {
        t: en
          ? `(MN)//(BC): AM=${am}, AB=${ab}, MN=${mn}. BC = ?`
          : `(MN)//(BC) : AM=${am}, AB=${ab}, MN=${mn}. BC = ?`,
        a: bc,
        tag: en ? 'Thales theorem' : 'Théorème de Thalès',
        svg: svgThales(cfg, { am: String(am), ab: String(ab), mn: String(mn), bc: '?' }, ctx.lang),
        source: '3e-bo2020:thales',
        exp: explain(ctx.lang, 'thal3_1', { am, ab, mn, k, bc })
      };
    }
    return {
      t: en
        ? `(MN)//(BC): AM=${am}, AB=${ab}, BC=${bc}. MN = ?`
        : `(MN)//(BC) : AM=${am}, AB=${ab}, BC=${bc}. MN = ?`,
      a: mn,
      tag: en ? 'Thales theorem' : 'Théorème de Thalès',
      svg: svgThales(cfg, { am: String(am), ab: String(ab), mn: '?', bc: String(bc) }, ctx.lang),
      source: '3e-bo2020:thales',
      exp: explain(ctx.lang, 'thal3_2', { am, ab, bc, k, mn })
    };
  }
  if (kind === 1) {
    // Réciproque de Thalès (Oui / Non)
    const ok = rnd() < 0.5;
    const am = rint(2, 5, rnd), k = pick([2, 3], rnd), ab = am * k;
    const an = rint(3, 6, rnd);
    const ac = ok ? an * k : an * k + 1;
    return {
      t: en
        ? `AM=${am}, AB=${ab}, AN=${an}, AC=${ac} (aligned). (MN)//(BC)?`
        : `AM=${am}, AB=${ab}, AN=${an}, AC=${ac} (alignés). (MN)//(BC) ?`,
      a: ok ? (en ? 'Yes' : 'Oui') : (en ? 'No' : 'Non'),
      tag: en ? 'Converse of Thales' : 'Réciproque de Thalès',
      svg: svgThales('classic', { am: String(am), ab: String(ab) }, ctx.lang),
      choices: ynChoices(ctx.lang),
      source: '3e-bo2020:thales',
      exp: explain(ctx.lang, 'thal3_3', { am, ab, k, an, ac, ok })
    };
  }
  // Trigonométrie : sin, cos, tan dans le triangle rectangle (SVG + choix)
  const [a, b, c] = pick([[3, 4, 5], [5, 12, 13], [8, 15, 17]], rnd);
  const fn = pick(['sin', 'cos', 'tan'], rnd);
  const ok = fn === 'sin' ? `${a}/${c}` : fn === 'cos' ? `${b}/${c}` : `${a}/${b}`;
  const all = [`${a}/${c}`, `${b}/${c}`, `${a}/${b}`, `${b}/${a}`];
  return {
    t: en ? `Right at A: AB=${a}, AC=${b}, BC=${c}. ${fn}(C) = ?` : `Rectangle en A : AB=${a}, AC=${b}, BC=${c}. ${fn}(C) = ?`,
    a: ok,
    tag: en ? 'Trigonometry' : 'Trigonométrie',
    svg: svgRightTriangleSides(String(a), String(b), String(c), ['A', 'B', 'C'], 2, ctx.lang),
    choices: strChoices(all, rnd),
    source: '3e-bo2020:trigo',
    exp: explain(ctx.lang, 'thal3_4', { fn, ok })
  };
}

export function gGeom3(_level, ctx) {
  const rnd = ctx.rnd;
  const en = ctx.lang === 'en';
  const kind = rint(0, 2, rnd);

  if (kind === 0) {
    // Homothétie : effet sur les aires (×k²) ou volumes (×|k|³)
    const k = pick([2, 3, -2, -3, 0.5], rnd);
    if (rnd() < 0.55) {
      const area = rint(4, 20, rnd);
      const res = area * k * k; // k ∈ {±2, ±3, 0,5}: exact, fr() trims float noise
      return {
        t: en ? `Homothety k = ${fr(k)} on area ${area} cm². New area?` : `Homothétie k = ${fr(k)} d'une aire de ${area} cm². Nouvelle aire ?`,
        a: res,
        tag: en ? 'Homothety (area)' : 'Homothétie (aires)',
        source: '3e-bo2020:homothetie',
        exp: explain(ctx.lang, 'geom3_1', { k, area, res })
      };
    }
    const vol = pick([8, 16, 24, 10, 5], rnd);
    const kAbs = Math.abs(k);
    const res = vol * kAbs ** 3; // 5 × 0,5³ = 0,625, never rounded to 0,63
    return {
      t: en ? `Homothety k = ${fr(k)} on volume ${vol} cm³. New volume?` : `Homothétie k = ${fr(k)} d'un volume de ${vol} cm³. Nouveau volume ?`,
      a: res,
      tag: en ? 'Homothety (volume)' : 'Homothétie (volumes)',
      source: '3e-bo2020:homothetie',
      exp: explain(ctx.lang, 'geom3_2', { kAbs, vol, res })
    };
  }
  if (kind === 1) {
    // Sphère et boule : formules exactes (choix)
    const qs = [
      {
        fr: "L'aire d'une sphère de rayon R est…",
        en: 'Surface area of a sphere of radius R is…',
        ok: '4πR²',
        dist: ['2πR', 'πR²', '(4/3)πR³'],
        exp: 'geom3_3'
      },
      {
        fr: "Le volume d'une boule de rayon R est…",
        en: 'Volume of a ball of radius R is…',
        ok: '(4/3)πR³',
        dist: ['4πR²', '4πR³', '(1/3)πR²h'],
        exp: 'geom3_4'
      },
      {
        fr: "La section d'une sphère par un plan est toujours…",
        en: 'The cross-section of a sphere by a plane is always…',
        okFr: 'un cercle (ou un point)',
        okEn: 'a circle (or a point)',
        dFr: ['un rectangle', 'un triangle', 'un losange'],
        dEn: ['a rectangle', 'a triangle', 'a rhombus'],
        exp: 'geom3_5'
      },
      {
        fr: "La section d'un cône parallèlement à sa base est…",
        en: 'The cross-section of a cone parallel to its base is…',
        okFr: 'un disque réduit',
        okEn: 'a scaled-down disk',
        dFr: ['un rectangle', 'un triangle', 'un carré'],
        dEn: ['a rectangle', 'a triangle', 'a square'],
        exp: 'geom3_6'
      }
    ];
    const q = pick(qs, rnd);
    const ans = q.ok || (en ? q.okEn : q.okFr);
    const dist = q.dist || (en ? q.dEn : q.dFr);
    return {
      t: en ? q.en : q.fr,
      a: ans,
      tag: en ? 'Spheres & sections' : 'Sphère & Sections',
      choices: strChoices([ans, ...dist], rnd),
      source: '3e-bo2020:sphere-sections',
      exp: explain(ctx.lang, q.exp)
    };
  }
  // Repérage sur la sphère (latitude / longitude)
  const qs = [
    {
      fr: 'Sur la Terre, les cercles parallèles à l’Équateur donnent la…',
      en: 'On Earth, circles parallel to the Equator give the…',
      okFr: 'latitude (Nord / Sud)',
      okEn: 'latitude (North / South)',
      dFr: ['longitude (Est / Ouest)', 'altitude', 'abscisse'],
      dEn: ['longitude (East / West)', 'altitude', 'x-coordinate'],
      exp: 'geom3_8'
    },
    {
      fr: 'Sur la Terre, le méridien de Greenwich est l’origine des…',
      en: 'On Earth, the Greenwich meridian is the origin of…',
      okFr: 'longitudes (Est / Ouest)',
      okEn: 'longitudes (East / West)',
      dFr: ['latitudes (Nord / Sud)', 'altitudes', 'rayons'],
      dEn: ['latitudes (North / South)', 'altitudes', 'radii'],
      exp: 'geom3_9'
    }
  ];
  const q = pick(qs, rnd);
  return {
    t: en ? q.en : q.fr,
    a: en ? q.okEn : q.okFr,
    tag: en ? 'Sphere coordinates' : 'Repérage sur la sphère',
    choices: strChoices(en ? [q.okEn, ...q.dEn] : [q.okFr, ...q.dFr], rnd),
    source: '3e-bo2020:sphere-sections',
    exp: explain(ctx.lang, q.exp)
  };
}

export function gAlgo3(_level, ctx) {
  const rnd = ctx.rnd;
  const en = ctx.lang === 'en';
  // Programme de calcul paramétré : choisir x -> ajouter a -> élever au carré -> soustraire b
  const x = rint(2, 8, rnd);
  const a = rint(1, 5, rnd);
  const b = rint(1, 12, rnd);
  const ans = (x + a) * (x + a) - b;
  return {
    t: en
      ? `Prog(x): add ${a}, square, subtract ${b}. Prog(${x}) = ?`
      : `Prog(x) : + ${a}, au carré, − ${b}. Prog(${x}) = ?`,
    a: ans,
    tag: en ? 'Calculation program' : 'Programme de calcul',
    source: '3e-bo2020:algo',
    exp: explain(ctx.lang, 'algo3_1', { x, a, b, ans })
  };
}
