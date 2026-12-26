import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';

// The name field used to come filled in. It starts empty now, and the old default
// must not come back in any tracked file. Written in two halves so that this file
// does not match itself.
const OLD_DEFAULT = ['pal', 'oma'].join('');

/** Lines of `git grep`, or none: it exits 1 when nothing matches. */
function gitGrep(...args) {
  try {
    return execFileSync('git', ['grep', ...args], {
      cwd: new URL('../', import.meta.url),
      encoding: 'utf8',
      maxBuffer: 64 * 1024 * 1024
    }).split('\n').filter(Boolean);
  } catch (e) {
    if (e.status !== 1) throw e;
    return [];
  }
}

test('the old default name is in no tracked file, binaries included', () => {
  // Without -I, git grep also names a binary file that matches (PNG metadata).
  assert.deepEqual(gitGrep('-i', '-n', '-F', OLD_DEFAULT, '--', '.'), []);
});

test('the old default name is in no tracked path', () => {
  const paths = execFileSync('git', ['ls-files'], { cwd: new URL('../', import.meta.url), encoding: 'utf8' });
  assert.ok(paths.includes('index.html'));
  assert.ok(!paths.toLowerCase().includes(OLD_DEFAULT));
});

test('the search finds a word that is there', () => {
  assert.ok(gitGrep('-i', '-n', '-F', 'CALCUL FLASH', '--', 'README.md').length > 0);
});
