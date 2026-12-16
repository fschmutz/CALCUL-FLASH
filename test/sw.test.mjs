import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';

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
