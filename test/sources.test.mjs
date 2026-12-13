import { test } from 'node:test';
import assert from 'node:assert/strict';
import { generateQuestion, SYLLABUS_SOURCES } from '../js/generate.js';

function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a = (a + 0x6D2B79F5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const VALID_SOURCES = new Set(SYLLABUS_SOURCES);

const FORBIDDEN_DIV = /premier|prime|PGCD|PPCM|facteur premier|décompos|décimal|virgule/i;
const FORBIDDEN_GEOM = /°|degré|degree|rapporteur|protractor|π|\bpi\b|2πr|πr²|pythagor|hypoténuse|hypotenuse|symétri|symmetr|périmètre du cercle|aire du disque|circumference/i;

test('all addsub chains carry the 6e-dec2026:addsub-chain syllabus source tag', () => {
  const seen = new Set();
  for (const level of [2, 3, 4, 5, 6]) {
    for (const age of [10, 11, 12, 13, 14]) {
      for (const diff of ['facile', 'moyen', 'expert']) {
        for (const lang of ['fr', 'en']) {
          const random = mulberry32(1000 + level * 37 + age * 11 + diff.length + lang.length);
          for (let i = 0; i < 60; i++) {
            const q = generateQuestion(level, { mode: 'addsub', age, diff, lang, random });
            const isChain = /^\d+(?: [+\u2212] \d+){2,}$/.test(q.t);
            if (isChain) {
              assert.equal(q.source, '6e-dec2026:addsub-chain', q.t);
              assert.ok(VALID_SOURCES.has(q.source));
              assert.ok(!/[()]/.test(q.t), 'parentheses are off-syllabus: ' + q.t);
              seen.add(q.source);
            }
          }
        }
      }
    }
  }
  assert.ok(seen.has('6e-dec2026:addsub-chain'));
});

test('every div item carries a valid syllabus source tag and stays strictly on-syllabus', () => {
  const seen = new Set();
  const allowedSources = new Set([
    '6e-dec2026:div-vocab',
    '6e-dec2026:div-criteria',
    '6e-dec2026:div-euclid'
  ]);
  for (const level of [1, 2, 3, 4, 5, 6]) {
    for (const age of [8, 9, 10, 11, 12, 13, 14]) {
      for (const diff of ['facile', 'moyen', 'expert']) {
        for (const lang of ['fr', 'en']) {
          const random = mulberry32(2000 + level * 41 + age * 13 + diff.length + lang.length);
          for (let i = 0; i < 30; i++) {
            const q = generateQuestion(level, { mode: 'div', age, diff, lang, random });
            assert.ok(allowedSources.has(q.source), `bad div source "${q.source}" on: ${q.t}`);
            assert.ok(VALID_SOURCES.has(q.source));
            seen.add(q.source);
            // Stay on-syllabus: no decimal division, no prime factorisation
            assert.ok(!FORBIDDEN_DIV.test(q.t), 'off-syllabus div prompt: ' + q.t);
            if (typeof q.a === 'number') {
              assert.ok(Number.isInteger(q.a) && q.a >= 0, 'div answer must be non-negative integer: ' + q.t + ' -> ' + q.a);
            }
            if (q.choices) {
              for (const c of q.choices) {
                assert.ok(!FORBIDDEN_DIV.test(c.label), 'off-syllabus div choice: ' + c.label);
              }
            }
          }
        }
      }
    }
  }
  assert.deepEqual([...seen].sort(), [...allowedSources].sort());
});

test('every geom item carries a valid syllabus source tag and stays strictly on-syllabus', () => {
  const seen = new Set();
  const allowedSources = new Set([
    '6e-dec2026:geom-circle',
    '6e-dec2026:geom-polygon',
    '6e-dec2026:geom-triangle',
    '6e-dec2026:geom-quad'
  ]);
  for (const level of [1, 2, 3, 4, 5, 6]) {
    for (const age of [8, 9, 10, 11, 12, 13, 14]) {
      for (const diff of ['facile', 'moyen', 'expert']) {
        for (const lang of ['fr', 'en']) {
          const random = mulberry32(3000 + level * 43 + age * 17 + diff.length + lang.length);
          for (let i = 0; i < 30; i++) {
            const q = generateQuestion(level, { mode: 'geom', age, diff, lang, random });
            assert.ok(allowedSources.has(q.source), `bad geom source "${q.source}" on: ${q.t}`);
            assert.ok(VALID_SOURCES.has(q.source));
            seen.add(q.source);
            // Stay on-syllabus: no angle degrees, no 2πr/πr², no Pythagoras, no symmetry axes
            assert.ok(!FORBIDDEN_GEOM.test(q.t), 'off-syllabus geom prompt: ' + q.t);
            if (q.choices) {
              for (const c of q.choices) {
                assert.ok(!FORBIDDEN_GEOM.test(c.label), 'off-syllabus geom choice: ' + c.label);
              }
            }
            if (q.svg) {
              assert.ok(!FORBIDDEN_GEOM.test(q.svg), 'off-syllabus geom SVG: ' + q.t);
            }
          }
        }
      }
    }
  }
  assert.deepEqual([...seen].sort(), [...allowedSources].sort());
});
