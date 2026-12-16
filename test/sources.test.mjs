import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  generateQuestion,
  SYLLABUS_SOURCES,
  SOURCES,
  GRADE_MODES,
  GRADES,
  BO_REFS
} from '../js/generate.js';

function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a = (a + 0x6D2B79F5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const VALID_NOTEBOOK_SOURCES = new Set(SYLLABUS_SOURCES);
const FORBIDDEN_DIV = /premier|prime|PGCD|PPCM|facteur premier|décompos|décimal|virgule/i;
const FORBIDDEN_GEOM = /°|degré|degree|rapporteur|protractor|π|\bpi\b|2πr|πr²|pythagor|hypoténuse|hypotenuse|symétri|symmetr|périmètre du cercle|aire du disque|circumference/i;

test('SOURCES registry has valid BO references, domains, attendus, and preserves notebook tags', () => {
  for (const g of GRADES) {
    assert.ok(BO_REFS[g] && BO_REFS[g].id && BO_REFS[g].url, 'missing BO ref for ' + g);
    assert.ok(Array.isArray(GRADE_MODES[g]) && GRADE_MODES[g].length >= 6, 'missing modes for ' + g);
  }
  for (const tag of SYLLABUS_SOURCES) {
    assert.ok(SOURCES[tag], 'missing notebook tag in SOURCES: ' + tag);
    assert.equal(SOURCES[tag].level, '6e', tag);
  }
  for (const [tag, meta] of Object.entries(SOURCES)) {
    assert.ok(GRADES.includes(meta.level), `invalid level on ${tag}: ${meta.level}`);
    assert.ok(typeof meta.bo === 'string' && meta.bo.includes('BO'), `missing BO ref on ${tag}`);
    assert.ok(typeof meta.domain === 'string' && meta.domain.length > 0, `missing domain on ${tag}`);
    assert.ok(typeof meta.attendu === 'string' && meta.attendu.length > 0, `missing attendu on ${tag}`);
  }
});

test('every generated item across 6e, 5e, 4e, 3e is tagged and matches its grade level', () => {
  const seenSources = new Set();
  for (const grade of GRADES) {
    const modes = [...GRADE_MODES[grade], 'mix'];
    for (const mode of modes) {
      for (const lang of ['fr', 'en']) {
        const random = mulberry32(grade.charCodeAt(0) * 997 + mode.length * 53 + lang.length);
        for (let i = 0; i < 80; i++) {
          const q = generateQuestion(3, { mode, grade, age: 12, diff: 'moyen', lang, random });
          assert.ok(typeof q.source === 'string' && q.source.length > 0, `untagged item in ${grade}/${mode}: ${q.t}`);
          const meta = SOURCES[q.source];
          assert.ok(meta, `unknown source tag "${q.source}" in ${grade}/${mode}: ${q.t}`);
          assert.equal(
            meta.level,
            grade,
            `level mismatch: requested ${grade}/${mode} got tag "${q.source}" (level ${meta.level}) on "${q.t}"`
          );
          assert.equal(q.grade, grade, `q.grade mismatch on ${grade}/${mode}`);
          seenSources.add(q.source);
        }
      }
    }
  }
  for (const tag of Object.keys(SOURCES)) {
    assert.ok(seenSources.has(tag), `registered source tag never emitted: ${tag}`);
  }
});

test('all addsub chains carry the 6e-dec2026:addsub-chain syllabus source tag', () => {
  const seen = new Set();
  for (const level of [2, 3, 4, 5, 6]) {
    for (const age of [10, 11, 12, 13, 14]) {
      for (const diff of ['facile', 'moyen', 'expert']) {
        for (const lang of ['fr', 'en']) {
          const random = mulberry32(1000 + level * 37 + age * 11 + diff.length + lang.length);
          for (let i = 0; i < 60; i++) {
            const q = generateQuestion(level, { mode: 'addsub', grade: '6e', age, diff, lang, random });
            const isChain = /^\d+(?: [+\u2212] \d+){2,}$/.test(q.t);
            if (isChain) {
              assert.equal(q.source, '6e-dec2026:addsub-chain', q.t);
              assert.ok(VALID_NOTEBOOK_SOURCES.has(q.source));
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

test('every 6e div item carries a valid syllabus source tag and stays strictly on-syllabus', () => {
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
            const q = generateQuestion(level, { mode: 'div', grade: '6e', age, diff, lang, random });
            assert.ok(allowedSources.has(q.source), `bad div source "${q.source}" on: ${q.t}`);
            seen.add(q.source);
            assert.ok(!FORBIDDEN_DIV.test(q.t), 'off-syllabus div prompt: ' + q.t);
            if (typeof q.a === 'number') {
              assert.ok(Number.isInteger(q.a) && q.a >= 0, 'div answer must be non-negative integer: ' + q.t);
            }
            if (q.choices) {
              for (const c of q.choices) assert.ok(!FORBIDDEN_DIV.test(c.label), 'off-syllabus div choice: ' + c.label);
            }
          }
        }
      }
    }
  }
  assert.deepEqual([...seen].sort(), [...allowedSources].sort());
});

test('every 6e geom item carries a valid syllabus source tag and stays strictly on-syllabus', () => {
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
            const q = generateQuestion(level, { mode: 'geom', grade: '6e', age, diff, lang, random });
            assert.ok(allowedSources.has(q.source), `bad geom source "${q.source}" on: ${q.t}`);
            seen.add(q.source);
            assert.ok(!FORBIDDEN_GEOM.test(q.t), 'off-syllabus geom prompt: ' + q.t);
            if (q.choices) {
              for (const c of q.choices) assert.ok(!FORBIDDEN_GEOM.test(c.label), 'off-syllabus geom choice: ' + c.label);
            }
            if (q.svg) assert.ok(!FORBIDDEN_GEOM.test(q.svg), 'off-syllabus geom SVG: ' + q.t);
          }
        }
      }
    }
  }
  assert.deepEqual([...seen].sort(), [...allowedSources].sort());
});
