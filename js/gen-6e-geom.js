/** 6e geometry family: cercles, disques, polygones, triangles, quadrilatères (inline SVG). No DOM. */

import {
  svgCircleVocab,
  svgCircleMeasure,
  svgDiskPoint,
  svgCircleEquidistant,
  svgPolygonBySides,
  svgQuadContour,
  svgTriangle,
  svgSpecialQuad
} from './geom-svg.js';
import { fr, rint, pick, shuffle, weighted, pvTier } from './gen-util.js';
import { L } from './copy-6e.js';
import { strChoices, ynChoices } from './gen-6e-div.js';

/* ---------- géométrie (French 6ème: cercles, disques, polygones, triangles, quadrilatères) ---------- */

/** I — Cercle & Disque. */
function gGeomCircle(tier, ctx) {
  const rnd = ctx.rnd;
  const C = L(ctx.lang);
  const kind = rint(0, 5, rnd);

  if (kind === 0) {
    // Vocabulaire on inline SVG
    const feat = pick(['rayon', 'diametre', 'corde', 'arc'], rnd);
    const pts = { O: 'O', A: 'A', B: 'B', C: 'C', D: 'D' };
    const opts = C.geomCircleOpts;
    const t = feat === 'rayon'
      ? C.geomFigIs(`[${pts.O}${pts.A}]`)
      : feat === 'diametre'
        ? C.geomFigIs(`[${pts.C}${pts.D}]`)
        : feat === 'corde'
          ? C.geomFigIs(`[${pts.B}${pts.C}]`)
          : C.geomFigArc(pts.B, pts.C);
    return {
      t,
      a: opts[feat],
      tag: C.geomCircleTag,
      svg: svgCircleVocab(feat, pts, ctx.lang),
      choices: strChoices([opts.rayon, opts.diametre, opts.corde, opts.arc], rnd),
      source: '6e-dec2026:geom-circle'
    };
  }

  if (kind === 1) {
    // Distance ("le rayon" / "le diamètre") vs segment ("un rayon" / "un diamètre")
    const D = C.geomDistVsSeg;
    const item = pick([
      { t: D.leR, a: D.dist },
      { t: D.unR, a: D.seg },
      { t: D.leD, a: D.dist },
      { t: D.unD, a: D.seg }
    ], rnd);
    return {
      t: item.t,
      a: item.a,
      tag: C.geomCircleTag,
      choices: strChoices([D.dist, D.seg], rnd),
      source: '6e-dec2026:geom-circle'
    };
  }

  if (kind === 2) {
    // Numerical d = 2r and r = d / 2 (pad + inline SVG)
    const askDiam = rnd() < 0.5;
    if (askDiam) {
      const r = tier >= 2 && rnd() < 0.45 ? rint(3, 19, rnd) / 2 : rint(2, tier === 1 ? 12 : 25, rnd);
      return {
        t: C.geomRadiusToDiam(fr(r)),
        a: Math.round(r * 2 * 100) / 100,
        tag: C.geomCircleTag,
        svg: svgCircleMeasure('r', fr(r) + ' cm', 'O', ctx.lang),
        source: '6e-dec2026:geom-circle'
      };
    }
    const d = tier >= 2 && rnd() < 0.45 ? rint(3, 25, rnd) : rint(2, tier === 1 ? 12 : 25, rnd) * 2;
    return {
      t: C.geomDiamToRadius(fr(d)),
      a: d / 2,
      tag: C.geomCircleTag,
      svg: svgCircleMeasure('d', fr(d) + ' cm', 'O', ctx.lang),
      source: '6e-dec2026:geom-circle'
    };
  }

  if (kind === 3) {
    // Centre = milieu de chaque diamètre
    const O = C.geomCentreOpts;
    return {
      t: C.geomCentrePrompt,
      a: O.ok,
      tag: C.geomCircleTag,
      choices: strChoices([O.ok, O.d1, O.d2, O.d3], rnd),
      source: '6e-dec2026:geom-circle'
    };
  }

  if (kind === 4) {
    // Equidistance property (direct: pad + SVG, or converse: choices)
    const triples = [
      ['F', 'P', 'N'],
      ['G', 'I', 'H'],
      ['O', 'A', 'B'],
      ['K', 'M', 'L']
    ];
    const [centre, p1, p2] = pick(triples, rnd);
    const r = tier >= 2 && rnd() < 0.4 ? rint(5, 17, rnd) / 2 : rint(2, 12, rnd);
    if (rnd() < 0.5) {
      return {
        t: C.geomEquiDirect(p1, p2, centre, fr(r)),
        a: r,
        tag: C.geomCircleTag,
        svg: svgCircleEquidistant(centre, p1, p2, fr(r) + ' cm', ctx.lang),
        source: '6e-dec2026:geom-circle'
      };
    }
    const midLbl = C.geomMidOf(p1, p2);
    return {
      t: C.geomEquiConverse(p1, p2, centre, fr(r)),
      a: centre,
      tag: C.geomCircleTag,
      choices: strChoices([centre, p1, p2, midLbl], rnd),
      source: '6e-dec2026:geom-circle'
    };
  }

  // Disque vs Cercle (in / on / out, with inline SVG)
  const r = rint(3, 8, rnd);
  const rel = pick(['in', 'on', 'out'], rnd);
  const om = rel === 'in'
    ? r - pick([1, 1.5, 2].filter((d) => r - d >= 1), rnd)
    : rel === 'on'
      ? r
      : r + pick([1, 1.5, 2], rnd);
  const O = C.geomDiskOpts;
  return {
    t: C.geomDiskPrompt(fr(r), fr(om)),
    a: O[rel],
    tag: C.geomCircleTag,
    svg: svgDiskPoint(rel, fr(r), fr(om), 'O', 'M', ctx.lang),
    choices: strChoices([O.in, O.on, O.out], rnd),
    source: '6e-dec2026:geom-circle'
  };
}

const QUAD_WORDS = [
  ['T', 'O', 'U', 'R'],
  ['P', 'A', 'R', 'C'],
  ['L', 'U', 'N', 'E'],
  ['B', 'O', 'I', 'S'],
  ['V', 'E', 'N', 'T'],
  ['M', 'U', 'R', 'S']
];

/** II — Polygones & Quadrilatères. */
function gGeomPolygon(_tier, ctx) {
  const rnd = ctx.rnd;
  const C = L(ctx.lang);
  const kind = rint(0, 2, rnd);

  if (kind === 0) {
    // Names by side count: triangle (3), quadrilatère (4), pentagone (5), hexagone (6)
    const sides = pick([3, 4, 5, 6], rnd);
    const N = C.geomPolyNames;
    const withFig = rnd() < 0.65;
    return {
      t: withFig ? C.geomPolyFigPrompt : C.geomPolyCountPrompt(sides),
      a: N[sides],
      tag: C.geomPolyTag,
      svg: withFig ? svgPolygonBySides(sides, ctx.lang) : undefined,
      choices: strChoices([N[3], N[4], N[5], N[6]], rnd),
      source: '6e-dec2026:geom-polygon'
    };
  }

  if (kind === 1) {
    // Vocabulaire on convex quadrilateral ABCD: côtés opposés, côtés consécutifs, diagonales
    const letters = ['A', 'B', 'C', 'D'];
    const V = C.geomQuadVocab;
    const sub = pick(['opposite', 'consecutive', 'diagonal'], rnd);
    if (sub === 'opposite') {
      return {
        t: C.geomQuadPairPrompt('[AD]', '[BC]'),
        a: V.opp,
        tag: C.geomPolyTag,
        svg: svgQuadContour(letters, 'opposite', ctx.lang),
        choices: strChoices([V.opp, V.cons, V.diags], rnd),
        source: '6e-dec2026:geom-polygon'
      };
    }
    if (sub === 'consecutive') {
      return {
        t: C.geomQuadPairPrompt('[AB]', '[BC]'),
        a: V.cons,
        tag: C.geomPolyTag,
        svg: svgQuadContour(letters, 'consecutive', ctx.lang),
        choices: strChoices([V.opp, V.cons, V.diags], rnd),
        source: '6e-dec2026:geom-polygon'
      };
    }
    return {
      t: C.geomQuadDiagPrompt('[AC]'),
      a: V.diag,
      tag: C.geomPolyTag,
      svg: svgQuadContour(letters, 'diagonal', ctx.lang),
      choices: strChoices([V.diag, V.side, V.vertex, V.radius], rnd),
      source: '6e-dec2026:geom-polygon'
    };
  }

  // Naming order trap: contour name (e.g. TOUR) vs crossed name (e.g. TROU)
  const L4 = pick(QUAD_WORDS, rnd);
  const [a, b, c, d] = L4;
  const validNames = [a + b + c + d, b + c + d + a, c + d + a + b, d + a + b + c, a + d + c + b, d + c + b + a];
  const crossedNames = [a + d + b + c, a + c + b + d, a + b + d + c, a + c + d + b];
  if (rnd() < 0.55) {
    const good = pick(validNames, rnd);
    const bads = shuffle(crossedNames.slice(), rnd).slice(0, 3);
    return {
      t: C.geomContourPick,
      a: good,
      tag: C.geomPolyTag,
      svg: svgQuadContour(L4, 'none', ctx.lang),
      choices: strChoices([good, ...bads], rnd),
      source: '6e-dec2026:geom-polygon'
    };
  }
  const ok = rnd() < 0.5;
  const candidate = ok ? pick(validNames, rnd) : pick(crossedNames, rnd);
  return {
    t: C.geomContourYN(candidate),
    a: ok ? C.yes : C.no,
    tag: C.geomPolyTag,
    svg: svgQuadContour(L4, 'none', ctx.lang),
    choices: ynChoices(C),
    source: '6e-dec2026:geom-polygon'
  };
}

const TRI_LETTER_SETS = [
  ['U', 'R', 'E'],
  ['O', 'T', 'M'],
  ['B', 'U', 'S'],
  ['P', 'O', 'U'],
  ['A', 'B', 'C'],
  ['D', 'E', 'F'],
  ['M', 'N', 'P']
];

/** III — Triangles : construction & triangles particuliers. */
function gGeomTriangle(_tier, ctx) {
  const rnd = ctx.rnd;
  const C = L(ctx.lang);
  const kind = rint(0, 2, rnd);

  if (kind === 0) {
    // Compass construction step order for a triangle given 3 side lengths
    const sub = rint(0, 2, rnd);
    if (sub === 0) {
      const O = C.geomTriStep1Opts;
      return {
        t: C.geomTriStep1,
        a: O.ok,
        tag: C.geomTriTag,
        choices: strChoices([O.ok, O.d1, O.d2, O.d3], rnd),
        source: '6e-dec2026:geom-triangle'
      };
    }
    if (sub === 1) {
      const O = C.geomTriStep2Opts;
      return {
        t: C.geomTriStep2,
        a: O.ok,
        tag: C.geomTriTag,
        choices: strChoices([O.ok, O.d1, O.d2, O.d3], rnd),
        source: '6e-dec2026:geom-triangle'
      };
    }
    const O = C.geomTriOrderOpts;
    return {
      t: C.geomTriOrderPrompt,
      a: O.ok,
      tag: C.geomTriTag,
      choices: strChoices([O.ok, O.d1, O.d2, O.d3], rnd),
      source: '6e-dec2026:geom-triangle'
    };
  }

  if (kind === 1) {
    // Identify triangle nature from coded inline SVG
    const allKinds = ['quelconque', 'equilateral', 'isocele', 'rectangle', 'rectangle_isocele'];
    const target = pick(allKinds, rnd);
    const letters = pick(TRI_LETTER_SETS, rnd);
    const N = C.geomTriNames;
    const others = shuffle(allKinds.filter((k) => k !== target), rnd).slice(0, 3);
    return {
      t: C.geomTriNaturePrompt,
      a: N[target],
      tag: C.geomTriTag,
      svg: svgTriangle(target, letters, ctx.lang),
      choices: strChoices([N[target], ...others.map((k) => N[k])], rnd),
      source: '6e-dec2026:geom-triangle'
    };
  }

  // Sommet principal / Base principale (isocèle) OR Rectangle en … (rectangle)
  const sub = rint(0, 2, rnd);
  if (sub === 0) {
    const letters = pick([['U', 'R', 'E'], ['A', 'B', 'C'], ['S', 'I', 'T']], rnd);
    return {
      t: C.geomIsoApex,
      a: letters[0],
      tag: C.geomTriTag,
      svg: svgTriangle('isocele', letters, ctx.lang),
      choices: strChoices(letters.slice(), rnd),
      source: '6e-dec2026:geom-triangle'
    };
  }
  if (sub === 1) {
    const letters = pick([['U', 'R', 'E'], ['A', 'B', 'C'], ['S', 'I', 'T']], rnd);
    const [apex, b1, b2] = letters;
    const base = `[${b1}${b2}]`;
    return {
      t: C.geomIsoBase,
      a: base,
      tag: C.geomTriTag,
      svg: svgTriangle('isocele', letters, ctx.lang),
      choices: strChoices([base, `[${apex}${b1}]`, `[${apex}${b2}]`], rnd),
      source: '6e-dec2026:geom-triangle'
    };
  }
  const letters = pick([['O', 'T', 'M'], ['B', 'U', 'S'], ['E', 'D', 'F']], rnd);
  const shape = rnd() < 0.5 ? 'rectangle' : 'rectangle_isocele';
  return {
    t: C.geomRightAt,
    a: letters[0],
    tag: C.geomTriTag,
    svg: svgTriangle(shape, letters, ctx.lang),
    choices: strChoices(letters.slice(), rnd),
    source: '6e-dec2026:geom-triangle'
  };
}

/** IV — Quadrilatères particuliers : quelconque, losange, rectangle, carré. */
function gGeomQuad(_tier, ctx) {
  const rnd = ctx.rnd;
  const C = L(ctx.lang);
  const N = C.geomQuadNames;
  const all = [N.quelconque, N.losange, N.rectangle, N.carre];

  if (rnd() < 0.65) {
    const target = pick(['quelconque', 'losange', 'rectangle', 'carre'], rnd);
    const letters = pick([['A', 'B', 'C', 'D'], ['E', 'F', 'G', 'H'], ['M', 'N', 'P', 'Q']], rnd);
    return {
      t: C.geomQuadNaturePrompt,
      a: N[target],
      tag: C.geomQuadTag,
      svg: svgSpecialQuad(target, letters, ctx.lang),
      choices: strChoices(all, rnd),
      source: '6e-dec2026:geom-quad'
    };
  }

  const def = pick([
    { t: C.geomQuadDefSquare, a: N.carre },
    { t: C.geomQuadDefRhombus, a: N.losange },
    { t: C.geomQuadDefRect, a: N.rectangle },
    { t: C.geomQuadSquareAlso, a: N.losange }
  ], rnd);
  return {
    t: def.t,
    a: def.a,
    tag: C.geomQuadTag,
    choices: strChoices(all, rnd),
    source: '6e-dec2026:geom-quad'
  };
}

const GEOM_WEIGHTS = [
  [gGeomCircle, 30],
  [gGeomPolygon, 20],
  [gGeomTriangle, 28],
  [gGeomQuad, 22]
];

export function gGeom(level, ctx) {
  const tier = pvTier(level, ctx);
  return weighted(GEOM_WEIGHTS, ctx.rnd)(tier, ctx);
}
