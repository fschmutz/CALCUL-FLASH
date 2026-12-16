import { test } from 'node:test';
import assert from 'node:assert/strict';
import { generateQuestion, fr, GRADE_MODES, GRADES } from '../js/generate.js';

function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a = (a + 0x6D2B79F5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function num(s) {
  return parseFloat(String(s).replace('−', '-').replace(',', '.'));
}

const COLLEGE_MODES = [
  ['6e', 'prop6'],
  ...GRADE_MODES['5e'].map((m) => ['5e', m]),
  ...GRADE_MODES['4e'].map((m) => ['4e', m]),
  ...GRADE_MODES['3e'].map((m) => ['3e', m])
];

test('every collège chapter (6e ext + 5e + 4e + 3e) has explanations, valid choices/pad, and CSP-safe SVGs', () => {
  for (const [grade, mode] of COLLEGE_MODES) {
    for (const lang of ['fr', 'en']) {
      const random = mulberry32(grade.charCodeAt(0) * 131 + mode.charCodeAt(0) * 31 + lang.length);
      const uniquePrompts = new Set();
      for (let i = 0; i < 200; i++) {
        const q = generateQuestion(3, { mode, grade, age: 13, diff: 'moyen', lang, random });
        assert.equal(q.grade, grade);
        assert.ok(q.t && q.t.length > 0 && q.t.length <= 85, `prompt too long (${q.t.length}): ${q.t}`);
        assert.ok(typeof q.exp === 'string' && q.exp.length > 10, `missing French explanation on ${mode}: ${q.t}`);
        uniquePrompts.add(q.t);

        if (q.choices) {
          assert.ok(q.choices.length >= 2, `too few choices: ${q.t}`);
          const labels = q.choices.map((c) => c.label);
          const vals = q.choices.map((c) => c.v);
          assert.equal(new Set(labels).size, labels.length, `duplicate labels on ${q.t}`);
          assert.equal(new Set(vals).size, vals.length, `duplicate values on ${q.t}`);
          const hits = q.choices.filter((c) => (typeof q.a === 'number' && typeof c.v === 'number' ? Math.abs(c.v - q.a) < 1e-6 : c.v === q.a));
          assert.equal(hits.length, 1, `expected 1 matching choice on ${q.t}`);
        } else {
          assert.ok(Number.isFinite(q.a), `non-finite pad answer on ${q.t}`);
          const typed = fr(q.a).replace('-', '');
          assert.ok(/^[\d,]+$/.test(typed), `not typable: ${typed} (${q.t})`);
          assert.ok(typed.length <= 6, `pad overflow (${typed}) on ${mode}: ${q.t}`);
        }

        if (q.svg) {
          assert.ok(q.svg.startsWith('<svg ') && q.svg.endsWith('</svg>'), `malformed SVG on ${q.t}`);
          assert.ok(q.svg.includes('viewBox='), `missing viewBox on ${q.t}`);
          assert.ok(!/style\s*=/.test(q.svg), `inline style violates CSP on ${q.t}`);
        }
      }
      if (lang === 'fr') {
        // Every chapter generator produces substantial variety (parameterized)
        assert.ok(uniquePrompts.size >= 15 || mode === 'algo4', `${grade}/${mode} low variety: ${uniquePrompts.size}`);
      }
    }
  }
});

test('numeric consistency of 5e/4e/3e computed answers (equations, Pythagoras, Thales, functions, speeds, angles)', () => {
  // 5e triangle angle sum
  const r5 = mulberry32(5001);
  for (let i = 0; i < 200; i++) {
    const q = generateQuestion(3, { mode: 'geom5', grade: '5e', lang: 'fr', random: r5 });
    const m = q.t.match(/B = (\d+)°, C = (\d+)°/);
    if (m) assert.equal(q.a, 180 - +m[1] - +m[2], q.t);
  }

  // 4e linear equations ax + b = c
  const r4e = mulberry32(4001);
  for (let i = 0; i < 200; i++) {
    const q = generateQuestion(3, { mode: 'lit4', grade: '4e', lang: 'fr', random: r4e });
    let m;
    if ((m = q.t.match(/^Résoudre (\d+)x ([+\u2212]) (\d+) = ([−\d-]+)\. x = \?$/))) {
      const a = +m[1], b = m[2] === '+' ? +m[3] : -+m[3], c = num(m[4]);
      assert.equal(a * q.a + b, c, q.t);
    } else if ((m = q.t.match(/^Résoudre (\d+)x \+ (\d+) = (\d+)x \+ ([−\d-]+)\. x = \?$/))) {
      const a = +m[1], b = +m[2], c = +m[3], d = num(m[4]);
      assert.equal(a * q.a + b, c * q.a + d, q.t);
    }
  }

  // 4e Pythagoras a² + b² = c²
  const r4p = mulberry32(4002);
  for (let i = 0; i < 200; i++) {
    const q = generateQuestion(3, { mode: 'pyth4', grade: '4e', lang: 'fr', random: r4p });
    let m;
    if ((m = q.t.match(/AB = (\d+), AC = (\d+)\. BC = \?/))) {
      assert.equal((+m[1]) ** 2 + (+m[2]) ** 2, q.a ** 2, q.t);
    } else if ((m = q.t.match(/AB = (\d+), BC = (\d+)\. AC = \?/))) {
      assert.equal((+m[1]) ** 2 + q.a ** 2, (+m[2]) ** 2, q.t);
    }
  }

  // 4e speed & conversions
  const r4o = mulberry32(4003);
  for (let i = 0; i < 200; i++) {
    const q = generateQuestion(3, { mode: 'ogd4', grade: '4e', lang: 'fr', random: r4o });
    let m;
    if ((m = q.t.match(/^(\d+) km en ([\d,]+) h\. Vitesse moyenne/))) {
      assert.ok(Math.abs(+m[1] / num(m[2]) - q.a) < 1e-6, q.t);
    } else if ((m = q.t.match(/^(\d+) m\/s = \? km\/h$/))) {
      assert.equal(Math.round(+m[1] * 3.6), q.a, q.t);
    } else if ((m = q.t.match(/^(\d+) km\/h = \? m\/s$/))) {
      assert.ok(Math.abs(+m[1] / 3.6 - q.a) < 1e-6, q.t);
    }
  }

  // 3e Thales AM/AB = MN/BC
  const r3t = mulberry32(3001);
  for (let i = 0; i < 200; i++) {
    const q = generateQuestion(3, { mode: 'thal3', grade: '3e', lang: 'fr', random: r3t });
    let m;
    if ((m = q.t.match(/AM=(\d+), AB=(\d+), MN=(\d+)\. BC = \?/))) {
      assert.equal((+m[1]) * q.a, (+m[2]) * (+m[3]), q.t);
    } else if ((m = q.t.match(/AM=(\d+), AB=(\d+), BC=(\d+)\. MN = \?/))) {
      assert.equal((+m[1]) * (+m[3]), (+m[2]) * q.a, q.t);
    }
  }

  // 3e affine functions & percent multipliers
  const r3f = mulberry32(3002);
  for (let i = 0; i < 200; i++) {
    const q = generateQuestion(3, { mode: 'fonc3', grade: '3e', lang: 'fr', random: r3f });
    let m;
    if ((m = q.t.match(/^(Hausse|Baisse) de (\d+) % : coefficient multiplicateur \?$/))) {
      const exp = m[1] === 'Hausse' ? 1 + +m[2] / 100 : 1 - +m[2] / 100;
      assert.ok(Math.abs(exp - q.a) < 1e-6, q.t);
    }
  }
});

test('mix mode stays strictly inside the chosen grade level', () => {
  for (const grade of GRADES) {
    const allowed = new Set(GRADE_MODES[grade]);
    const random = mulberry32(9900 + grade.charCodeAt(0));
    const seen = new Set();
    for (let i = 0; i < 200; i++) {
      const q = generateQuestion(3, { mode: 'mix', grade, lang: 'fr', random });
      assert.ok(allowed.has(q.famKey), `${grade} mix emitted foreign mode ${q.famKey}`);
      seen.add(q.famKey);
    }
    assert.equal(seen.size, allowed.size, `${grade} mix missed modes`);
  }
});

/** Every question of one grade/mode, over many seeds and all levels. */
function* sample(grade, mode, n = 3000, lang = 'fr') {
  const random = mulberry32(grade.charCodeAt(0) * 977 + mode.length * 13 + n);
  for (let i = 0; i < n; i++) {
    yield generateQuestion(1 + (i % 6), { mode, grade, age: 13, diff: 'moyen', lang, random });
  }
}

test('4e speeds: the distance in the prompt is the exact v × t, never rounded', () => {
  for (const q of sample('4e', 'ogd4')) {
    let m = /^([\d,]+) km en ([\d,]+) h\. Vitesse/.exec(q.t);
    if (m) assert.ok(Math.abs(num(m[1]) / num(m[2]) - q.a) < 1e-9, `${q.t} -> ${q.a}`);
    m = /^Vitesse (\d+) km\/h pendant ([\d,]+) h/.exec(q.t);
    if (m) assert.ok(Math.abs(num(m[1]) * num(m[2]) - q.a) < 1e-9, `${q.t} -> ${q.a}`);
  }
});

test('3e homothety: new area / volume is exact (k² and |k|³), never rounded', () => {
  for (const q of sample('3e', 'geom3')) {
    const m = /^Homothétie k = (-?[\d,]+) d'(?:une aire|un volume) de (\d+) cm([²³])/.exec(q.t);
    if (!m) continue;
    const k = Math.abs(num(m[1]));
    const want = num(m[2]) * (m[3] === '²' ? k ** 2 : k ** 3);
    assert.ok(Math.abs(want - q.a) < 1e-9, `${q.t} -> ${q.a}, want ${want}`);
  }
});
/** Value of '3/4', '7' or '−2'; null for anything else. */
function fracValue(s) {
  const m = /^(-?\d+)(?:\/(\d+))?$/.exec(String(s).replace('−', '-'));
  return m ? +m[1] / (m[2] ? +m[2] : 1) : null;
}

test('fraction answers: exactly one choice has the value of the answer, and no "n/1"', () => {
  for (const [grade, mode] of [['5e', 'frac5'], ['4e', 'rel4']]) {
    for (const q of sample(grade, mode)) {
      if (!q.choices || fracValue(q.a) === null) continue;
      assert.ok(!/\/1$/.test(q.a), `answer written over 1: ${q.t} -> ${q.a}`);
      const want = fracValue(q.a);
      const same = q.choices.filter((c) => fracValue(c.label) !== null && Math.abs(fracValue(c.label) - want) < 1e-12);
      assert.equal(same.length, 1, `several right choices: ${q.t} -> ${q.choices.map((c) => c.label).join(' / ')}`);
    }
  }
});

test('4e equations are written in standard notation (no "1x", no "+ −n")', () => {
  for (const q of sample('4e', 'lit4')) {
    assert.ok(!/(^|[^\d])1x/.test(q.t), `"1x" in ${q.t}`);
    assert.ok(!/\+ [−-]/.test(q.t), `"+ −" in ${q.t}`);
  }
});

test('5e parallelogram nature: no distractor that is also true (a parallelogram is a trapèze)', () => {
  for (const lang of ['fr', 'en']) {
    for (const q of sample('5e', 'geom5', 3000, lang)) {
      if (!/parallélogramme (qui|dont)|parallelogram with/i.test(q.t)) continue;
      for (const c of q.choices) assert.ok(!/^(Trapèze|Trapezoid)$/.test(c.label), `${q.t} offers ${c.label}`);
    }
  }
});
