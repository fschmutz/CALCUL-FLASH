/** 6e division family: vocabulaire, critères de divisibilité, division euclidienne. No DOM. */

import { rint, pick, shuffle, weighted, pvTier } from './gen-util.js';
import { L } from './copy-6e.js';

/* ---------- division (French 6ème: vocabulaire, critères, division euclidienne) ---------- */

export function strChoices(labels, rnd) {
  return shuffle(labels.map((label) => ({ v: label, label })), rnd);
}

export function ynChoices(C) {
  return [{ v: C.yes, label: C.yes }, { v: C.no, label: C.no }];
}

/** I — Vocabulaire : multiple, diviseur, divisible par (from a = b × c). */
function gDivVocab(tier, ctx) {
  const rnd = ctx.rnd;
  const C = L(ctx.lang);
  const bHi = tier === 1 ? 7 : 9;
  const cHi = tier === 1 ? 9 : 12;
  let b, c;
  do {
    b = rint(2, bHi, rnd);
    c = rint(3, cHi, rnd);
  } while (b === c);
  const a = b * c;
  const W = C.divWords;
  const kind = rint(0, 3, rnd);

  if (kind === 0) {
    return {
      t: C.divMultBlank(a, b, c),
      a: W.multiple,
      tag: C.divVocabTag,
      choices: strChoices([W.multiple, W.diviseur, W.quotient], rnd),
      source: '6e-dec2026:div-vocab'
    };
  }
  if (kind === 1) {
    return {
      t: C.divDivBlank(a, b, c),
      a: W.diviseur,
      tag: C.divVocabTag,
      choices: strChoices([W.diviseur, W.multiple, W.reste], rnd),
      source: '6e-dec2026:div-vocab'
    };
  }
  if (kind === 2) {
    return {
      t: C.divDivisBlank(a, b, c),
      a: W.divisible,
      tag: C.divVocabTag,
      choices: strChoices([W.divisible, W.multiple, W.diviseur], rnd),
      source: '6e-dec2026:div-vocab'
    };
  }
  const truth = rnd() < 0.5;
  const sub = rint(0, 2, rnd);
  let t;
  if (truth) {
    t = sub === 0
      ? C.divStmtMult(a, b, c, a, b)
      : sub === 1
        ? C.divStmtDiv(a, b, c, b, a)
        : C.divStmtDivis(a, b, c, a, c);
  } else {
    t = sub === 0
      ? C.divStmtMult(a, b, c, b, a)
      : sub === 1
        ? C.divStmtDiv(a, b, c, a, b)
        : C.divStmtDivis(a, b, c, c, a);
  }
  return {
    t,
    a: truth ? C.yes : C.no,
    tag: C.divVocabTag,
    choices: ynChoices(C),
    source: '6e-dec2026:div-vocab'
  };
}

function makeDivisible(k, lo, hi, rnd) {
  const qLo = Math.ceil(lo / k);
  const qHi = Math.floor(hi / k);
  return rint(qLo, qHi, rnd) * k;
}

function makeNotDivisible(k, lo, hi, rnd) {
  for (let i = 0; i < 40; i++) {
    let n = rint(lo, hi, rnd);
    // Near-miss traps: for 4, bias toward even numbers not divisible by 4; for 9, multiples of 3 not 9.
    if (k === 4 && rnd() < 0.6) n = n - (n % 2);
    if (k === 9 && rnd() < 0.6) n = n - (n % 3);
    if (n >= lo && n <= hi && n % k !== 0) return n;
  }
  const base = makeDivisible(k, lo, hi - 1, rnd);
  return base + 1;
}

/** II — Critères de divisibilité par 2, 3, 4, 5, 9, 10. */
function gDivCriteria(tier, ctx) {
  const rnd = ctx.rnd;
  const C = L(ctx.lang);
  const pool = tier === 1 ? [2, 5, 10] : [2, 3, 4, 5, 9, 10];
  const lo = tier === 1 ? 24 : tier === 2 ? 120 : 1200;
  const hi = tier === 1 ? 499 : tier === 2 ? 9899 : 59999;
  const kind = rint(0, 2, rnd);

  if (kind === 0) {
    // Yes / No
    const k = pick(pool, rnd);
    const yes = rnd() < 0.5;
    const n = yes ? makeDivisible(k, lo, hi, rnd) : makeNotDivisible(k, lo, hi, rnd);
    return {
      t: C.divCritYN(n, k),
      a: yes ? C.yes : C.no,
      tag: C.divCritTag,
      choices: ynChoices(C),
      source: '6e-dec2026:div-criteria'
    };
  }

  if (kind === 1) {
    // "Which number is divisible by k?" (3 choices at tier 1, 4 at tier 2+)
    const k = pick(pool, rnd);
    const count = tier === 1 ? 3 : 4;
    const good = makeDivisible(k, lo, hi, rnd);
    const used = new Set([good]);
    const nums = [good];
    while (nums.length < count) {
      const bad = makeNotDivisible(k, lo, hi, rnd);
      if (!used.has(bad)) { used.add(bad); nums.push(bad); }
    }
    return {
      t: C.divCritWhich(k),
      a: good,
      tag: C.divCritTag,
      choices: shuffle(nums.map((n) => ({ v: n, label: String(n) })), rnd),
      source: '6e-dec2026:div-criteria'
    };
  }

  // "This number is divisible by…" — strictly ONE choice divides n.
  const allDivs = [2, 3, 4, 5, 9, 10];
  const k = pick(pool, rnd);
  // Candidate distractors that are NOT implied by k (e.g. if k=4, exclude 2; if k=9, exclude 3; if k=10, exclude 2 & 5).
  const allowedDistractors = allDivs.filter((d) => d !== k && k % d !== 0);
  const count = tier === 1 ? 3 : 4;
  let n = 0;
  let chosen = null;
  for (let tries = 0; tries < 80; tries++) {
    const cand = makeDivisible(k, lo, hi, rnd);
    const nonDiv = allowedDistractors.filter((d) => cand % d !== 0);
    if (nonDiv.length >= count - 1) {
      n = cand;
      chosen = [k, ...shuffle(nonDiv.slice(), rnd).slice(0, count - 1)];
      break;
    }
  }
  if (!chosen) {
    // Guaranteed deterministic fallback for every k in {2,3,4,5,9,10}
    const fallbacks = {
      2: [502, [2, 3, 5, 9]],
      3: [321, [3, 2, 5, 9]],
      4: [512, [4, 3, 5, 9]],
      5: [715, [5, 2, 3, 4]],
      9: [189, [9, 2, 4, 5]],
      10: [230, [10, 3, 4, 9]]
    };
    const fb = fallbacks[k];
    n = fb[0];
    chosen = fb[1].slice(0, count);
  }
  return {
    t: C.divCritBy(n),
    a: k,
    tag: C.divCritTag,
    choices: shuffle(chosen.map((d) => ({ v: d, label: String(d) })), rnd),
    source: '6e-dec2026:div-criteria'
  };
}

/** III — Division euclidienne : a = b × q + r, r < b. */
function gDivEuclid(tier, ctx) {
  const rnd = ctx.rnd;
  const C = L(ctx.lang);
  const bLo = tier === 1 ? 3 : tier === 2 ? 4 : 6;
  const bHi = tier === 1 ? 7 : tier === 2 ? 12 : 15;
  const qLo = tier === 1 ? 2 : tier === 2 ? 3 : 5;
  const qHi = tier === 1 ? 9 : tier === 2 ? 15 : 24;

  const b = rint(bLo, bHi, rnd);
  const q = rint(qLo, qHi, rnd);
  const r = rint(1, b - 1, rnd);
  const a = b * q + r;
  const kind = rint(0, 5, rnd);

  if (kind === 0) {
    return {
      t: C.divEuclidQ(a, b),
      a: q,
      tag: C.divEuclidTag,
      source: '6e-dec2026:div-euclid'
    };
  }
  if (kind === 1) {
    return {
      t: C.divEuclidR(a, b),
      a: r,
      tag: C.divEuclidTag,
      source: '6e-dec2026:div-euclid'
    };
  }
  if (kind === 2) {
    // Short word problem (bouquets, boîtes, équipes, paquets)
    const askQ = rnd() < 0.5;
    const tpl = pick(askQ ? C.divWordQ : C.divWordR, rnd);
    return {
      t: tpl(a, b),
      a: askQ ? q : r,
      tag: C.divEuclidTag,
      source: '6e-dec2026:div-euclid'
    };
  }
  if (kind === 3) {
    // Encadrement par multiples consécutifs : b × ? ≤ a < b × (? + 1)
    return {
      t: C.divEncad(a, b),
      a: q,
      tag: C.divEncadTag,
      source: '6e-dec2026:div-euclid'
    };
  }
  if (kind === 4) {
    // Identify dividende / diviseur / quotient / reste — ensure all 4 numbers are pairwise distinct.
    let bb = b, qq = q, rr = r, aa = a;
    for (let i = 0; i < 30; i++) {
      if (bb !== qq && bb !== rr && qq !== rr && aa !== bb && aa !== qq && aa !== rr) break;
      bb = rint(Math.max(4, bLo), bHi, rnd);
      qq = rint(Math.max(3, qLo), qHi, rnd);
      rr = rint(1, bb - 1, rnd);
      aa = bb * qq + rr;
    }
    if (bb === qq || bb === rr || qq === rr) { bb = 9; qq = 11; rr = 5; aa = 104; }
    const W = C.divWords;
    const roles = [
      { key: W.dividende, val: aa },
      { key: W.diviseur, val: bb },
      { key: W.quotient, val: qq },
      { key: W.reste, val: rr }
    ];
    const target = pick(roles, rnd);
    if (rnd() < 0.5) {
      return {
        t: C.divIdRole(aa, bb, qq, rr, target.key),
        a: target.val,
        tag: C.divEuclidTag,
        choices: shuffle(roles.map((x) => ({ v: x.val, label: String(x.val) })), rnd),
        source: '6e-dec2026:div-euclid'
      };
    }
    return {
      t: C.divIdVal(aa, bb, qq, rr, target.val),
      a: target.key,
      tag: C.divEuclidTag,
      choices: strChoices(roles.map((x) => x.key), rnd),
      source: '6e-dec2026:div-euclid'
    };
  }

  // Validity trap: r < b (valid) vs r ≥ b (invalid, e.g. 104 = 9 × 10 + 14)
  const valid = rnd() < 0.5;
  if (valid) {
    return {
      t: C.divValid(a, b, q, r),
      a: C.yes,
      tag: C.divEuclidTag,
      choices: ynChoices(C),
      source: '6e-dec2026:div-euclid'
    };
  }
  const qBad = Math.max(1, q - 1);
  const rBad = a - b * qBad; // guaranteed >= b
  return {
    t: C.divValid(a, b, qBad, rBad),
    a: C.no,
    tag: C.divEuclidTag,
    choices: ynChoices(C),
    source: '6e-dec2026:div-euclid'
  };
}

const DIV_WEIGHTS = {
  1: [[gDivVocab, 30], [gDivCriteria, 35], [gDivEuclid, 35]],
  2: [[gDivVocab, 25], [gDivCriteria, 35], [gDivEuclid, 40]],
  3: [[gDivVocab, 20], [gDivCriteria, 35], [gDivEuclid, 45]]
};

export function gDiv(level, ctx) {
  const tier = pvTier(level, ctx);
  return weighted(DIV_WEIGHTS[tier], ctx.rnd)(tier, ctx);
}
