import { test } from 'node:test';
import assert from 'node:assert/strict';
import { generateQuestion, GRADE_MODES } from '../js/generate.js';
import * as I18N from '../js/i18n.js';

function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a = (a + 0x6D2B79F5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Words that only a French sentence carries; none of them is English. */
const FRENCH = /(^|[\s(«])(donc|est|les|une|des|comme|car|soit|puis|avec|vaut|lorsque|Étape|côté|Thalès|Pythagore|[ldnq]['’])/i;

test('every explanation has an English version, with the same shape', () => {
  const { EXP } = I18N;
  assert.ok(EXP && EXP.fr && EXP.en, 'js/i18n.js exports EXP.fr and EXP.en');
  assert.deepEqual(Object.keys(EXP.en).sort(), Object.keys(EXP.fr).sort());
  for (const k of Object.keys(EXP.fr)) assert.equal(typeof EXP.en[k], typeof EXP.fr[k], k);
});

test('the English recap never shows a French explanation', () => {
  for (const grade of Object.keys(GRADE_MODES)) {
    for (const mode of [...GRADE_MODES[grade], 'mix']) {
      const random = mulberry32(grade.charCodeAt(0) * 7 + mode.length);
      for (let i = 0; i < 400; i++) {
        const q = generateQuestion(1 + (i % 6), { grade, mode, lang: 'en', age: 13, diff: 'moyen', random });
        if (q.exp === undefined) continue;
        assert.ok(!FRENCH.test(q.exp), `French explanation in English (${grade}/${mode}): ${q.exp}`);
      }
    }
  }
});

test('every French explanation is still French', () => {
  const random = mulberry32(42);
  let seen = 0;
  for (const grade of ['5e', '4e', '3e']) {
    for (const mode of GRADE_MODES[grade]) {
      for (let i = 0; i < 50; i++) {
        const q = generateQuestion(3, { grade, mode, lang: 'fr', age: 13, diff: 'moyen', random });
        if (q.exp && FRENCH.test(q.exp)) seen++;
      }
    }
  }
  assert.ok(seen > 300, `the French detector matched only ${seen} French explanations`);
});

/** French words of the figure descriptions read by screen readers. */
const FRENCH_FIG = /Cercle|disque|passant|Polygone|côtés|Quadrilatère|Parallélogramme|Triangle rectangle|d'angles|Configuration|avec|\b(aigu|droit|obtus|plat)\b/;

test('English figures carry an English aria-label', () => {
  let figures = 0;
  for (const grade of Object.keys(GRADE_MODES)) {
    for (const mode of GRADE_MODES[grade]) {
      const random = mulberry32(grade.charCodeAt(0) * 11 + mode.length);
      for (let i = 0; i < 300; i++) {
        const q = generateQuestion(1 + (i % 6), { grade, mode, lang: 'en', age: 13, diff: 'moyen', random });
        if (!q.svg) continue;
        figures++;
        const label = /aria-label="([^"]*)"/.exec(q.svg)[1];
        assert.ok(!FRENCH_FIG.test(label), `French aria-label in English (${grade}/${mode}): ${label}`);
      }
    }
  }
  assert.ok(figures > 500, `only ${figures} figures checked`);
});
