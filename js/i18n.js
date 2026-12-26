import { fr } from './gen-util.js';
import { sgn, par, sup, affine } from './college-util.js';

/** Nothing when no name was typed: every line below reads well without one. */
const named = (sep, name) => (name ? sep + name : '');

export const STR = {
  fr: {
    htmlLang: 'fr',
    title: 'Calcul Flash',
    description: 'Calcul mental arcade dans le navigateur. 60 secondes. Rien n’est envoyé.',
    skip: 'Aller au jeu',
    noscript: 'Cette page a besoin de JavaScript pour poser les calculs.',
    muteOn: 'Couper le son',
    muteOff: 'Activer le son',
    tagline: (name) => 'Le chrono tourne. À toi de jouer' + named(', ', name) + ' !',
    whoEyebrow: "Qui joue aujourd'hui ?",
    namePh: 'Ton prénom',
    ageEyebrow: 'Ton âge',
    ageHintFallback: "Les calculs s'adaptent à ton âge.",
    go: "C'EST PARTI",
    gradeEyebrow: 'Classe (collège 6e → 3e)',
    gradeGroup: 'Classe',
    setup1: '1 — Choisis ton entraînement',
    setup2: (age) => '2 — Niveau de difficulté (calibré pour ' + age + ' ans)',
    setup3: '3 — Durée de la manche',
    play: 'JOUER',
    changePlayer: 'Changer de joueur',
    time: 'Temps',
    score: 'Score',
    level: (n) => 'Palier ' + n,
    typeAnswer: 'Tape ta réponse',
    pickAnswer: 'Touche la bonne réponse',
    pickOne: (label) => 'Réponse : ' + label,
    ok: 'OK',
    points: 'points',
    justes: 'justes',
    reussite: 'réussite',
    perCalc: 'par calcul',
    challenges: 'Les défis de cette manche',
    recap: 'À revoir tranquillement',
    again: 'REJOUER',
    back: "Changer d'entraînement",
    newRecord: 'points — NOUVEAU RECORD !',
    recordLine: (diffName, rec, top) => 'points  ·  record ' + diffName + ' : ' + rec + '  ·  palier ' + top,
    years: (n) => n + ' ans',
    levelOf: (top, max) => 'palier ' + top + '/' + max,
    nCalcs: (n) => n + ' calculs posés',
    durS: (n) => n + ' s',
    dur2min: '2 min',
    privacy: "Rien n'est envoyé. Pas de compte, pas de pub.",
    version: 'version',
    reload: 'Recharger la dernière version',
    update: 'Une nouvelle version est sur le serveur.',
    langGroup: 'Langue',
    fam: {
      tables: 'Tables ×',
      addsub: 'Additions éclair',
      comp: 'Compléments',
      deci: 'Décimaux',
      frac: 'Fractions & %',
      mes: 'Mesures',
      div: 'Division',
      geom: 'Géométrie',
      prop6: 'Prop., Probas & Algo',
      malin: 'Calcul malin',
      rel5: 'Nombres relatifs',
      frac5: 'Fractions & Premiers',
      lit5: 'Calcul littéral',
      ogd5: 'Prop., Stats & Probas',
      geom5: 'Angles, Symétrie & Solides',
      algo5: 'Pensée informatique',
      rel4: 'Relatifs, Fractions & Puiss.',
      lit4: 'Littéral & Équations',
      ogd4: 'Vitesses, Stats & Probas',
      pyth4: 'Pythagore & Cosinus',
      geom4: 'Transf. & Solides',
      algo4: 'Algorithmique',
      arith3: 'Arithmétique & Racines',
      lit3: 'Identités & Inéquations',
      fonc3: 'Fonctions, Stats & Probas',
      thal3: 'Thalès & Trigonométrie',
      geom3: 'Homothéties & Sphère',
      algo3: 'Programmes & Algo',
      mix: 'Mélange total'
    },
    modeHint: {
      tables: "jusqu'à 12, et divisions",
      addsub: '+ et −, retenues, gauche à droite',
      comp: 'à 100 et à 1000',
      deci: '×10, ×0,1, rangs, virgules, euros',
      frac: '3/4 de 40, 25 % de 60',
      mes: 'm, kg, L, €, durées, aires',
      div: 'multiples, critères 2–10, euclidienne',
      geom: 'cercles, disques, triangles, quadrilatères',
      prop6: 'retour à l’unité, probas, angles, Scratch',
      malin: '× 5, × 9, × 11, × 25, carrés, doubles',
      rel5: 'opposé, comparaison, +, −, priorités',
      frac5: 'fractions égales, +, simplifier, nombres premiers',
      lit5: 'substituer, réduire, distributivité, égalités',
      ogd5: 'échelles, %, moyenne, événement contraire',
      geom5: '180°, inégalité, symétrie centrale, parallélogrammes',
      algo5: 'variables, si… alors… sinon, boucles',
      rel4: '×/÷ relatifs, fractions, 10ⁿ, écriture scientifique',
      lit4: 'développer, factoriser, équations ax + b = c',
      ogd4: 'vitesse v = d/t, km/h ↔ m/s, médiane, probas',
      pyth4: 'hypoténuse, côté, réciproque, cosinus',
      geom4: 'translation, rotation, agrandissement, pyramides',
      algo4: 'boucles accumulatrices et tests composés',
      arith3: 'facteurs premiers, PGCD, √a, puissances',
      lit3: 'a² − b², produit nul, x² = a, inéquations',
      fonc3: 'images, antécédents, affines, ±t %, 2 épreuves',
      thal3: 'Thalès classique/papillon, réciproque, sin/cos/tan',
      geom3: 'homothéties k / k² / k³, sphère, sections',
      algo3: 'programmes de calcul et blocs paramétrés',
      mix: 'tous les chapitres de la classe, sans prévenir'
    },
    diff: {
      facile: '🙂 Facile',
      moyen: '😃 Moyen',
      expert: '🤩 Expert'
    },
    diffHint: {
      facile: 'petits nombres, 2 s de pénalité',
      moyen: 'niveau 6e, 3 s de pénalité',
      expert: 'gros nombres, nombres relatifs, 4 s de pénalité, points doublés'
    },
    diffName: { facile: 'Facile', moyen: 'Moyen', expert: 'Expert' },
    ageHint: {
      8: "Tables jusqu'à 7, additions à deux chiffres, compléments à 10 et à 100.",
      9: "Tables jusqu'à 9, soustractions avec retenue, compléments à 100.",
      10: "Tables jusqu'à 10, divisions, compléments à 1000, premiers décimaux.",
      11: "Niveau 6e : tables jusqu'à 12, divisions, décimaux, ×10 et ×100.",
      12: 'Niveau 5e : grands nombres, décimaux, et nombres relatifs en Expert.',
      13: 'Calcul rapide sur trois chiffres, décimaux et relatifs.',
      14: 'Le niveau le plus costaud : tout y passe, et vite.'
    },
    celeb: {
      feu: { title: "FEU D'ARTIFICE !", sub: (acc) => acc + " % de réussite — c'est le sommet." },
      etoiles: { title: "PLUIE D'ÉTOILES", sub: (acc) => acc + " % — il s'en est fallu de peu !" },
      confettis: { title: 'CONFETTIS !', sub: (acc) => acc + ' % — solide, on vise 90 % maintenant.' }
    },
    praise: {
      fast: (name) => 'Rapide ET juste. Franchement, bravo' + named(' ', name) + '. 👑',
      accurate: (name) => 'Presque tout juste' + named(', ', name) + ' ! Maintenant, essaie de gagner une seconde par calcul.',
      ok: 'Bonne manche. Regarde les calculs ci-dessous et retente ta chance.',
      slow: (name) => 'Ralentis un peu' + named(', ', name) + " : la précision d'abord, la vitesse viendra toute seule.",
      next: ' On passe au niveau au-dessus ?',
      streak: (n) => ' Meilleure série : ' + n + " d'affilée !"
    }
  },
  en: {
    htmlLang: 'en',
    title: 'Calcul Flash',
    description: 'Arcade mental math in the browser. 60 seconds. Nothing is uploaded.',
    skip: 'Skip to game',
    noscript: 'This page needs JavaScript to ask the questions.',
    muteOn: 'Mute',
    muteOff: 'Unmute',
    tagline: (name) => 'The clock is running. Your turn' + named(', ', name) + '!',
    whoEyebrow: "Who's playing today?",
    namePh: 'First name',
    ageEyebrow: 'Your age',
    ageHintFallback: 'The sums adapt to your age.',
    go: "LET'S GO",
    gradeEyebrow: 'Grade (collège 6e → 3e)',
    gradeGroup: 'Grade',
    setup1: '1 — Pick your drill',
    setup2: (age) => '2 — Difficulty (calibrated for age ' + age + ')',
    setup3: '3 — Round length',
    play: 'PLAY',
    changePlayer: 'Change player',
    time: 'Time',
    score: 'Score',
    level: (n) => 'Level ' + n,
    typeAnswer: 'Type your answer',
    pickAnswer: 'Tap the right answer',
    pickOne: (label) => 'Answer: ' + label,
    ok: 'OK',
    points: 'points',
    justes: 'correct',
    reussite: 'accuracy',
    perCalc: 'per sum',
    challenges: 'This round',
    recap: 'Look over these quietly',
    again: 'PLAY AGAIN',
    back: 'Change drill',
    newRecord: 'points — NEW RECORD!',
    recordLine: (diffName, rec, top) => 'points  ·  ' + diffName + ' record: ' + rec + '  ·  level ' + top,
    years: (n) => n + ' years',
    levelOf: (top, max) => 'level ' + top + '/' + max,
    nCalcs: (n) => n + ' questions',
    durS: (n) => n + ' s',
    dur2min: '2 min',
    privacy: 'Nothing is uploaded. No account, no ads.',
    version: 'version',
    reload: 'Reload latest version',
    update: 'A new version is on the server.',
    langGroup: 'Language',
    fam: {
      tables: 'Times tables',
      addsub: 'Lightning +/−',
      comp: 'Complements',
      deci: 'Decimals',
      frac: 'Fractions & %',
      mes: 'Measures',
      div: 'Division',
      geom: 'Geometry',
      prop6: 'Prop., Proba & Algo',
      malin: 'Smart tricks',
      rel5: 'Signed numbers',
      frac5: 'Fractions & Primes',
      lit5: 'Algebra basics',
      ogd5: 'Prop., Stats & Proba',
      geom5: 'Angles, Symmetry & Solids',
      algo5: 'Algorithms',
      rel4: 'Signed, Fractions & Powers',
      lit4: 'Algebra & Equations',
      ogd4: 'Speed, Stats & Proba',
      pyth4: 'Pythagoras & Cosine',
      geom4: 'Transforms & Solids',
      algo4: 'Algorithms',
      arith3: 'Arithmetic & Roots',
      lit3: 'Identities & Inequalities',
      fonc3: 'Functions, Stats & Proba',
      thal3: 'Thales & Trigonometry',
      geom3: 'Homotheties & Spheres',
      algo3: 'Programs & Algo',
      mix: 'Full mix'
    },
    modeHint: {
      tables: 'up to 12, and division',
      addsub: '+ and −, regrouping, left to right',
      comp: 'make 100 and 1000',
      deci: '×10, ×0,1, places, commas, euros',
      frac: '3/4 of 40, 25% of 60',
      mes: 'm, kg, L, €, time, area',
      div: 'multiples, divisibility 2–10, remainders',
      geom: 'circles, disks, triangles, quadrilaterals',
      prop6: 'unitary method, probability, angles, Scratch',
      malin: '× 5, × 9, × 11, × 25, squares, doubles',
      rel5: 'opposites, comparing, +, −, order of ops',
      frac5: 'equivalent fractions, +, simplify, prime numbers',
      lit5: 'substitution, simplify, expand, test equalities',
      ogd5: 'scales, %, mean, complementary events',
      geom5: '180°, triangle inequality, central symmetry, parallelograms',
      algo5: 'variables, if… then… else, loops',
      rel4: '×/÷ signed, fractions, 10ⁿ, scientific notation',
      lit4: 'expand, factor, linear equations ax + b = c',
      ogd4: 'speed v = d/t, km/h ↔ m/s, median, probability',
      pyth4: 'hypotenuse, legs, converse, cosine',
      geom4: 'translation, rotation, scaling, pyramids',
      algo4: 'accumulator loops and compound conditions',
      arith3: 'prime factors, GCD, √a, integer exponents',
      lit3: 'a² − b², zero product, x² = a, inequalities',
      fonc3: 'images, pre-images, affine, ±t%, 2-step proba',
      thal3: 'Thales classic/butterfly, converse, sin/cos/tan',
      geom3: 'homotheties k / k² / k³, spheres, cross-sections',
      algo3: 'calculation programs and parameterized blocks',
      mix: 'all chapters of this grade, no warning'
    },
    diff: {
      facile: '🙂 Easy',
      moyen: '😃 Medium',
      expert: '🤩 Expert'
    },
    diffHint: {
      facile: 'small numbers, 2 s penalty',
      moyen: 'year-7 level, 3 s penalty',
      expert: 'big numbers, negatives, 4 s penalty, double points'
    },
    diffName: { facile: 'Easy', moyen: 'Medium', expert: 'Expert' },
    ageHint: {
      8: 'Tables to 7, two-digit addition, make 10 and 100.',
      9: 'Tables to 9, subtraction with regrouping, make 100.',
      10: 'Tables to 10, division, make 1000, first decimals.',
      11: 'Year 7: tables to 12, division, decimals, ×10 and ×100.',
      12: 'Year 8: large numbers, decimals, and negatives on Expert.',
      13: 'Three-digit speed, decimals and negatives.',
      14: 'The hardest setting: everything, and fast.'
    },
    celeb: {
      feu: { title: 'FIREWORKS!', sub: (acc) => acc + '% correct — the top.' },
      etoiles: { title: 'STAR SHOWER', sub: (acc) => acc + '% — so close!' },
      confettis: { title: 'CONFETTI!', sub: (acc) => acc + '% — solid. Next stop 90%.' }
    },
    praise: {
      fast: (name) => 'Fast AND right. Honestly, well done' + named(' ', name) + '. 👑',
      accurate: (name) => 'Almost all correct' + named(', ', name) + '! Now try to shave a second off each sum.',
      ok: 'Good round. Look at the sums below and have another go.',
      slow: (name) => 'Slow down a bit' + named(', ', name) + ': accuracy first, speed follows.',
      next: ' Ready for the next difficulty?',
      streak: (n) => ' Best streak: ' + n + ' in a row!'
    }
  }
};

export function t(lang, path) {
  const pack = STR[lang] || STR.fr;
  const parts = path.split('.');
  let cur = pack;
  for (const p of parts) cur = cur?.[p];
  return cur;
}

/**
 * Step-by-step explanations of the collège questions, shown in the recap.
 * One entry per explanation, the same keys in every language (test/explain.test.mjs).
 * An entry is a string or a function of the question's numbers.
 */
export const EXP = {
  fr: {
    prop6_1: ({ p1, q1, unitPrice, q2, p2 }) =>
      `Retour à l'unité : 1 unité coûte ${fr(p1)} ÷ ${q1} = ${fr(unitPrice)} €, donc ${q2} coûtent ${q2} × ${fr(unitPrice)} = ${fr(p2)} €.`,
    prop6_2: ({ sc }) =>
      `Il y a ${sc.fav} issue(s) favorable(s) sur ${sc.tot} issues équiprobables, soit ${sc.fav}/${sc.tot} = ${sc.f}.`,
    prop6_angle: ({ kind }) => ({
      aigu: 'Un angle aigu est compris entre 0° et 90°.',
      droit: 'Un angle droit mesure exactement 90° (codé par un petit carré).',
      obtus: 'Un angle obtus est compris entre 90° et 180°.',
      plat: 'Un angle plat mesure exactement 180° (les deux côtés sont alignés).'
    })[kind],
    prop6_4: 'Par définition, la médiatrice de [AB] coupe [AB] perpendiculairement en son milieu.',
    prop6_5: 'Tout point de la médiatrice de [AB] est équidistant de A et de B : MA = MB.',
    prop6_6: 'La symétrie axiale conserve les longueurs, l’alignement, les angles et les aires.',
    prop6_8: ({ start, step, reps, ans }) =>
      `On part de ${start} et on ajoute ${step} exactement ${reps} fois : ${start} + ${reps} × ${step} = ${start} + ${reps * step} = ${ans}.`,
    rel5_1: ({ x, y }) =>
      `Addition de relatifs : ${sgn(x)} + ${par(y)} = ${sgn(x + y)}.`,
    rel5_2: ({ b, a }) =>
      `Soustraire ${par(b)} revient à ajouter son opposé (+${Math.abs(b)}) : ${sgn(a)} + ${Math.abs(b)} = ${sgn(a - b)}.`,
    rel5_3: ({ a }) =>
      `L'opposé d'un nombre change son signe : l'opposé de ${fr(a)} est ${fr(-a)}.`,
    rel5_4: ({ mx, a, b }) =>
      `Sur une droite graduée, ${sgn(mx)} est situé à droite de ${sgn(Math.min(a, b))}, donc ${sgn(mx)} est le plus grand.`,
    rel5_5: ({ b, c, a }) =>
      `La multiplication est prioritaire : ${b} × ${c} = ${b * c}, puis ${a} + ${b * c} = ${a + b * c}.`,
    rel5_6: ({ a, b, c }) =>
      `On calcule d'abord entre parenthèses : ${a} + ${b} = ${a + b}, puis ${a + b} × ${c} = ${(a + b) * c}.`,
    frac5_1: ({ k, d, n }) =>
      `On multiplie le dénominateur par ${k} (${d} × ${k} = ${d * k}), donc on multiplie aussi le numérateur par ${k} : ${n} × ${k} = ${n * k}.`,
    frac5_2: ({ k, d2, n1, n2, numSum, g, simp, d1 }) =>
      k === 1
        ? `Même dénominateur ${d2} : (${n1} + ${n2})/${d2} = ${numSum}/${d2}${g > 1 ? ' = ' + simp : ''}.`
        : `On met au dénominateur ${d2} : ${n1}/${d1} = ${n1 * k}/${d2}, puis ${n1 * k}/${d2} + ${n2}/${d2} = ${numSum}/${d2}${g > 1 ? ' = ' + simp : ''}.`,
    frac5_3: ({ g, a, b, ok }) =>
      `On divise le numérateur et le dénominateur par ${g} : (${a}÷${g})/(${b}÷${g}) = ${ok}.`,
    frac5_4: ({ isPrime, n }) =>
      isPrime
      ? `${n} n'a exactement que deux diviseurs : 1 et ${n}, donc ${n} est premier.`
      : n === 1
        ? `1 n'a qu'un seul diviseur (lui-même), il n'est donc pas premier.`
        : `${n} possède d'autres diviseurs que 1 et ${n}, il n'est donc pas premier.`,
    lit5_1: ({ x, a, b }) =>
      `On remplace x par ${x} : ${a} × ${x} + ${b} = ${a * x} + ${b} = ${a * x + b}.`,
    lit5_2: ({ a, b, ok }) =>
      `On additionne les coefficients de x : (${a} + ${b})x = ${ok}.`,
    lit5_3: ({ k, a, ok }) =>
      `Distributivité : ${k}(x + ${a}) = ${k} × x + ${k} × ${a} = ${ok}.`,
    lit5_4: ({ a, xTest, b, lhs, truth, c }) =>
      `Membre de gauche : ${a} × ${xTest} + ${b} = ${lhs}. ${truth ? `Comme ${lhs} = ${c}, l'égalité est vraie.` : `Comme ${lhs} ≠ ${c}, l'égalité est fausse.`}`,
    ogd5_1: ({ e, cm, realM }) =>
      `1 cm représente ${e} cm = ${e / 100} m, donc ${cm} cm représentent ${cm} × ${e / 100} = ${realM} m.`,
    ogd5_2: ({ vals, m }) =>
      `Somme = ${vals.reduce((s, v) => s + v, 0)}, divisée par 4 valeurs : ${4 * m} ÷ 4 = ${m}.`,
    ogd5_3: ({ p, comp }) =>
      `La somme des probabilités vaut 1 : P(non A) = 1 − ${fr(p)} = ${fr(comp)}.`,
    ogd5_4: ({ k, tot, pct }) =>
      `${k}/${tot} = ${pct}/100 = ${pct} %.`,
    geom5_1: ({ a1, a2, a3 }) =>
      `Dans un triangle, la somme des angles vaut 180° : A = 180 − (${a1} + ${a2}) = 180 − ${a1 + a2} = ${a3}°.`,
    geom5_2: ({ sides, ok }) =>
      `Plus grand côté : ${sides[2]}. Somme des deux autres : ${sides[0]} + ${sides[1]} = ${sides[0] + sides[1]}. ${ok ? `Comme ${sides[2]} < ${sides[0] + sides[1]}, le triangle existe.` : `Comme ${sides[2]} ≥ ${sides[0] + sides[1]}, le triangle n'existe pas.`}`,
    geom5_3: 'Par définition de la symétrie centrale de centre O, O est le milieu de [AA′].',
    geom5_4: 'Une symétrie centrale de centre O est un demi-tour (180°) autour de O.',
    geom5_6: 'Les diagonales d’un parallélogramme se coupent toujours en leur milieu (centre de symétrie).',
    geom5_7: 'Un parallélogramme possédant un angle droit a ses 4 angles droits : c’est un rectangle.',
    geom5_8: 'Un parallélogramme dont les diagonales sont perpendiculaires est un losange.',
    geom5_10: ({ b, h }) =>
      `Aire du parallélogramme = base × hauteur = ${b} × ${h} = ${b * h} cm².`,
    geom5_11: ({ baseA, h }) =>
      `Volume d’un prisme droit = Aire de la base × hauteur = ${baseA} × ${h} = ${baseA * h} cm³.`,
    algo5_1: ({ x, thr, ans, add }) =>
      x > thr
      ? `Comme ${x} > ${thr}, on exécute la branche « alors » : 2 × ${x} = ${ans}.`
      : `Comme ${x} ≤ ${thr}, on exécute la branche « sinon » : ${x} + ${add} = ${ans}.`,
    rel4_1: ({ a, b }) =>
      `Règle des signes : ${a * b >= 0 ? 'même signe → produit positif' : 'signes contraires → produit négatif'}. ${par(a)} × ${par(b)} = ${sgn(a * b)}.`,
    rel4_2: ({ p, a, b }) =>
      `${par(p)} ÷ ${par(a)} = ${sgn(b)} car ${par(a)} × ${par(b)} = ${sgn(p)}.`,
    rel4_3: ({ isDiv, n2, d2, n1, d1, rn, rd, ok }) =>
      isDiv
        ? `Diviser par ${n2}/${d2} revient à multiplier par son inverse ${d2}/${n2} : (${n1}×${d2})/(${d1}×${n2}) = ${rn}/${rd} = ${ok}.`
        : `On multiplie numérateurs entre eux et dénominateurs entre eux : (${n1}×${n2})/(${d1}×${d2}) = ${rn}/${rd} = ${ok}.`,
    rel4_4: ({ m, n, sum }) =>
      `10ᵃ × 10ᵇ = 10ᵃ⁺ᵇ, donc 10${sup(m)} × 10${sup(n)} = 10${sup(sum)}.`,
    rel4_5: ({ valStr, ok }) =>
      `On écrit un nombre entre 1 et 10 multiplié par une puissance de 10 : ${valStr} = ${ok}.`,
    rel4_6: ({ base, exp, ans }) =>
      `${par(base)}${sup(exp)} = ${Array(exp).fill(par(base)).join(' × ')} = ${sgn(ans)}.`,
    lit4_1: ({ a, c, b, x }) =>
      `${a}x = ${sgn(c)} ${b > 0 ? '− ' + b : '+ ' + Math.abs(b)} = ${sgn(c - b)}, donc x = ${sgn(c - b)} ÷ ${a} = ${sgn(x)}.`,
    lit4_2: ({ a, c, d, b, x }) =>
      `On regroupe les x : (${a} − ${c})x = ${sgn(d)} − ${b}, soit ${affine(a - c, 0)} = ${sgn(d - b)}, donc x = ${sgn(x)}.`,
    lit4_3: ({ a, b, ok }) =>
      `(x + ${a})(x + ${b}) = x² + ${b}x + ${a}x + ${a * b} = ${ok}.`,
    lit4_4: ({ k, a, ok }) =>
      `Facteur commun ${k} : ${k}x + ${k * a} = ${k} × x + ${k} × ${a} = ${ok}.`,
    ogd4_1: ({ d, t, v }) =>
      `v = d ÷ t = ${fr(d)} ÷ ${fr(t)} = ${v} km/h.`,
    ogd4_2: ({ v, t, d }) =>
      `d = v × t = ${v} × ${fr(t)} = ${fr(d)} km.`,
    ogd4_3: ({ ms, kmh }) =>
      `1 m/s = 3,6 km/h, donc ${ms} × 3,6 = ${kmh} km/h.`,
    ogd4_4: ({ kmh, ms }) =>
      `Pour passer de km/h en m/s, on divise par 3,6 : ${kmh} ÷ 3,6 = ${ms} m/s.`,
    ogd4_5: ({ sorted, med }) =>
      `On range dans l'ordre croissant : ${sorted.join(' < ')}. La valeur centrale (3e sur 5) est ${med}.`,
    ogd4_6: ({ p1, p2, sum }) =>
      `A et B sont incompatibles, donc P(A ou B) = P(A) + P(B) = ${fr(p1)} + ${fr(p2)} = ${fr(sum)}.`,
    pyth4_1: ({ a, b, c }) =>
      `Pythagore : BC² = AB² + AC² = ${a}² + ${b}² = ${a * a} + ${b * b} = ${c * c}, donc BC = √${c * c} = ${c}.`,
    pyth4_2: ({ c, a, b }) =>
      `Pythagore : AC² = BC² − AB² = ${c}² − ${a}² = ${c * c} − ${a * a} = ${b * b}, donc AC = √${b * b} = ${b}.`,
    pyth4_3: ({ c, a, b, isRight }) =>
      `${c}² = ${c * c} et ${a}² + ${b}² = ${a * a + b * b}. ${isRight ? `Ils sont égaux : d'après la réciproque de Pythagore, il est rectangle.` : `Ils sont différents : d'après la contraposée, il n'est pas rectangle.`}`,
    pyth4_4: ({ b, c }) =>
      `cos(C) = côté adjacent / hypoténuse = AC / BC = ${b}/${c}.`,
    geom4_1: ({ b, h, vol }) =>
      `Volume d'une pyramide = (Aire de la base × hauteur) ÷ 3 = (${b} × ${h}) ÷ 3 = ${vol} cm³.`,
    geom4_2: 'Une translation fait glisser tous les points selon une même direction, un même sens et une même longueur.',
    geom4_3: 'Une rotation nécessite un centre, un angle et un sens de rotation.',
    geom4_5: ({ len, k, res }) =>
      `Les longueurs sont multipliées par le rapport k : ${len} × ${fr(k)} = ${fr(res)} cm.`,
    algo4_1: ({ s0, n, sum, ans }) =>
      `On part de ${s0} et on ajoute ${Array.from({ length: n }, (_, i) => i + 1).join(' + ')} = ${sum}, d'où s = ${ans}.`,
    algo4_2: ({ p0, m, n, ans }) =>
      `On multiplie ${p0} par ${m} exactement ${n} fois : ${p0} × ${m}${sup(n)} = ${ans}.`,
    algo4_3: ({ cond, x0, k, a, ans, b }) =>
      cond
        ? `Comme ${x0} ≥ ${k}, on applique 2 × ${x0} − ${a} = ${ans}.`
        : `Comme ${x0} < ${k}, on applique 3 × ${x0} + ${b} = ${ans}.`,
    algo4_4: ({ sides, step, ans }) =>
      `Le lutin avance ${sides} fois de ${step} pas : ${sides} × ${step} = ${ans}.`,
    arith3_1: ({ n, ok }) =>
      `Tous les facteurs doivent être premiers : ${n} = ${ok}.`,
    arith3_2: ({ a, g, p, b, q }) =>
      `${a} = ${g} × ${p} et ${b} = ${g} × ${q} avec ${p} et ${q} premiers entre eux, donc PGCD(${a} ; ${b}) = ${g}.`,
    arith3_3: ({ r }) =>
      `Comme ${r} ≥ 0 et ${r}² = ${r * r}, on a √${r * r} = ${r}.`,
    arith3_4: ({ r, r2 }) =>
      `√${r * r} = ${r} et √${r2 * r2} = ${r2}, donc ${r} + ${r2} = ${r + r2}.`,
    arith3_5: ({ a, b, diff }) =>
      `10ᵃ / 10ᵇ = 10ᵃ⁻ᵇ, donc 10${sup(a)} / 10${sup(b)} = 10${sup(diff)}.`,
    lit3_1: ({ b, ok }) =>
      `a² − b² = (a − b)(a + b) avec a = x et b = ${b} : x² − ${b * b} = ${ok}.`,
    lit3_2: ({ a, b }) =>
      `Un produit est nul si l'un des facteurs est nul : x − ${a} = 0 ⇒ x = ${a}, ou x + ${b} = 0 ⇒ x = −${b}.`,
    lit3_3: ({ r }) =>
      `Comme ${r * r} > 0, l'équation x² = ${r * r} admet deux solutions opposées : √${r * r} = ${r} et −${r}.`,
    lit3_4: ({ neg }) =>
      `Un carré est toujours positif ou nul, donc x² = ${sgn(neg)} n'a aucune solution réelle.`,
    lit3_5: ({ flip, a, ok }) =>
      flip
      ? `On divise par ${sgn(a)} < 0, donc on inverse le sens de l'inégalité : ${ok}.`
      : `On divise par ${a} > 0, le sens est conservé : ${ok}.`,
    fonc3_1: ({ x, a, bStr, y }) =>
      `f(${sgn(x)}) = ${sgn(a)} × ${par(x)} ${bStr} = ${sgn(a * x)} ${bStr} = ${sgn(y)}.`,
    fonc3_2: ({ a, bStr, y, b, x }) =>
      `On résout ${a}x${bStr} = ${sgn(y)} ⇒ ${a}x = ${sgn(y - b)} ⇒ x = ${sgn(x)}.`,
    fonc3_3: ({ up, pct, coeff }) =>
      `Coefficient = 1 ${up ? '+' : '−'} ${pct}/100 = 1 ${up ? '+' : '−'} ${fr(pct / 100)} = ${fr(coeff)}.`,
    fonc3_4: ({ hi, lo, span }) =>
      `Étendue = max − min = ${hi} − ${lo} = ${span}.`,
    fonc3_5: '4 issues équiprobables (PP, PF, FP, FF), 1 favorable : 1/4.',
    fonc3_6: '6 × 6 = 36 issues équiprobables, 1 seule donne (6 ; 6) : 1/36.',
    fonc3_7: 'Événement contraire de « 2 fois Pile » : 1 − 1/4 = 3/4.',
    thal3_1: ({ am, ab, mn, k, bc }) =>
      `Thalès : AM/AB = MN/BC ⇒ ${am}/${ab} = ${mn}/BC ⇒ BC = ${mn} × ${k} = ${bc}.`,
    thal3_2: ({ am, ab, bc, k, mn }) =>
      `Thalès : AM/AB = MN/BC ⇒ ${am}/${ab} = MN/${bc} ⇒ MN = ${bc} ÷ ${k} = ${mn}.`,
    thal3_3: ({ am, ab, k, an, ac, ok }) =>
      `AM/AB = ${am}/${ab} = 1/${k} et AN/AC = ${an}/${ac}. ${ok ? `Rapports égaux et points alignés dans le même ordre : (MN) // (BC).` : `Rapports différents : les droites ne sont pas parallèles.`}`,
    thal3_4: ({ fn, ok }) =>
      `${{ sin: 'sin(C) = opposé / hypoténuse = AB / BC', cos: 'cos(C) = adjacent / hypoténuse = AC / BC', tan: 'tan(C) = opposé / adjacent = AB / AC' }[fn]} = ${ok}.`,
    geom3_1: ({ k, area, res }) =>
      `Une homothétie de rapport k multiplie les aires par k² = (${fr(k)})² = ${fr(k * k)} : ${area} × ${fr(k * k)} = ${fr(res)} cm².`,
    geom3_2: ({ kAbs, vol, res }) =>
      `Les volumes sont multipliés par |k|³ = ${fr(kAbs)}³ = ${fr(kAbs ** 3)} : ${vol} × ${fr(kAbs ** 3)} = ${fr(res)} cm³.`,
    geom3_3: "Par formule du cours, l'aire d'une sphère de rayon R vaut 4πR².",
    geom3_4: "Par formule du cours, le volume d'une boule de rayon R vaut (4/3)πR³.",
    geom3_5: "Toute section plane d'une sphère est un cercle (ou un point si le plan est tangent).",
    geom3_6: "Couper un cône parallèlement à sa base circulaire donne un disque qui est une réduction de la base.",
    geom3_8: 'Les parallèles repèrent la latitude (Nord ou Sud) ; les méridiens repèrent la longitude (Est ou Ouest).',
    geom3_9: 'La longitude (Est ou Ouest) se mesure à partir du méridien de Greenwich (0°).',
    algo3_1: ({ x, a, b, ans }) =>
      `Étape 1 : ${x} + ${a} = ${x + a}. Étape 2 : (${x + a})² = ${(x + a) ** 2}. Étape 3 : ${(x + a) ** 2} − ${b} = ${ans}.`
  },
  en: {
    prop6_1: ({ p1, q1, unitPrice, q2, p2 }) =>
      `Unit rate: 1 item costs ${fr(p1)} ÷ ${q1} = ${fr(unitPrice)} €, so ${q2} cost ${q2} × ${fr(unitPrice)} = ${fr(p2)} €.`,
    prop6_2: ({ sc }) =>
      `${sc.fav} favourable outcome(s) out of ${sc.tot} equally likely outcomes: ${sc.fav}/${sc.tot} = ${sc.f}.`,
    prop6_angle: ({ kind }) => ({
      aigu: 'An acute angle measures between 0° and 90°.',
      droit: 'A right angle measures exactly 90° (marked with a small square).',
      obtus: 'An obtuse angle measures between 90° and 180°.',
      plat: 'A straight angle measures exactly 180° (its two sides are in line).'
    })[kind],
    prop6_4: 'By definition, the perpendicular bisector of [AB] crosses [AB] at a right angle at its midpoint.',
    prop6_5: 'Every point of the perpendicular bisector of [AB] is the same distance from A and B: MA = MB.',
    prop6_6: 'Axial symmetry preserves lengths, alignment, angles and areas.',
    prop6_8: ({ start, step, reps, ans }) =>
      `Start at ${start} and add ${step} exactly ${reps} times: ${start} + ${reps} × ${step} = ${start} + ${reps * step} = ${ans}.`,
    rel5_1: ({ x, y }) =>
      `Adding signed numbers: ${sgn(x)} + ${par(y)} = ${sgn(x + y)}.`,
    rel5_2: ({ b, a }) =>
      `Subtracting ${par(b)} means adding its opposite (+${Math.abs(b)}): ${sgn(a)} + ${Math.abs(b)} = ${sgn(a - b)}.`,
    rel5_3: ({ a }) =>
      `The opposite of a number has the other sign: the opposite of ${fr(a)} is ${fr(-a)}.`,
    rel5_4: ({ mx, a, b }) =>
      `On a number line, ${sgn(mx)} lies to the right of ${sgn(Math.min(a, b))}, so ${sgn(mx)} is the greater.`,
    rel5_5: ({ b, c, a }) =>
      `Multiplication comes first: ${b} × ${c} = ${b * c}, then ${a} + ${b * c} = ${a + b * c}.`,
    rel5_6: ({ a, b, c }) =>
      `Brackets first: ${a} + ${b} = ${a + b}, then ${a + b} × ${c} = ${(a + b) * c}.`,
    frac5_1: ({ k, d, n }) =>
      `The denominator is multiplied by ${k} (${d} × ${k} = ${d * k}), so the numerator is too: ${n} × ${k} = ${n * k}.`,
    frac5_2: ({ k, d2, n1, n2, numSum, g, simp, d1 }) =>
      k === 1
        ? `Same denominator ${d2}: (${n1} + ${n2})/${d2} = ${numSum}/${d2}${g > 1 ? ' = ' + simp : ''}.`
        : `Rewrite over ${d2}: ${n1}/${d1} = ${n1 * k}/${d2}, then ${n1 * k}/${d2} + ${n2}/${d2} = ${numSum}/${d2}${g > 1 ? ' = ' + simp : ''}.`,
    frac5_3: ({ g, a, b, ok }) =>
      `Divide the numerator and the denominator by ${g}: (${a}÷${g})/(${b}÷${g}) = ${ok}.`,
    frac5_4: ({ isPrime, n }) =>
      isPrime
      ? `${n} has exactly two divisors, 1 and ${n}, so ${n} is prime.`
      : n === 1
        ? `1 has only one divisor (itself), so it is not prime.`
        : `${n} has divisors other than 1 and ${n}, so it is not prime.`,
    lit5_1: ({ x, a, b }) =>
      `Replace x with ${x}: ${a} × ${x} + ${b} = ${a * x} + ${b} = ${a * x + b}.`,
    lit5_2: ({ a, b, ok }) =>
      `Add the coefficients of x: (${a} + ${b})x = ${ok}.`,
    lit5_3: ({ k, a, ok }) =>
      `Distributivity: ${k}(x + ${a}) = ${k} × x + ${k} × ${a} = ${ok}.`,
    lit5_4: ({ a, xTest, b, lhs, truth, c }) =>
      `Left-hand side: ${a} × ${xTest} + ${b} = ${lhs}. ${truth ? `Since ${lhs} = ${c}, the equality is true.` : `Since ${lhs} ≠ ${c}, the equality is false.`}`,
    ogd5_1: ({ e, cm, realM }) =>
      `1 cm stands for ${e} cm = ${e / 100} m, so ${cm} cm stand for ${cm} × ${e / 100} = ${realM} m.`,
    ogd5_2: ({ vals, m }) =>
      `Sum = ${vals.reduce((s, v) => s + v, 0)}, divided by 4 values: ${4 * m} ÷ 4 = ${m}.`,
    ogd5_3: ({ p, comp }) =>
      `Probabilities add up to 1: P(not A) = 1 − ${fr(p)} = ${fr(comp)}.`,
    ogd5_4: ({ k, tot, pct }) =>
      `${k}/${tot} = ${pct}/100 = ${pct} %.`,
    geom5_1: ({ a1, a2, a3 }) =>
      `The angles of a triangle add up to 180°: A = 180 − (${a1} + ${a2}) = 180 − ${a1 + a2} = ${a3}°.`,
    geom5_2: ({ sides, ok }) =>
      `Longest side: ${sides[2]}. Sum of the other two: ${sides[0]} + ${sides[1]} = ${sides[0] + sides[1]}. ${ok ? `Since ${sides[2]} < ${sides[0] + sides[1]}, the triangle exists.` : `Since ${sides[2]} ≥ ${sides[0] + sides[1]}, the triangle does not exist.`}`,
    geom5_3: 'By definition of the central symmetry about O, O is the midpoint of [AA′].',
    geom5_4: 'A central symmetry about O is a half-turn (180°) around O.',
    geom5_6: 'The diagonals of a parallelogram always bisect each other (centre of symmetry).',
    geom5_7: 'A parallelogram with one right angle has 4 right angles: it is a rectangle.',
    geom5_8: 'A parallelogram whose diagonals are perpendicular is a rhombus.',
    geom5_10: ({ b, h }) =>
      `Area of a parallelogram = base × height = ${b} × ${h} = ${b * h} cm².`,
    geom5_11: ({ baseA, h }) =>
      `Volume of a right prism = base area × height = ${baseA} × ${h} = ${baseA * h} cm³.`,
    algo5_1: ({ x, thr, add, ans }) =>
      x > thr
      ? `Since ${x} > ${thr}, the "then" branch runs: 2 × ${x} = ${ans}.`
      : `Since ${x} ≤ ${thr}, the "else" branch runs: ${x} + ${add} = ${ans}.`,
    rel4_1: ({ a, b }) =>
      `Sign rule: ${a * b >= 0 ? 'same signs → positive product' : 'opposite signs → negative product'}. ${par(a)} × ${par(b)} = ${sgn(a * b)}.`,
    rel4_2: ({ p, a, b }) =>
      `${par(p)} ÷ ${par(a)} = ${sgn(b)} because ${par(a)} × ${par(b)} = ${sgn(p)}.`,
    rel4_3: ({ isDiv, n2, d2, n1, d1, rn, rd, ok }) =>
      isDiv
        ? `Dividing by ${n2}/${d2} means multiplying by its reciprocal ${d2}/${n2}: (${n1}×${d2})/(${d1}×${n2}) = ${rn}/${rd} = ${ok}.`
        : `Multiply numerators together and denominators together: (${n1}×${n2})/(${d1}×${d2}) = ${rn}/${rd} = ${ok}.`,
    rel4_4: ({ m, n, sum }) =>
      `10ᵃ × 10ᵇ = 10ᵃ⁺ᵇ, so 10${sup(m)} × 10${sup(n)} = 10${sup(sum)}.`,
    rel4_5: ({ valStr, ok }) =>
      `Write a number between 1 and 10 times a power of 10: ${valStr} = ${ok}.`,
    rel4_6: ({ base, exp, ans }) =>
      `${par(base)}${sup(exp)} = ${Array(exp).fill(par(base)).join(' × ')} = ${sgn(ans)}.`,
    lit4_1: ({ a, c, b, x }) =>
      `${a}x = ${sgn(c)} ${b > 0 ? '− ' + b : '+ ' + Math.abs(b)} = ${sgn(c - b)}, so x = ${sgn(c - b)} ÷ ${a} = ${sgn(x)}.`,
    lit4_2: ({ a, c, d, b, x }) =>
      `Collect the x terms: (${a} − ${c})x = ${sgn(d)} − ${b}, so ${affine(a - c, 0)} = ${sgn(d - b)}, hence x = ${sgn(x)}.`,
    lit4_3: ({ a, b, ok }) =>
      `(x + ${a})(x + ${b}) = x² + ${b}x + ${a}x + ${a * b} = ${ok}.`,
    lit4_4: ({ k, a, ok }) =>
      `Common factor ${k}: ${k}x + ${k * a} = ${k} × x + ${k} × ${a} = ${ok}.`,
    ogd4_1: ({ d, t, v }) =>
      `v = d ÷ t = ${fr(d)} ÷ ${fr(t)} = ${v} km/h.`,
    ogd4_2: ({ v, t, d }) =>
      `d = v × t = ${v} × ${fr(t)} = ${fr(d)} km.`,
    ogd4_3: ({ ms, kmh }) =>
      `1 m/s = 3,6 km/h, so ${ms} × 3,6 = ${kmh} km/h.`,
    ogd4_4: ({ kmh, ms }) =>
      `To go from km/h to m/s, divide by 3,6: ${kmh} ÷ 3,6 = ${ms} m/s.`,
    ogd4_5: ({ sorted, med }) =>
      `In increasing order: ${sorted.join(' < ')}. The middle value (3rd of 5) is ${med}.`,
    ogd4_6: ({ p1, p2, sum }) =>
      `A and B are disjoint, so P(A or B) = P(A) + P(B) = ${fr(p1)} + ${fr(p2)} = ${fr(sum)}.`,
    pyth4_1: ({ a, b, c }) =>
      `Pythagoras: BC² = AB² + AC² = ${a}² + ${b}² = ${a * a} + ${b * b} = ${c * c}, so BC = √${c * c} = ${c}.`,
    pyth4_2: ({ c, a, b }) =>
      `Pythagoras: AC² = BC² − AB² = ${c}² − ${a}² = ${c * c} − ${a * a} = ${b * b}, so AC = √${b * b} = ${b}.`,
    pyth4_3: ({ c, a, b, isRight }) =>
      `${c}² = ${c * c} and ${a}² + ${b}² = ${a * a + b * b}. ${isRight ? `They are equal: by the converse of Pythagoras, it is a right triangle.` : `They differ: by the contrapositive, it is not a right triangle.`}`,
    pyth4_4: ({ b, c }) =>
      `cos(C) = adjacent side / hypotenuse = AC / BC = ${b}/${c}.`,
    geom4_1: ({ b, h, vol }) =>
      `Volume of a pyramid = (base area × height) ÷ 3 = (${b} × ${h}) ÷ 3 = ${vol} cm³.`,
    geom4_2: 'A translation slides every point in the same direction, the same way and by the same length.',
    geom4_3: 'A rotation needs a centre, an angle and a direction of rotation.',
    geom4_5: ({ len, k, res }) =>
      `Lengths are multiplied by the ratio k: ${len} × ${fr(k)} = ${fr(res)} cm.`,
    algo4_1: ({ s0, n, sum, ans }) =>
      `Start at ${s0} and add ${Array.from({ length: n }, (_, i) => i + 1).join(' + ')} = ${sum}, so s = ${ans}.`,
    algo4_2: ({ p0, m, n, ans }) =>
      `Multiply ${p0} by ${m} exactly ${n} times: ${p0} × ${m}${sup(n)} = ${ans}.`,
    algo4_3: ({ cond, x0, k, a, b, ans }) =>
      cond
        ? `Since ${x0} ≥ ${k}, apply 2 × ${x0} − ${a} = ${ans}.`
        : `Since ${x0} < ${k}, apply 3 × ${x0} + ${b} = ${ans}.`,
    algo4_4: ({ sides, step, ans }) =>
      `The sprite moves ${step} steps ${sides} times: ${sides} × ${step} = ${ans}.`,
    arith3_1: ({ n, ok }) =>
      `Every factor must be prime: ${n} = ${ok}.`,
    arith3_2: ({ a, g, p, b, q }) =>
      `${a} = ${g} × ${p} and ${b} = ${g} × ${q} with ${p} and ${q} coprime, so GCD(${a}, ${b}) = ${g}.`,
    arith3_3: ({ r }) =>
      `Since ${r} ≥ 0 and ${r}² = ${r * r}, √${r * r} = ${r}.`,
    arith3_4: ({ r, r2 }) =>
      `√${r * r} = ${r} and √${r2 * r2} = ${r2}, so ${r} + ${r2} = ${r + r2}.`,
    arith3_5: ({ a, b, diff }) =>
      `10ᵃ / 10ᵇ = 10ᵃ⁻ᵇ, so 10${sup(a)} / 10${sup(b)} = 10${sup(diff)}.`,
    lit3_1: ({ b, ok }) =>
      `a² − b² = (a − b)(a + b) with a = x and b = ${b}: x² − ${b * b} = ${ok}.`,
    lit3_2: ({ a, b }) =>
      `A product is zero when one of its factors is zero: x − ${a} = 0 ⇒ x = ${a}, or x + ${b} = 0 ⇒ x = −${b}.`,
    lit3_3: ({ r }) =>
      `Since ${r * r} > 0, the equation x² = ${r * r} has two opposite solutions: √${r * r} = ${r} and −${r}.`,
    lit3_4: ({ neg }) =>
      `A square is never negative, so x² = ${sgn(neg)} has no real solution.`,
    lit3_5: ({ flip, a, ok }) =>
      flip
      ? `Divide by ${sgn(a)} < 0, so the inequality sign flips: ${ok}.`
      : `Divide by ${a} > 0, the inequality sign stays: ${ok}.`,
    fonc3_1: ({ x, a, bStr, y }) =>
      `f(${sgn(x)}) = ${sgn(a)} × ${par(x)} ${bStr} = ${sgn(a * x)} ${bStr} = ${sgn(y)}.`,
    fonc3_2: ({ a, bStr, y, b, x }) =>
      `Solve ${a}x${bStr} = ${sgn(y)} ⇒ ${a}x = ${sgn(y - b)} ⇒ x = ${sgn(x)}.`,
    fonc3_3: ({ up, pct, coeff }) =>
      `Multiplier = 1 ${up ? '+' : '−'} ${pct}/100 = 1 ${up ? '+' : '−'} ${fr(pct / 100)} = ${fr(coeff)}.`,
    fonc3_4: ({ hi, lo, span }) =>
      `Range = max − min = ${hi} − ${lo} = ${span}.`,
    fonc3_5: '4 equally likely outcomes (HH, HT, TH, TT), 1 favourable: 1/4.',
    fonc3_6: '6 × 6 = 36 equally likely outcomes, only (6, 6) is favourable: 1/36.',
    fonc3_7: 'Complement of "2 Heads": 1 − 1/4 = 3/4.',
    thal3_1: ({ am, ab, mn, k, bc }) =>
      `Thales: AM/AB = MN/BC ⇒ ${am}/${ab} = ${mn}/BC ⇒ BC = ${mn} × ${k} = ${bc}.`,
    thal3_2: ({ am, ab, bc, k, mn }) =>
      `Thales: AM/AB = MN/BC ⇒ ${am}/${ab} = MN/${bc} ⇒ MN = ${bc} ÷ ${k} = ${mn}.`,
    thal3_3: ({ am, ab, k, an, ac, ok }) =>
      `AM/AB = ${am}/${ab} = 1/${k} and AN/AC = ${an}/${ac}. ${ok ? `Equal ratios and the points in the same order: (MN) // (BC).` : `Different ratios: the lines are not parallel.`}`,
    thal3_4: ({ fn, ok }) =>
      `${{ sin: 'sin(C) = opposite / hypotenuse = AB / BC', cos: 'cos(C) = adjacent / hypotenuse = AC / BC', tan: 'tan(C) = opposite / adjacent = AB / AC' }[fn]} = ${ok}.`,
    geom3_1: ({ k, area, res }) =>
      `A homothety of ratio k multiplies areas by k² = (${fr(k)})² = ${fr(k * k)}: ${area} × ${fr(k * k)} = ${fr(res)} cm².`,
    geom3_2: ({ kAbs, vol, res }) =>
      `Volumes are multiplied by |k|³ = ${fr(kAbs)}³ = ${fr(kAbs ** 3)}: ${vol} × ${fr(kAbs ** 3)} = ${fr(res)} cm³.`,
    geom3_3: 'Course formula: the surface area of a sphere of radius R is 4πR².',
    geom3_4: 'Course formula: the volume of a ball of radius R is (4/3)πR³.',
    geom3_5: 'Every plane section of a sphere is a circle (or a point if the plane is tangent).',
    geom3_6: 'Cutting a cone parallel to its circular base gives a disk that is a scaled-down copy of the base.',
    geom3_8: 'Parallels give the latitude (North or South); meridians give the longitude (East or West).',
    geom3_9: 'Longitude (East or West) is measured from the Greenwich meridian (0°).',
    algo3_1: ({ x, a, b, ans }) =>
      `Step 1: ${x} + ${a} = ${x + a}. Step 2: (${x + a})² = ${(x + a) ** 2}. Step 3: ${(x + a) ** 2} − ${b} = ${ans}.`
  }
};

/** The explanation `key` in `lang` (French when the language is unknown). */
export function explain(lang, key, params) {
  const e = (EXP[lang] || EXP.fr)[key];
  if (e === undefined) throw new Error(`no ${lang} explanation for ${key}`);
  return typeof e === 'function' ? e(params) : e;
}

/** Screen-reader descriptions of the inline SVG figures (js/geom-svg.js). */
export const ARIA = {
  fr: {
    circle: ({ centre }) => `Cercle de centre ${centre}`,
    disk: ({ centre, ptName }) => `Cercle et disque de centre ${centre}, point ${ptName}`,
    circleThrough: ({ centre, p1, p2 }) => `Cercle de centre ${centre} passant par ${p1} et ${p2}`,
    polygon: ({ sides }) => `Polygone à ${sides} côtés`,
    quad: ({ name }) => `Quadrilatère ${name}`,
    triangle: ({ name }) => `Triangle ${name}`,
    angle: ({ kind }) => `Angle ${kind}`,
    triangleAngles: ({ name, a1, a2 }) => `Triangle ${name} d'angles ${a1}° et ${a2}°`,
    parallelogram: ({ name }) => `Parallélogramme ${name}`,
    rightTriangle: ({ name }) => `Triangle rectangle ${name}`,
    thales: ({ config }) => `Configuration de Thalès (${config}) avec (MN) // (BC)`
  },
  en: {
    circle: ({ centre }) => `Circle with centre ${centre}`,
    disk: ({ centre, ptName }) => `Circle and disk with centre ${centre}, point ${ptName}`,
    circleThrough: ({ centre, p1, p2 }) => `Circle with centre ${centre} through ${p1} and ${p2}`,
    polygon: ({ sides }) => `Polygon with ${sides} sides`,
    quad: ({ name }) => `Quadrilateral ${name}`,
    triangle: ({ name }) => `Triangle ${name}`,
    angle: ({ kind }) => ({ aigu: 'Acute angle', droit: 'Right angle', obtus: 'Obtuse angle', plat: 'Straight angle' })[kind],
    triangleAngles: ({ name, a1, a2 }) => `Triangle ${name} with angles ${a1}° and ${a2}°`,
    parallelogram: ({ name }) => `Parallelogram ${name}`,
    rightTriangle: ({ name }) => `Right triangle ${name}`,
    thales: ({ config }) => `Thales configuration (${config === 'papillon' ? 'butterfly' : 'classic'}), (MN) // (BC)`
  }
};

/** The figure description `key` in `lang` (French when the language is unknown). */
export function aria(lang, key, params) {
  const a = (ARIA[lang] || ARIA.fr)[key];
  if (a === undefined) throw new Error(`no ${lang} figure description for ${key}`);
  return a(params);
}
