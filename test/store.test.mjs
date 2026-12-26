import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { createStore, KEYS } from '../js/store.js';
import { STR } from '../js/i18n.js';

const NAME = 'Zed';
const ZERO = { facile: 0, moyen: 0, expert: 0 };

/** A Storage stand-in that also remembers every value ever written. */
function fakeStorage(seed = {}) {
  const data = new Map(Object.entries(seed));
  const written = [];
  return {
    data,
    written,
    getItem: (k) => (data.has(k) ? data.get(k) : null),
    setItem: (k, v) => { written.push([k, String(v)]); data.set(k, String(v)); },
    removeItem: (k) => { data.delete(k); }
  };
}
const dump = (storage) => JSON.stringify([...storage.data]);

test('the game keeps four things on the device: language, grade, age, records', () => {
  assert.deepEqual(KEYS, {
    lang: 'calcul-flash-lang',
    grade: 'calcul-flash-grade',
    player: 'calcul-flash-player',
    records: 'calcul-flash-records'
  });
  const s = fakeStorage();
  const store = createStore(() => s);
  store.saveLang('en');
  store.saveGrade('4e');
  store.saveAge(13);
  store.saveRecords({ facile: 10, moyen: 250, expert: 0 });
  assert.deepEqual(Object.fromEntries(s.data), {
    'calcul-flash-lang': 'en',
    'calcul-flash-grade': '4e',
    'calcul-flash-player': '{"age":13}',
    'calcul-flash-records': '{"facile":10,"moyen":250,"expert":0}'
  });
  assert.deepEqual(store.load(), {
    lang: 'en', grade: '4e', age: 13, records: { facile: 10, moyen: 250, expert: 0 }
  });
});

test('no writer lets a name through, whatever it is given', () => {
  const given = [
    NAME, { name: NAME }, { name: NAME, age: 11 }, [NAME],
    { [NAME]: { facile: 1, moyen: 2, expert: 3 } }, { facile: NAME, moyen: 5 }
  ];
  const s = fakeStorage();
  const store = createStore(() => s);
  const writers = Object.keys(store).filter((k) => k !== 'load');
  assert.deepEqual(writers.sort(), ['saveAge', 'saveGrade', 'saveLang', 'saveRecords', 'sync']);
  for (const w of writers) for (const v of given) store[w](v);
  assert.ok(s.written.length > 0, 'nothing was written: the check below would be empty');
  for (const [k, v] of s.written) assert.ok(!v.includes(NAME), `${k} was given a name: ${v}`);
});

test('a visit to an earlier version loses its names and keeps the rest', () => {
  const s = fakeStorage({
    'calcul-flash-lang': 'en',
    'calcul-flash-grade': '5e',
    'calcul-flash-player': JSON.stringify({ name: NAME, age: 12 }),
    'calcul-flash-records': JSON.stringify({
      [NAME]: { facile: 100, moyen: 900, expert: 0 },
      Moyen: { facile: 300, moyen: 20, expert: 40 },
      moyen: { facile: 0, moyen: 0, expert: 45 }
    })
  });
  const records = { facile: 300, moyen: 900, expert: 45 };
  assert.deepEqual(createStore(() => s).load(), { lang: 'en', grade: '5e', age: 12, records });
  assert.ok(!dump(s).includes(NAME), dump(s));
  assert.deepEqual(JSON.parse(s.data.get('calcul-flash-player')), { age: 12 });
  assert.deepEqual(JSON.parse(s.data.get('calcul-flash-records')), records);
  assert.deepEqual(createStore(() => s).load().records, records, 'a second visit changes nothing');
});

test('a tab still open on an earlier version is cleaned, and no tab loses a better score', () => {
  const s = fakeStorage();
  const store = createStore(() => s);
  store.saveRecords({ facile: 0, moyen: 500, expert: 0 });
  s.setItem(KEYS.player, JSON.stringify({ name: NAME, age: 10 }));
  s.setItem(KEYS.records, JSON.stringify({ [NAME]: { facile: 80, moyen: 20, expert: 0 } }));
  const both = { facile: 80, moyen: 500, expert: 0 };
  assert.deepEqual(store.sync({ facile: 0, moyen: 500, expert: 0 }), both);
  assert.ok(!dump(s).includes(NAME), dump(s));
  assert.deepEqual(JSON.parse(s.data.get(KEYS.player)), { age: 10 });

  store.saveRecords({ facile: 1, moyen: 1, expert: 1 });
  assert.deepEqual(store.load().records, { facile: 80, moyen: 500, expert: 1 });

  /* app.js needs a DOM, so the line that calls sync is read here, not run. */
  const app = readFileSync(new URL('../js/app.js', import.meta.url), 'utf8');
  assert.ok(app.includes(`window.addEventListener('storage', (e) => {
  if (e.key === KEYS.player || e.key === KEYS.records) records = store.sync(records);
});`), 'app.js no longer cleans what another tab writes');
});

test('an entry that cannot be read is cleaned too', () => {
  for (const player of [`{"name":"${NAME}"`, `{"name":"${NAME}"}`, `{"name":"${NAME}","age":99}`, `"${NAME}"`]) {
    const s = fakeStorage({ 'calcul-flash-player': player, 'calcul-flash-records': `{"${NAME}":` });
    const saved = createStore(() => s).load();
    assert.equal(saved.age, null, player);
    assert.deepEqual(saved.records, ZERO);
    assert.ok(!dump(s).includes(NAME), dump(s));
  }
});

test('every language, age, grade and difficulty of the page can be saved', () => {
  const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
  const offered = (attr) => [...html.matchAll(new RegExp(`data-${attr}="([^"]+)"`, 'g'))].map((m) => m[1]);
  const [ages, grades, diffs] = ['age', 'grade', 'diff'].map(offered);
  assert.ok(ages.length > 1 && grades.length > 1 && diffs.length > 1);
  const s = fakeStorage();
  const store = createStore(() => s);
  for (const lang of Object.keys(STR)) { store.saveLang(lang); assert.equal(store.load().lang, lang); }
  for (const age of ages) { store.saveAge(+age); assert.equal(store.load().age, +age); }
  for (const grade of grades) { store.saveGrade(grade); assert.equal(store.load().grade, grade); }
  const records = Object.fromEntries(diffs.map((d, i) => [d, i + 1]));
  store.saveRecords(records);
  assert.deepEqual(store.load().records, records);
});

test('a first visit writes nothing, and blocked storage does not stop the game', () => {
  const s = fakeStorage();
  const nothing = { lang: null, grade: null, age: null, records: ZERO };
  assert.deepEqual(createStore(() => s).load(), nothing);
  assert.deepEqual(s.written, []);

  const blocked = createStore(() => { throw new Error('SecurityError'); });
  assert.deepEqual(blocked.load(), nothing);
  blocked.saveLang('fr');
  blocked.saveRecords({ facile: 1 });
});

test('js/store.js is the only file that touches storage on the device', () => {
  const root = new URL('../', import.meta.url);
  const files = [
    'index.html', '404.html', 'sw.js',
    ...readdirSync(new URL('js/', root)).filter((f) => f !== 'store.js').map((f) => 'js/' + f)
  ];
  const STORAGE = /\b(?:localStorage|sessionStorage|indexedDB|cookieStore)\b|\bdocument\s*\.\s*cookie\b/;
  assert.match(readFileSync(new URL('js/store.js', root), 'utf8'), STORAGE);
  for (const f of files) assert.doesNotMatch(readFileSync(new URL(f, root), 'utf8'), STORAGE, f);
});

test('every line that can carry the name reads well without one', () => {
  for (const [lang, T] of Object.entries(STR)) {
    const lines = { tagline: T.tagline, fast: T.praise.fast, accurate: T.praise.accurate, slow: T.praise.slow };
    for (const [key, line] of Object.entries(lines)) {
      const bare = line('');
      assert.doesNotMatch(bare, /undefined|null| {2}|,\s*[!.:]|\s\./, `${lang} ${key}: ${bare}`);
      assert.ok(line(NAME).includes(NAME), `${lang} ${key} ignores the typed name`);
      assert.equal(line(NAME).replace(/,? Zed/, ''), bare, `${lang} ${key}`);
    }
  }
});

test('the name field starts empty', () => {
  const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
  const field = html.match(/<input[^>]*id="pname"[^>]*>/)[0];
  assert.doesNotMatch(field, /\bvalue=/);
  assert.match(field, /\bautocomplete="off"/, 'the browser may remember the name');
  assert.match(field, /\bplaceholder="Ton prénom"/);
  assert.ok(html.includes(`<p id="tagline">${STR.fr.tagline('')}</p>`), 'the static welcome line differs from the French one');
});
