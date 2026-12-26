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
  const tables = [raw, ...Object.values(raw ?? {})];
  return Object.fromEntries(DIFFS.map((diff) => {
    const scores = tables.map((table) => table?.[diff]).filter(Number.isFinite);
    return [diff, Math.max(0, ...scores)];
  }));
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
    /** Merged with what is stored: another tab may have saved a better score. */
    saveRecords(records) {
      const merged = bestScores([bestScores(readJson(KEYS.records)), bestScores(records)]);
      write(KEYS.records, JSON.stringify(merged));
    },

    /** What an earlier visit left; null where there is nothing usable. Rewrites the
     *  entries that used to hold a name before anything else reads them. */
    load() {
      const lang = read(KEYS.lang);
      const grade = read(KEYS.grade);
      const age = validAge(readJson(KEYS.player)?.age);
      const records = bestScores(readJson(KEYS.records));
      if (age === null) drop(KEYS.player);
      else store.saveAge(age);
      if (read(KEYS.records) !== null) store.saveRecords(records);
      return {
        lang: LANGS.includes(lang) ? lang : null,
        grade: GRADES.includes(grade) ? grade : null,
        age,
        records
      };
    },

    /** Another tab wrote: the best scores of both. A tab still open on an earlier
     *  version writes the name again, so its entries are cleaned at once. */
    sync(records) {
      store.saveRecords(records);
      return store.load().records;
    }
  };
  return store;
}
