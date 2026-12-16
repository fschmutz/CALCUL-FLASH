/**
 * Parameterized French collège mathematics generators (6e extension + 5e + 4e + 3e).
 * Follows the official 2026-2027 BO programmes:
 *   - 6e: BO n° 16 du 17 avril 2025 (MENE2504620A)
 *   - 5e: BO n° 10 du 5 mars 2026 (MENE2602912A)
 *   - 4e & 3e: BO n° 31 du 30 juillet 2020 & Repères BO n° 22 du 29 mai 2019
 * Browser + Node (no DOM). Every item carries `source` and step-by-step French `exp`.
 */

import {
  svgAngleKind,
  svgTriangleAngles,
  svgParallelogram,
  svgRightTriangleSides,
  svgThales
} from './geom-svg.js';

function fr(n) {
  const r = Math.round(n * 1e6) / 1e6;
  return (r === 0 ? 0 : r).toString().replace('.', ',');
}

function rint(a, b, rnd) {
  return Math.floor(rnd() * (b - a + 1)) + a;
}

function pick(arr, rnd) {
  return arr[Math.floor(rnd() * arr.length)];
}

function shuffle(arr, rnd) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    const tmp = arr[i]; arr[i] = arr[j]; arr[j] = tmp;
  }
  return arr;
}

function strChoices(labels, rnd) {
  const uniq = [...new Set(labels)];
  return shuffle(uniq.map((label) => ({ v: label, label })), rnd);
}

function ynChoices(lang) {
  const yes = lang === 'en' ? 'Yes' : 'Oui';
  const no = lang === 'en' ? 'No' : 'Non';
  return [{ v: yes, label: yes }, { v: no, label: no }];
}

function gcd(a, b) {
  a = Math.abs(a); b = Math.abs(b);
  while (b) { const t = a % b; a = b; b = t; }
  return a || 1;
}

/** rint(a, b) that never returns a multiple of `avoid`. */
function rintExcept(a, b, avoid, rnd) {
  let n = rint(a, b, rnd);
  while (n % avoid === 0) n = rint(a, b, rnd);
  return n;
}

/** Value of a '3/4' or '7' label. */
function fracValue(s) {
  const [n, d = '1'] = String(s).split('/');
  return Number(n) / Number(d);
}

/** Distractors whose value differs from the answer and from each other (12/28 is 3/7). */
function distinctByValue(ok, labels) {
  const seen = [fracValue(ok)];
  return labels.filter((x) => {
    const v = fracValue(x);
    if (seen.some((s) => Math.abs(s - v) < 1e-12)) return false;
    seen.push(v);
    return true;
  });
}

function sgn(n) {
  return n < 0 ? '−' + Math.abs(n) : String(n);
}

/** cx + d in standard notation: "x" for 1x, "− 7" for + −7, no "+ 0". */
function affine(c, d) {
  const lin = c === 1 ? 'x' : c === -1 ? '−x' : `${sgn(c)}x`;
  if (d === 0) return lin;
  return d > 0 ? `${lin} + ${d}` : `${lin} − ${Math.abs(d)}`;
}

function par(n) {
  return n < 0 ? `(−${Math.abs(n)})` : String(n);
}

function sup(n) {
  const map = { '-': '⁻', '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹' };
  return String(n).split('').map((c) => map[c] || c).join('');
}

/* ============================================================================
 * 6e EXTENSION — Proportionnalité, Probabilités, Angles/Symétrie, Pensée info
 * ============================================================================ */

export function gProp6(_level, ctx) {
  const rnd = ctx.rnd;
  const en = ctx.lang === 'en';
  const branch = rint(0, 3, rnd);

  if (branch === 0) {
    // Proportionnalité : retour à l'unité ou linéarité multiplicative
    const unitPrice = pick([2, 3, 4, 5, 6, 7, 8, 9, 1.5, 2.5], rnd);
    const q1 = rint(2, 6, rnd);
    const q2 = q1 + rint(2, 7, rnd);
    const p1 = Math.round(unitPrice * q1 * 100) / 100;
    const p2 = Math.round(unitPrice * q2 * 100) / 100;
    const items = en ? ['notebooks', 'pens', 'apples', 'tickets'] : ['cahiers', 'stylos', 'pommes', 'billets'];
    const obj = pick(items, rnd);
    return {
      t: en
        ? `${q1} ${obj} cost ${fr(p1)} €. Cost of ${q2} ${obj} (€)?`
        : `${q1} ${obj} coûtent ${fr(p1)} €. Prix de ${q2} ${obj} (€) ?`,
      a: p2,
      tag: en ? 'Proportionality' : 'Proportionnalité',
      source: '6e-bo2025:prop',
      exp: `Retour à l'unité : 1 unité coûte ${fr(p1)} ÷ ${q1} = ${fr(unitPrice)} €, donc ${q2} coûtent ${q2} × ${fr(unitPrice)} = ${fr(p2)} €.`
    };
  }

  if (branch === 1) {
    // Probabilités simples en 6e (équiprobabilité, fraction irréductible ou décimal simple)
    const scenarios = [
      { tot: 6, fav: 3, descFr: 'un nombre pair sur un dé à 6 faces', descEn: 'an even number on a 6-sided die', f: '1/2', d: '0,5' },
      { tot: 6, fav: 2, descFr: 'un multiple de 3 sur un dé à 6 faces', descEn: 'a multiple of 3 on a 6-sided die', f: '1/3', d: '1/3' },
      { tot: 6, fav: 1, descFr: 'le 6 sur un dé à 6 faces', descEn: 'rolling a 6 on a 6-sided die', f: '1/6', d: '1/6' },
      { tot: 10, fav: 3, descFr: '3 billes rouges parmi 10 billes', descEn: '3 red marbles out of 10', f: '3/10', d: '0,3' },
      { tot: 10, fav: 7, descFr: '7 billes bleues parmi 10 billes', descEn: '7 blue marbles out of 10', f: '7/10', d: '0,7' },
      { tot: 8, fav: 2, descFr: '2 jetons verts parmi 8 jetons', descEn: '2 green tokens out of 8', f: '1/4', d: '0,25' },
      { tot: 4, fav: 3, descFr: '3 cartes gagnantes sur 4', descEn: '3 winning cards out of 4', f: '3/4', d: '0,75' },
      { tot: 5, fav: 2, descFr: '2 boules noires parmi 5 boules', descEn: '2 black balls out of 5', f: '2/5', d: '0,4' }
    ];
    const sc = pick(scenarios, rnd);
    const allFracs = ['1/2', '1/3', '1/4', '3/4', '1/6', '2/5', '3/10', '7/10'];
    const distractors = shuffle(allFracs.filter((x) => x !== sc.f), rnd).slice(0, 3);
    return {
      t: en ? `Probability of ${sc.descEn}?` : `Probabilité : ${sc.descFr} ?`,
      a: sc.f,
      tag: en ? 'Probability' : 'Probabilités',
      choices: strChoices([sc.f, ...distractors], rnd),
      source: '6e-bo2025:proba',
      exp: `Il y a ${sc.fav} issue(s) favorable(s) sur ${sc.tot} issues équiprobables, soit ${sc.fav}/${sc.tot} = ${sc.f}.`
    };
  }

  if (branch === 2) {
    // Angles (aigu, droit, obtus, plat) avec SVG ou symétrie axiale
    if (rnd() < 0.65) {
      const kind = pick(['aigu', 'droit', 'obtus', 'plat'], rnd);
      const mapFr = { aigu: 'Angle aigu', droit: 'Angle droit', obtus: 'Angle obtus', plat: 'Angle plat' };
      const mapEn = { aigu: 'Acute angle', droit: 'Right angle', obtus: 'Obtuse angle', plat: 'Straight angle' };
      const M = en ? mapEn : mapFr;
      const expMap = {
        aigu: 'Un angle aigu est compris entre 0° et 90°.',
        droit: 'Un angle droit mesure exactement 90° (codé par un petit carré).',
        obtus: 'Un angle obtus est compris entre 90° et 180°.',
        plat: 'Un angle plat mesure exactement 180° (les deux côtés sont alignés).'
      };
      return {
        t: en ? 'What type of angle is this?' : 'Quelle est la nature de cet angle ?',
        a: M[kind],
        tag: en ? 'Angles' : 'Angles',
        svg: svgAngleKind(kind),
        choices: strChoices([M.aigu, M.droit, M.obtus, M.plat], rnd),
        source: '6e-bo2025:angles-sym',
        exp: expMap[kind]
      };
    }
    // Symétrie axiale / médiatrice
    const symQs = [
      {
        fr: 'La médiatrice du segment [AB] est la droite…',
        en: 'The perpendicular bisector of [AB] is…',
        okFr: 'perpendiculaire à [AB] en son milieu',
        okEn: 'perpendicular to [AB] at its midpoint',
        dFr: ['parallèle à [AB]', 'qui passe par A et B', 'qui relie A au milieu'],
        dEn: ['parallel to [AB]', 'passing through A and B', 'connecting A to the midpoint'],
        exp: 'Par définition, la médiatrice de [AB] coupe [AB] perpendiculairement en son milieu.'
      },
      {
        fr: 'Si M est sur la médiatrice de [AB], alors…',
        en: 'If M lies on the perp. bisector of [AB], then…',
        okFr: 'MA = MB',
        okEn: 'MA = MB',
        dFr: ['MA = AB', 'MA = 2 × MB', 'M est le milieu de [AB]'],
        dEn: ['MA = AB', 'MA = 2 × MB', 'M is the midpoint of [AB]'],
        exp: 'Tout point de la médiatrice de [AB] est équidistant de A et de B : MA = MB.'
      },
      {
        fr: 'La symétrie axiale conserve toujours…',
        en: 'Axial symmetry always preserves…',
        okFr: 'les longueurs et les angles',
        okEn: 'lengths and angles',
        dFr: ['seulement les longueurs', 'seulement les angles', 'rien du tout'],
        dEn: ['only lengths', 'only angles', 'nothing'],
        exp: 'La symétrie axiale conserve les longueurs, l’alignement, les angles et les aires.'
      }
    ];
    const sq = pick(symQs, rnd);
    return {
      t: en ? sq.en : sq.fr,
      a: en ? sq.okEn : sq.okFr,
      tag: en ? 'Symmetry & Bisector' : 'Symétrie & Médiatrice',
      choices: strChoices(en ? [sq.okEn, ...sq.dEn] : [sq.okFr, ...sq.dFr], rnd),
      source: '6e-bo2025:angles-sym',
      exp: sq.exp
    };
  }

  // Pensée informatique 6e (séquence / boucle simple)
  const start = rint(2, 12, rnd);
  const step = rint(2, 6, rnd);
  const reps = rint(3, 6, rnd);
  const ans = start + step * reps;
  return {
    t: en
      ? `x ← ${start}. Repeat ${reps} times: x ← x + ${step}. Final x?`
      : `x ← ${start}. Répéter ${reps} fois : x ← x + ${step}. Valeur de x ?`,
    a: ans,
    tag: en ? 'Algorithm' : 'Algorithme',
    source: '6e-bo2025:algo',
    exp: `On part de ${start} et on ajoute ${step} exactement ${reps} fois : ${start} + ${reps} × ${step} = ${start} + ${reps * step} = ${ans}.`
  };
}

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

/* ============================================================================
 * 4e — Cycle 4 (BO n° 31 du 30 juillet 2020 & Repères BO n° 22 du 29 mai 2019)
 * ============================================================================ */

export function gRel4(_level, ctx) {
  const rnd = ctx.rnd;
  const en = ctx.lang === 'en';
  const kind = rint(0, 3, rnd);

  if (kind === 0) {
    // Multiplication / division de relatifs
    const a = (rnd() < 0.5 ? -1 : 1) * rint(2, 12, rnd);
    const b = (rnd() < 0.5 ? -1 : 1) * rint(2, 11, rnd);
    if (rnd() < 0.6) {
      return {
        t: `${par(a)} × ${par(b)}`,
        a: a * b,
        tag: en ? 'Signed product' : 'Produit de relatifs',
        source: '4e-bo2020:relatifs',
        exp: `Règle des signes : ${a * b >= 0 ? 'même signe → produit positif' : 'signes contraires → produit négatif'}. ${par(a)} × ${par(b)} = ${sgn(a * b)}.`
      };
    }
    const p = a * b;
    return {
      t: `${par(p)} ÷ ${par(a)}`,
      a: b,
      tag: en ? 'Signed quotient' : 'Quotient de relatifs',
      source: '4e-bo2020:relatifs',
      exp: `${par(p)} ÷ ${par(a)} = ${sgn(b)} car ${par(a)} × ${par(b)} = ${sgn(p)}.`
    };
  }
  if (kind === 1) {
    // Multiplication ou division de fractions
    // n/d ≠ 1 (no 4/4 operand): with n2 = d2, × and ÷ give the same value and two choices were right.
    const d1 = pick([2, 3, 4, 5, 7], rnd), n1 = rintExcept(1, 5, d1, rnd);
    const d2 = pick([2, 3, 4, 5, 7], rnd), n2 = rintExcept(1, 5, d2, rnd);
    const isDiv = rnd() < 0.45;
    const rn = isDiv ? n1 * d2 : n1 * n2;
    const rd = isDiv ? d1 * n2 : d1 * d2;
    const g = gcd(rn, rd);
    const ok = rd / g === 1 ? String(rn / g) : `${rn / g}/${rd / g}`;
    const dist = [
      `${n1 + n2}/${d1 + d2}`,
      `${(rn + 1)}/${rd}`,
      `${isDiv ? n1 * n2 : n1 * d2}/${isDiv ? d1 * d2 : d1 * n2}`
    ];
    for (let extra = 2; dist.length < 6; extra++) dist.push(`${rn + extra}/${rd + 1}`);
    const distinct = distinctByValue(ok, dist).slice(0, 3);
    return {
      t: `${n1}/${d1} ${isDiv ? '÷' : '×'} ${n2}/${d2} = ?`,
      a: ok,
      tag: en ? 'Fraction ops' : 'Opérations fractions',
      choices: strChoices([ok, ...distinct], rnd),
      source: '4e-bo2020:fractions',
      exp: isDiv
        ? `Diviser par ${n2}/${d2} revient à multiplier par son inverse ${d2}/${n2} : (${n1}×${d2})/(${d1}×${n2}) = ${rn}/${rd} = ${ok}.`
        : `On multiplie numérateurs entre eux et dénominateurs entre eux : (${n1}×${n2})/(${d1}×${d2}) = ${rn}/${rd} = ${ok}.`
    };
  }
  if (kind === 2) {
    // Puissances de 10 et écriture scientifique
    if (rnd() < 0.5) {
      const m = rint(-4, 6, rnd), n = rint(-4, 6, rnd);
      const sum = m + n;
      const ok = `10${sup(sum)}`;
      const dist = [`10${sup(m * n)}`, `10${sup(sum + 1)}`, `10${sup(m - n)}`].filter((x) => x !== ok);
      while (dist.length < 3) dist.push(`10${sup(sum - dist.length - 1)}`);
      return {
        t: `10${sup(m)} × 10${sup(n)} = ?`,
        a: ok,
        tag: en ? 'Powers of 10' : 'Puissances de 10',
        choices: strChoices([ok, ...dist.slice(0, 3)], rnd),
        source: '4e-bo2020:puissances',
        exp: `10ᵃ × 10ᵇ = 10ᵃ⁺ᵇ, donc 10${sup(m)} × 10${sup(n)} = 10${sup(sum)}.`
      };
    }
    const mant = pick([1.5, 2.4, 3.8, 4.5, 6.2, 7.5, 8.9], rnd);
    const e = pick([3, 4, 5, -2, -3], rnd);
    const valStr = e > 0 ? String(Math.round(mant * Math.pow(10, e))) : fr(mant * Math.pow(10, e));
    const ok = `${fr(mant)} × 10${sup(e)}`;
    const dist = [
      `${fr(mant)} × 10${sup(e + 1)}`,
      `${fr(mant * 10)} × 10${sup(e - 1)}`,
      `${fr(mant)} × 10${sup(-e)}`
    ].filter((x) => x !== ok);
    return {
      t: en ? `Scientific notation of ${valStr}:` : `Écriture scientifique de ${valStr} :`,
      a: ok,
      tag: en ? 'Scientific notation' : 'Écriture scientifique',
      choices: strChoices([ok, ...dist.slice(0, 3)], rnd),
      source: '4e-bo2020:puissances',
      exp: `On écrit un nombre entre 1 et 10 multiplié par une puissance de 10 : ${valStr} = ${ok}.`
    };
  }
  // Puissances d'un entier (pad)
  const base = pick([2, 3, 4, 5, 10, -2, -3], rnd);
  const exp = base === 10 ? rint(2, 4, rnd) : Math.abs(base) === 2 ? rint(2, 6, rnd) : rint(2, 3, rnd);
  const ans = Math.pow(base, exp);
  return {
    t: `${par(base)}${sup(exp)}`,
    a: ans,
    tag: en ? 'Powers' : 'Puissances',
    source: '4e-bo2020:puissances',
    exp: `${par(base)}${sup(exp)} = ${Array(exp).fill(par(base)).join(' × ')} = ${sgn(ans)}.`
  };
}

export function gLit4(_level, ctx) {
  const rnd = ctx.rnd;
  const en = ctx.lang === 'en';
  const kind = rint(0, 3, rnd);

  if (kind === 0) {
    // Équation ax + b = c (solution entière)
    const a = rint(2, 9, rnd);
    const x = rint(-8, 12, rnd);
    const b = rint(-12, 15, rnd) || 3;
    const c = a * x + b;
    const bStr = b > 0 ? `+ ${b}` : `− ${Math.abs(b)}`;
    return {
      t: en ? `Solve ${a}x ${bStr} = ${sgn(c)}. x = ?` : `Résoudre ${a}x ${bStr} = ${sgn(c)}. x = ?`,
      a: x,
      tag: en ? 'Linear equation' : 'Équation du 1er degré',
      source: '4e-bo2020:equations',
      exp: `${a}x = ${sgn(c)} ${b > 0 ? '− ' + b : '+ ' + Math.abs(b)} = ${sgn(c - b)}, donc x = ${sgn(c - b)} ÷ ${a} = ${sgn(x)}.`
    };
  }
  if (kind === 1) {
    // Équation ax + b = cx + d (solution entière)
    const c = rint(1, 5, rnd);
    const a = c + rint(2, 5, rnd);
    const x = rint(-6, 9, rnd);
    const b = rint(1, 12, rnd);
    const d = (a - c) * x + b;
    return {
      t: en ? `Solve ${a}x + ${b} = ${affine(c, d)}. x = ?` : `Résoudre ${a}x + ${b} = ${affine(c, d)}. x = ?`,
      a: x,
      tag: en ? 'Equation' : 'Équation du 1er degré',
      source: '4e-bo2020:equations',
      exp: `On regroupe les x : (${a} − ${c})x = ${sgn(d)} − ${b}, soit ${affine(a - c, 0)} = ${sgn(d - b)}, donc x = ${sgn(x)}.`
    };
  }
  if (kind === 2) {
    // Double distributivité (x + a)(x + b)
    const a = rint(1, 6, rnd), b = rint(1, 6, rnd);
    const ok = `x² + ${a + b}x + ${a * b}`;
    const dist = [
      `x² + ${a * b}x + ${a + b}`,
      `x² + ${a * b}`,
      `2x + ${a + b}`
    ];
    return {
      t: en ? `Expand (x + ${a})(x + ${b}):` : `Développer (x + ${a})(x + ${b}) :`,
      a: ok,
      tag: en ? 'Double expansion' : 'Double distributivité',
      choices: strChoices([ok, ...dist], rnd),
      source: '4e-bo2020:litteral',
      exp: `(x + ${a})(x + ${b}) = x² + ${b}x + ${a}x + ${a * b} = ${ok}.`
    };
  }
  // Factorisation par facteur commun
  const k = rint(2, 7, rnd), a = rint(2, 6, rnd);
  const ok = `${k}(x + ${a})`;
  const dist = [`${k}(x + ${k * a})`, `${k * a}(x + 1)`, `${k + a}x`];
  return {
    t: en ? `Factor ${k}x + ${k * a}:` : `Factoriser ${k}x + ${k * a} :`,
    a: ok,
    tag: en ? 'Factoring' : 'Factorisation',
    choices: strChoices([ok, ...dist], rnd),
    source: '4e-bo2020:litteral',
    exp: `Facteur commun ${k} : ${k}x + ${k * a} = ${k} × x + ${k} × ${a} = ${ok}.`
  };
}

export function gOgd4(_level, ctx) {
  const rnd = ctx.rnd;
  const en = ctx.lang === 'en';
  const kind = rint(0, 3, rnd);

  if (kind === 0) {
    // Vitesse moyenne v = d / t
    const v = pick([30, 40, 50, 60, 75, 80, 90, 100, 120], rnd);
    const t = pick([0.5, 1.5, 2, 2.5, 3, 4], rnd);
    const d = v * t; // t is a multiple of 0,5 h, so d is exact (37,5 km for 75 km/h × 0,5 h)
    if (rnd() < 0.5) {
      return {
        t: en ? `${fr(d)} km in ${fr(t)} h. Average speed (km/h)?` : `${fr(d)} km en ${fr(t)} h. Vitesse moyenne (km/h) ?`,
        a: v,
        tag: en ? 'Speed' : 'Vitesse moyenne',
        source: '4e-bo2020:prop-vitesse',
        exp: `v = d ÷ t = ${fr(d)} ÷ ${fr(t)} = ${v} km/h.`
      };
    }
    return {
      t: en ? `Speed ${v} km/h for ${fr(t)} h. Distance (km)?` : `Vitesse ${v} km/h pendant ${fr(t)} h. Distance (km) ?`,
      a: d,
      tag: en ? 'Distance' : 'Vitesse moyenne',
      source: '4e-bo2020:prop-vitesse',
      exp: `d = v × t = ${v} × ${fr(t)} = ${fr(d)} km.`
    };
  }
  if (kind === 1) {
    // Conversion m/s <-> km/h (×3,6 / ÷3,6)
    const ms = pick([5, 10, 15, 20, 25, 30], rnd);
    const kmh = Math.round(ms * 3.6);
    if (rnd() < 0.5) {
      return {
        t: `${ms} m/s = ? km/h`,
        a: kmh,
        tag: en ? 'Speed conversion' : 'Conversion vitesse',
        source: '4e-bo2020:prop-vitesse',
        exp: `1 m/s = 3,6 km/h, donc ${ms} × 3,6 = ${kmh} km/h.`
      };
    }
    return {
      t: `${kmh} km/h = ? m/s`,
      a: ms,
      tag: en ? 'Speed conversion' : 'Conversion vitesse',
      source: '4e-bo2020:prop-vitesse',
      exp: `Pour passer de km/h en m/s, on divise par 3,6 : ${kmh} ÷ 3,6 = ${ms} m/s.`
    };
  }
  if (kind === 2) {
    // Médiane d'une série de 5 valeurs non triées
    const vals = [];
    while (vals.length < 5) {
      const v = rint(4, 20, rnd);
      if (!vals.includes(v)) vals.push(v);
    }
    const sorted = vals.slice().sort((a, b) => a - b);
    const med = sorted[2];
    return {
      t: en ? `Median of: ${vals.join(', ')}?` : `Médiane de : ${vals.join(' ; ')} ?`,
      a: med,
      tag: en ? 'Median' : 'Médiane',
      source: '4e-bo2020:stats',
      exp: `On range dans l'ordre croissant : ${sorted.join(' < ')}. La valeur centrale (3e sur 5) est ${med}.`
    };
  }
  // Probabilité événements incompatibles P(A ou B) = P(A) + P(B)
  const p1 = rint(1, 5, rnd) / 10;
  const p2 = rint(1, Math.min(4, Math.round((0.9 - p1) * 10)), rnd) / 10;
  const sum = Math.round((p1 + p2) * 10) / 10;
  return {
    t: en
      ? `Disjoint A, B: P(A)=${fr(p1)}, P(B)=${fr(p2)}. P(A or B)?`
      : `A et B incompatibles : P(A)=${fr(p1)}, P(B)=${fr(p2)}. P(A ou B) ?`,
    a: sum,
    tag: en ? 'Probability' : 'Probabilités',
    source: '4e-bo2020:proba',
    exp: `A et B sont incompatibles, donc P(A ou B) = P(A) + P(B) = ${fr(p1)} + ${fr(p2)} = ${fr(sum)}.`
  };
}

const PYTH_TRIPLES = [
  [3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17], [12, 16, 20], [7, 24, 25], [15, 20, 25]
];

export function gPyth4(_level, ctx) {
  const rnd = ctx.rnd;
  const en = ctx.lang === 'en';
  const kind = rint(0, 3, rnd);

  if (kind === 0) {
    // Calculer l'hypoténuse (pad + SVG)
    const [a, b, c] = pick(PYTH_TRIPLES, rnd);
    return {
      t: en ? `Right triangle at A: AB = ${a}, AC = ${b}. BC = ?` : `Triangle rectangle en A : AB = ${a}, AC = ${b}. BC = ?`,
      a: c,
      tag: en ? 'Pythagoras' : 'Théorème de Pythagore',
      svg: svgRightTriangleSides(String(a), String(b), '?', ['A', 'B', 'C']),
      source: '4e-bo2020:pythagore',
      exp: `Pythagore : BC² = AB² + AC² = ${a}² + ${b}² = ${a * a} + ${b * b} = ${c * c}, donc BC = √${c * c} = ${c}.`
    };
  }
  if (kind === 1) {
    // Calculer un côté de l'angle droit (pad + SVG)
    const [a, b, c] = pick(PYTH_TRIPLES, rnd);
    return {
      t: en ? `Right triangle at A: AB = ${a}, BC = ${c}. AC = ?` : `Triangle rectangle en A : AB = ${a}, BC = ${c}. AC = ?`,
      a: b,
      tag: en ? 'Pythagoras' : 'Théorème de Pythagore',
      svg: svgRightTriangleSides(String(a), '?', String(c), ['A', 'B', 'C']),
      source: '4e-bo2020:pythagore',
      exp: `Pythagore : AC² = BC² − AB² = ${c}² − ${a}² = ${c * c} − ${a * a} = ${b * b}, donc AC = √${b * b} = ${b}.`
    };
  }
  if (kind === 2) {
    // Réciproque / contraposée de Pythagore (Oui / Non)
    const isRight = rnd() < 0.5;
    const [a, b, c0] = pick(PYTH_TRIPLES.slice(0, 6), rnd);
    const c = isRight ? c0 : c0 + pick([-1, 1], rnd);
    return {
      t: en
        ? `Triangle sides ${a}, ${b}, ${c}: is it a right triangle?`
        : `Côtés ${a}, ${b} et ${c} cm : le triangle est-il rectangle ?`,
      a: isRight ? (en ? 'Yes' : 'Oui') : (en ? 'No' : 'Non'),
      tag: en ? 'Converse of Pythagoras' : 'Réciproque de Pythagore',
      choices: ynChoices(ctx.lang),
      source: '4e-bo2020:pythagore',
      exp: `${c}² = ${c * c} et ${a}² + ${b}² = ${a * a + b * b}. ${isRight ? `Ils sont égaux : d'après la réciproque de Pythagore, il est rectangle.` : `Ils sont différents : d'après la contraposée, il n'est pas rectangle.`}`
    };
  }
  // Cosinus d'un angle aigu dans un triangle rectangle (SVG + choix)
  const [a, b, c] = pick([[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17]], rnd);
  const ok = `${b}/${c}`;
  const dist = [`${a}/${c}`, `${a}/${b}`, `${c}/${b}`];
  return {
    t: en ? `Right at A: AB=${a}, AC=${b}, BC=${c}. cos(C) = ?` : `Rectangle en A : AB=${a}, AC=${b}, BC=${c}. cos(C) = ?`,
    a: ok,
    tag: en ? 'Cosine' : 'Cosinus',
    svg: svgRightTriangleSides(String(a), String(b), String(c), ['A', 'B', 'C'], 2),
    choices: strChoices([ok, ...dist], rnd),
    source: '4e-bo2020:cosinus',
    exp: `cos(C) = côté adjacent / hypoténuse = AC / BC = ${b}/${c}.`
  };
}

export function gGeom4(_level, ctx) {
  const rnd = ctx.rnd;
  const en = ctx.lang === 'en';
  const kind = rint(0, 2, rnd);

  if (kind === 0) {
    // Volume d'une pyramide : V = B × h / 3
    const b = pick([6, 9, 12, 15, 18, 21, 24, 30], rnd);
    const h = rint(3, 12, rnd);
    const vol = (b * h) / 3;
    return {
      t: en ? `Pyramid: base ${b} cm², height ${h} cm. Volume (cm³)?` : `Pyramide : base ${b} cm², hauteur ${h} cm. Volume (cm³) ?`,
      a: vol,
      tag: en ? 'Pyramid volume' : 'Volume pyramide',
      source: '4e-bo2020:solides',
      exp: `Volume d'une pyramide = (Aire de la base × hauteur) ÷ 3 = (${b} × ${h}) ÷ 3 = ${vol} cm³.`
    };
  }
  if (kind === 1) {
    // Transformations : translation / rotation
    const qs = [
      {
        fr: 'Quelle transformation fait glisser une figure sans la tourner ?',
        en: 'Which transformation slides a figure without turning it?',
        okFr: 'La translation',
        okEn: 'Translation',
        dFr: ['La rotation', 'La symétrie axiale', "L'homothétie"],
        dEn: ['Rotation', 'Axial symmetry', 'Homothety'],
        exp: 'Une translation fait glisser tous les points selon une même direction, un même sens et une même longueur.'
      },
      {
        fr: 'Une rotation est définie par un centre, un angle et…',
        en: 'A rotation is defined by a centre, an angle, and…',
        okFr: 'un sens (horaire ou antihoraire)',
        okEn: 'a direction (clockwise or counter-clockwise)',
        dFr: ['un axe de pliage', 'un rapport de réduction', 'une hauteur'],
        dEn: ['a mirror line', 'a scale factor', 'a height'],
        exp: 'Une rotation nécessite un centre, un angle et un sens de rotation.'
      }
    ];
    const q = pick(qs, rnd);
    return {
      t: en ? q.en : q.fr,
      a: en ? q.okEn : q.okFr,
      tag: en ? 'Transformations' : 'Transformations',
      choices: strChoices(en ? [q.okEn, ...q.dEn] : [q.okFr, ...q.dFr], rnd),
      source: '4e-bo2020:transformations',
      exp: q.exp
    };
  }
  // Agrandissement / réduction : effet sur les longueurs
  const len = rint(3, 15, rnd);
  const k = pick([0.5, 1.5, 2, 2.5, 3, 4], rnd);
  const res = Math.round(len * k * 100) / 100;
  return {
    t: en ? `Segment ${len} cm scaled by k = ${fr(k)}. New length (cm)?` : `Segment de ${len} cm, rapport k = ${fr(k)}. Nouvelle longueur ?`,
    a: res,
    tag: en ? 'Scaling' : 'Agrandissement-réduction',
    source: '4e-bo2020:transformations',
    exp: `Les longueurs sont multipliées par le rapport k : ${len} × ${fr(k)} = ${fr(res)} cm.`
  };
}

export function gAlgo4(_level, ctx) {
  const rnd = ctx.rnd;
  const en = ctx.lang === 'en';
  const kind = rint(0, 3, rnd);

  if (kind === 0) {
    // Accumulator loop: s ← s0; for i = 1..n: s ← s + i
    const s0 = pick([0, 2, 5, 10], rnd);
    const n = rint(3, 8, rnd);
    const sum = (n * (n + 1)) / 2;
    const ans = s0 + sum;
    return {
      t: en
        ? `s ← ${s0}. For i from 1 to ${n}: s ← s + i. Final s?`
        : `s ← ${s0}. Pour i de 1 à ${n} : s ← s + i. Valeur de s ?`,
      a: ans,
      tag: en ? 'Accumulator loop' : 'Boucle & accumulateur',
      source: '4e-bo2020:algo',
      exp: `On part de ${s0} et on ajoute ${Array.from({ length: n }, (_, i) => i + 1).join(' + ')} = ${sum}, d'où s = ${ans}.`
    };
  }
  if (kind === 1) {
    // Multiplicative repeat loop: p ← p0; repeat n times: p ← p × m
    const p0 = rint(1, 5, rnd);
    const m = pick([2, 3], rnd);
    const n = m === 2 ? rint(2, 5, rnd) : rint(2, 3, rnd);
    const ans = p0 * Math.pow(m, n);
    return {
      t: en
        ? `p ← ${p0}. Repeat ${n} times: p ← p × ${m}. Final p?`
        : `p ← ${p0}. Répéter ${n} fois : p ← p × ${m}. Valeur de p ?`,
      a: ans,
      tag: en ? 'Repeat loop' : 'Boucle répétée',
      source: '4e-bo2020:algo',
      exp: `On multiplie ${p0} par ${m} exactement ${n} fois : ${p0} × ${m}${sup(n)} = ${ans}.`
    };
  }
  if (kind === 2) {
    // Conditional with two-step update: x ← x0; if x >= k then x ← 2x - a else x ← 3x + b
    const x0 = rint(2, 14, rnd);
    const k = rint(5, 11, rnd);
    const a = rint(1, 6, rnd);
    const b = rint(1, 6, rnd);
    const cond = x0 >= k;
    const ans = cond ? 2 * x0 - a : 3 * x0 + b;
    return {
      t: en
        ? `x ← ${x0}. If x ≥ ${k} then x ← 2x − ${a} else x ← 3x + ${b}. Final x?`
        : `x ← ${x0}. Si x ≥ ${k} alors x ← 2x − ${a} sinon x ← 3x + ${b}. Valeur de x ?`,
      a: ans,
      tag: en ? 'Conditional' : 'Instruction conditionnelle',
      source: '4e-bo2020:algo',
      exp: cond
        ? `Comme ${x0} ≥ ${k}, on applique 2 × ${x0} − ${a} = ${ans}.`
        : `Comme ${x0} < ${k}, on applique 3 × ${x0} + ${b} = ${ans}.`
    };
  }
  // Scratch-style polygon perimeter / total rotation
  const sides = pick([3, 4, 5, 6, 8], rnd);
  const step = rint(10, 45, rnd);
  const ans = sides * step;
  return {
    t: en
      ? `Scratch: Repeat ${sides} times [move ${step} steps, turn ${360 / sides}°]. Total distance moved?`
      : `Scratch : Répéter ${sides} fois [avancer de ${step}, tourner de ${360 / sides}°]. Distance totale ?`,
    a: ans,
    tag: en ? 'Scratch loop' : 'Boucle Scratch',
    source: '4e-bo2020:algo',
    exp: `Le lutin avance ${sides} fois de ${step} pas : ${sides} × ${step} = ${ans}.`
  };
}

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

export const COLLEGE_FAMILY_FNS = {
  prop6: gProp6,
  rel5: gRel5,
  frac5: gFrac5,
  lit5: gLit5,
  ogd5: gOgd5,
  geom5: gGeom5,
  algo5: gAlgo5,
  rel4: gRel4,
  lit4: gLit4,
  ogd4: gOgd4,
  pyth4: gPyth4,
  geom4: gGeom4,
  algo4: gAlgo4,
  arith3: gArith3,
  lit3: gLit3,
  fonc3: gFonc3,
  thal3: gThal3,
  geom3: gGeom3,
  algo3: gAlgo3
};
