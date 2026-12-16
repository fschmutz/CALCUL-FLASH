/**
 * Pure inline SVG figure builders for French 6ème geometry (`geom` mode).
 * Browser + Node (no DOM). Uses only SVG presentation attributes (no inline style="...")
 * so it stays 100% compatible with the strict CSP `style-src 'self'`.
 */

import { aria } from './i18n.js';

const INK = '#1B0F33';
const ACCENT = '#D91E6B';
const TEAL = '#0E8A6A';
const VIOLET = '#5B3FD9';
const FILL_SOFT = '#EDE6FF';
const FILL_DISK = '#DDD0FF';
const FONT_LBL = 'Fredoka, Trebuchet MS, sans-serif';
const FONT_NUM = 'DM Mono, monospace';

function svgWrap(body, ariaLabel, w = 240, h = 132) {
  return (
    `<svg class="geom-svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(ariaLabel)}" xmlns="http://www.w3.org/2000/svg">` +
    body +
    '</svg>'
  );
}

function esc(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function fmt(n) {
  return Math.round(n * 10) / 10;
}

/** Draw 1 or 2 French equality tick marks across the midpoint of segment (x1,y1)-(x2,y2). */
function tickMarks(x1, y1, x2, y2, count = 1, color = ACCENT) {
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const ux = dx / len;
  const uy = dy / len;
  const nx = -uy;
  const ny = ux;
  const half = 5.5;
  const offsets = count === 2 ? [-2.6, 2.6] : [0];
  return offsets
    .map((off) => {
      const cx = mx + ux * off;
      const cy = my + uy * off;
      return `<line x1="${fmt(cx - nx * half)}" y1="${fmt(cy - ny * half)}" x2="${fmt(cx + nx * half)}" y2="${fmt(cy + ny * half)}" stroke="${color}" stroke-width="2.2" stroke-linecap="round"/>`;
    })
    .join('');
}

/** Draw a French right-angle square at vertex V along rays V->P and V->Q. */
function rightAngle(vx, vy, px, py, qx, qy, size = 11, color = ACCENT) {
  const d1 = Math.hypot(px - vx, py - vy) || 1;
  const d2 = Math.hypot(qx - vx, qy - vy) || 1;
  const u1x = (px - vx) / d1, u1y = (py - vy) / d1;
  const u2x = (qx - vx) / d2, u2y = (qy - vy) / d2;
  const ax = vx + u1x * size, ay = vy + u1y * size;
  const bx = vx + u2x * size, by = vy + u2y * size;
  const cx = ax + u2x * size, cy = ay + u2y * size;
  return `<polyline points="${fmt(ax)},${fmt(ay)} ${fmt(cx)},${fmt(cy)} ${fmt(bx)},${fmt(by)}" fill="none" stroke="${color}" stroke-width="2"/>`;
}

function pointDot(x, y, color = INK, r = 3) {
  return `<circle cx="${fmt(x)}" cy="${fmt(y)}" r="${r}" fill="${color}"/>`;
}

function label(x, y, text, color = INK, size = 14, mono = false) {
  return `<text x="${fmt(x)}" y="${fmt(y)}" fill="${color}" font-family="${mono ? FONT_NUM : FONT_LBL}" font-size="${size}" font-weight="700" text-anchor="middle" dominant-baseline="central">${esc(text)}</text>`;
}

/**
 * Circle with centre O and highlighted feature:
 * kind: 'rayon' | 'diametre' | 'corde' | 'arc'
 */
export function svgCircleVocab(kind, pts = { O: 'O', A: 'A', B: 'B', C: 'C', D: 'D' }, lang = 'fr') {
  const cx = 120, cy = 66, r = 46;
  const pt = (deg) => {
    const rad = (deg * Math.PI) / 180;
    return [cx + r * Math.cos(rad), cy + r * Math.sin(rad)];
  };
  const [ax, ay] = pt(-30);
  const [bx, by] = pt(135);
  const [cxp, cyp] = pt(30);
  const [dx, dy] = pt(210);

  let body = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${FILL_SOFT}" stroke="${INK}" stroke-width="2.2"/>`;
  body += pointDot(cx, cy, INK, 3.2);
  body += label(cx - 10, cy - 10, pts.O, INK, 13);

  if (kind === 'rayon') {
    body += `<line x1="${cx}" y1="${cy}" x2="${fmt(ax)}" y2="${fmt(ay)}" stroke="${ACCENT}" stroke-width="3.2" stroke-linecap="round"/>`;
    body += pointDot(ax, ay, ACCENT, 3.5);
    body += label(ax + 12, ay - 6, pts.A, ACCENT, 14);
  } else if (kind === 'diametre') {
    body += `<line x1="${fmt(dx)}" y1="${fmt(dy)}" x2="${fmt(cxp)}" y2="${fmt(cyp)}" stroke="${ACCENT}" stroke-width="3.2" stroke-linecap="round"/>`;
    body += pointDot(dx, dy, ACCENT, 3.5) + pointDot(cxp, cyp, ACCENT, 3.5);
    body += label(dx - 13, dy - 6, pts.C, ACCENT, 14);
    body += label(cxp + 13, cyp + 6, pts.D, ACCENT, 14);
  } else if (kind === 'corde') {
    body += `<line x1="${fmt(bx)}" y1="${fmt(by)}" x2="${fmt(cxp)}" y2="${fmt(cyp)}" stroke="${ACCENT}" stroke-width="3.2" stroke-linecap="round"/>`;
    body += pointDot(bx, by, ACCENT, 3.5) + pointDot(cxp, cyp, ACCENT, 3.5);
    body += label(bx - 12, by + 9, pts.B, ACCENT, 14);
    body += label(cxp + 13, cyp + 5, pts.C, ACCENT, 14);
  } else {
    // arc between B (135 deg) and C (30 deg) along the bottom
    const [p1x, p1y] = pt(30);
    const [p2x, p2y] = pt(135);
    body += `<path d="M ${fmt(p1x)} ${fmt(p1y)} A ${r} ${r} 0 0 1 ${fmt(p2x)} ${fmt(p2y)}" fill="none" stroke="${ACCENT}" stroke-width="4.5" stroke-linecap="round"/>`;
    body += pointDot(p1x, p1y, ACCENT, 3.5) + pointDot(p2x, p2y, ACCENT, 3.5);
    body += label(p1x + 13, p1y + 5, pts.C, ACCENT, 14);
    body += label(p2x - 12, p2y + 9, pts.B, ACCENT, 14);
  }
  return svgWrap(body, aria(lang, 'circle', { centre: pts.O }));
}

/** Circle showing radius or diameter numeric measurement. */
export function svgCircleMeasure(mode, valStr, centre = 'O', lang = 'fr') {
  const cx = 120, cy = 66, r = 45;
  let body = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${FILL_SOFT}" stroke="${INK}" stroke-width="2.2"/>`;
  body += pointDot(cx, cy, INK, 3);
  body += label(cx, cy + 14, centre, INK, 13);
  if (mode === 'r') {
    body += `<line x1="${cx}" y1="${cy}" x2="${cx + r}" y2="${cy}" stroke="${TEAL}" stroke-width="3" stroke-linecap="round"/>`;
    body += pointDot(cx + r, cy, TEAL, 3.2);
    body += label(cx + r / 2, cy - 12, valStr, TEAL, 12, true);
  } else {
    body += `<line x1="${cx - r}" y1="${cy}" x2="${cx + r}" y2="${cy}" stroke="${VIOLET}" stroke-width="3" stroke-linecap="round"/>`;
    body += pointDot(cx - r, cy, VIOLET, 3.2) + pointDot(cx + r, cy, VIOLET, 3.2);
    body += label(cx, cy - 13, valStr, VIOLET, 12, true);
  }
  return svgWrap(body, aria(lang, 'circle', { centre }));
}

/** Disk vs Circle: point M inside (< r), on (= r), or outside (> r). */
export function svgDiskPoint(rel, rStr, omStr, centre = 'O', ptName = 'M', lang = 'fr') {
  const cx = 104, cy = 66, r = 44;
  let mx, my;
  if (rel === 'in') { mx = cx + 22; my = cy - 14; }
  else if (rel === 'on') { mx = cx + Math.round(r * Math.cos(-0.45)); my = cy + Math.round(r * Math.sin(-0.45)); }
  else { mx = cx + r + 26; my = cy - 14; }

  let body = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${FILL_DISK}" stroke="${INK}" stroke-width="2.2"/>`;
  body += `<line x1="${cx}" y1="${cy}" x2="${cx - r}" y2="${cy}" stroke="${VIOLET}" stroke-width="2" stroke-dasharray="4 3"/>`;
  body += label(cx - r / 2, cy - 10, `r=${rStr}`, VIOLET, 11, true);
  body += `<line x1="${cx}" y1="${cy}" x2="${mx}" y2="${my}" stroke="${ACCENT}" stroke-width="2.4"/>`;
  body += pointDot(cx, cy, INK, 3.2);
  body += label(cx - 4, cy + 14, centre, INK, 13);
  body += pointDot(mx, my, ACCENT, 4);
  body += label(mx + 11, my - 8, ptName, ACCENT, 14);
  body += label(196, 108, `${centre}${ptName}=${omStr}`, ACCENT, 11, true);
  return svgWrap(body, aria(lang, 'disk', { centre, ptName }));
}

/** Circle with two points P, N on (C) of centre F (equidistance property). */
export function svgCircleEquidistant(centre, p1, p2, distStr, lang = 'fr') {
  const cx = 120, cy = 66, r = 46;
  const x1 = cx + r * Math.cos(-0.55), y1 = cy + r * Math.sin(-0.55);
  const x2 = cx + r * Math.cos(2.4), y2 = cy + r * Math.sin(2.4);
  let body = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${FILL_SOFT}" stroke="${INK}" stroke-width="2.2"/>`;
  body += `<line x1="${cx}" y1="${cy}" x2="${fmt(x1)}" y2="${fmt(y1)}" stroke="${TEAL}" stroke-width="2.6"/>`;
  body += `<line x1="${cx}" y1="${cy}" x2="${fmt(x2)}" y2="${fmt(y2)}" stroke="${ACCENT}" stroke-width="2.6" stroke-dasharray="5 3"/>`;
  body += pointDot(cx, cy, INK, 3.2);
  body += pointDot(x1, y1, TEAL, 3.5) + pointDot(x2, y2, ACCENT, 3.5);
  body += label(cx + 2, cy - 14, centre, INK, 13);
  body += label(x1 + 12, y1 - 6, p1, TEAL, 14);
  body += label(x2 - 12, y2 + 7, p2, ACCENT, 14);
  body += label((cx + x1) / 2 + 8, (cy + y1) / 2 + 12, distStr, TEAL, 11, true);
  body += label((cx + x2) / 2 - 10, (cy + y2) / 2 - 10, '?', ACCENT, 13, true);
  return svgWrap(body, aria(lang, 'circleThrough', { centre, p1, p2 }));
}

/** Regular-ish polygon by side count: 3, 4, 5, 6. */
export function svgPolygonBySides(sides, lang = 'fr') {
  const cx = 120, cy = 68, r = 46;
  const start = sides === 4 ? -Math.PI / 4 : -Math.PI / 2;
  const pts = [];
  for (let i = 0; i < sides; i++) {
    const a = start + (i * 2 * Math.PI) / sides;
    pts.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]);
  }
  const poly = pts.map(([x, y]) => `${fmt(x)},${fmt(y)}`).join(' ');
  let body = `<polygon points="${poly}" fill="${FILL_SOFT}" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>`;
  for (const [x, y] of pts) body += pointDot(x, y, VIOLET, 3.2);
  return svgWrap(body, aria(lang, 'polygon', { sides }));
}

/**
 * Convex quadrilateral labelled with 4 letters in contour order [A, B, C, D],
 * optionally highlighting opposite sides, consecutive sides, a diagonal, or a vertex.
 */
export function svgQuadContour(letters, highlight = 'none', lang = 'fr') {
  const [A, B, C, D] = letters;
  const pts = [
    [68, 28],   // A (top-left)
    [168, 24],  // B (top-right)
    [186, 102], // C (bottom-right)
    [54, 106]   // D (bottom-left)
  ];
  const poly = pts.map(([x, y]) => `${x},${y}`).join(' ');
  let body = `<polygon points="${poly}" fill="${FILL_SOFT}" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/>`;

  if (highlight === 'opposite') {
    body += `<line x1="${pts[0][0]}" y1="${pts[0][1]}" x2="${pts[3][0]}" y2="${pts[3][1]}" stroke="${ACCENT}" stroke-width="4" stroke-linecap="round"/>`;
    body += `<line x1="${pts[1][0]}" y1="${pts[1][1]}" x2="${pts[2][0]}" y2="${pts[2][1]}" stroke="${ACCENT}" stroke-width="4" stroke-linecap="round"/>`;
  } else if (highlight === 'consecutive') {
    body += `<line x1="${pts[0][0]}" y1="${pts[0][1]}" x2="${pts[1][0]}" y2="${pts[1][1]}" stroke="${TEAL}" stroke-width="4" stroke-linecap="round"/>`;
    body += `<line x1="${pts[1][0]}" y1="${pts[1][1]}" x2="${pts[2][0]}" y2="${pts[2][1]}" stroke="${TEAL}" stroke-width="4" stroke-linecap="round"/>`;
  } else if (highlight === 'diagonal') {
    body += `<line x1="${pts[0][0]}" y1="${pts[0][1]}" x2="${pts[2][0]}" y2="${pts[2][1]}" stroke="${ACCENT}" stroke-width="3.2" stroke-dasharray="6 4" stroke-linecap="round"/>`;
  }

  const offsets = [[-13, -6], [13, -6], [13, 8], [-13, 8]];
  pts.forEach(([x, y], i) => {
    body += pointDot(x, y, INK, 3.2);
    body += label(x + offsets[i][0], y + offsets[i][1], letters[i], INK, 14);
  });
  return svgWrap(body, aria(lang, 'quad', { name: `${A}${B}${C}${D}` }));
}

/**
 * Triangles particuliers with French codages:
 * kind: 'quelconque' | 'equilateral' | 'isocele' | 'rectangle' | 'rectangle_isocele'
 * letters: [A, B, C] where special vertex is index 0 for isocele / rectangle / rectangle_isocele.
 */
export function svgTriangle(kind, letters = ['A', 'B', 'C'], lang = 'fr') {
  const [L0, L1, L2] = letters;
  let p0, p1, p2, off0, off1, off2;
  let extras = '';

  if (kind === 'equilateral') {
    p0 = [120, 20]; p1 = [72, 104]; p2 = [168, 104];
    off0 = [0, -11]; off1 = [-13, 7]; off2 = [13, 7];
    extras += tickMarks(p0[0], p0[1], p1[0], p1[1], 1);
    extras += tickMarks(p1[0], p1[1], p2[0], p2[1], 1);
    extras += tickMarks(p2[0], p2[1], p0[0], p0[1], 1);
  } else if (kind === 'isocele') {
    // Apex at p0 (L0 = sommet principal), base [L1 L2]
    p0 = [120, 18]; p1 = [80, 108]; p2 = [160, 108];
    off0 = [0, -10]; off1 = [-13, 6]; off2 = [13, 6];
    extras += tickMarks(p0[0], p0[1], p1[0], p1[1], 1);
    extras += tickMarks(p0[0], p0[1], p2[0], p2[1], 1);
  } else if (kind === 'rectangle') {
    // Right angle at p0 (L0)
    p0 = [68, 104]; p1 = [68, 28]; p2 = [184, 104];
    off0 = [-13, 7]; off1 = [-13, -5]; off2 = [13, 7];
    extras += rightAngle(p0[0], p0[1], p1[0], p1[1], p2[0], p2[1]);
  } else if (kind === 'rectangle_isocele') {
    // Right angle AND equal legs at p0 (L0)
    p0 = [82, 106]; p1 = [82, 26]; p2 = [162, 106];
    off0 = [-13, 7]; off1 = [-13, -5]; off2 = [13, 7];
    extras += rightAngle(p0[0], p0[1], p1[0], p1[1], p2[0], p2[1]);
    extras += tickMarks(p0[0], p0[1], p1[0], p1[1], 1);
    extras += tickMarks(p0[0], p0[1], p2[0], p2[1], 1);
  } else {
    // Scalene (quelconque), clearly no right angle and unequal sides
    p0 = [96, 24]; p1 = [54, 106]; p2 = [188, 96];
    off0 = [0, -11]; off1 = [-13, 6]; off2 = [13, 5];
  }

  let body = `<polygon points="${p0[0]},${p0[1]} ${p1[0]},${p1[1]} ${p2[0]},${p2[1]}" fill="${FILL_SOFT}" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/>`;
  body += extras;
  const pts = [[p0, off0, L0], [p1, off1, L1], [p2, off2, L2]];
  for (const [p, o, ch] of pts) {
    body += pointDot(p[0], p[1], INK, 3);
    body += label(p[0] + o[0], p[1] + o[1], ch, INK, 14);
  }
  return svgWrap(body, aria(lang, 'triangle', { name: `${L0}${L1}${L2}` }));
}

/**
 * Quadrilatères particuliers with French codages:
 * kind: 'quelconque' | 'losange' | 'rectangle' | 'carre'
 */
export function svgSpecialQuad(kind, letters = ['A', 'B', 'C', 'D'], lang = 'fr') {
  let pts, offs, extras = '';

  if (kind === 'carre') {
    pts = [[80, 26], [160, 26], [160, 106], [80, 106]];
    offs = [[-13, -6], [13, -6], [13, 7], [-13, 7]];
    for (let i = 0; i < 4; i++) {
      const p = pts[i], prev = pts[(i + 3) % 4], next = pts[(i + 1) % 4];
      extras += rightAngle(p[0], p[1], prev[0], prev[1], next[0], next[1], 10);
      extras += tickMarks(p[0], p[1], next[0], next[1], 1);
    }
  } else if (kind === 'rectangle') {
    pts = [[56, 32], [184, 32], [184, 100], [56, 100]];
    offs = [[-13, -6], [13, -6], [13, 7], [-13, 7]];
    for (let i = 0; i < 4; i++) {
      const p = pts[i], prev = pts[(i + 3) % 4], next = pts[(i + 1) % 4];
      extras += rightAngle(p[0], p[1], prev[0], prev[1], next[0], next[1], 10);
    }
  } else if (kind === 'losange') {
    pts = [[120, 18], [182, 66], [120, 114], [58, 66]];
    offs = [[-1, -10], [14, 0], [-1, 10], [-14, 0]];
    for (let i = 0; i < 4; i++) {
      const p = pts[i], next = pts[(i + 1) % 4];
      extras += tickMarks(p[0], p[1], next[0], next[1], 1);
    }
  } else {
    pts = [[74, 26], [164, 36], [186, 102], [54, 108]];
    offs = [[-13, -5], [13, -5], [13, 7], [-13, 7]];
  }

  const poly = pts.map(([x, y]) => `${x},${y}`).join(' ');
  let body = `<polygon points="${poly}" fill="${FILL_SOFT}" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/>`;
  body += extras;
  pts.forEach(([x, y], i) => {
    body += pointDot(x, y, INK, 3);
    body += label(x + offs[i][0], y + offs[i][1], letters[i], INK, 14);
  });
  return svgWrap(body, aria(lang, 'quad', { name: letters.join('') }));
}

/** Angle figure for 6e (aigu, droit, obtus, plat). */
export function svgAngleKind(kind, lang = 'fr') {
  const vx = 104, vy = 98, len = 76;
  let deg = 48;
  if (kind === 'droit') deg = 90;
  else if (kind === 'obtus') deg = 132;
  else if (kind === 'plat') deg = 180;
  const rad = (deg * Math.PI) / 180;
  const x2 = vx + len, y2 = vy;
  const x1 = vx + len * Math.cos(rad), y1 = vy - len * Math.sin(rad);
  let body = `<line x1="${vx}" y1="${vy}" x2="${fmt(x2)}" y2="${fmt(y2)}" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>`;
  body += `<line x1="${vx}" y1="${vy}" x2="${fmt(x1)}" y2="${fmt(y1)}" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>`;
  if (kind === 'droit') {
    body += rightAngle(vx, vy, x1, y1, x2, y2, 13, ACCENT);
  } else {
    const ar = 26;
    const ax = vx + ar * Math.cos(rad), ay = vy - ar * Math.sin(rad);
    body += `<path d="M ${fmt(vx + ar)} ${vy} A ${ar} ${ar} 0 0 0 ${fmt(ax)} ${fmt(ay)}" fill="none" stroke="${ACCENT}" stroke-width="2.8"/>`;
  }
  body += pointDot(vx, vy, ACCENT, 3.5);
  return svgWrap(body, aria(lang, 'angle', { kind }));
}

/** 5e triangle with two given angles and one unknown angle `?`. */
export function svgTriangleAngles(a1, a2, letters = ['A', 'B', 'C'], lang = 'fr') {
  const [L0, L1, L2] = letters;
  const p0 = [118, 22], p1 = [48, 108], p2 = [194, 108];
  let body = `<polygon points="${p0[0]},${p0[1]} ${p1[0]},${p1[1]} ${p2[0]},${p2[1]}" fill="${FILL_SOFT}" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/>`;
  body += pointDot(p0[0], p0[1], INK, 3) + pointDot(p1[0], p1[1], INK, 3) + pointDot(p2[0], p2[1], INK, 3);
  body += label(p0[0], p0[1] - 11, L0, INK, 13);
  body += label(p1[0] - 13, p1[1] + 5, L1, INK, 13);
  body += label(p2[0] + 13, p2[1] + 5, L2, INK, 13);
  body += label(p1[0] + 28, p1[1] - 12, `${a1}°`, TEAL, 12, true);
  body += label(p2[0] - 32, p2[1] - 12, `${a2}°`, VIOLET, 12, true);
  body += label(p0[0], p0[1] + 24, '?', ACCENT, 14, true);
  return svgWrap(body, aria(lang, 'triangleAngles', { name: `${L0}${L1}${L2}`, a1, a2 }));
}

/** 5e parallelogram with opposite-side codages and optional diagonal centre O. */
export function svgParallelogram(letters = ['A', 'B', 'C', 'D'], showDiag = false, lang = 'fr') {
  const pts = [[76, 28], [192, 28], [164, 104], [48, 104]];
  const offs = [[-12, -6], [12, -6], [12, 7], [-12, 7]];
  const poly = pts.map(([x, y]) => `${x},${y}`).join(' ');
  let body = `<polygon points="${poly}" fill="${FILL_SOFT}" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/>`;
  body += tickMarks(pts[0][0], pts[0][1], pts[1][0], pts[1][1], 1, TEAL);
  body += tickMarks(pts[2][0], pts[2][1], pts[3][0], pts[3][1], 1, TEAL);
  body += tickMarks(pts[1][0], pts[1][1], pts[2][0], pts[2][1], 2, ACCENT);
  body += tickMarks(pts[3][0], pts[3][1], pts[0][0], pts[0][1], 2, ACCENT);
  if (showDiag) {
    body += `<line x1="${pts[0][0]}" y1="${pts[0][1]}" x2="${pts[2][0]}" y2="${pts[2][1]}" stroke="${VIOLET}" stroke-width="1.8" stroke-dasharray="5 3"/>`;
    body += `<line x1="${pts[1][0]}" y1="${pts[1][1]}" x2="${pts[3][0]}" y2="${pts[3][1]}" stroke="${VIOLET}" stroke-width="1.8" stroke-dasharray="5 3"/>`;
    body += pointDot(120, 66, VIOLET, 3.2);
    body += label(120, 54, 'O', VIOLET, 12);
  }
  pts.forEach(([x, y], i) => {
    body += pointDot(x, y, INK, 3);
    body += label(x + offs[i][0], y + offs[i][1], letters[i], INK, 13);
  });
  return svgWrap(body, aria(lang, 'parallelogram', { name: letters.join('') }));
}

/** 4e/3e right triangle for Pythagoras and Trigonometry (right angle at L0). */
export function svgRightTriangleSides(lblLeg1, lblLeg2, lblHyp, letters = ['A', 'B', 'C'], markAngleAt = -1, lang = 'fr') {
  const [L0, L1, L2] = letters;
  const p0 = [68, 106], p1 = [68, 24], p2 = [188, 106];
  let body = `<polygon points="${p0[0]},${p0[1]} ${p1[0]},${p1[1]} ${p2[0]},${p2[1]}" fill="${FILL_SOFT}" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/>`;
  body += rightAngle(p0[0], p0[1], p1[0], p1[1], p2[0], p2[1], 12, ACCENT);
  if (markAngleAt === 2) {
    body += `<path d="M 164 106 A 24 24 0 0 1 168 92" fill="none" stroke="${VIOLET}" stroke-width="2.8"/>`;
  }
  body += pointDot(p0[0], p0[1], INK, 3) + pointDot(p1[0], p1[1], INK, 3) + pointDot(p2[0], p2[1], INK, 3);
  body += label(p0[0] - 13, p0[1] + 6, L0, INK, 13);
  body += label(p1[0] - 13, p1[1] - 4, L1, INK, 13);
  body += label(p2[0] + 13, p2[1] + 6, L2, INK, 13);
  body += label(p0[0] - 22, (p0[1] + p1[1]) / 2, lblLeg1, lblLeg1 === '?' ? ACCENT : TEAL, 12, true);
  body += label((p0[0] + p2[0]) / 2, p0[1] + 14, lblLeg2, lblLeg2 === '?' ? ACCENT : TEAL, 12, true);
  body += label((p1[0] + p2[0]) / 2 + 16, (p1[1] + p2[1]) / 2 - 10, lblHyp, lblHyp === '?' ? ACCENT : VIOLET, 12, true);
  return svgWrap(body, aria(lang, 'rightTriangle', { name: `${L0}${L1}${L2}` }));
}

/** 3e Thalès configuration ('classic' or 'papillon') with parallel line codage. */
export function svgThales(config = 'classic', labels = { am: '', ab: '', mn: '', bc: '' }, lang = 'fr') {
  let body = '';
  if (config === 'classic') {
    const A = [120, 18], B = [46, 114], C = [194, 114];
    const M = [83, 66], N = [157, 66];
    body += `<polygon points="${A[0]},${A[1]} ${B[0]},${B[1]} ${C[0]},${C[1]}" fill="${FILL_SOFT}" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>`;
    body += `<line x1="${M[0]}" y1="${M[1]}" x2="${N[0]}" y2="${N[1]}" stroke="${ACCENT}" stroke-width="2.8"/>`;
    body += `<line x1="${B[0]}" y1="${B[1]}" x2="${C[0]}" y2="${C[1]}" stroke="${ACCENT}" stroke-width="2.8"/>`;
    body += pointDot(A[0], A[1]) + pointDot(B[0], B[1]) + pointDot(C[0], C[1]) + pointDot(M[0], M[1], ACCENT) + pointDot(N[0], N[1], ACCENT);
    body += label(A[0], A[1] - 9, 'A', INK, 12);
    body += label(B[0] - 11, B[1] + 4, 'B', INK, 12);
    body += label(C[0] + 11, C[1] + 4, 'C', INK, 12);
    body += label(M[0] - 12, M[1] - 3, 'M', ACCENT, 12);
    body += label(N[0] + 12, N[1] - 3, 'N', ACCENT, 12);
    if (labels.am) body += label(92, 38, labels.am, TEAL, 11, true);
    if (labels.ab) body += label(52, 86, labels.ab, VIOLET, 11, true);
    if (labels.mn) body += label(120, 56, labels.mn, labels.mn === '?' ? ACCENT : TEAL, 11, true);
    if (labels.bc) body += label(120, 125, labels.bc, labels.bc === '?' ? ACCENT : VIOLET, 11, true);
  } else {
    // Papillon (butterfly) configuration with A at centre
    const A = [120, 66], M = [68, 22], N = [172, 22], B = [178, 112], C = [62, 112];
    body += `<polygon points="${A[0]},${A[1]} ${M[0]},${M[1]} ${N[0]},${N[1]}" fill="${FILL_SOFT}" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>`;
    body += `<polygon points="${A[0]},${A[1]} ${B[0]},${B[1]} ${C[0]},${C[1]}" fill="${FILL_DISK}" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>`;
    body += `<line x1="${M[0]}" y1="${M[1]}" x2="${N[0]}" y2="${N[1]}" stroke="${ACCENT}" stroke-width="2.8"/>`;
    body += `<line x1="${C[0]}" y1="${C[1]}" x2="${B[0]}" y2="${B[1]}" stroke="${ACCENT}" stroke-width="2.8"/>`;
    body += pointDot(A[0], A[1]) + pointDot(M[0], M[1], ACCENT) + pointDot(N[0], N[1], ACCENT) + pointDot(B[0], B[1], ACCENT) + pointDot(C[0], C[1], ACCENT);
    body += label(A[0] + 12, A[1], 'A', INK, 12);
    body += label(M[0] - 11, M[1] - 3, 'M', ACCENT, 12);
    body += label(N[0] + 11, N[1] - 3, 'N', ACCENT, 12);
    body += label(C[0] - 11, C[1] + 4, 'C', ACCENT, 12);
    body += label(B[0] + 11, B[1] + 4, 'B', ACCENT, 12);
    if (labels.mn) body += label(120, 13, labels.mn, labels.mn === '?' ? ACCENT : TEAL, 11, true);
    if (labels.bc) body += label(120, 123, labels.bc, labels.bc === '?' ? ACCENT : VIOLET, 11, true);
  }
  return svgWrap(body, aria(lang, 'thales', { config }));
}

