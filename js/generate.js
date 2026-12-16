/** Question generators. Browser + Node (node --test). No DOM. */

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
import { SOURCES, GRADE_MODES, GRADES, BO_REFS } from './sources.js';
import { COLLEGE_FAMILY_FNS } from './college-gen.js';

export { SOURCES, GRADE_MODES, GRADES, BO_REFS };

/** Authoritative French 6ème syllabus source tags (a 6e pupil's notebook, Dec 2026). */
export const SYLLABUS_SOURCES = Object.freeze([
  '6e-dec2026:addsub-chain',
  '6e-dec2026:div-vocab',
  '6e-dec2026:div-criteria',
  '6e-dec2026:div-euclid',
  '6e-dec2026:geom-circle',
  '6e-dec2026:geom-polygon',
  '6e-dec2026:geom-triangle',
  '6e-dec2026:geom-quad'
]);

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

export const FAM_KEYS = ['tables', 'addsub', 'comp', 'deci', 'frac', 'mes', 'div', 'geom', 'prop6', 'malin', 'mix'];

export const FAM = {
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
};

const COPY = {
  fr: {
    half: (n) => 'La moitié de ' + n,
    quarter: (n) => 'Le quart de ' + n,
    third: (n) => 'Le tiers de ' + n,
    fracOf: (num, den, base) => num + '/' + den + ' de ' + base,
    pctOf: (p, base) => p + ' % de ' + base,
    fracDec: (n, d) => n + '/' + d + ' en décimal',
    square: (n) => 'Le carré de ' + n,
    double: (n) => 'Le double de ' + n,
    area: (c) => "Aire d'un carré de côté " + c + ' cm',
    peri: (c) => "Périmètre d'un carré de côté " + c + ' cm',
    rectArea: (l, w) => "Aire d'un rectangle de " + l + ' cm sur ' + w + ' cm',
    rectPeri: (l, w) => "Périmètre d'un rectangle de " + l + ' cm sur ' + w + ' cm',
    triPeri: (a, b, c) => "Périmètre d'un triangle de côtés " + a + ', ' + b + ' et ' + c + ' cm',
    rightArea: (a, b) => "Aire d'un triangle rectangle de " + a + ' cm sur ' + b + ' cm',
    tableOf: (a) => 'Table de ' + a,
    division: 'Division',
    addition: 'Addition',
    subtraction: 'Soustraction',
    relatives: 'Nombres relatifs',
    mul10: 'Multiplier par 10',
    mulBy: (m) => 'Multiplier par ' + m,
    divBy: (m) => 'Diviser par ' + m,
    tenths: 'Somme de dixièmes',
    decSum: 'Somme de décimaux',
    decMul: 'Décimal × entier',
    div10: 'Diviser par 10',
    lengths: 'Longueurs',
    masses: 'Masses',
    volumes: 'Contenances',
    durations: 'Durées',
    areaTag: 'Aire',
    periTag: 'Périmètre',
    halfTag: 'Moitié',
    quarterTag: 'Quart',
    thirdTag: 'Tiers',
    fracTag: "Fraction d'un nombre",
    pctTag: 'Pourcentage',
    fracDecTag: 'Fraction → décimal',
    squareTag: 'Carré',
    doubleTag: 'Double',
    x5: '× 5 : la moitié, puis × 10',
    x25: '× 25 : le quart, puis × 100',
    x9: '× 9 : × 10, puis on retire n',
    x11: '× 11 : × 10, puis on ajoute n',
    x20: '× 20 : × 2, puis × 10',
    near100: 'Ajouter presque 100',
    comp10: 'Complément à 10',
    comp20: 'Complément à 20',
    comp50: 'Complément à 50',
    comp100: 'Complément à 100',
    comp200: 'Complément à 200',
    comp500: 'Complément à 500',
    comp1000: 'Complément à 1000',
    comp1: 'Complément à 1',
    compDec: 'Complément décimal',
    digitOf: (n, place) => 'Dans ' + n + ', le chiffre des ' + place + ' ?',
    countOf: (n, unit) => 'Dans ' + n + ', le nombre ' + unit + ' ?',
    assemble: (clues) => 'Écris : ' + clues,
    largest: (a, b) => 'Le plus grand : ' + a + ' ou ' + b + ' ?',
    fracNum: (dec, den) => dec + ' = ? / ' + den,
    roundDown: (n, place) => 'Arrondi ' + place + ' par défaut de ' + n,
    roundUp: (n, place) => 'Arrondi ' + place + ' par excès de ' + n,
    truncate: (n, place) => 'Troncature ' + place + ' de ' + n,
    roundPlace: ["à l'unité", 'au dixième', 'au centième'],
    mid: (a, b) => 'Le milieu de ' + a + ' et ' + b,
    euroToCent: (e) => e + ' € = ? centimes',
    centToEuro: (c) => c + ' centimes = ? €',
    clockGap: (a, b) => 'De ' + a + ' à ' + b + ' = ? min',
    clock: (h, m) => (m === 0 ? h + ' h' : h + ' h ' + (m < 10 ? '0' + m : m)),
    digitTag: 'Chiffre des rangs',
    countTag: 'Nombre de …',
    assembleTag: 'Nombre mystère',
    largestTag: 'Comparer des décimaux',
    fracNumTag: 'Fraction décimale',
    roundTag: (place) => 'Arrondi ' + place,
    truncTag: (place) => 'Troncature ' + place,
    alignTag: 'Virgules à aligner',
    gapTag: 'Écart entre décimaux',
    midTag: 'Milieu',
    bridgeTag: 'Décimal → fraction',
    moneyTag: 'Euros et centimes',
    minSecTag: 'Minutes et secondes',
    hourTag: 'Heures et minutes',
    addDurTag: 'Additionner des durées',
    clockGapTag: 'Entre deux heures',
    chainTag: 'De gauche à droite',
    yes: 'Oui',
    no: 'Non',
    divVocabTag: 'Vocabulaire',
    divCritTag: 'Critères de divisibilité',
    divEuclidTag: 'Division euclidienne',
    divEncadTag: 'Encadrement',
    divMultBlank: (a, b, c) => `${a} = ${b} × ${c} : ${a} est un … de ${b}`,
    divDivBlank: (a, b, c) => `${a} = ${b} × ${c} : ${b} est un … de ${a}`,
    divDivisBlank: (a, b, c) => `${a} = ${b} × ${c} : ${a} est … par ${c}`,
    divStmtMult: (a, b, c, x, y) => `${a} = ${b} × ${c} : ${x} est un multiple de ${y} ?`,
    divStmtDiv: (a, b, c, x, y) => `${a} = ${b} × ${c} : ${x} est un diviseur de ${y} ?`,
    divStmtDivis: (a, b, c, x, y) => `${a} = ${b} × ${c} : ${x} est divisible par ${y} ?`,
    divWords: { multiple: 'multiple', diviseur: 'diviseur', divisible: 'divisible', quotient: 'quotient', reste: 'reste', dividende: 'dividende' },
    divCritYN: (n, k) => `${n} est-il divisible par ${k} ?`,
    divCritWhich: (k) => `Lequel est divisible par ${k} ?`,
    divCritBy: (n) => `${n} est divisible par…`,
    divEuclidQ: (a, b) => `Division euclidienne de ${a} par ${b} : quotient ?`,
    divEuclidR: (a, b) => `Division euclidienne de ${a} par ${b} : reste ?`,
    divEncad: (a, b) => `${b} × ? ≤ ${a} < ${b} × (? + 1)`,
    divWordQ: [
      (a, b) => `${a} fleurs en bouquets de ${b} : combien de bouquets ?`,
      (a, b) => `${a} billes en boîtes de ${b} : boîtes pleines ?`,
      (a, b) => `${a} élèves en équipes de ${b} : équipes complètes ?`,
      (a, b) => `${a} gâteaux en paquets de ${b} : paquets complets ?`
    ],
    divWordR: [
      (a, b) => `${a} fleurs en bouquets de ${b} : fleurs restantes ?`,
      (a, b) => `${a} billes en boîtes de ${b} : billes restantes ?`,
      (a, b) => `${a} élèves en équipes de ${b} : élèves restants ?`,
      (a, b) => `${a} gâteaux en paquets de ${b} : gâteaux restants ?`
    ],
    divIdRole: (a, b, q, r, role) => `Par ${b} : ${a} = ${b} × ${q} + ${r}. Quel est le ${role} ?`,
    divIdVal: (a, b, q, r, v) => `Par ${b} : ${a} = ${b} × ${q} + ${r}. ${v} est le…`,
    divValid: (a, b, q, r) => `${a} = ${b} × ${q} + ${r} : division euclidienne par ${b} ?`,
    geomCircleTag: 'Cercle & Disque',
    geomPolyTag: 'Polygones',
    geomTriTag: 'Triangles',
    geomQuadTag: 'Quadrilatères',
    geomFigIs: (seg) => `Sur la figure, ${seg} est…`,
    geomFigArc: (b, c) => `La portion colorée entre ${b} et ${c} est…`,
    geomCircleOpts: {
      rayon: 'un rayon',
      diametre: 'un diamètre',
      corde: 'une corde',
      arc: 'un arc de cercle'
    },
    geomDistVsSeg: {
      leR: 'Dans un cercle, « le rayon » désigne…',
      unR: 'Dans un cercle, « un rayon » désigne…',
      leD: 'Dans un cercle, « le diamètre » désigne…',
      unD: 'Dans un cercle, « un diamètre » désigne…',
      dist: 'une distance (un nombre)',
      seg: 'un segment'
    },
    geomRadiusToDiam: (r) => `Cercle de rayon ${r} cm : diamètre (cm) ?`,
    geomDiamToRadius: (d) => `Cercle de diamètre ${d} cm : rayon (cm) ?`,
    geomCentrePrompt: "Le centre d'un cercle est toujours…",
    geomCentreOpts: {
      ok: 'le milieu de chaque diamètre',
      d1: 'un point du cercle',
      d2: "le milieu d'une corde",
      d3: "à l'extérieur du disque"
    },
    geomEquiDirect: (p1, p2, f, r) => `${p1} et ${p2} sur le cercle (centre ${f}). ${f}${p1} = ${r} cm. ${f}${p2} = ? cm`,
    geomEquiConverse: (i, h, g, r) => `${i}${g} = ${h}${g} = ${r} cm. ${i} et ${h} sont sur un cercle de centre…`,
    geomMidOf: (i, h) => `le milieu de [${i}${h}]`,
    geomDiskPrompt: (r, om) => `Cercle (centre O, rayon ${r} cm), OM = ${om} cm. M appartient…`,
    geomDiskOpts: {
      in: 'au disque, pas au cercle',
      on: 'au cercle et au disque',
      out: 'ni au cercle, ni au disque'
    },
    geomPolyFigPrompt: "Comment s'appelle ce polygone ?",
    geomPolyCountPrompt: (n) => `Un polygone à ${n} côtés est un…`,
    geomPolyNames: { 3: 'triangle', 4: 'quadrilatère', 5: 'pentagone', 6: 'hexagone' },
    geomQuadPairPrompt: (s1, s2) => `Sur la figure, ${s1} et ${s2} sont des…`,
    geomQuadDiagPrompt: (s1) => `Sur la figure, ${s1} est…`,
    geomQuadVocab: {
      opp: 'côtés opposés',
      cons: 'côtés consécutifs',
      diag: 'une diagonale',
      diags: 'diagonales',
      side: 'un côté',
      vertex: 'un sommet',
      radius: 'un rayon'
    },
    geomContourPick: 'Quel nom suit le contour de ce quadrilatère ?',
    geomContourYN: (name) => `Peut-on nommer ce quadrilatère ${name} ?`,
    geomTriStep1: 'Pour tracer un triangle (3 côtés connus), on commence par…',
    geomTriStep1Opts: {
      ok: 'un croquis à main levée',
      d1: 'deux arcs au compas',
      d2: 'tracer un carré',
      d3: 'tracer une diagonale'
    },
    geomTriStep2: "Après le 1er segment d'un triangle (3 côtés), on trace…",
    geomTriStep2Opts: {
      ok: 'deux arcs de cercle au compas',
      d1: 'une diagonale',
      d2: 'un cercle complet',
      d3: 'deux côtés parallèles'
    },
    geomTriOrderPrompt: 'Ordre pour construire un triangle (3 côtés connus) :',
    geomTriOrderOpts: {
      ok: 'Croquis → segment → 2 arcs → relier',
      d1: '2 arcs → segment → croquis → relier',
      d2: 'Relier → croquis → segment → 2 arcs',
      d3: 'Segment → relier → 2 arcs → croquis'
    },
    geomTriNaturePrompt: 'Quelle est la nature de ce triangle ?',
    geomTriNames: {
      quelconque: 'Quelconque',
      equilateral: 'Équilatéral',
      isocele: 'Isocèle',
      rectangle: 'Rectangle',
      rectangle_isocele: 'Rectangle isocèle'
    },
    geomIsoApex: 'Dans ce triangle isocèle, quel est le sommet principal ?',
    geomIsoBase: 'Dans ce triangle isocèle, quelle est la base principale ?',
    geomRightAt: 'Ce triangle est rectangle en…',
    geomQuadNaturePrompt: 'Quelle est la nature de ce quadrilatère ?',
    geomQuadNames: {
      quelconque: 'Quelconque',
      losange: 'Losange',
      rectangle: 'Rectangle',
      carre: 'Carré'
    },
    geomQuadDefSquare: 'Quadrilatère à 4 côtés égaux et 4 angles droits :',
    geomQuadDefRhombus: 'Quadrilatère à 4 côtés égaux (sans angle droit) :',
    geomQuadDefRect: 'Quadrilatère à 4 angles droits (côtés inégaux) :',
    geomQuadSquareAlso: 'Un carré est à la fois un rectangle et un…'
  },
  en: {
    half: (n) => 'Half of ' + n,
    quarter: (n) => 'A quarter of ' + n,
    third: (n) => 'A third of ' + n,
    fracOf: (num, den, base) => num + '/' + den + ' of ' + base,
    pctOf: (p, base) => p + '% of ' + base,
    fracDec: (n, d) => n + '/' + d + ' as a decimal',
    square: (n) => 'The square of ' + n,
    double: (n) => 'Double ' + n,
    area: (c) => 'Area of a square of side ' + c + ' cm',
    peri: (c) => 'Perimeter of a square of side ' + c + ' cm',
    rectArea: (l, w) => 'Area of a ' + l + ' cm by ' + w + ' cm rectangle',
    rectPeri: (l, w) => 'Perimeter of a ' + l + ' cm by ' + w + ' cm rectangle',
    triPeri: (a, b, c) => 'Perimeter of a triangle with sides ' + a + ', ' + b + ' and ' + c + ' cm',
    rightArea: (a, b) => 'Area of a right triangle ' + a + ' cm by ' + b + ' cm',
    tableOf: (a) => 'Times table ' + a,
    division: 'Division',
    addition: 'Addition',
    subtraction: 'Subtraction',
    relatives: 'Negative numbers',
    mul10: 'Multiply by 10',
    mulBy: (m) => 'Multiply by ' + m,
    divBy: (m) => 'Divide by ' + m,
    tenths: 'Sum of tenths',
    decSum: 'Sum of decimals',
    decMul: 'Decimal × whole number',
    div10: 'Divide by 10',
    lengths: 'Lengths',
    masses: 'Masses',
    volumes: 'Volumes',
    durations: 'Durations',
    areaTag: 'Area',
    periTag: 'Perimeter',
    halfTag: 'Half',
    quarterTag: 'Quarter',
    thirdTag: 'Third',
    fracTag: 'Fraction of a number',
    pctTag: 'Percentage',
    fracDecTag: 'Fraction → decimal',
    squareTag: 'Square',
    doubleTag: 'Double',
    x5: '× 5: half, then × 10',
    x25: '× 25: a quarter, then × 100',
    x9: '× 9: × 10, then subtract n',
    x11: '× 11: × 10, then add n',
    x20: '× 20: × 2, then × 10',
    near100: 'Add almost 100',
    comp10: 'Make 10',
    comp20: 'Make 20',
    comp50: 'Make 50',
    comp100: 'Make 100',
    comp200: 'Make 200',
    comp500: 'Make 500',
    comp1000: 'Make 1000',
    comp1: 'Make 1',
    compDec: 'Decimal complement',
    digitOf: (n, place) => 'In ' + n + ', the ' + place + ' digit?',
    countOf: (n, unit) => 'In ' + n + ', how many ' + unit + '?',
    assemble: (clues) => 'Write: ' + clues,
    largest: (a, b) => 'Which is larger: ' + a + ' or ' + b + '?',
    fracNum: (dec, den) => dec + ' = ? / ' + den,
    roundDown: (n, place) => 'Round ' + n + ' down to the ' + place,
    roundUp: (n, place) => 'Round ' + n + ' up to the ' + place,
    truncate: (n, place) => 'Truncate ' + n + ' to the ' + place,
    roundPlace: ['unit', 'tenth', 'hundredth'],
    mid: (a, b) => 'Halfway between ' + a + ' and ' + b,
    euroToCent: (e) => e + ' € = ? cents',
    centToEuro: (c) => c + ' cents = ? €',
    clockGap: (a, b) => 'From ' + a + ' to ' + b + ' = ? min',
    clock: (h, m) => h + ':' + (m < 10 ? '0' + m : m),
    digitTag: 'Digit in a place',
    countTag: 'How many units',
    assembleTag: 'Mystery number',
    largestTag: 'Compare decimals',
    fracNumTag: 'Decimal fraction',
    roundTag: (place) => 'Round to the ' + place,
    truncTag: (place) => 'Truncate to the ' + place,
    alignTag: 'Line up the commas',
    gapTag: 'Decimal gap',
    midTag: 'Midpoint',
    bridgeTag: 'Decimal → fraction',
    moneyTag: 'Euros and cents',
    minSecTag: 'Minutes and seconds',
    hourTag: 'Hours and minutes',
    addDurTag: 'Add durations',
    clockGapTag: 'Between two clock times',
    chainTag: 'Left to right',
    yes: 'Yes',
    no: 'No',
    divVocabTag: 'Vocabulary',
    divCritTag: 'Divisibility rules',
    divEuclidTag: 'Euclidean division',
    divEncadTag: 'Bounding multiples',
    divMultBlank: (a, b, c) => `${a} = ${b} × ${c}: ${a} is a … of ${b}`,
    divDivBlank: (a, b, c) => `${a} = ${b} × ${c}: ${b} is a … of ${a}`,
    divDivisBlank: (a, b, c) => `${a} = ${b} × ${c}: ${a} is … by ${c}`,
    divStmtMult: (a, b, c, x, y) => `${a} = ${b} × ${c}: is ${x} a multiple of ${y}?`,
    divStmtDiv: (a, b, c, x, y) => `${a} = ${b} × ${c}: is ${x} a divisor of ${y}?`,
    divStmtDivis: (a, b, c, x, y) => `${a} = ${b} × ${c}: is ${x} divisible by ${y}?`,
    divWords: { multiple: 'multiple', diviseur: 'divisor', divisible: 'divisible', quotient: 'quotient', reste: 'remainder', dividende: 'dividend' },
    divCritYN: (n, k) => `Is ${n} divisible by ${k}?`,
    divCritWhich: (k) => `Which number is divisible by ${k}?`,
    divCritBy: (n) => `${n} is divisible by…`,
    divEuclidQ: (a, b) => `Euclidean division of ${a} by ${b}: quotient?`,
    divEuclidR: (a, b) => `Euclidean division of ${a} by ${b}: remainder?`,
    divEncad: (a, b) => `${b} × ? ≤ ${a} < ${b} × (? + 1)`,
    divWordQ: [
      (a, b) => `${a} flowers in bunches of ${b}: how many bunches?`,
      (a, b) => `${a} marbles in boxes of ${b}: full boxes?`,
      (a, b) => `${a} students in teams of ${b}: full teams?`,
      (a, b) => `${a} cakes in packs of ${b}: full packs?`
    ],
    divWordR: [
      (a, b) => `${a} flowers in bunches of ${b}: flowers left over?`,
      (a, b) => `${a} marbles in boxes of ${b}: marbles left over?`,
      (a, b) => `${a} students in teams of ${b}: students left over?`,
      (a, b) => `${a} cakes in packs of ${b}: cakes left over?`
    ],
    divIdRole: (a, b, q, r, role) => `By ${b}: ${a} = ${b} × ${q} + ${r}. Which is the ${role}?`,
    divIdVal: (a, b, q, r, v) => `By ${b}: ${a} = ${b} × ${q} + ${r}. ${v} is the…`,
    divValid: (a, b, q, r) => `${a} = ${b} × ${q} + ${r}: valid division by ${b}?`,
    geomCircleTag: 'Circle & Disk',
    geomPolyTag: 'Polygons',
    geomTriTag: 'Triangles',
    geomQuadTag: 'Quadrilaterals',
    geomFigIs: (seg) => `In the figure, ${seg} is…`,
    geomFigArc: (b, c) => `The highlighted curve from ${b} to ${c} is…`,
    geomCircleOpts: {
      rayon: 'a radius',
      diametre: 'a diameter',
      corde: 'a chord',
      arc: 'an arc'
    },
    geomDistVsSeg: {
      leR: 'In a circle, "the radius" (le rayon) means…',
      unR: 'In a circle, "a radius" (un rayon) means…',
      leD: 'In a circle, "the diameter" (le diamètre) means…',
      unD: 'In a circle, "a diameter" (un diamètre) means…',
      dist: 'a distance (a number)',
      seg: 'a segment'
    },
    geomRadiusToDiam: (r) => `Circle of radius ${r} cm: diameter (cm)?`,
    geomDiamToRadius: (d) => `Circle of diameter ${d} cm: radius (cm)?`,
    geomCentrePrompt: 'The centre of a circle is always…',
    geomCentreOpts: {
      ok: 'the midpoint of every diameter',
      d1: 'a point on the circle',
      d2: 'the midpoint of any chord',
      d3: 'outside the disk'
    },
    geomEquiDirect: (p1, p2, f, r) => `${p1} and ${p2} on circle (centre ${f}). ${f}${p1} = ${r} cm. ${f}${p2} = ? cm`,
    geomEquiConverse: (i, h, g, r) => `${i}${g} = ${h}${g} = ${r} cm. ${i} and ${h} lie on a circle of centre…`,
    geomMidOf: (i, h) => `midpoint of [${i}${h}]`,
    geomDiskPrompt: (r, om) => `Circle (centre O, radius ${r} cm), OM = ${om} cm. M is…`,
    geomDiskOpts: {
      in: 'in the disk, not on the circle',
      on: 'on the circle and in the disk',
      out: 'outside both circle and disk'
    },
    geomPolyFigPrompt: 'What is this polygon called?',
    geomPolyCountPrompt: (n) => `A polygon with ${n} sides is a…`,
    geomPolyNames: { 3: 'triangle', 4: 'quadrilateral', 5: 'pentagon', 6: 'hexagon' },
    geomQuadPairPrompt: (s1, s2) => `In the figure, ${s1} and ${s2} are…`,
    geomQuadDiagPrompt: (s1) => `In the figure, ${s1} is…`,
    geomQuadVocab: {
      opp: 'opposite sides',
      cons: 'consecutive sides',
      diag: 'a diagonal',
      diags: 'diagonals',
      side: 'a side',
      vertex: 'a vertex',
      radius: 'a radius'
    },
    geomContourPick: 'Which name follows the outline of this quad?',
    geomContourYN: (name) => `Can this quadrilateral be named ${name}?`,
    geomTriStep1: 'To draw a triangle (3 known sides), start with…',
    geomTriStep1Opts: {
      ok: 'a freehand sketch',
      d1: 'two compass arcs',
      d2: 'drawing a square',
      d3: 'drawing a diagonal'
    },
    geomTriStep2: 'After the 1st side of a triangle (3 sides), draw…',
    geomTriStep2Opts: {
      ok: 'two compass arcs',
      d1: 'a diagonal',
      d2: 'a full circle',
      d3: 'two parallel sides'
    },
    geomTriOrderPrompt: 'Order to construct a triangle (3 known sides):',
    geomTriOrderOpts: {
      ok: 'Sketch → segment → 2 arcs → connect',
      d1: '2 arcs → segment → sketch → connect',
      d2: 'Connect → sketch → segment → 2 arcs',
      d3: 'Segment → connect → 2 arcs → sketch'
    },
    geomTriNaturePrompt: 'What type of triangle is this?',
    geomTriNames: {
      quelconque: 'Scalene',
      equilateral: 'Equilateral',
      isocele: 'Isosceles',
      rectangle: 'Right',
      rectangle_isocele: 'Right isosceles'
    },
    geomIsoApex: 'In this isosceles triangle, what is the apex?',
    geomIsoBase: 'In this isosceles triangle, what is the base?',
    geomRightAt: 'This triangle has its right angle at…',
    geomQuadNaturePrompt: 'What type of quadrilateral is this?',
    geomQuadNames: {
      quelconque: 'General',
      losange: 'Rhombus',
      rectangle: 'Rectangle',
      carre: 'Square'
    },
    geomQuadDefSquare: 'Quad with 4 equal sides and 4 right angles:',
    geomQuadDefRhombus: 'Quad with 4 equal sides (no right angle):',
    geomQuadDefRect: 'Quad with 4 right angles (unequal sides):',
    geomQuadSquareAlso: 'A square is both a rectangle and a…'
  }
};

function L(lang) {
  return COPY[lang] || COPY.fr;
}

/** Two writings: « 43 + ? = 100 » or « ? + 43 = 100 ». */
export function complementQuestion(n, target, tag, rnd = Math.random) {
  const a = Math.round((target - n) * 100) / 100;
  return rnd() < 0.35
    ? { t: '? + ' + fr(n) + ' = ' + fr(target), a, tag }
    : { t: fr(n) + ' + ? = ' + fr(target), a, tag };
}

/* ---------- decimal place value (French 6e) ---------- */

/** Named places, most significant first. rank = power of ten. */
const PLACES = [
  { rank: 3, fr: 'milliers', fr1: 'millier', en: 'thousands', en1: 'thousand' },
  { rank: 2, fr: 'centaines', fr1: 'centaine', en: 'hundreds', en1: 'hundred' },
  { rank: 1, fr: 'dizaines', fr1: 'dizaine', en: 'tens', en1: 'ten' },
  { rank: 0, fr: 'unités', fr1: 'unité', en: 'units', en1: 'unit' },
  { rank: -1, fr: 'dixièmes', fr1: 'dixième', en: 'tenths', en1: 'tenth' },
  { rank: -2, fr: 'centièmes', fr1: 'centième', en: 'hundredths', en1: 'hundredth' },
  { rank: -3, fr: 'millièmes', fr1: 'millième', en: 'thousandths', en1: 'thousandth' },
  { rank: -4, fr: 'dix-millièmes', fr1: 'dix-millième', en: 'ten-thousandths', en1: 'ten-thousandth' }
];
const PLACE_BY_RANK = {};
PLACES.forEach((p) => { PLACE_BY_RANK[p.rank] = p; });

/** Plural by default; French keeps the singular after 0 and 1. */
function placeWord(rank, lang, count) {
  const p = PLACE_BY_RANK[rank];
  if (lang === 'en') return count === 1 ? p.en1 : p.en;
  return count != null && count <= 1 ? p.fr1 : p.fr;
}

/** « de » elides before a vowel: le nombre d'unités, le nombre de dizaines. */
function frDe(word) {
  return /^[aeiouéè]/.test(word) ? "d'" + word : 'de ' + word;
}

/** Value of a canonical French decimal string. */
function val(s) {
  return parseFloat(s.replace(',', '.'));
}

/**
 * Move the comma k places right (k > 0, ÷ 0,1) or left (k < 0, × 0,1) on a canonical
 * French decimal. Done on digits, not on floats, so 5,8 × 0,001 is 0,0058 and not 0,0058000000001.
 */
function shiftComma(s, k) {
  const parts = s.split(',');
  let int = parts[0].split('');
  const dec = parts[1] ? parts[1].split('') : [];
  for (let i = 0; i < Math.abs(k); i++) {
    if (k > 0) int.push(dec.length ? dec.shift() : '0');
    else dec.unshift(int.length ? int.pop() : '0');
  }
  while (int.length > 1 && int[0] === '0') int.shift();
  if (!int.length) int = ['0'];
  while (dec.length && dec[dec.length - 1] === '0') dec.pop();
  return int.join('') + (dec.length ? ',' + dec.join('') : '');
}

/** Minutes inside an hour are written on two digits: 2 h 05, never 2 h 5. */
function mm(m) {
  return m < 10 ? '0' + m : String(m);
}

/** A number kept as digits so prompts, answers and place lookups never drift. */
function digitsToNumber(int, dec) {
  const s = int.join('') + (dec.length ? ',' + dec.join('') : '');
  return { s, v: parseFloat(s.replace(',', '.')), int, dec };
}

function intDigits(len, rnd) {
  const d = [rint(1, 9, rnd)];
  for (let i = 1; i < len; i++) d.push(rint(0, 9, rnd));
  return d;
}

/** Last digit is never 0: the written form stays canonical, so fr(v) === s. */
function decDigits(len, rnd) {
  const d = [];
  for (let i = 0; i < len; i++) d.push(rint(0, 9, rnd));
  if (len) d[len - 1] = rint(1, 9, rnd);
  return d;
}

function randomNumber(intLen, decLen, rnd) {
  return digitsToNumber(intDigits(intLen, rnd), decDigits(decLen, rnd));
}

function digitAt(n, rank) {
  return rank >= 0 ? n.int[n.int.length - 1 - rank] : n.dec[-rank - 1];
}

/** How many whole units of that rank the number holds (89124,756 → 89 milliers). */
function countAt(n, rank) {
  return parseInt(n.int.concat(n.dec).slice(0, n.int.length - rank).join(''), 10);
}

/** Ranks that have a name and a digit in this number. */
function namedRanks(n) {
  return PLACES
    .map((p) => p.rank)
    .filter((r) => (r >= 0 ? r <= n.int.length - 1 : -r <= n.dec.length));
}

function shuffle(arr, rnd) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    const tmp = arr[i]; arr[i] = arr[j]; arr[j] = tmp;
  }
  return arr;
}

function weighted(pairs, rnd) {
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
function nudge(t, level, ctx) {
  if (ctx.diff === 'expert' && ctx.age >= 10 && level >= 2) t = Math.min(3, t + 1);
  if (ctx.diff === 'facile') t = Math.max(1, t - 1);
  return t;
}

/** 1 = starter (age ≤ 9 or level 1), 2 = 6e core, 3 = 5e and above. */
function pvTier(level, ctx) {
  return nudge(ctx.age <= 9 || level <= 1 ? 1 : ctx.age >= 12 || level >= 4 ? 3 : 2, level, ctx);
}

/** Same ladder for measures, one level later: the old `easy` flag was age ≤ 9 or level ≤ 2. */
function mesTier(level, ctx) {
  return nudge(ctx.age <= 9 || level <= 2 ? 1 : ctx.age >= 12 || level >= 5 ? 3 : 2, level, ctx);
}

/** Share of the deci mode spent on place value; the rest stays classic ×10 / ÷10. */
function pvShare(level, ctx) {
  if (ctx.age <= 9 || level <= 1) return 0.20;
  return ctx.age >= 12 || level >= 4 ? 0.45 : 0.38;
}

/** A — the digit written at a named place. */
function gPvDigit(tier, ctx) {
  const rnd = ctx.rnd;
  const C = L(ctx.lang);
  let n, ranks;
  if (tier === 1) {
    n = randomNumber(rint(2, 3, rnd), 0, rnd);
    ranks = [0, 1];
  } else if (tier === 2) {
    n = randomNumber(rint(2, 4, rnd), rint(1, 3, rnd), rnd);
    ranks = namedRanks(n);
  } else {
    n = randomNumber(rint(3, 6, rnd), rint(2, 4, rnd), rnd);
    ranks = namedRanks(n);
  }
  const rank = pick(ranks, rnd);
  return {
    t: C.digitOf(n.s, placeWord(rank, ctx.lang)),
    a: digitAt(n, rank),
    tag: C.digitTag
  };
}

/** B — how many whole units of that rank. Never the same question as A. */
function gPvCount(tier, ctx) {
  const rnd = ctx.rnd;
  const C = L(ctx.lang);
  let n, allow;
  if (tier === 1) {
    n = randomNumber(rint(2, 3, rnd), rnd() < 0.5 ? 1 : 0, rnd);
    allow = [0, 1, 2];
  } else if (tier === 2) {
    n = randomNumber(rint(2, 4, rnd), rint(1, 2, rnd), rnd);
    allow = [0, 1, 2, 3, -1];
  } else {
    n = randomNumber(rint(3, 5, rnd), rint(1, 3, rnd), rnd);
    allow = [0, 1, 2, 3, -1, -2];
  }
  const ranks = namedRanks(n)
    .filter((r) => allow.indexOf(r) !== -1 && String(countAt(n, r)).length <= 6);
  /* Two digits at least, so the count is never just the digit sitting there. */
  const telling = ranks.filter((r) => countAt(n, r) >= 10);
  const rank = pick(telling.length ? telling : ranks, rnd);
  const word = placeWord(rank, ctx.lang);
  return {
    t: C.countOf(n.s, ctx.lang === 'en' ? word : frDe(word)),
    a: countAt(n, rank),
    tag: C.countTag
  };
}

/** C — write the number described by its places (nombre mystère). */
function gPvAssemble(tier, ctx) {
  const rnd = ctx.rnd;
  const C = L(ctx.lang);
  const k = tier === 1 ? 3 : tier === 2 ? rint(3, 4, rnd) : rint(4, 5, rnd);
  const maxDec = tier === 1 ? 2 : tier === 2 ? 3 : 4;
  const lows = [];
  for (let b = -1; b >= -maxDec; b--) if (b + k - 1 >= 0) lows.push(b);
  const bottom = pick(lows, rnd);
  const top = bottom + k - 1;

  const digits = {};
  const ranks = [];
  for (let r = top; r >= bottom; r--) { digits[r] = rint(0, 9, rnd); ranks.push(r); }
  digits[top] = rint(1, 9, rnd);
  digits[bottom] = rint(1, 9, rnd);

  const gap = tier === 1 ? 0 : tier === 2 ? 0.25 : 0.35;
  if (ranks.length > 3 && rnd() < gap) {
    const idx = rint(1, ranks.length - 2, rnd);
    digits[ranks[idx]] = 0;
    ranks.splice(idx, 1);
  }

  const int = [], dec = [];
  for (let r = top; r >= 0; r--) int.push(digits[r]);
  for (let r = -1; r >= bottom; r--) dec.push(digits[r]);
  const n = digitsToNumber(int, dec);

  const order = tier === 1 ? ranks : rnd() < (tier === 2 ? 0.2 : 0.35) ? shuffle(ranks.slice(), rnd) : ranks;
  const clues = order
    .map((r) => digits[r] + ' ' + placeWord(r, ctx.lang, digits[r]))
    .join(', ');
  return { t: C.assemble(clues), a: n.v, tag: C.assembleTag };
}

/**
 * D — compare two decimals, often of different lengths.
 *
 * The two decimals are already on screen, so the answer is a pick, not a typed number: the item
 * carries `choices`, the multiple-choice contract the round loop reads. A question with `choices`
 * is answered by tapping one of them; without it, the pad stays in charge. Each choice is
 * `{ v, label }`, the label being the very digit string printed in the prompt, and exactly one
 * choice has `v === a`, so scoring and the recap treat it like any other numeric answer.
 */
function gPvCompare(tier, ctx) {
  const rnd = ctx.rnd;
  const C = L(ctx.lang);
  const iLen = tier === 1 ? 1 : rint(1, 2, rnd);
  const maxDec = Math.min(tier === 1 ? 2 : tier === 2 ? 3 : 4, 5 - iLen);
  let la = rint(1, maxDec, rnd);
  let lb = rint(1, maxDec, rnd);
  if (tier > 1 && la === lb && rnd() < 0.7) lb = la === maxDec ? Math.max(1, la - 1) : la + 1;
  const sameInt = rnd() < 0.7;

  let a, b, guard = 0;
  do {
    const ia = intDigits(iLen, rnd);
    const ib = sameInt ? ia.slice() : intDigits(iLen, rnd);
    a = digitsToNumber(ia, decDigits(la, rnd));
    b = digitsToNumber(ib, decDigits(lb, rnd));
    guard++;
  } while (a.v === b.v && guard < 12);
  if (a.v === b.v) {
    const dec = b.dec.slice();
    dec[dec.length - 1] = (dec[dec.length - 1] % 9) + 1;
    b = digitsToNumber(b.int, dec);
  }
  return {
    t: C.largest(a.s, b.s),
    a: Math.max(a.v, b.v),
    tag: C.largestTag,
    choices: shuffle([{ v: a.v, label: a.s }, { v: b.v, label: b.s }], rnd)
  };
}

/** E — the numerator of the decimal fraction: 7,892 = ? / 1000. */
function gPvFracNum(tier, ctx) {
  const rnd = ctx.rnd;
  const C = L(ctx.lang);
  const k = tier === 1 ? pick([1, 2], rnd) : tier === 2 ? pick([2, 3], rnd) : pick([2, 3, 4], rnd);
  const zeroInt = tier > 1 && rnd() < 0.3;
  const int = zeroInt ? [0] : intDigits(k >= 4 ? 1 : rint(1, 2, rnd), rnd);
  const dec = decDigits(k, rnd);
  if (zeroInt) dec[0] = rint(1, 9, rnd);
  const n = digitsToNumber(int, dec);
  return {
    t: C.fracNum(n.s, Math.pow(10, k)),
    a: parseInt(int.join('') + dec.join(''), 10),
    tag: C.fracNumTag
  };
}

/**
 * F — arrondi par défaut / par excès / troncature, à l'unité, au dixième ou au centième.
 * Numbers stay positive, so *par défaut* and *troncature* are the same value (the floor at
 * that place) exactly as in the 6e exercise books. There is no "nearest": the pad cannot
 * express the tie rule, so it would only be a guess.
 */
function gPvRound(tier, ctx) {
  const rnd = ctx.rnd;
  const C = L(ctx.lang);
  /* Keeping at least one digit past the cut is what makes the question worth asking. */
  const p = tier === 2 ? rint(0, 1, rnd) : rint(0, 2, rnd);
  const intLen = rint(1, p === 2 ? 2 : 3, rnd);
  const n = randomNumber(intLen, rint(p + 1, Math.min(4, p + 2), rnd), rnd);
  const place = C.roundPlace[p];
  const kept = parseInt(n.int.join('') + n.dec.slice(0, p).join(''), 10);
  const scale = Math.pow(10, p);
  if (tier === 3 && rnd() < 0.35) return { t: C.roundUp(n.s, place), a: (kept + 1) / scale, tag: C.roundTag(place) };
  if (rnd() < 0.35) return { t: C.truncate(n.s, place), a: kept / scale, tag: C.truncTag(place) };
  return { t: C.roundDown(n.s, place), a: kept / scale, tag: C.roundTag(place) };
}

const PV_WEIGHTS = {
  1: [[gPvDigit, 40], [gPvCount, 15], [gPvAssemble, 20], [gPvCompare, 15], [gPvFracNum, 10]],
  2: [[gPvDigit, 26], [gPvCount, 18], [gPvAssemble, 18], [gPvCompare, 16], [gPvFracNum, 12], [gPvRound, 10]],
  3: [[gPvDigit, 20], [gPvCount, 20], [gPvAssemble, 18], [gPvCompare, 16], [gPvFracNum, 14], [gPvRound, 12]]
};

function gPlaceValue(tier, ctx) {
  return weighted(PV_WEIGHTS[tier], ctx.rnd)(tier, ctx);
}

/* ---------- decimals at work: money, comma shift, gap, midpoint, fraction bridge ---------- */

/**
 * G — euros and centimes, the everyday × 100 / ÷ 100. Shared by `deci` and `mes`, because it is
 * both a comma shift and a unit conversion; duplicating it would only make the two drift apart.
 */
function gMoney(tier, ctx) {
  const rnd = ctx.rnd;
  const C = L(ctx.lang);
  const cents = tier === 1
    ? rint(1, 9, rnd) * 100 + pick([0, 5, 10, 20, 25, 50, 75], rnd)
    : tier === 2 ? rint(105, 4999, rnd) : rint(1005, 99999, rnd);
  return rnd() < 0.5
    ? { t: C.euroToCent(fr(cents / 100)), a: cents, tag: C.moneyTag }
    : { t: C.centToEuro(cents), a: cents / 100, tag: C.moneyTag };
}

/** H — × and ÷ by 0,1 / 0,01 / 0,001: the same comma shift, both directions. */
function gShift(tier, ctx) {
  const rnd = ctx.rnd;
  const C = L(ctx.lang);
  const k = tier <= 2 ? pick([1, 1, 2], rnd) : pick([1, 2, 3], rnd);
  const factor = ['0,1', '0,01', '0,001'][k - 1];
  const div = tier >= 2 && rnd() < 0.42;
  /* Digit budgets chosen so the shifted answer never outgrows the six-character pad. */
  const p = rint(0, Math.min(2, 4 - k), rnd);
  const n = randomNumber(div ? rint(1, Math.min(2, 6 - k), rnd) : rint(1, 3, rnd), p, rnd);
  return {
    t: n.s + (div ? ' ÷ ' : ' × ') + factor,
    a: val(shiftComma(n.s, div ? k : -k)),
    tag: div ? C.divBy(factor) : C.mulBy(factor)
  };
}

/** I — how much bigger, straight after the compare item: 87,9 − 86,989. */
function gDeciGap(tier, ctx) {
  const rnd = ctx.rnd;
  const C = L(ctx.lang);
  const maxDec = tier === 3 ? 3 : 2;
  const iLen = tier === 1 ? 1 : rint(1, 2, rnd);
  const la = rint(1, maxDec, rnd);
  /* Unequal decimal lengths are the whole point: 87,9 looks smaller than 86,989 until you align. */
  const lb = tier === 1 ? la : la === maxDec ? la - 1 || 1 : la + 1;
  const hiInt = intDigits(iLen, rnd);
  const loInt = String(Math.max(1, parseInt(hiInt.join(''), 10) - rint(0, 2, rnd))).split('');
  let a = digitsToNumber(hiInt, decDigits(la, rnd));
  let b = digitsToNumber(loInt, decDigits(lb, rnd));
  if (a.v === b.v) {
    const dec = b.dec.slice();
    dec[dec.length - 1] = (dec[dec.length - 1] % 9) + 1;
    b = digitsToNumber(b.int, dec);
  }
  if (a.v < b.v) { const t = a; a = b; b = t; }
  return { t: a.s + ' − ' + b.s, a: Math.round((a.v - b.v) * 1e6) / 1e6, tag: C.gapTag };
}

/** J — the number halfway between two others. Built from the middle out, so it always lands clean. */
function gDeciMid(tier, ctx) {
  const rnd = ctx.rnd;
  const C = L(ctx.lang);
  if (tier < 3 || rnd() < 0.35) {
    const lo = rint(2, 60, rnd);
    const hi = lo + rint(1, 9, rnd);
    return { t: C.mid(lo, hi), a: (lo + hi) / 2, tag: C.midTag };
  }
  const scale = rnd() < 0.5 ? 10 : 100;
  const step = rint(1, scale === 10 ? 24 : 45, rnd);
  const middle = rint(step + 1, scale === 10 ? 480 : 4800, rnd);
  return {
    t: C.mid(fr((middle - step) / scale), fr((middle + step) / scale)),
    a: middle / scale,
    tag: C.midTag
  };
}

/** K — 0,75 = ? / 4. Denominators are never powers of ten, so this is not item E in disguise. */
const BRIDGE_DENS = { 1: [2, 4, 5], 2: [2, 4, 5, 8, 20, 25], 3: [4, 8, 16, 20, 25, 40, 50] };

function gDeciBridge(tier, ctx) {
  const rnd = ctx.rnd;
  const C = L(ctx.lang);
  const den = pick(BRIDGE_DENS[tier], rnd);
  const top = den * (tier === 1 ? 2 : 3);
  let num;
  /* A whole-number left side would read « 2 = ? / 4 » and stop being a decimal question. */
  do { num = rint(1, top, rnd); } while (num % den === 0);
  return { t: C.fracNum(fr(num / den), den), a: num, tag: C.bridgeTag };
}

const EX_WEIGHTS = {
  1: [[gMoney, 70], [gDeciGap, 30]],
  2: [[gMoney, 34], [gDeciGap, 24], [gDeciBridge, 26], [gDeciMid, 16]],
  3: [[gMoney, 18], [gDeciGap, 24], [gDeciBridge, 28], [gDeciMid, 30]]
};

/** Share of what is left after place value; the rest stays classic ×10 / ÷10. */
const EX_SHARE = { 1: 0.25, 2: 0.32, 3: 0.36 };

function gDeciApplied(tier, ctx) {
  return weighted(EX_WEIGHTS[tier], ctx.rnd)(tier, ctx);
}

function gTables(level, ctx) {
  const rnd = ctx.rnd;
  const C = L(ctx.lang);
  const hi = level <= 1 ? 8 : level <= 2 ? 9 : level <= 3 ? 10 : 12;
  let a = rint(2, hi, rnd), b = rint(2, hi, rnd);
  if (level <= 2 && rnd() < 0.18) {
    const n = rint(2, 19, rnd), m = pick([10, 2, 5], rnd);
    return { t: n + ' × ' + m, a: n * m, tag: C.tableOf(m) };
  }
  if (level >= 3 && rnd() < (level >= 6 ? 0.35 : 0.30)) {
    const p = a * b;
    return { t: fr(p) + ' ÷ ' + a, a: b, tag: C.division };
  }
  if (level >= 4 && rnd() < (level >= 6 ? 0.40 : 0.20)) {
    a = rint(11, level >= 6 ? 19 : 15, rnd);
    b = rint(3, 9, rnd);
  }
  return { t: a + ' × ' + b, a: a * b, tag: C.tableOf(a) };
}

/**
 * Enchaînements d'additions et de soustractions sans parenthèses (French 6ème).
 * Always contains a `−` before another `+` or `−` so wrong right-to-left grouping fails.
 */
function gAddSubChain(tier, level, ctx) {
  const rnd = ctx.rnd;
  const C = L(ctx.lang);
  const fourTerms = rnd() < (tier >= 3 ? 0.65 : 0.50);
  const hi = tier >= 3 ? 35 : 18;
  const stepHi = tier >= 3 ? 25 : 12;

  if (!fourTerms) {
    // Expert L5+ age ≥ 11 may occasionally dip negative at the final step.
    if (ctx.diff === 'expert' && level >= 5 && ctx.age >= 11 && rnd() < 0.20) {
      const b = rint(3, 12, rnd);
      const a = b + rint(1, 8, rnd);
      const c = (a - b) + rint(1, 10, rnd);
      return {
        t: `${a} − ${b} − ${c}`,
        a: a - b - c,
        tag: C.chainTag,
        source: '6e-dec2026:addsub-chain'
      };
    }
    if (rnd() < 0.65) {
      // a − b + c  (trap: computing b + c first gives a − (b + c) ≠ (a − b) + c)
      const b = rint(2, stepHi, rnd);
      const a = b + rint(1, hi, rnd);
      const c = rint(2, stepHi, rnd);
      return {
        t: `${a} − ${b} + ${c}`,
        a: a - b + c,
        tag: C.chainTag,
        source: '6e-dec2026:addsub-chain'
      };
    }
    // a − b − c  (trap: computing b − c first gives a − (b − c) ≠ (a − b) − c)
    const c = rint(2, stepHi, rnd);
    const b = rint(2, stepHi, rnd);
    const a = b + c + rint(1, hi, rnd);
    return {
      t: `${a} − ${b} − ${c}`,
      a: a - b - c,
      tag: C.chainTag,
      source: '6e-dec2026:addsub-chain'
    };
  }

  // 4-term chains: notebook models D = 5 − 2 + 10 − 2 and E = 15 − 2 − 10 + 1
  const pattern = rint(0, 2, rnd);
  if (pattern === 0) {
    // a − b + c − d
    const b = rint(2, stepHi, rnd);
    const a = b + rint(1, Math.min(15, hi), rnd);
    const c = rint(3, stepHi + 4, rnd);
    const d = rint(1, Math.min(stepHi, a - b + c - 1), rnd);
    return {
      t: `${a} − ${b} + ${c} − ${d}`,
      a: a - b + c - d,
      tag: C.chainTag,
      source: '6e-dec2026:addsub-chain'
    };
  }
  if (pattern === 1) {
    // a − b − c + d
    const b = rint(2, stepHi, rnd);
    const c = rint(2, stepHi, rnd);
    const a = b + c + rint(1, Math.min(15, hi), rnd);
    const d = rint(1, stepHi, rnd);
    return {
      t: `${a} − ${b} − ${c} + ${d}`,
      a: a - b - c + d,
      tag: C.chainTag,
      source: '6e-dec2026:addsub-chain'
    };
  }
  // a + b − c + d  (trap: computing c + d first gives a + b − (c + d))
  const a = rint(3, hi, rnd);
  const b = rint(2, stepHi, rnd);
  const c = rint(2, Math.min(stepHi + 5, a + b - 1), rnd);
  const d = rint(2, stepHi, rnd);
  return {
    t: `${a} + ${b} − ${c} + ${d}`,
    a: a + b - c + d,
    tag: C.chainTag,
    source: '6e-dec2026:addsub-chain'
  };
}

function gAddSub(level, ctx) {
  const rnd = ctx.rnd;
  const C = L(ctx.lang);
  const tier = pvTier(level, ctx);
  if (tier >= 2 && rnd() < (tier >= 3 ? 0.38 : 0.32)) {
    return gAddSubChain(tier, level, ctx);
  }
  let a, b;
  if (level <= 1) { a = rint(11, 49, rnd); b = rint(2, 9, rnd); }
  else if (level <= 2) { a = rint(15, 79, rnd); b = rint(6, 29, rnd); }
  else if (level <= 3) { a = rint(24, 99, rnd); b = rint(12, 79, rnd); }
  else if (level <= 5) { a = rint(105, 499, rnd); b = rint(21, 199, rnd); }
  else { a = rint(205, 899, rnd); b = rint(105, 499, rnd); }
  if (rnd() < 0.5) return { t: a + ' + ' + b, a: a + b, tag: C.addition };
  if (ctx.diff === 'expert' && level >= 5 && ctx.age >= 11 && rnd() < 0.30) {
    const x = rint(2, 12, rnd), y = rint(x + 1, 19, rnd);
    return { t: x + ' − ' + y, a: x - y, tag: C.relatives };
  }
  const [x, y] = a >= b ? [a, b] : [b, a];
  return { t: x + ' − ' + y, a: x - y, tag: C.subtraction };
}

function gComp(level, ctx) {
  const rnd = ctx.rnd;
  const C = L(ctx.lang);
  const r = rnd();
  if (level <= 1) {
    if (r < 0.4) return complementQuestion(rint(2, 9, rnd), 10, C.comp10, rnd);
    if (r < 0.75) return complementQuestion(rint(2, 19, rnd), 20, C.comp20, rnd);
    return complementQuestion(rint(5, 45, rnd), 50, C.comp50, rnd);
  }
  if (level <= 3 || ctx.age <= 9) {
    if (r < 0.55) return complementQuestion(rint(12, 97, rnd), 100, C.comp100, rnd);
    if (r < 0.8) return complementQuestion(rint(3, 47, rnd), 50, C.comp50, rnd);
    return complementQuestion(rint(21, 199, rnd), 200, C.comp200, rnd);
  }
  if (ctx.age >= 10 && level >= 4 && r < 0.28) {
    const hundredths = level >= 5 || ctx.diff === 'expert';
    return complementQuestion(
      hundredths ? rint(5, 95, rnd) / 100 : rint(1, 9, rnd) / 10,
      1,
      C.comp1,
      rnd
    );
  }
  if (r < 0.45) return complementQuestion(rint(105, 985, rnd), 1000, C.comp1000, rnd);
  if (r < 0.70) return complementQuestion(rint(12, 97, rnd), 100, C.comp100, rnd);
  if (r < 0.85) return complementQuestion(rint(210, 490, rnd), 500, C.comp500, rnd);
  if (ctx.age <= 10) return complementQuestion(rint(105, 985, rnd), 1000, C.comp1000, rnd);
  return complementQuestion(rint(1, 19, rnd) / 2, 10, C.compDec, rnd);
}

function gFrac(level, ctx) {
  const rnd = ctx.rnd;
  const C = L(ctx.lang);
  if (ctx.age <= 9 || level <= 1) {
    const n = rint(2, 25, rnd) * 4;
    return rnd() < 0.5
      ? { t: C.half(n), a: n / 2, tag: C.halfTag }
      : { t: C.quarter(n), a: n / 4, tag: C.quarterTag };
  }
  const r = rnd();
  if (r < 0.38) {
    const [num, den] = pick([[1, 2], [1, 4], [3, 4], [1, 3], [2, 3], [1, 5], [2, 5], [1, 10], [3, 10]], rnd);
    const base = den * rint(2, level >= 4 ? 24 : 9, rnd);
    return { t: C.fracOf(num, den, base), a: base * num / den, tag: C.fracTag };
  }
  if (r < 0.78) {
    const p = level <= 3 ? pick([10, 50, 25, 20], rnd) : pick([10, 50, 25, 20, 75, 5, 15, 30], rnd);
    const base = rint(2, level >= 4 ? 40 : 16, rnd) * (p === 15 || p === 5 ? 20 : p === 75 || p === 25 ? 4 : 10);
    return { t: C.pctOf(p, base), a: Math.round(base * p) / 100, tag: C.pctTag };
  }
  if (r < 0.9) {
    const n = rint(2, 20, rnd) * 5;
    return { t: C.third(n * 3), a: n, tag: C.thirdTag };
  }
  const d = pick([[1, 2, 0.5], [1, 4, 0.25], [3, 4, 0.75], [1, 5, 0.2], [1, 10, 0.1], [3, 5, 0.6]], rnd);
  return { t: C.fracDec(d[0], d[1]), a: d[2], tag: C.fracDecTag };
}

/* ---------- measures: units, money, time, geometry ---------- */

function gMesUnits(tier, ctx) {
  const rnd = ctx.rnd;
  const C = L(ctx.lang);
  const easy = tier === 1;
  const r = rnd();
  if (r < 0.24) {
    const n = easy ? rint(2, 9, rnd) : rint(11, 99, rnd) / 10;
    return { t: fr(n) + ' m = ? cm', a: Math.round(n * 100), tag: C.lengths };
  }
  if (r < 0.44) {
    const n = easy ? rint(2, 9, rnd) : rint(11, 95, rnd) / 10;
    return { t: fr(n) + ' km = ? m', a: Math.round(n * 1000), tag: C.lengths };
  }
  if (r < 0.62) {
    const n = easy ? rint(2, 9, rnd) * 100 : rint(15, 480, rnd) * 10;
    return { t: n + ' cm = ? m', a: Math.round(n) / 100, tag: C.lengths };
  }
  if (r < 0.82) {
    const n = easy ? rint(2, 9, rnd) : rint(11, 95, rnd) / 10;
    return { t: fr(n) + ' kg = ? g', a: Math.round(n * 1000), tag: C.masses };
  }
  const n = easy ? rint(2, 9, rnd) : rint(11, 95, rnd) / 10;
  return { t: fr(n) + ' L = ? mL', a: Math.round(n * 1000), tag: C.volumes };
}

/**
 * Time answers are always one number the pad can type: minutes for everything that mixes
 * hours and minutes, decimal hours for « ? h », seconds for « ? s ». Never « 2 h 20 ».
 */
function tHourToMin(tier, ctx) {
  const rnd = ctx.rnd;
  const C = L(ctx.lang);
  const h = tier === 1 ? rint(1, 3, rnd) : tier === 2 ? rint(1, 5, rnd) : rint(1, 9, rnd);
  if (tier === 1 && rnd() < 0.3) return { t: h + ' h = ? min', a: h * 60, tag: C.hourTag };
  const m = tier === 1 ? pick([10, 15, 20, 30, 40, 45], rnd) : rint(1, 59, rnd);
  return { t: h + ' h ' + mm(m) + ' = ? min', a: h * 60 + m, tag: C.hourTag };
}

/** Quarter-hour steps only, so « ? h » is always 2, 2,25, 2,5 or 2,75. */
function tMinToHour(tier, ctx) {
  const rnd = ctx.rnd;
  const C = L(ctx.lang);
  const n = tier === 1 ? rint(2, 9, rnd) * 60 : tier === 2 ? rint(3, 16, rnd) * 30 : rint(5, 32, rnd) * 15;
  return { t: n + ' min = ? h', a: n / 60, tag: C.hourTag };
}

function tMinSec(tier, ctx) {
  const rnd = ctx.rnd;
  const C = L(ctx.lang);
  if (rnd() < 0.5) {
    const n = tier === 3 && rnd() < 0.3 ? rint(5, 19, rnd) / 2 : rint(2, tier === 1 ? 9 : 16, rnd);
    return { t: fr(n) + ' min = ? s', a: Math.round(n * 60), tag: C.minSecTag };
  }
  /* Whole minutes back: the half-minute flavour lives in the other direction (2,5 min = 150 s). */
  const n = rint(2, tier === 3 ? 16 : 9, rnd) * 60;
  return { t: n + ' s = ? min', a: n / 60, tag: C.minSecTag };
}

/** A duration written the way a timetable writes it: 1 h 45, 2 h, 35 min. */
function durText(h, m) {
  if (!h) return m + ' min';
  return m ? h + ' h ' + mm(m) : h + ' h';
}

function tAddDur(tier, ctx) {
  const rnd = ctx.rnd;
  const C = L(ctx.lang);
  const one = () => ({ h: rint(1, tier === 3 ? 4 : 2, rnd), m: rint(0, 11, rnd) * 5 });
  let a, b;
  if (tier === 1) {
    a = { h: 0, m: rint(2, 10, rnd) * 5 };
    b = { h: 0, m: rint(2, 10, rnd) * 5 };
  } else if (tier === 2) {
    a = one();
    b = { h: 0, m: rint(3, 11, rnd) * 5 };
  } else {
    a = one();
    b = one();
  }
  const total = (a.h + b.h) * 60 + a.m + b.m;
  return { t: durText(a.h, a.m) + ' + ' + durText(b.h, b.m) + ' = ? min', a: total, tag: C.addDurTag };
}

/** The gap between two clock times, answered in minutes. Tier 1 always lands on a whole hour. */
function tClockGap(tier, ctx) {
  const rnd = ctx.rnd;
  const C = L(ctx.lang);
  const h = rint(7, tier === 1 ? 11 : 20, rnd);
  /* Capped at 58 so the same-hour branch always has a later minute left to land on. */
  const m = tier === 1 ? rint(1, 11, rnd) * 5 : rint(1, 58, rnd);
  let eh, em;
  if (tier === 1 || rnd() < 0.35) { eh = h + 1; em = 0; }
  else if (tier === 2) { eh = h; em = rint(m + 1, 59, rnd); }
  else { eh = h + rint(1, 2, rnd); em = rint(0, 59, rnd); }
  const start = h * 60 + m;
  const end = eh * 60 + em;
  return {
    t: C.clockGap(C.clock(h, m), C.clock(eh, em)),
    a: end - start,
    tag: C.clockGapTag
  };
}

const TIME_WEIGHTS = {
  1: [[tHourToMin, 30], [tMinToHour, 20], [tMinSec, 25], [tAddDur, 10], [tClockGap, 15]],
  2: [[tHourToMin, 22], [tMinToHour, 18], [tMinSec, 16], [tAddDur, 22], [tClockGap, 22]],
  3: [[tHourToMin, 16], [tMinToHour, 18], [tMinSec, 14], [tAddDur, 26], [tClockGap, 26]]
};

function gMesTime(tier, ctx) {
  return weighted(TIME_WEIGHTS[tier], ctx.rnd)(tier, ctx);
}

function gSquare(tier, ctx) {
  const rnd = ctx.rnd;
  const C = L(ctx.lang);
  const c = rint(3, tier === 3 ? 25 : 15, rnd);
  return rnd() < 0.5
    ? { t: C.area(c), a: c * c, tag: C.areaTag }
    : { t: C.peri(c), a: 4 * c, tag: C.periTag };
}

function gRect(tier, ctx) {
  const rnd = ctx.rnd;
  const C = L(ctx.lang);
  const l = rint(4, tier === 3 ? 20 : 12, rnd);
  const w = rint(2, l - 1, rnd);
  return rnd() < 0.5
    ? { t: C.rectArea(l, w), a: l * w, tag: C.areaTag }
    : { t: C.rectPeri(l, w), a: 2 * (l + w), tag: C.periTag };
}

/** Three sides that can actually close: the third one stays inside the triangle inequality. */
function gTriPeri(tier, ctx) {
  const rnd = ctx.rnd;
  const C = L(ctx.lang);
  const a = rint(3, tier === 3 ? 18 : 12, rnd);
  const b = rint(3, tier === 3 ? 18 : 12, rnd);
  const c = rint(Math.abs(a - b) + 1, a + b - 1, rnd);
  return { t: C.triPeri(a, b, c), a: a + b + c, tag: C.periTag };
}

/** Half of the two legs: the answer is a whole number or a clean half. */
function gRightTri(_tier, ctx) {
  const rnd = ctx.rnd;
  const C = L(ctx.lang);
  const a = rint(3, 12, rnd), b = rint(2, 9, rnd);
  return { t: C.rightArea(a, b), a: a * b / 2, tag: C.areaTag };
}

const GEO_WEIGHTS = {
  1: [[gSquare, 100]],
  2: [[gSquare, 45], [gRect, 40], [gTriPeri, 15]],
  3: [[gSquare, 25], [gRect, 35], [gTriPeri, 18], [gRightTri, 22]]
};

function gMesGeo(tier, ctx) {
  return weighted(GEO_WEIGHTS[tier], ctx.rnd)(tier, ctx);
}

const MES_WEIGHTS = {
  1: [[gMesUnits, 55], [gMoney, 15], [gMesTime, 20], [gMesGeo, 10]],
  2: [[gMesUnits, 45], [gMoney, 14], [gMesTime, 24], [gMesGeo, 17]],
  3: [[gMesUnits, 38], [gMoney, 12], [gMesTime, 25], [gMesGeo, 25]]
};

function gMes(level, ctx) {
  const tier = mesTier(level, ctx);
  return weighted(MES_WEIGHTS[tier], ctx.rnd)(tier, ctx);
}

function gMalin(level, ctx) {
  const rnd = ctx.rnd;
  const C = L(ctx.lang);
  const r = rnd();
  if (r < 0.14) {
    const n = rint(3, level >= 4 ? 19 : 12, rnd);
    return { t: C.square(n), a: n * n, tag: C.squareTag };
  }
  if (r < 0.28) {
    const n = level <= 2 ? rint(12, 49, rnd) : rint(24, 199, rnd);
    return { t: n + ' × 5', a: n * 5, tag: C.x5 };
  }
  if (r < 0.40) {
    const n = rint(4, level >= 4 ? 48 : 24, rnd);
    return { t: n + ' × 25', a: n * 25, tag: C.x25 };
  }
  if (r < 0.52) {
    const n = rint(12, level >= 4 ? 98 : 49, rnd);
    return { t: n + ' × 9', a: n * 9, tag: C.x9 };
  }
  if (r < 0.64) {
    const n = rint(12, level >= 4 ? 89 : 49, rnd);
    return { t: n + ' × 11', a: n * 11, tag: C.x11 };
  }
  if (r < 0.74) {
    const n = level <= 2 ? rint(11, 99, rnd) : rint(105, 999, rnd);
    return { t: C.double(n), a: n * 2, tag: C.doubleTag };
  }
  if (r < 0.84) {
    const n = (level <= 2 ? rint(11, 99, rnd) : rint(105, 499, rnd)) * 2;
    return { t: C.half(n), a: n / 2, tag: C.halfTag };
  }
  if (r < 0.92) {
    const n = rint(105, 899, rnd), m = pick([99, 98, 101, 102], rnd);
    return { t: n + ' + ' + m, a: n + m, tag: C.near100 };
  }
  const n = rint(12, level >= 4 ? 89 : 39, rnd);
  return { t: n + ' × 20', a: n * 20, tag: C.x20 };
}

function gDeci(level, ctx) {
  const tier = pvTier(level, ctx);
  if (ctx.rnd() < pvShare(level, ctx)) return gPlaceValue(tier, ctx);
  if (ctx.rnd() < EX_SHARE[tier]) return gDeciApplied(tier, ctx);
  return gClassicDeci(level, ctx, tier);
}

function gClassicDeci(level, ctx, tier) {
  const rnd = ctx.rnd;
  const C = L(ctx.lang);
  if (ctx.age <= 9) {
    const r = rnd();
    if (r < 0.4) {
      const n = rint(3, 49, rnd);
      return { t: n + ' × 10', a: n * 10, tag: C.mul10 };
    }
    if (r < 0.7) {
      const n = rint(2, 9, rnd) / 10, m = rint(2, 9, rnd) / 10;
      return { t: fr(n) + ' + ' + fr(m), a: Math.round((n + m) * 10) / 10, tag: C.tenths };
    }
    const n = rint(3, 25, rnd);
    return { t: C.half(n * 2), a: n, tag: C.halfTag };
  }
  if (tier >= 2 && rnd() < 0.14) return gShift(tier, ctx);
  const r = rnd();
  if (level <= 1 || r < 0.28) {
    const n = rint(11, 99, rnd) / 10, m = pick([10, 100], rnd);
    return { t: fr(n) + ' × ' + m, a: n * m, tag: C.mulBy(m) };
  }
  if (r < 0.52) {
    const n = rint(2, 9, rnd) / 10, m = rint(2, 9, rnd) / 10;
    return { t: fr(n) + ' + ' + fr(m), a: Math.round((n + m) * 10) / 10, tag: C.decSum };
  }
  if (r < 0.70) {
    const n = rint(11, 89, rnd) / 10, m = rint(2, 6, rnd);
    return { t: fr(n) + ' × ' + m, a: Math.round(n * m * 10) / 10, tag: C.decMul };
  }
  if (r < 0.80) {
    const n = rint(105, 995, rnd) / 10;
    return { t: fr(n) + ' ÷ 10', a: Math.round(n * 10) / 100, tag: C.div10 };
  }
  if (r < 0.90) {
    const la = rint(1, 2, rnd);
    const a = digitsToNumber(intDigits(1, rnd), decDigits(la, rnd));
    const b = digitsToNumber([0], decDigits(Math.min(3, la + rint(1, 2, rnd)), rnd));
    return { t: a.s + ' + ' + b.s, a: Math.round((a.v + b.v) * 1e6) / 1e6, tag: C.alignTag };
  }
  if (r < 0.96) {
    return complementQuestion(rint(5, 95, rnd) / 100, 1, C.comp1, rnd);
  }
  const n = rint(3, 49, rnd) / 2;
  return { t: C.half(fr(n * 2)), a: n, tag: C.halfTag };
}

/* ---------- division (French 6ème: vocabulaire, critères, division euclidienne) ---------- */

function strChoices(labels, rnd) {
  return shuffle(labels.map((label) => ({ v: label, label })), rnd);
}

function ynChoices(C) {
  return [{ v: C.yes, label: C.yes }, { v: C.no, label: C.no }];
}

/** I — Vocabulaire : multiple, diviseur, divisible par (from a = b × c). */
function gDivVocab(tier, ctx) {
  const rnd = ctx.rnd;
  const C = L(ctx.lang);
  const bHi = tier === 1 ? 7 : 9;
  const cHi = tier === 1 ? 9 : 12;
  let b, c;
  do {
    b = rint(2, bHi, rnd);
    c = rint(3, cHi, rnd);
  } while (b === c);
  const a = b * c;
  const W = C.divWords;
  const kind = rint(0, 3, rnd);

  if (kind === 0) {
    return {
      t: C.divMultBlank(a, b, c),
      a: W.multiple,
      tag: C.divVocabTag,
      choices: strChoices([W.multiple, W.diviseur, W.quotient], rnd),
      source: '6e-dec2026:div-vocab'
    };
  }
  if (kind === 1) {
    return {
      t: C.divDivBlank(a, b, c),
      a: W.diviseur,
      tag: C.divVocabTag,
      choices: strChoices([W.diviseur, W.multiple, W.reste], rnd),
      source: '6e-dec2026:div-vocab'
    };
  }
  if (kind === 2) {
    return {
      t: C.divDivisBlank(a, b, c),
      a: W.divisible,
      tag: C.divVocabTag,
      choices: strChoices([W.divisible, W.multiple, W.diviseur], rnd),
      source: '6e-dec2026:div-vocab'
    };
  }
  const truth = rnd() < 0.5;
  const sub = rint(0, 2, rnd);
  let t;
  if (truth) {
    t = sub === 0
      ? C.divStmtMult(a, b, c, a, b)
      : sub === 1
        ? C.divStmtDiv(a, b, c, b, a)
        : C.divStmtDivis(a, b, c, a, c);
  } else {
    t = sub === 0
      ? C.divStmtMult(a, b, c, b, a)
      : sub === 1
        ? C.divStmtDiv(a, b, c, a, b)
        : C.divStmtDivis(a, b, c, c, a);
  }
  return {
    t,
    a: truth ? C.yes : C.no,
    tag: C.divVocabTag,
    choices: ynChoices(C),
    source: '6e-dec2026:div-vocab'
  };
}

function makeDivisible(k, lo, hi, rnd) {
  const qLo = Math.ceil(lo / k);
  const qHi = Math.floor(hi / k);
  return rint(qLo, qHi, rnd) * k;
}

function makeNotDivisible(k, lo, hi, rnd) {
  for (let i = 0; i < 40; i++) {
    let n = rint(lo, hi, rnd);
    // Near-miss traps: for 4, bias toward even numbers not divisible by 4; for 9, multiples of 3 not 9.
    if (k === 4 && rnd() < 0.6) n = n - (n % 2);
    if (k === 9 && rnd() < 0.6) n = n - (n % 3);
    if (n >= lo && n <= hi && n % k !== 0) return n;
  }
  const base = makeDivisible(k, lo, hi - 1, rnd);
  return base + 1;
}

/** II — Critères de divisibilité par 2, 3, 4, 5, 9, 10. */
function gDivCriteria(tier, ctx) {
  const rnd = ctx.rnd;
  const C = L(ctx.lang);
  const pool = tier === 1 ? [2, 5, 10] : [2, 3, 4, 5, 9, 10];
  const lo = tier === 1 ? 24 : tier === 2 ? 120 : 1200;
  const hi = tier === 1 ? 499 : tier === 2 ? 9899 : 59999;
  const kind = rint(0, 2, rnd);

  if (kind === 0) {
    // Yes / No
    const k = pick(pool, rnd);
    const yes = rnd() < 0.5;
    const n = yes ? makeDivisible(k, lo, hi, rnd) : makeNotDivisible(k, lo, hi, rnd);
    return {
      t: C.divCritYN(n, k),
      a: yes ? C.yes : C.no,
      tag: C.divCritTag,
      choices: ynChoices(C),
      source: '6e-dec2026:div-criteria'
    };
  }

  if (kind === 1) {
    // "Which number is divisible by k?" (3 choices at tier 1, 4 at tier 2+)
    const k = pick(pool, rnd);
    const count = tier === 1 ? 3 : 4;
    const good = makeDivisible(k, lo, hi, rnd);
    const used = new Set([good]);
    const nums = [good];
    while (nums.length < count) {
      const bad = makeNotDivisible(k, lo, hi, rnd);
      if (!used.has(bad)) { used.add(bad); nums.push(bad); }
    }
    return {
      t: C.divCritWhich(k),
      a: good,
      tag: C.divCritTag,
      choices: shuffle(nums.map((n) => ({ v: n, label: String(n) })), rnd),
      source: '6e-dec2026:div-criteria'
    };
  }

  // "This number is divisible by…" — strictly ONE choice divides n.
  const allDivs = [2, 3, 4, 5, 9, 10];
  const k = pick(pool, rnd);
  // Candidate distractors that are NOT implied by k (e.g. if k=4, exclude 2; if k=9, exclude 3; if k=10, exclude 2 & 5).
  const allowedDistractors = allDivs.filter((d) => d !== k && k % d !== 0);
  const count = tier === 1 ? 3 : 4;
  let n = 0;
  let chosen = null;
  for (let tries = 0; tries < 80; tries++) {
    const cand = makeDivisible(k, lo, hi, rnd);
    const nonDiv = allowedDistractors.filter((d) => cand % d !== 0);
    if (nonDiv.length >= count - 1) {
      n = cand;
      chosen = [k, ...shuffle(nonDiv.slice(), rnd).slice(0, count - 1)];
      break;
    }
  }
  if (!chosen) {
    // Guaranteed deterministic fallback for every k in {2,3,4,5,9,10}
    const fallbacks = {
      2: [502, [2, 3, 5, 9]],
      3: [321, [3, 2, 5, 9]],
      4: [512, [4, 3, 5, 9]],
      5: [715, [5, 2, 3, 4]],
      9: [189, [9, 2, 4, 5]],
      10: [230, [10, 3, 4, 9]]
    };
    const fb = fallbacks[k];
    n = fb[0];
    chosen = fb[1].slice(0, count);
  }
  return {
    t: C.divCritBy(n),
    a: k,
    tag: C.divCritTag,
    choices: shuffle(chosen.map((d) => ({ v: d, label: String(d) })), rnd),
    source: '6e-dec2026:div-criteria'
  };
}

/** III — Division euclidienne : a = b × q + r, r < b. */
function gDivEuclid(tier, ctx) {
  const rnd = ctx.rnd;
  const C = L(ctx.lang);
  const bLo = tier === 1 ? 3 : tier === 2 ? 4 : 6;
  const bHi = tier === 1 ? 7 : tier === 2 ? 12 : 15;
  const qLo = tier === 1 ? 2 : tier === 2 ? 3 : 5;
  const qHi = tier === 1 ? 9 : tier === 2 ? 15 : 24;

  const b = rint(bLo, bHi, rnd);
  const q = rint(qLo, qHi, rnd);
  const r = rint(1, b - 1, rnd);
  const a = b * q + r;
  const kind = rint(0, 5, rnd);

  if (kind === 0) {
    return {
      t: C.divEuclidQ(a, b),
      a: q,
      tag: C.divEuclidTag,
      source: '6e-dec2026:div-euclid'
    };
  }
  if (kind === 1) {
    return {
      t: C.divEuclidR(a, b),
      a: r,
      tag: C.divEuclidTag,
      source: '6e-dec2026:div-euclid'
    };
  }
  if (kind === 2) {
    // Short word problem (bouquets, boîtes, équipes, paquets)
    const askQ = rnd() < 0.5;
    const tpl = pick(askQ ? C.divWordQ : C.divWordR, rnd);
    return {
      t: tpl(a, b),
      a: askQ ? q : r,
      tag: C.divEuclidTag,
      source: '6e-dec2026:div-euclid'
    };
  }
  if (kind === 3) {
    // Encadrement par multiples consécutifs : b × ? ≤ a < b × (? + 1)
    return {
      t: C.divEncad(a, b),
      a: q,
      tag: C.divEncadTag,
      source: '6e-dec2026:div-euclid'
    };
  }
  if (kind === 4) {
    // Identify dividende / diviseur / quotient / reste — ensure all 4 numbers are pairwise distinct.
    let bb = b, qq = q, rr = r, aa = a;
    for (let i = 0; i < 30; i++) {
      if (bb !== qq && bb !== rr && qq !== rr && aa !== bb && aa !== qq && aa !== rr) break;
      bb = rint(Math.max(4, bLo), bHi, rnd);
      qq = rint(Math.max(3, qLo), qHi, rnd);
      rr = rint(1, bb - 1, rnd);
      aa = bb * qq + rr;
    }
    if (bb === qq || bb === rr || qq === rr) { bb = 9; qq = 11; rr = 5; aa = 104; }
    const W = C.divWords;
    const roles = [
      { key: W.dividende, val: aa },
      { key: W.diviseur, val: bb },
      { key: W.quotient, val: qq },
      { key: W.reste, val: rr }
    ];
    const target = pick(roles, rnd);
    if (rnd() < 0.5) {
      return {
        t: C.divIdRole(aa, bb, qq, rr, target.key),
        a: target.val,
        tag: C.divEuclidTag,
        choices: shuffle(roles.map((x) => ({ v: x.val, label: String(x.val) })), rnd),
        source: '6e-dec2026:div-euclid'
      };
    }
    return {
      t: C.divIdVal(aa, bb, qq, rr, target.val),
      a: target.key,
      tag: C.divEuclidTag,
      choices: strChoices(roles.map((x) => x.key), rnd),
      source: '6e-dec2026:div-euclid'
    };
  }

  // Validity trap: r < b (valid) vs r ≥ b (invalid, e.g. 104 = 9 × 10 + 14)
  const valid = rnd() < 0.5;
  if (valid) {
    return {
      t: C.divValid(a, b, q, r),
      a: C.yes,
      tag: C.divEuclidTag,
      choices: ynChoices(C),
      source: '6e-dec2026:div-euclid'
    };
  }
  const qBad = Math.max(1, q - 1);
  const rBad = a - b * qBad; // guaranteed >= b
  return {
    t: C.divValid(a, b, qBad, rBad),
    a: C.no,
    tag: C.divEuclidTag,
    choices: ynChoices(C),
    source: '6e-dec2026:div-euclid'
  };
}

const DIV_WEIGHTS = {
  1: [[gDivVocab, 30], [gDivCriteria, 35], [gDivEuclid, 35]],
  2: [[gDivVocab, 25], [gDivCriteria, 35], [gDivEuclid, 40]],
  3: [[gDivVocab, 20], [gDivCriteria, 35], [gDivEuclid, 45]]
};

function gDiv(level, ctx) {
  const tier = pvTier(level, ctx);
  return weighted(DIV_WEIGHTS[tier], ctx.rnd)(tier, ctx);
}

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
      svg: svgCircleVocab(feat, pts),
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
        svg: svgCircleMeasure('r', fr(r) + ' cm'),
        source: '6e-dec2026:geom-circle'
      };
    }
    const d = tier >= 2 && rnd() < 0.45 ? rint(3, 25, rnd) : rint(2, tier === 1 ? 12 : 25, rnd) * 2;
    return {
      t: C.geomDiamToRadius(fr(d)),
      a: d / 2,
      tag: C.geomCircleTag,
      svg: svgCircleMeasure('d', fr(d) + ' cm'),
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
        svg: svgCircleEquidistant(centre, p1, p2, fr(r) + ' cm'),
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
    svg: svgDiskPoint(rel, fr(r), fr(om)),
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
      svg: withFig ? svgPolygonBySides(sides) : undefined,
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
        svg: svgQuadContour(letters, 'opposite'),
        choices: strChoices([V.opp, V.cons, V.diags], rnd),
        source: '6e-dec2026:geom-polygon'
      };
    }
    if (sub === 'consecutive') {
      return {
        t: C.geomQuadPairPrompt('[AB]', '[BC]'),
        a: V.cons,
        tag: C.geomPolyTag,
        svg: svgQuadContour(letters, 'consecutive'),
        choices: strChoices([V.opp, V.cons, V.diags], rnd),
        source: '6e-dec2026:geom-polygon'
      };
    }
    return {
      t: C.geomQuadDiagPrompt('[AC]'),
      a: V.diag,
      tag: C.geomPolyTag,
      svg: svgQuadContour(letters, 'diagonal'),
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
      svg: svgQuadContour(L4, 'none'),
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
    svg: svgQuadContour(L4, 'none'),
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
      svg: svgTriangle(target, letters),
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
      svg: svgTriangle('isocele', letters),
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
      svg: svgTriangle('isocele', letters),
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
    svg: svgTriangle(shape, letters),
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
      svg: svgSpecialQuad(target, letters),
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

function gGeom(level, ctx) {
  const tier = pvTier(level, ctx);
  return weighted(GEOM_WEIGHTS, ctx.rnd)(tier, ctx);
}

const FAMILY_FNS = {
  tables: gTables,
  addsub: gAddSub,
  comp: gComp,
  deci: gDeci,
  frac: gFrac,
  mes: gMes,
  div: gDiv,
  geom: gGeom,
  malin: gMalin,
  ...COLLEGE_FAMILY_FNS
};

const MIX_BAG = ['tables', 'tables', 'addsub', 'addsub', 'comp', 'deci', 'frac', 'mes', 'div', 'geom', 'prop6', 'malin', 'malin'];

function inferLegacySource(famKey, q) {
  if (q.source) return q.source;
  if (famKey === 'tables') return '6e-bo2025:tables';
  if (famKey === 'addsub') return '6e-bo2025:addsub';
  if (famKey === 'comp') return '6e-bo2025:comp';
  if (famKey === 'frac') return '6e-bo2025:frac';
  if (famKey === 'malin') return '6e-bo2025:malin';
  if (famKey === 'deci') {
    const pv = /chiffre des|nombre (?:de |d')|Écris :|Write:|Le plus grand|Which is larger|Arrondi|Troncature|Round |Truncate |= \? \/ (?:10|100|1000|10000)$/.test(q.t);
    return pv ? '6e-bo2025:deci-pv' : '6e-bo2025:deci-ops';
  }
  if (famKey === 'mes') {
    if (/^(?:Aire|Périmètre|Area|Perimeter)/.test(q.t)) return '6e-bo2025:mes-geo';
    if (/= \? (?:min|h|s)$/.test(q.t)) return '6e-bo2025:mes-time';
    return '6e-bo2025:mes-units';
  }
  return '6e-bo2025:tables';
}

/**
 * @param {number} level 1–6
 * @param {{mode?:string,grade?:string,diff?:string,age?:number,lang?:string,random?:()=>number}} [ctx]
 * @returns {{t:string,a:number|string,tag:string,fam:string,famKey:string,grade:string,
 *            source:string,exp?:string,choices?:{v:number|string,label:string}[],svg?:string}}
 */
export function generateQuestion(level, ctx = {}) {
  const rnd = ctx.random || Math.random;
  const grade = GRADE_MODES[ctx.grade] ? ctx.grade : '6e';
  const mode = ctx.mode || GRADE_MODES[grade][0];
  const inner = {
    rnd,
    mode,
    grade,
    diff: ctx.diff || 'moyen',
    age: ctx.age == null ? 11 : ctx.age,
    lang: ctx.lang || 'fr'
  };
  let famKey;
  if (mode === 'mix') {
    famKey = grade === '6e' ? pick(MIX_BAG, rnd) : pick(GRADE_MODES[grade], rnd);
  } else {
    famKey = mode;
  }
  const fn = FAMILY_FNS[famKey] || gDeci;
  const q = fn(level, inner);
  q.famKey = famKey;
  q.fam = FAM[famKey];
  q.source = inferLegacySource(famKey, q);
  q.grade = SOURCES[q.source] ? SOURCES[q.source].level : grade;
  return q;
}
