/** 6e extension of the collège programme: proportionnalité, probabilités, angles et symétrie, pensée informatique (BO n° 16 du 17 avril 2025). Every item carries `source` and a step-by-step French `exp`. No DOM. */

import { svgAngleKind } from './geom-svg.js';
import { fr, rint, pick, shuffle } from './gen-util.js';
import { strChoices } from './college-util.js';

/* ============================================================================
 * 6e EXTENSION — Proportionnalité, Probabilités, Angles/Symétrie, Pensée info
 * ============================================================================ */

export function gProp6(_level, ctx) {
  const rnd = ctx.rnd;
  const en = ctx.lang === 'en';
  const branch = rint(0, 3, rnd);

  if (branch === 0) {
    // Proportionnalité : retour à l'unité ou linéarité multiplicative
    const unitPrice = pick([2, 3, 4, 5, 6, 7, 8, 9, 1.5, 2.5], rnd);
    const q1 = rint(2, 6, rnd);
    const q2 = q1 + rint(2, 7, rnd);
    const p1 = Math.round(unitPrice * q1 * 100) / 100;
    const p2 = Math.round(unitPrice * q2 * 100) / 100;
    const items = en ? ['notebooks', 'pens', 'apples', 'tickets'] : ['cahiers', 'stylos', 'pommes', 'billets'];
    const obj = pick(items, rnd);
    return {
      t: en
        ? `${q1} ${obj} cost ${fr(p1)} €. Cost of ${q2} ${obj} (€)?`
        : `${q1} ${obj} coûtent ${fr(p1)} €. Prix de ${q2} ${obj} (€) ?`,
      a: p2,
      tag: en ? 'Proportionality' : 'Proportionnalité',
      source: '6e-bo2025:prop',
      exp: `Retour à l'unité : 1 unité coûte ${fr(p1)} ÷ ${q1} = ${fr(unitPrice)} €, donc ${q2} coûtent ${q2} × ${fr(unitPrice)} = ${fr(p2)} €.`
    };
  }

  if (branch === 1) {
    // Probabilités simples en 6e (équiprobabilité, fraction irréductible ou décimal simple)
    const scenarios = [
      { tot: 6, fav: 3, descFr: 'un nombre pair sur un dé à 6 faces', descEn: 'an even number on a 6-sided die', f: '1/2', d: '0,5' },
      { tot: 6, fav: 2, descFr: 'un multiple de 3 sur un dé à 6 faces', descEn: 'a multiple of 3 on a 6-sided die', f: '1/3', d: '1/3' },
      { tot: 6, fav: 1, descFr: 'le 6 sur un dé à 6 faces', descEn: 'rolling a 6 on a 6-sided die', f: '1/6', d: '1/6' },
      { tot: 10, fav: 3, descFr: '3 billes rouges parmi 10 billes', descEn: '3 red marbles out of 10', f: '3/10', d: '0,3' },
      { tot: 10, fav: 7, descFr: '7 billes bleues parmi 10 billes', descEn: '7 blue marbles out of 10', f: '7/10', d: '0,7' },
      { tot: 8, fav: 2, descFr: '2 jetons verts parmi 8 jetons', descEn: '2 green tokens out of 8', f: '1/4', d: '0,25' },
      { tot: 4, fav: 3, descFr: '3 cartes gagnantes sur 4', descEn: '3 winning cards out of 4', f: '3/4', d: '0,75' },
      { tot: 5, fav: 2, descFr: '2 boules noires parmi 5 boules', descEn: '2 black balls out of 5', f: '2/5', d: '0,4' }
    ];
    const sc = pick(scenarios, rnd);
    const allFracs = ['1/2', '1/3', '1/4', '3/4', '1/6', '2/5', '3/10', '7/10'];
    const distractors = shuffle(allFracs.filter((x) => x !== sc.f), rnd).slice(0, 3);
    return {
      t: en ? `Probability of ${sc.descEn}?` : `Probabilité : ${sc.descFr} ?`,
      a: sc.f,
      tag: en ? 'Probability' : 'Probabilités',
      choices: strChoices([sc.f, ...distractors], rnd),
      source: '6e-bo2025:proba',
      exp: `Il y a ${sc.fav} issue(s) favorable(s) sur ${sc.tot} issues équiprobables, soit ${sc.fav}/${sc.tot} = ${sc.f}.`
    };
  }

  if (branch === 2) {
    // Angles (aigu, droit, obtus, plat) avec SVG ou symétrie axiale
    if (rnd() < 0.65) {
      const kind = pick(['aigu', 'droit', 'obtus', 'plat'], rnd);
      const mapFr = { aigu: 'Angle aigu', droit: 'Angle droit', obtus: 'Angle obtus', plat: 'Angle plat' };
      const mapEn = { aigu: 'Acute angle', droit: 'Right angle', obtus: 'Obtuse angle', plat: 'Straight angle' };
      const M = en ? mapEn : mapFr;
      const expMap = {
        aigu: 'Un angle aigu est compris entre 0° et 90°.',
        droit: 'Un angle droit mesure exactement 90° (codé par un petit carré).',
        obtus: 'Un angle obtus est compris entre 90° et 180°.',
        plat: 'Un angle plat mesure exactement 180° (les deux côtés sont alignés).'
      };
      return {
        t: en ? 'What type of angle is this?' : 'Quelle est la nature de cet angle ?',
        a: M[kind],
        tag: en ? 'Angles' : 'Angles',
        svg: svgAngleKind(kind),
        choices: strChoices([M.aigu, M.droit, M.obtus, M.plat], rnd),
        source: '6e-bo2025:angles-sym',
        exp: expMap[kind]
      };
    }
    // Symétrie axiale / médiatrice
    const symQs = [
      {
        fr: 'La médiatrice du segment [AB] est la droite…',
        en: 'The perpendicular bisector of [AB] is…',
        okFr: 'perpendiculaire à [AB] en son milieu',
        okEn: 'perpendicular to [AB] at its midpoint',
        dFr: ['parallèle à [AB]', 'qui passe par A et B', 'qui relie A au milieu'],
        dEn: ['parallel to [AB]', 'passing through A and B', 'connecting A to the midpoint'],
        exp: 'Par définition, la médiatrice de [AB] coupe [AB] perpendiculairement en son milieu.'
      },
      {
        fr: 'Si M est sur la médiatrice de [AB], alors…',
        en: 'If M lies on the perp. bisector of [AB], then…',
        okFr: 'MA = MB',
        okEn: 'MA = MB',
        dFr: ['MA = AB', 'MA = 2 × MB', 'M est le milieu de [AB]'],
        dEn: ['MA = AB', 'MA = 2 × MB', 'M is the midpoint of [AB]'],
        exp: 'Tout point de la médiatrice de [AB] est équidistant de A et de B : MA = MB.'
      },
      {
        fr: 'La symétrie axiale conserve toujours…',
        en: 'Axial symmetry always preserves…',
        okFr: 'les longueurs et les angles',
        okEn: 'lengths and angles',
        dFr: ['seulement les longueurs', 'seulement les angles', 'rien du tout'],
        dEn: ['only lengths', 'only angles', 'nothing'],
        exp: 'La symétrie axiale conserve les longueurs, l’alignement, les angles et les aires.'
      }
    ];
    const sq = pick(symQs, rnd);
    return {
      t: en ? sq.en : sq.fr,
      a: en ? sq.okEn : sq.okFr,
      tag: en ? 'Symmetry & Bisector' : 'Symétrie & Médiatrice',
      choices: strChoices(en ? [sq.okEn, ...sq.dEn] : [sq.okFr, ...sq.dFr], rnd),
      source: '6e-bo2025:angles-sym',
      exp: sq.exp
    };
  }

  // Pensée informatique 6e (séquence / boucle simple)
  const start = rint(2, 12, rnd);
  const step = rint(2, 6, rnd);
  const reps = rint(3, 6, rnd);
  const ans = start + step * reps;
  return {
    t: en
      ? `x ← ${start}. Repeat ${reps} times: x ← x + ${step}. Final x?`
      : `x ← ${start}. Répéter ${reps} fois : x ← x + ${step}. Valeur de x ?`,
    a: ans,
    tag: en ? 'Algorithm' : 'Algorithme',
    source: '6e-bo2025:algo',
    exp: `On part de ${start} et on ajoute ${step} exactement ${reps} fois : ${start} + ${reps} × ${step} = ${start} + ${reps * step} = ${ans}.`
  };
}
