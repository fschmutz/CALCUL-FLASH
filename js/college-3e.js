/** 3e chapters (BO n° 31 du 30 juillet 2020 and Repères annuels, BO n° 22 du 29 mai 2019). Every item carries `source` and a step-by-step French `exp`. No DOM. */

import { svgRightTriangleSides, svgThales } from './geom-svg.js';
import { fr, rint, pick, shuffle } from './gen-util.js';
import { strChoices, ynChoices, sgn, par, sup } from './college-util.js';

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
      exp: `Tous les facteurs doivent être premiers : ${n} = ${ok}.`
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
      exp: `${a} = ${g} × ${p} et ${b} = ${g} × ${q} avec ${p} et ${q} premiers entre eux, donc PGCD(${a} ; ${b}) = ${g}.`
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
        exp: `Comme ${r} ≥ 0 et ${r}² = ${r * r}, on a √${r * r} = ${r}.`
      };
    }
    const r2 = rint(2, 10, rnd);
    return {
      t: `√${r * r} + √${r2 * r2}`,
      a: r + r2,
      tag: en ? 'Square roots' : 'Racines carrées',
      source: '3e-bo2020:racines',
      exp: `√${r * r} = ${r} et √${r2 * r2} = ${r2}, donc ${r} + ${r2} = ${r + r2}.`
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
    exp: `10ᵃ / 10ᵇ = 10ᵃ⁻ᵇ, donc 10${sup(a)} / 10${sup(b)} = 10${sup(diff)}.`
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
      exp: `a² − b² = (a − b)(a + b) avec a = x et b = ${b} : x² − ${b * b} = ${ok}.`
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
      exp: `Un produit est nul si l'un des facteurs est nul : x − ${a} = 0 ⇒ x = ${a}, ou x + ${b} = 0 ⇒ x = −${b}.`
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
        exp: `Comme ${r * r} > 0, l'équation x² = ${r * r} admet deux solutions opposées : √${r * r} = ${r} et −${r}.`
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
      exp: `Un carré est toujours positif ou nul, donc x² = ${sgn(neg)} n'a aucune solution réelle.`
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
    exp: flip
      ? `On divise par ${sgn(a)} < 0, donc on inverse le sens de l'inégalité : ${ok}.`
      : `On divise par ${a} > 0, le sens est conservé : ${ok}.`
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
      exp: `f(${sgn(x)}) = ${sgn(a)} × ${par(x)} ${bStr} = ${sgn(a * x)} ${bStr} = ${sgn(y)}.`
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
      exp: `On résout ${a}x${bStr} = ${sgn(y)} ⇒ ${a}x = ${sgn(y - b)} ⇒ x = ${sgn(x)}.`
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
      exp: `Coefficient = 1 ${up ? '+' : '−'} ${pct}/100 = 1 ${up ? '+' : '−'} ${fr(pct / 100)} = ${fr(coeff)}.`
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
      exp: `Étendue = max − min = ${hi} − ${lo} = ${span}.`
    };
  }
  const cases = [
    { fr: '2 lancers de pièce : probabilité de 2 fois Pile ?', en: '2 coin flips: probability of 2 Heads?', ok: '1/4', dist: ['1/2', '1/3', '3/4'], exp: '4 issues équiprobables (PP, PF, FP, FF), 1 favorable : 1/4.' },
    { fr: '2 dés à 6 faces : probabilité d’un double 6 ?', en: '2 six-sided dice: probability of double 6?', ok: '1/36', dist: ['1/12', '2/36', '1/6'], exp: '6 × 6 = 36 issues équiprobables, 1 seule donne (6 ; 6) : 1/36.' },
    { fr: '2 lancers de pièce : probabilité d’au moins un Face ?', en: '2 coin flips: probability of at least one Tail?', ok: '3/4', dist: ['1/2', '1/4', '2/3'], exp: 'Événement contraire de « 2 fois Pile » : 1 − 1/4 = 3/4.' }
  ];
  const c = pick(cases, rnd);
  return {
    t: en ? c.en : c.fr,
    a: c.ok,
    tag: en ? 'Two-step probability' : 'Probabilités (2 épreuves)',
    choices: strChoices([c.ok, ...c.dist], rnd),
    source: '3e-bo2020:stats-proba',
    exp: c.exp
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
        svg: svgThales(cfg, { am: String(am), ab: String(ab), mn: String(mn), bc: '?' }),
        source: '3e-bo2020:thales',
        exp: `Thalès : AM/AB = MN/BC ⇒ ${am}/${ab} = ${mn}/BC ⇒ BC = ${mn} × ${k} = ${bc}.`
      };
    }
    return {
      t: en
        ? `(MN)//(BC): AM=${am}, AB=${ab}, BC=${bc}. MN = ?`
        : `(MN)//(BC) : AM=${am}, AB=${ab}, BC=${bc}. MN = ?`,
      a: mn,
      tag: en ? 'Thales theorem' : 'Théorème de Thalès',
      svg: svgThales(cfg, { am: String(am), ab: String(ab), mn: '?', bc: String(bc) }),
      source: '3e-bo2020:thales',
      exp: `Thalès : AM/AB = MN/BC ⇒ ${am}/${ab} = MN/${bc} ⇒ MN = ${bc} ÷ ${k} = ${mn}.`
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
      svg: svgThales('classic', { am: String(am), ab: String(ab) }),
      choices: ynChoices(ctx.lang),
      source: '3e-bo2020:thales',
      exp: `AM/AB = ${am}/${ab} = 1/${k} et AN/AC = ${an}/${ac}. ${ok ? `Rapports égaux et points alignés dans le même ordre : (MN) // (BC).` : `Rapports différents : les droites ne sont pas parallèles.`}`
    };
  }
  // Trigonométrie : sin, cos, tan dans le triangle rectangle (SVG + choix)
  const [a, b, c] = pick([[3, 4, 5], [5, 12, 13], [8, 15, 17]], rnd);
  const fn = pick(['sin', 'cos', 'tan'], rnd);
  const ok = fn === 'sin' ? `${a}/${c}` : fn === 'cos' ? `${b}/${c}` : `${a}/${b}`;
  const all = [`${a}/${c}`, `${b}/${c}`, `${a}/${b}`, `${b}/${a}`];
  const formula = fn === 'sin'
    ? 'sin(C) = opposé / hypoténuse = AB / BC'
    : fn === 'cos'
      ? 'cos(C) = adjacent / hypoténuse = AC / BC'
      : 'tan(C) = opposé / adjacent = AB / AC';
  return {
    t: en ? `Right at A: AB=${a}, AC=${b}, BC=${c}. ${fn}(C) = ?` : `Rectangle en A : AB=${a}, AC=${b}, BC=${c}. ${fn}(C) = ?`,
    a: ok,
    tag: en ? 'Trigonometry' : 'Trigonométrie',
    svg: svgRightTriangleSides(String(a), String(b), String(c), ['A', 'B', 'C'], 2),
    choices: strChoices(all, rnd),
    source: '3e-bo2020:trigo',
    exp: `${formula} = ${ok}.`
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
        exp: `Une homothétie de rapport k multiplie les aires par k² = (${fr(k)})² = ${fr(k * k)} : ${area} × ${fr(k * k)} = ${fr(res)} cm².`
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
      exp: `Les volumes sont multipliés par |k|³ = ${fr(kAbs)}³ = ${fr(kAbs ** 3)} : ${vol} × ${fr(kAbs ** 3)} = ${fr(res)} cm³.`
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
        exp: "Par formule du cours, l'aire d'une sphère de rayon R vaut 4πR²."
      },
      {
        fr: "Le volume d'une boule de rayon R est…",
        en: 'Volume of a ball of radius R is…',
        ok: '(4/3)πR³',
        dist: ['4πR²', '4πR³', '(1/3)πR²h'],
        exp: "Par formule du cours, le volume d'une boule de rayon R vaut (4/3)πR³."
      },
      {
        fr: "La section d'une sphère par un plan est toujours…",
        en: 'The cross-section of a sphere by a plane is always…',
        okFr: 'un cercle (ou un point)',
        okEn: 'a circle (or a point)',
        dFr: ['un rectangle', 'un triangle', 'un losange'],
        dEn: ['a rectangle', 'a triangle', 'a rhombus'],
        exp: "Toute section plane d'une sphère est un cercle (ou un point si le plan est tangent)."
      },
      {
        fr: "La section d'un cône parallèlement à sa base est…",
        en: 'The cross-section of a cone parallel to its base is…',
        okFr: 'un disque réduit',
        okEn: 'a scaled-down disk',
        dFr: ['un rectangle', 'un triangle', 'un carré'],
        dEn: ['a rectangle', 'a triangle', 'a square'],
        exp: "Couper un cône parallèlement à sa base circulaire donne un disque qui est une réduction de la base."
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
      exp: q.exp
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
      exp: 'Les parallèles repèrent la latitude (Nord ou Sud) ; les méridiens repèrent la longitude (Est ou Ouest).'
    },
    {
      fr: 'Sur la Terre, le méridien de Greenwich est l’origine des…',
      en: 'On Earth, the Greenwich meridian is the origin of…',
      okFr: 'longitudes (Est / Ouest)',
      okEn: 'longitudes (East / West)',
      dFr: ['latitudes (Nord / Sud)', 'altitudes', 'rayons'],
      dEn: ['latitudes (North / South)', 'altitudes', 'radii'],
      exp: 'La longitude (Est ou Ouest) se mesure à partir du méridien de Greenwich (0°).'
    }
  ];
  const q = pick(qs, rnd);
  return {
    t: en ? q.en : q.fr,
    a: en ? q.okEn : q.okFr,
    tag: en ? 'Sphere coordinates' : 'Repérage sur la sphère',
    choices: strChoices(en ? [q.okEn, ...q.dEn] : [q.okFr, ...q.dFr], rnd),
    source: '3e-bo2020:sphere-sections',
    exp: q.exp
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
    exp: `Étape 1 : ${x} + ${a} = ${x + a}. Étape 2 : (${x + a})² = ${(x + a) ** 2}. Étape 3 : ${(x + a) ** 2} − ${b} = ${ans}.`
  };
}
