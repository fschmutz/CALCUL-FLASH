/** 5e chapters (BO n° 10 du 5 mars 2026, NOR MENE2602912A, Annexe 2). Every item carries `source` and a step-by-step French `exp`. No DOM. */

import { svgTriangleAngles, svgParallelogram } from './geom-svg.js';
import { fr, rint, pick, shuffle } from './gen-util.js';
import { strChoices, ynChoices, gcd, sgn, par } from './college-util.js';

/* ============================================================================
 * 5e — Cycle 4 (BO n° 10 du 5 mars 2026, MENE2602912A)
 * ============================================================================ */

export function gRel5(_level, ctx) {
  const rnd = ctx.rnd;
  const en = ctx.lang === 'en';
  const kind = rint(0, 4, rnd);

  if (kind === 0) {
    // Addition de deux nombres relatifs (au moins un négatif)
    const a = rint(-18, -1, rnd);
    const b = rint(-18, 18, rnd) || -7;
    const [x, y] = rnd() < 0.5 ? [a, b] : [b, a];
    return {
      t: `${sgn(x)} + ${par(y)}`,
      a: x + y,
      tag: en ? 'Signed numbers' : 'Nombres relatifs',
      source: '5e-bo2026:relatifs',
      exp: `Addition de relatifs : ${sgn(x)} + ${par(y)} = ${sgn(x + y)}.`
    };
  }
  if (kind === 1) {
    // Soustraction de deux relatifs (soustraire = ajouter l'opposé)
    const a = rint(-15, 15, rnd) || 4;
    const b = rint(-15, -1, rnd);
    return {
      t: `${sgn(a)} − ${par(b)}`,
      a: a - b,
      tag: en ? 'Signed numbers' : 'Nombres relatifs',
      source: '5e-bo2026:relatifs',
      exp: `Soustraire ${par(b)} revient à ajouter son opposé (+${Math.abs(b)}) : ${sgn(a)} + ${Math.abs(b)} = ${sgn(a - b)}.`
    };
  }
  if (kind === 2) {
    // Opposé d'un nombre relatif
    const a = pick([-25, -14, -9, -3, 7, 12, 19, -8.5, 4.5], rnd);
    return {
      t: en ? `Opposite of ${fr(a)}?` : `L'opposé de ${fr(a)} ?`,
      a: -a,
      tag: en ? 'Opposite' : 'Opposé',
      source: '5e-bo2026:relatifs',
      exp: `L'opposé d'un nombre change son signe : l'opposé de ${fr(a)} est ${fr(-a)}.`
    };
  }
  if (kind === 3) {
    // Comparer deux nombres relatifs (choix)
    let a = rint(-20, -1, rnd);
    let b = rint(-20, 5, rnd);
    while (a === b) b = rint(-20, 5, rnd);
    const mx = Math.max(a, b);
    return {
      t: en ? `Which is greater: ${sgn(a)} or ${sgn(b)}?` : `Le plus grand : ${sgn(a)} ou ${sgn(b)} ?`,
      a: mx,
      tag: en ? 'Compare signed' : 'Comparer des relatifs',
      choices: shuffle([{ v: a, label: sgn(a) }, { v: b, label: sgn(b) }], rnd),
      source: '5e-bo2026:relatifs',
      exp: `Sur une droite graduée, ${sgn(mx)} est situé à droite de ${sgn(Math.min(a, b))}, donc ${sgn(mx)} est le plus grand.`
    };
  }
  // Priorités opératoires avec × et parenthèses
  const sub = rint(0, 1, rnd);
  if (sub === 0) {
    const a = rint(2, 15, rnd), b = rint(2, 9, rnd), c = rint(2, 9, rnd);
    return {
      t: `${a} + ${b} × ${c}`,
      a: a + b * c,
      tag: en ? 'Order of operations' : 'Priorités opératoires',
      source: '5e-bo2026:priorites',
      exp: `La multiplication est prioritaire : ${b} × ${c} = ${b * c}, puis ${a} + ${b * c} = ${a + b * c}.`
    };
  }
  const a = rint(2, 12, rnd), b = rint(2, 9, rnd), c = rint(2, 7, rnd);
  return {
    t: `(${a} + ${b}) × ${c}`,
    a: (a + b) * c,
    tag: en ? 'Parentheses first' : 'Priorités opératoires',
    source: '5e-bo2026:priorites',
    exp: `On calcule d'abord entre parenthèses : ${a} + ${b} = ${a + b}, puis ${a + b} × ${c} = ${(a + b) * c}.`
  };
}

export function gFrac5(_level, ctx) {
  const rnd = ctx.rnd;
  const en = ctx.lang === 'en';
  const kind = rint(0, 3, rnd);

  if (kind === 0) {
    // Fraction égale : a/b = ?/(b*k)
    const d = pick([2, 3, 4, 5, 6, 7, 8, 9], rnd);
    const n = rint(1, d - 1, rnd);
    const k = rint(2, 6, rnd);
    return {
      t: `${n}/${d} = ?/${d * k}`,
      a: n * k,
      tag: en ? 'Equivalent fractions' : 'Fractions égales',
      source: '5e-bo2026:rationnels',
      exp: `On multiplie le dénominateur par ${k} (${d} × ${k} = ${d * k}), donc on multiplie aussi le numérateur par ${k} : ${n} × ${k} = ${n * k}.`
    };
  }
  if (kind === 1) {
    // Addition / soustraction de fractions (même dénominateur ou multiple)
    const d1 = pick([2, 3, 4, 5, 6], rnd);
    const k = pick([1, 2, 3], rnd);
    const d2 = d1 * k;
    const n1 = rint(1, d1 - 1, rnd);
    const n2 = rint(1, d2 - 1, rnd);
    const numSum = n1 * k + n2;
    const g = gcd(numSum, d2);
    const simp = d2 / g === 1 ? String(numSum / g) : `${numSum / g}/${d2 / g}`;
    const dChoices = [
      simp,
      `${n1 + n2}/${d1 + d2}`,
      `${numSum + 1}/${d2}`,
      `${Math.max(1, numSum - 1)}/${d2}`
    ];
    return {
      t: `${n1}/${d1} + ${n2}/${d2} = ?`,
      a: simp,
      tag: en ? 'Add fractions' : 'Somme de fractions',
      choices: strChoices(dChoices, rnd),
      source: '5e-bo2026:rationnels',
      exp: k === 1
        ? `Même dénominateur ${d2} : (${n1} + ${n2})/${d2} = ${numSum}/${d2}${g > 1 ? ' = ' + simp : ''}.`
        : `On met au dénominateur ${d2} : ${n1}/${d1} = ${n1 * k}/${d2}, puis ${n1 * k}/${d2} + ${n2}/${d2} = ${numSum}/${d2}${g > 1 ? ' = ' + simp : ''}.`
    };
  }
  if (kind === 2) {
    // Simplification de fraction (choix)
    const pairs = [[6, 8, '3/4'], [9, 12, '3/4'], [10, 15, '2/3'], [12, 18, '2/3'], [8, 20, '2/5'], [14, 21, '2/3'], [15, 25, '3/5'], [12, 16, '3/4'], [18, 24, '3/4'], [10, 25, '2/5']];
    const [a, b, ok] = pick(pairs, rnd);
    const pool = ['1/2', '2/3', '3/4', '2/5', '3/5', '4/5', '1/3'];
    const dist = shuffle(pool.filter((x) => x !== ok), rnd).slice(0, 3);
    const g = gcd(a, b);
    return {
      t: en ? `Simplify ${a}/${b}:` : `Simplifier ${a}/${b} :`,
      a: ok,
      tag: en ? 'Simplify fraction' : 'Simplifier une fraction',
      choices: strChoices([ok, ...dist], rnd),
      source: '5e-bo2026:rationnels',
      exp: `On divise le numérateur et le dénominateur par ${g} : (${a}÷${g})/(${b}÷${g}) = ${ok}.`
    };
  }
  // Nombre premier: a "prolongement possible" of the 2026 5e programme (BO n° 10, Annexe 2), not an objective
  const primes = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29];
  const composites = [1, 4, 6, 8, 9, 10, 12, 14, 15, 16, 18, 20, 21, 22, 24, 25, 26, 27, 28, 30];
  const isPrime = rnd() < 0.5;
  const n = isPrime ? pick(primes, rnd) : pick(composites, rnd);
  return {
    t: en ? `Is ${n} a prime number?` : `${n} est-il un nombre premier ?`,
    a: isPrime ? (en ? 'Yes' : 'Oui') : (en ? 'No' : 'Non'),
    tag: en ? 'Prime numbers' : 'Nombres premiers',
    choices: ynChoices(ctx.lang),
    source: '5e-bo2026:arithmetique',
    exp: isPrime
      ? `${n} n'a exactement que deux diviseurs : 1 et ${n}, donc ${n} est premier.`
      : n === 1
        ? `1 n'a qu'un seul diviseur (lui-même), il n'est donc pas premier.`
        : `${n} possède d'autres diviseurs que 1 et ${n}, il n'est donc pas premier.`
  };
}

export function gLit5(_level, ctx) {
  const rnd = ctx.rnd;
  const en = ctx.lang === 'en';
  const kind = rint(0, 3, rnd);

  if (kind === 0) {
    // Substituer une valeur dans ax + b
    const a = rint(2, 8, rnd), b = rint(1, 15, rnd), x = rint(2, 9, rnd);
    return {
      t: en ? `For x = ${x}, value of ${a}x + ${b}?` : `Pour x = ${x}, calculer ${a}x + ${b} :`,
      a: a * x + b,
      tag: en ? 'Substitution' : 'Substitution',
      source: '5e-bo2026:litteral',
      exp: `On remplace x par ${x} : ${a} × ${x} + ${b} = ${a * x} + ${b} = ${a * x + b}.`
    };
  }
  if (kind === 1) {
    // Réduire ax + bx
    const a = rint(2, 9, rnd), b = rint(2, 9, rnd);
    const ok = `${a + b}x`;
    const dist = [`${a * b}x`, `${a + b}x²`, `${Math.abs(a - b) || 1}x`];
    return {
      t: en ? `Simplify ${a}x + ${b}x:` : `Réduire ${a}x + ${b}x :`,
      a: ok,
      tag: en ? 'Simplify expression' : 'Réduire une expression',
      choices: strChoices([ok, ...dist], rnd),
      source: '5e-bo2026:litteral',
      exp: `On additionne les coefficients de x : (${a} + ${b})x = ${ok}.`
    };
  }
  if (kind === 2) {
    // Distributivité simple k(x + a)
    const k = rint(2, 7, rnd), a = rint(2, 9, rnd);
    const ok = `${k}x + ${k * a}`;
    const dist = [`${k}x + ${a}`, `${k + a}x`, `${k}x + ${k + a}`];
    return {
      t: en ? `Expand ${k}(x + ${a}):` : `Développer ${k}(x + ${a}) :`,
      a: ok,
      tag: en ? 'Distributivity' : 'Distributivité',
      choices: strChoices([ok, ...dist], rnd),
      source: '5e-bo2026:litteral',
      exp: `Distributivité : ${k}(x + ${a}) = ${k} × x + ${k} × ${a} = ${ok}.`
    };
  }
  // Tester une égalité ax + b = c pour x = v
  const a = rint(2, 6, rnd), b = rint(1, 10, rnd), xSol = rint(2, 8, rnd);
  const c = a * xSol + b;
  const truth = rnd() < 0.5;
  const xTest = truth ? xSol : xSol + pick([-1, 1, 2], rnd);
  const lhs = a * xTest + b;
  return {
    t: en ? `Is ${a}x + ${b} = ${c} true for x = ${xTest}?` : `${a}x + ${b} = ${c} est-elle vraie pour x = ${xTest} ?`,
    a: truth ? (en ? 'Yes' : 'Oui') : (en ? 'No' : 'Non'),
    tag: en ? 'Test equality' : "Tester une égalité",
    choices: ynChoices(ctx.lang),
    source: '5e-bo2026:litteral',
    exp: `Membre de gauche : ${a} × ${xTest} + ${b} = ${lhs}. ${truth ? `Comme ${lhs} = ${c}, l'égalité est vraie.` : `Comme ${lhs} ≠ ${c}, l'égalité est fausse.`}`
  };
}

export function gOgd5(_level, ctx) {
  const rnd = ctx.rnd;
  const en = ctx.lang === 'en';
  const kind = rint(0, 3, rnd);

  if (kind === 0) {
    // Échelle 1/E : distance plan -> distance réelle (m)
    const e = pick([100, 200, 500, 1000], rnd);
    const cm = rint(2, 12, rnd);
    const realM = (cm * e) / 100;
    return {
      t: en
        ? `Scale 1/${e}: ${cm} cm on map = ? m`
        : `Échelle 1/${e} : ${cm} cm sur le plan = ? m`,
      a: realM,
      tag: en ? 'Scale' : 'Échelles',
      source: '5e-bo2026:prop',
      exp: `1 cm représente ${e} cm = ${e / 100} m, donc ${cm} cm représentent ${cm} × ${e / 100} = ${realM} m.`
    };
  }
  if (kind === 1) {
    // Moyenne d'une série de 4 notes entières
    const m = rint(8, 17, rnd);
    const d1 = rint(1, 3, rnd), d2 = rint(1, 3, rnd);
    const vals = [m - d1, m + d1, m - d2, m + d2];
    return {
      t: en
        ? `Mean of: ${vals.join(', ')}?`
        : `Moyenne de : ${vals.join(' ; ')} ?`,
      a: m,
      tag: en ? 'Mean' : 'Moyenne',
      source: '5e-bo2026:stats',
      exp: `Somme = ${vals.reduce((s, v) => s + v, 0)}, divisée par 4 valeurs : ${4 * m} ÷ 4 = ${m}.`
    };
  }
  if (kind === 2) {
    // Événement contraire : P(non A) = 1 - P(A)
    const p10 = rint(1, 9, rnd);
    const p = p10 / 10;
    const comp = Math.round((1 - p) * 10) / 10;
    return {
      t: en
        ? `P(A) = ${fr(p)}. What is P(not A)?`
        : `P(A) = ${fr(p)}. Calculer P(non A) :`,
      a: comp,
      tag: en ? 'Complementary event' : 'Événement contraire',
      source: '5e-bo2026:proba',
      exp: `La somme des probabilités vaut 1 : P(non A) = 1 − ${fr(p)} = ${fr(comp)}.`
    };
  }
  // Pourcentage d'une proportion : k sur total en %
  const pairs = [[1, 4, 25], [3, 4, 75], [1, 5, 20], [2, 5, 40], [3, 5, 60], [4, 5, 80], [3, 10, 30], [7, 10, 70], [9, 20, 45], [11, 20, 55], [7, 25, 28], [9, 25, 36]];
  const [k, tot, pct] = pick(pairs, rnd);
  return {
    t: en
      ? `${k} out of ${tot} as a percentage (%)?`
      : `${k} élèves sur ${tot}, quel pourcentage (%) ?`,
    a: pct,
    tag: en ? 'Percentages' : 'Pourcentages',
    source: '5e-bo2026:prop',
    exp: `${k}/${tot} = ${pct}/100 = ${pct} %.`
  };
}

export function gGeom5(_level, ctx) {
  const rnd = ctx.rnd;
  const en = ctx.lang === 'en';
  const kind = rint(0, 4, rnd);

  if (kind === 0) {
    // Somme des angles d'un triangle = 180° (avec SVG)
    const a1 = rint(25, 85, rnd);
    const a2 = rint(25, 145 - a1, rnd);
    const a3 = 180 - a1 - a2;
    return {
      t: en ? `Triangle ABC: B = ${a1}°, C = ${a2}°. Angle A (°)?` : `Triangle ABC : B = ${a1}°, C = ${a2}°. Angle A (°) ?`,
      a: a3,
      tag: en ? 'Angle sum 180°' : 'Somme des angles',
      svg: svgTriangleAngles(a1, a2, ['A', 'B', 'C']),
      source: '5e-bo2026:angles-tri',
      exp: `Dans un triangle, la somme des angles vaut 180° : A = 180 − (${a1} + ${a2}) = 180 − ${a1 + a2} = ${a3}°.`
    };
  }
  if (kind === 1) {
    // Inégalité triangulaire (peut-on construire le triangle ?)
    const ok = rnd() < 0.5;
    const a = rint(4, 10, rnd), b = rint(4, 10, rnd);
    const c = ok ? rint(Math.abs(a - b) + 1, a + b - 1, rnd) : a + b + rint(1, 5, rnd);
    const sides = [a, b, c].sort((x, y) => x - y);
    return {
      t: en
        ? `Can a triangle have sides ${a}, ${b}, ${c} cm?`
        : `Un triangle de côtés ${a}, ${b} et ${c} cm existe-t-il ?`,
      a: ok ? (en ? 'Yes' : 'Oui') : (en ? 'No' : 'Non'),
      tag: en ? 'Triangle inequality' : 'Inégalité triangulaire',
      choices: ynChoices(ctx.lang),
      source: '5e-bo2026:angles-tri',
      exp: `Plus grand côté : ${sides[2]}. Somme des deux autres : ${sides[0]} + ${sides[1]} = ${sides[0] + sides[1]}. ${ok ? `Comme ${sides[2]} < ${sides[0] + sides[1]}, le triangle existe.` : `Comme ${sides[2]} ≥ ${sides[0] + sides[1]}, le triangle n'existe pas.`}`
    };
  }
  if (kind === 2) {
    // Symétrie centrale : propriétés
    const qs = [
      {
        fr: "Le symétrique d'un point A par rapport à O vérifie…",
        en: 'The image A′ of A under central symmetry about O satisfies…',
        okFr: 'O est le milieu de [AA′]',
        okEn: 'O is the midpoint of [AA′]',
        dFr: ['A est le milieu de [OA′]', 'OA = 2 × OA′', '(OA) ⊥ (OA′)'],
        dEn: ['A is the midpoint of [OA′]', 'OA = 2 × OA′', '(OA) ⊥ (OA′)'],
        exp: 'Par définition de la symétrie centrale de centre O, O est le milieu de [AA′].'
      },
      {
        fr: 'La symétrie centrale correspond à un demi-tour de…',
        en: 'Central symmetry is a half-turn of…',
        okFr: '180° autour du centre',
        okEn: '180° around the centre',
        dFr: ['90° autour du centre', '360° autour du centre', 'un pliage selon un axe'],
        dEn: ['90° around the centre', '360° around the centre', 'a fold along an axis'],
        exp: 'Une symétrie centrale de centre O est un demi-tour (180°) autour de O.'
      }
    ];
    const q = pick(qs, rnd);
    return {
      t: en ? q.en : q.fr,
      a: en ? q.okEn : q.okFr,
      tag: en ? 'Central symmetry' : 'Symétrie centrale',
      choices: strChoices(en ? [q.okEn, ...q.dEn] : [q.okFr, ...q.dFr], rnd),
      source: '5e-bo2026:sym-centrale',
      exp: q.exp
    };
  }
  if (kind === 3) {
    // Parallélogramme (avec SVG)
    const qs = [
      {
        fr: 'Dans un parallélogramme, les diagonales…',
        en: 'In a parallelogram, the diagonals…',
        okFr: 'se coupent en leur milieu',
        okEn: 'bisect each other',
        dFr: ['sont toujours perpendiculaires', 'ont toujours la même longueur', 'sont parallèles'],
        dEn: ['are always perpendicular', 'are always equal', 'are parallel'],
        exp: 'Les diagonales d’un parallélogramme se coupent toujours en leur milieu (centre de symétrie).'
      },
      {
        fr: "Un parallélogramme qui a un angle droit est un…",
        en: 'A parallelogram with one right angle is a…',
        okFr: 'Rectangle',
        okEn: 'Rectangle',
        dFr: ['Losange', 'Pentagone', 'Triangle'],
        dEn: ['Rhombus', 'Pentagon', 'Triangle'],
        exp: 'Un parallélogramme possédant un angle droit a ses 4 angles droits : c’est un rectangle.'
      },
      {
        fr: 'Un parallélogramme dont les diagonales sont perpendiculaires est un…',
        en: 'A parallelogram with perpendicular diagonals is a…',
        okFr: 'Losange',
        okEn: 'Rhombus',
        dFr: ['Rectangle', 'Pentagone', 'Hexagone'],
        dEn: ['Rectangle', 'Pentagon', 'Hexagon'],
        exp: 'Un parallélogramme dont les diagonales sont perpendiculaires est un losange.'
      }
    ];
    const q = pick(qs, rnd);
    return {
      t: en ? q.en : q.fr,
      a: en ? q.okEn : q.okFr,
      tag: en ? 'Parallelogram' : 'Parallélogramme',
      svg: svgParallelogram(['A', 'B', 'C', 'D'], true),
      choices: strChoices(en ? [q.okEn, ...q.dEn] : [q.okFr, ...q.dFr], rnd),
      source: '5e-bo2026:parallelogramme',
      exp: q.exp
    };
  }
  // Aire du parallélogramme / triangle ou volume d'un prisme droit
  const sub = rint(0, 1, rnd);
  if (sub === 0) {
    const b = rint(4, 15, rnd), h = rint(3, 12, rnd);
    return {
      t: en ? `Parallelogram: base ${b} cm, height ${h} cm. Area (cm²)?` : `Parallélogramme : base ${b} cm, hauteur ${h} cm. Aire (cm²) ?`,
      a: b * h,
      tag: en ? 'Parallelogram area' : 'Aire',
      svg: svgParallelogram(['A', 'B', 'C', 'D'], false),
      source: '5e-bo2026:mes-solides',
      exp: `Aire du parallélogramme = base × hauteur = ${b} × ${h} = ${b * h} cm².`
    };
  }
  const baseA = rint(6, 25, rnd), h = rint(3, 12, rnd);
  return {
    t: en ? `Right prism: base ${baseA} cm², height ${h} cm. Volume (cm³)?` : `Prisme droit : base ${baseA} cm², hauteur ${h} cm. Volume (cm³) ?`,
    a: baseA * h,
    tag: en ? 'Prism volume' : 'Volume prisme',
    source: '5e-bo2026:mes-solides',
    exp: `Volume d’un prisme droit = Aire de la base × hauteur = ${baseA} × ${h} = ${baseA * h} cm³.`
  };
}

export function gAlgo5(_level, ctx) {
  const rnd = ctx.rnd;
  const en = ctx.lang === 'en';
  const x = rint(2, 15, rnd);
  const thr = rint(5, 12, rnd);
  const add = rint(2, 8, rnd);
  const ans = x > thr ? x * 2 : x + add;
  return {
    t: en
      ? `x = ${x}. If x > ${thr} then 2x else x + ${add}. Result?`
      : `x = ${x}. Si x > ${thr} alors 2×x sinon x + ${add}. Résultat ?`,
    a: ans,
    tag: en ? 'Conditionals' : 'Si… alors… sinon',
    source: '5e-bo2026:algo',
    exp: x > thr
      ? `Comme ${x} > ${thr}, on exécute la branche « alors » : 2 × ${x} = ${ans}.`
      : `Comme ${x} ≤ ${thr}, on exécute la branche « sinon » : ${x} + ${add} = ${ans}.`
  };
}
