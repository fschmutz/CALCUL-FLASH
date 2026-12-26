/**
 * Everything the game keeps on the device. No other module touches browser storage.
 * A name is never stored: it lives in the tab, and the writers below drop anything
 * that is not a language, a grade, an age or a score (test/store.test.mjs).
 */

import { GRADES } from './sources.js';

export const KEYS = Object.freeze({
  lang: 'calcul-flash-lang',
  grade: 'calcul-flash-grade',
  player: 'calcul-flash-player', // { age }
  records: 'calcul-flash-records' // { facile, moyen, expert }
});

const LANGS = ['fr', 'en'];
const DIFFS = ['facile', 'moyen', 'expert'];

function validAge(v) {
  const age = +v;
  return Number.isInteger(age) && age >= 8 && age <= 14 ? age : null;
}

/**
 * The best score per difficulty. Up to 2026.12.18.1 the entry held one table per typed
 * name; those tables are merged, so the best scores stay and the names go.
 */
function bestScores(raw) {
  const best = { facile: 0, moyen: 0, expert: 0 };
  const take = (diff, score) => {
    if (typeof score === 'number' && score > best[diff]) best[diff] = score;
  };
  for (const [key, value] of Object.entries(raw ?? {})) {
    if (value && typeof value === 'object') DIFFS.forEach((d) => take(d, value[d]));
    else if (DIFFS.includes(key)) take(key, value);
  }
  return best;
}

/** `getStorage` is called on each access: reading `localStorage` itself can throw. */
export function createStore(getStorage = () => localStorage) {
  const read = (key) => {
    try { return getStorage().getItem(key); } catch { return null; }
  };
  const readJson = (key) => {
    try { return JSON.parse(read(key)); } catch { return null; }
  };
  const write = (key, value) => {
    try { getStorage().setItem(key, value); } catch { /* quota, or storage blocked */ }
  };
  const drop = (key) => {
    try { getStorage().removeItem(key); } catch { /* storage blocked */ }
  };

  const store = {
    saveLang(lang) { if (LANGS.includes(lang)) write(KEYS.lang, lang); },
    saveGrade(grade) { if (GRADES.includes(grade)) write(KEYS.grade, grade); },
    saveAge(v) {
      const age = validAge(v);
      if (age !== null) write(KEYS.player, JSON.stringify({ age }));
    },
    saveRecords(records) { write(KEYS.records, JSON.stringify(bestScores(records))); },

    /** What an earlier visit left; null where there is nothing usable. Rewrites the
     *  entries that used to hold a name before anything else reads them. */
    load() {
      const lang = read(KEYS.lang);
      const grade = read(KEYS.grade);
      const age = validAge(readJson(KEYS.player)?.age);
      const records = bestScores(readJson(KEYS.records));
      if (read(KEYS.player) !== null) {
        if (age === null) drop(KEYS.player);
        else store.saveAge(age);
      }
      if (read(KEYS.records) !== null) store.saveRecords(records);
      return {
        lang: LANGS.includes(lang) ? lang : null,
        grade: GRADES.includes(grade) ? grade : null,
        age,
        records
      };
    }
  };
  return store;
}
