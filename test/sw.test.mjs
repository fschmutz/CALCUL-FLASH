import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const root = new URL('../', import.meta.url);
const sw = readFileSync(new URL('sw.js', root), 'utf8');
const shell = new Set([...sw.matchAll(/'\.\/([^']*)'/g)].map((m) => m[1]));

test('every js module is precached by the service worker (offline play)', () => {
  for (const f of readdirSync(new URL('js/', root)).filter((n) => n.endsWith('.js'))) {
    assert.ok(shell.has('js/' + f), `js/${f} is missing from SHELL in sw.js`);
  }
});

test('every precached path exists', () => {
  for (const p of shell) {
    if (p === '') continue;
    assert.doesNotThrow(() => readFileSync(new URL(p, root)), `sw.js precaches missing ${p}`);
  }
});

test('what the service worker stores is never an unchecked copy of the browser cache', async () => {
  const handlers = {};
  let added = [];
  let asked;
  const cache = { addAll: async (requests) => { added = requests; }, put: () => {} };
  runInNewContext(sw, {
    self: { addEventListener: (type, fn) => { handlers[type] = fn; }, skipWaiting: () => {}, location: { origin: 'https://x.test' } },
    caches: { open: async () => cache, match: async () => undefined },
    URL,
    fetch: async (_req, init) => { asked = init?.cache; return { ok: false }; },
    Request: class { constructor(url, init) { this.url = url; this.cache = init?.cache; } }
  });
  let installed;
  handlers.install({ waitUntil: (p) => { installed = p; } });
  await installed;
  assert.equal(added.length, shell.size);
  for (const r of added) assert.equal(r.cache, 'reload', `${r.url ?? r} may come from the browser cache`);

  let answered;
  handlers.fetch({ request: { method: 'GET', url: 'https://x.test/?x=1' }, respondWith: (p) => { answered = p; } });
  await answered;
  assert.equal(asked, 'no-cache', 'a page outside SHELL is stored without asking the server');
});
