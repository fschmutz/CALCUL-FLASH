/** Shared helpers of the collège (6e extension, 5e, 4e, 3e) generators. No DOM. */

import { rint, shuffle } from './gen-util.js';

export function strChoices(labels, rnd) {
  const uniq = [...new Set(labels)];
  return shuffle(uniq.map((label) => ({ v: label, label })), rnd);
}

export function ynChoices(lang) {
  const yes = lang === 'en' ? 'Yes' : 'Oui';
  const no = lang === 'en' ? 'No' : 'Non';
  return [{ v: yes, label: yes }, { v: no, label: no }];
}

export function gcd(a, b) {
  a = Math.abs(a); b = Math.abs(b);
  while (b) { const t = a % b; a = b; b = t; }
  return a || 1;
}

/** rint(a, b) that never returns a multiple of `avoid`. */
export function rintExcept(a, b, avoid, rnd) {
  let n = rint(a, b, rnd);
  while (n % avoid === 0) n = rint(a, b, rnd);
  return n;
}

/** Value of a '3/4' or '7' label. */
export function fracValue(s) {
  const [n, d = '1'] = String(s).split('/');
  return Number(n) / Number(d);
}

/** Distractors whose value differs from the answer and from each other (12/28 is 3/7). */
export function distinctByValue(ok, labels) {
  const seen = [fracValue(ok)];
  return labels.filter((x) => {
    const v = fracValue(x);
    if (seen.some((s) => Math.abs(s - v) < 1e-12)) return false;
    seen.push(v);
    return true;
  });
}

export function sgn(n) {
  return n < 0 ? '−' + Math.abs(n) : String(n);
}

/** cx + d in standard notation: "x" for 1x, "− 7" for + −7, no "+ 0". */
export function affine(c, d) {
  const lin = c === 1 ? 'x' : c === -1 ? '−x' : `${sgn(c)}x`;
  if (d === 0) return lin;
  return d > 0 ? `${lin} + ${d}` : `${lin} − ${Math.abs(d)}`;
}

export function par(n) {
  return n < 0 ? `(−${Math.abs(n)})` : String(n);
}

export function sup(n) {
  const map = { '-': '⁻', '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹' };
  return String(n).split('').map((c) => map[c] || c).join('');
}
