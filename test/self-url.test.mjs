import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';

// GitHub Pages paths are case-sensitive and the repo is CALCUL-FLASH: a
// self-URL in any other case 404s for crawlers, curl and og/canonical readers
// (the lowercase redirect stub on fschmutz.github.io needs JS).
const REPO = 'CALCUL-FLASH';
const SELF_URL =
  /(?:fschmutz\.github\.io\/|github\.com[/:]fschmutz\/|raw\.githubusercontent\.com\/fschmutz\/|api\.github\.com\/repos\/fschmutz\/)([\w-]+)/gi;

function badSelfUrls(text) {
  return [...text.matchAll(SELF_URL)]
    .filter((m) => m[1].toLowerCase() === REPO.toLowerCase() && m[1] !== REPO)
    .map((m) => m[0]);
}

test('the self-URL matcher flags every wrong-case form and nothing else', () => {
  const flagged = [
    'see https://github.com/fschmutz/calcul-flash.',
    'https://github.com/fschmutz/calcul-flash.wiki.git',
    'git@github.com:fschmutz/calcul-flash.git',
    'https://fschmutz.github.io/Calcul-Flash/',
    'https://raw.githubusercontent.com/fschmutz/calcul-flash/main/x.png',
    'https://api.github.com/repos/fschmutz/calcul-flash/pages',
  ];
  const clean = [
    'https://github.com/fschmutz/CALCUL-FLASH.wiki.git',
    'https://fschmutz.github.io/CALCUL-FLASH/.',
    "localStorage key 'calcul-flash-lang'",
    'https://github.com/fschmutz/other-repo',
    'https://fschmutz.github.io/calcul-flash-extra/',
  ];
  for (const s of flagged) assert.equal(badSelfUrls(s).length, 1, `not flagged: ${s}`);
  for (const s of clean) assert.deepEqual(badSelfUrls(s), [], `false positive: ${s}`);
});

test('every tracked text file spells self-URLs ' + REPO, () => {
  // git grep -I: tracked files only, binaries skipped, any extension; this file's
  // own probe strings above are excluded.
  let out = '';
  try {
    out = execFileSync('git', ['grep', '-I', '-i', '-n', '-E', 'fschmutz', '--', '.', ':!test/self-url.test.mjs'], {
      cwd: new URL('../', import.meta.url),
      encoding: 'utf8',
      maxBuffer: 64 * 1024 * 1024,
    });
  } catch (e) {
    if (e.status !== 1) throw e; // 1 = no match
  }
  const bad = out.split('\n').flatMap((line) => badSelfUrls(line).map((u) => `${line.split(':', 2).join(':')}: ${u}`));
  assert.deepEqual(bad, [], 'wrong-case self-URLs:\n' + bad.join('\n'));
});
