/** Shared generator helpers: French number writing, seeded picks, difficulty tiers. No DOM. */

/** French writing of a number. Rounds off float noise, keeps up to 4 useful decimals. */
export function fr(n) {
  const r = Math.round(n * 1e6) / 1e6;
  return (r === 0 ? 0 : r).toString().replace('.', ',');
}

export function rint(a, b, rnd = Math.random) {
  return Math.floor(rnd() * (b - a + 1)) + a;
}

export function pick(arr, rnd = Math.random) {
  return arr[Math.floor(rnd() * arr.length)];
}

export function shuffle(arr, rnd) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    const tmp = arr[i]; arr[i] = arr[j]; arr[j] = tmp;
  }
  return arr;
}

export function weighted(pairs, rnd) {
  let total = 0;
  for (const p of pairs) total += p[1];
  let x = rnd() * total;
  for (const p of pairs) {
    x -= p[1];
    if (x < 0) return p[0];
  }
  return pairs[pairs.length - 1][0];
}

/** Difficulty nudges one step, never above the starter tier for the youngest. */
export function nudge(t, level, ctx) {
  if (ctx.diff === 'expert' && ctx.age >= 10 && level >= 2) t = Math.min(3, t + 1);
  if (ctx.diff === 'facile') t = Math.max(1, t - 1);
  return t;
}

/** 1 = starter (age ≤ 9 or level 1), 2 = 6e core, 3 = 5e and above. */
export function pvTier(level, ctx) {
  return nudge(ctx.age <= 9 || level <= 1 ? 1 : ctx.age >= 12 || level >= 4 ? 3 : 2, level, ctx);
}
