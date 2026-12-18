import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';

// GitHub Pages paths are case-sensitive and the repo is CALCUL-FLASH: a
// self-URL in any other case 404s for crawlers, curl and og/canonical readers
// (the lowercase redirect stub on fschmutz.github.io needs JS).
const REPO = 'CALCUL-FLASH';
const SELF_URL = /(fschmutz\.github\.io\/|github\.com\/fschmutz\/|raw\.githubusercontent\.com\/fschmutz\/)([A-Za-z0-9_.-]+)/gi;

const root = new URL('../', import.meta.url);
const tracked = execFileSync('git', ['ls-files', '-z'], { cwd: root, encoding: 'utf8' })
  .split('\0')
  .filter((p) => /\.(html|md|js|mjs|json|webmanifest|yml|yaml|sh|css|txt|xml)$/.test(p));

test('every self-URL uses the exact repo name ' + REPO, () => {
  const bad = [];
  for (const p of tracked) {
    const text = readFileSync(new URL(p, root), 'utf8');
    for (const m of text.matchAll(SELF_URL)) {
      const name = m[2].replace(/\.wiki(\.git)?$|\.git$/, '');
      if (name.toLowerCase() === REPO.toLowerCase() && name !== REPO) bad.push(`${p}: ${m[0]}`);
    }
  }
  assert.deepEqual(bad, [], 'lowercase self-URLs:\n' + bad.join('\n'));
});
