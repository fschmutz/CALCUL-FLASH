/** 4e chapters (BO n° 31 du 30 juillet 2020 and Repères annuels, BO n° 22 du 29 mai 2019). Every item carries `source` and a step-by-step French `exp`. No DOM. */

import { svgRightTriangleSides } from './geom-svg.js';
import { fr, rint, pick } from './gen-util.js';
import { strChoices, ynChoices, gcd, rintExcept, distinctByValue, sgn, affine, par, sup } from './college-util.js';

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
