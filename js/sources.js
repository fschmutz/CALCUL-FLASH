/**
 * Official French collège mathematics programme registry (school year 2026–2027).
 * Maps every generator source tag to its exact grade level, Bulletin officiel reference,
 * domain, and a short paraphrase of the programme line (attendu), not a verbatim quote.
 * 6e and 5e references were checked against the BO PDFs (BO 16/2025 Art. 3, BO 10/2026 Art. 3
 * and Annexe 2). In the 2026 cycle 4 programme, prime numbers are only a "prolongement possible"
 * in 5e, and the triangle inequality is not a 5e objective.
 */

export const GRADES = ['6e', '5e', '4e', '3e'];

export const BO_REFS = Object.freeze({
  '6e': {
    id: 'BO n° 16 du 17 avril 2025 (Arrêté du 10-4-2025, NOR MENE2504620A)',
    cycle: 'Cycle 3 — 6e',
    applicable: 'En vigueur depuis la rentrée 2025-2026 (applicable en 2026-2027)',
    url: 'https://www.education.gouv.fr/bo/2025/Hebdo16/MENE2504620A'
  },
  '5e': {
    id: 'BO n° 10 du 5 mars 2026 (Arrêté du 18-2-2026, NOR MENE2602912A, Annexe 2)',
    cycle: 'Cycle 4 — 5e (nouveau programme)',
    applicable: 'Entrée en vigueur en 5e à la rentrée 2026-2027',
    url: 'https://www.education.gouv.fr/bo/2026/Hebdo10/MENE2602912A'
  },
  '4e': {
    id: 'BO n° 31 du 30 juillet 2020 & Repères annuels BO n° 22 du 29 mai 2019',
    cycle: 'Cycle 4 — 4e',
    applicable: 'En vigueur en 4e pour 2026-2027 (nouveau cycle 4 en 4e à la rentrée 2027-2028)',
    url: 'https://eduscol.education.gouv.fr/4362/enseigner-au-cycle-4'
  },
  '3e': {
    id: 'BO n° 31 du 30 juillet 2020 & Repères annuels BO n° 22 du 29 mai 2019',
    cycle: 'Cycle 4 — 3e',
    applicable: 'En vigueur en 3e pour 2026-2027 (nouveau cycle 4 en 3e à la rentrée 2028-2029)',
    url: 'https://eduscol.education.gouv.fr/4362/enseigner-au-cycle-4'
  }
});

/** Modes available per collège level (mix is always appended in the UI). */
export const GRADE_MODES = Object.freeze({
  '6e': ['tables', 'addsub', 'comp', 'deci', 'frac', 'mes', 'div', 'geom', 'prop6', 'malin'],
  '5e': ['rel5', 'frac5', 'lit5', 'ogd5', 'geom5', 'algo5'],
  '4e': ['rel4', 'lit4', 'ogd4', 'pyth4', 'geom4', 'algo4'],
  '3e': ['arith3', 'lit3', 'fonc3', 'thal3', 'geom3', 'algo3']
});

/**
 * Every question emitted by generateQuestion MUST carry a `source` key present here,
 * and `SOURCES[q.source].level` MUST equal the requested collège grade.
 */
export const SOURCES = Object.freeze({
  // --- 6e (a 6e pupil's notebook, Dec 2026 + BO n° 16 du 17 avril 2025) ---
  '6e-dec2026:addsub-chain': {
    level: '6e',
    bo: BO_REFS['6e'].id,
    domain: 'Nombres et calculs',
    attendu: 'Enchaînements d’additions et de soustractions sans parenthèses (de gauche à droite)'
  },
  '6e-dec2026:div-vocab': {
    level: '6e',
    bo: BO_REFS['6e'].id,
    domain: 'Nombres et calculs',
    attendu: 'Vocabulaire de la divisibilité : multiple, diviseur, divisible par'
  },
  '6e-dec2026:div-criteria': {
    level: '6e',
    bo: BO_REFS['6e'].id,
    domain: 'Nombres et calculs',
    attendu: 'Critères de divisibilité par 2, 3, 4, 5, 9 et 10'
  },
  '6e-dec2026:div-euclid': {
    level: '6e',
    bo: BO_REFS['6e'].id,
    domain: 'Nombres et calculs',
    attendu: 'Division euclidienne (a = b × q + r, r < b), encadrement par deux multiples consécutifs'
  },
  '6e-dec2026:geom-circle': {
    level: '6e',
    bo: BO_REFS['6e'].id,
    domain: 'Espace et géométrie',
    attendu: 'Cercle et disque : rayon, diamètre, corde, arc, équidistance et appartenance'
  },
  '6e-dec2026:geom-polygon': {
    level: '6e',
    bo: BO_REFS['6e'].id,
    domain: 'Espace et géométrie',
    attendu: 'Polygones et quadrilatères : noms, côtés opposés/consécutifs, diagonales, ordre des sommets'
  },
  '6e-dec2026:geom-triangle': {
    level: '6e',
    bo: BO_REFS['6e'].id,
    domain: 'Espace et géométrie',
    attendu: 'Triangles : construction au compas et triangles particuliers (isocèle, équilatéral, rectangle)'
  },
  '6e-dec2026:geom-quad': {
    level: '6e',
    bo: BO_REFS['6e'].id,
    domain: 'Espace et géométrie',
    attendu: 'Quadrilatères particuliers : losange, rectangle, carré et codages'
  },
  '6e-bo2025:tables': {
    level: '6e',
    bo: BO_REFS['6e'].id,
    domain: 'Nombres et calculs',
    attendu: 'Automatismes de multiplication et division exacte (tables jusqu’à 12)'
  },
  '6e-bo2025:addsub': {
    level: '6e',
    bo: BO_REFS['6e'].id,
    domain: 'Nombres et calculs',
    attendu: 'Calcul mental d’additions et de soustractions d’entiers'
  },
  '6e-bo2025:comp': {
    level: '6e',
    bo: BO_REFS['6e'].id,
    domain: 'Nombres et calculs',
    attendu: 'Compléments à 10, 100, 1000 et à l’unité'
  },
  '6e-bo2025:deci-pv': {
    level: '6e',
    bo: BO_REFS['6e'].id,
    domain: 'Nombres et calculs',
    attendu: 'Nombres décimaux : rangs, comparaison, fractions décimales, arrondi et troncature'
  },
  '6e-bo2025:deci-ops': {
    level: '6e',
    bo: BO_REFS['6e'].id,
    domain: 'Nombres et calculs',
    attendu: 'Opérations sur les décimaux, ×/÷ par 10, 100, 0,1, 0,01, 0,001, milieux, pont fraction'
  },
  '6e-bo2025:frac': {
    level: '6e',
    bo: BO_REFS['6e'].id,
    domain: 'Nombres et calculs',
    attendu: 'Fractions comme quotient, fraction d’une quantité et pourcentages simples'
  },
  '6e-bo2025:mes-units': {
    level: '6e',
    bo: BO_REFS['6e'].id,
    domain: 'Grandeurs et mesures',
    attendu: 'Conversions de longueurs, masses, contenances et monnaie'
  },
  '6e-bo2025:mes-time': {
    level: '6e',
    bo: BO_REFS['6e'].id,
    domain: 'Grandeurs et mesures',
    attendu: 'Durées, horaires et conversions heures/minutes/secondes'
  },
  '6e-bo2025:mes-geo': {
    level: '6e',
    bo: BO_REFS['6e'].id,
    domain: 'Grandeurs et mesures',
    attendu: 'Périmètres et aires du carré, du rectangle et du triangle'
  },
  '6e-bo2025:malin': {
    level: '6e',
    bo: BO_REFS['6e'].id,
    domain: 'Nombres et calculs',
    attendu: 'Procédures de calcul réfléchi (×5, ×9, ×11, ×25, ×20, carrés, doubles)'
  },
  '6e-bo2025:prop': {
    level: '6e',
    bo: BO_REFS['6e'].id,
    domain: 'Proportionnalité',
    attendu: 'Proportionnalité en 6e : linéarité multiplicative/additive et retour à l’unité'
  },
  '6e-bo2025:proba': {
    level: '6e',
    bo: BO_REFS['6e'].id,
    domain: 'Données et probabilités',
    attendu: 'Probabilité d’un événement en situation d’équiprobabilité (nombre entre 0 et 1)'
  },
  '6e-bo2025:angles-sym': {
    level: '6e',
    bo: BO_REFS['6e'].id,
    domain: 'Espace et géométrie',
    attendu: 'Angles (aigu, droit, obtus, plat), médiatrice, symétrie axiale et volumes par cubes'
  },
  '6e-bo2025:algo': {
    level: '6e',
    bo: BO_REFS['6e'].id,
    domain: 'Initiation à la pensée informatique',
    attendu: 'Séquences d’instructions et boucles de répétition simples'
  },

  // --- 5e (BO n° 10 du 5 mars 2026 — MENE2602912A) ---
  '5e-bo2026:relatifs': {
    level: '5e',
    bo: BO_REFS['5e'].id,
    domain: 'Nombres et calculs',
    attendu: 'Nombres relatifs : opposé, comparaison, repérage, addition et soustraction'
  },
  '5e-bo2026:priorites': {
    level: '5e',
    bo: BO_REFS['5e'].id,
    domain: 'Nombres et calculs',
    attendu: 'Enchaînements d’opérations avec priorités (×, ÷, parenthèses)'
  },
  '5e-bo2026:rationnels': {
    level: '5e',
    bo: BO_REFS['5e'].id,
    domain: 'Nombres et calculs',
    attendu: 'Nombres rationnels : fractions égales, simplification, comparaison, addition/soustraction'
  },
  '5e-bo2026:arithmetique': {
    level: '5e',
    bo: BO_REFS['5e'].id,
    domain: 'Nombres et calculs',
    attendu: 'Multiples et diviseurs, critères de divisibilité par 3 et par 9 (nombre premier : prolongement possible du programme)'
  },
  '5e-bo2026:litteral': {
    level: '5e',
    bo: BO_REFS['5e'].id,
    domain: 'Nombres et calculs',
    attendu: 'Calcul littéral : substitution, réduction, distributivité simple et test d’égalité'
  },
  '5e-bo2026:prop': {
    level: '5e',
    bo: BO_REFS['5e'].id,
    domain: 'Proportionnalité, fonctions',
    attendu: 'Coefficient de proportionnalité, échelles et pourcentages'
  },
  '5e-bo2026:stats': {
    level: '5e',
    bo: BO_REFS['5e'].id,
    domain: 'Organisation et gestion de données et probabilités',
    attendu: 'Statistiques : effectifs, fréquences et moyenne d’une série'
  },
  '5e-bo2026:proba': {
    level: '5e',
    bo: BO_REFS['5e'].id,
    domain: 'Organisation et gestion de données et probabilités',
    attendu: 'Probabilités : expérience aléatoire à une épreuve et événement contraire'
  },
  '5e-bo2026:angles-tri': {
    level: '5e',
    bo: BO_REFS['5e'].id,
    domain: 'Espace et géométrie',
    attendu: 'Angles et triangles : somme des angles (180°), construire un triangle à partir de données partielles, alternes-internes'
  },
  '5e-bo2026:sym-centrale': {
    level: '5e',
    bo: BO_REFS['5e'].id,
    domain: 'Espace et géométrie',
    attendu: 'Symétrie centrale : définition, conservation et centre de symétrie'
  },
  '5e-bo2026:parallelogramme': {
    level: '5e',
    bo: BO_REFS['5e'].id,
    domain: 'Espace et géométrie',
    attendu: 'Parallélogrammes : propriétés des côtés, diagonales et angles, parallélogrammes particuliers'
  },
  '5e-bo2026:mes-solides': {
    level: '5e',
    bo: BO_REFS['5e'].id,
    domain: 'Grandeurs et mesures',
    attendu: 'Aire du parallélogramme et du triangle, volume du prisme droit et du cylindre'
  },
  '5e-bo2026:algo': {
    level: '5e',
    bo: BO_REFS['5e'].id,
    domain: 'La pensée informatique',
    attendu: 'Variables, instructions conditionnelles (si… alors… sinon) et boucles'
  },

  // --- 4e (BO n° 31 du 30 juillet 2020 & Repères BO n° 22 du 29 mai 2019) ---
  '4e-bo2020:relatifs': {
    level: '4e',
    bo: BO_REFS['4e'].id,
    domain: 'Nombres et calculs',
    attendu: 'Multiplication et division de nombres relatifs, règle des signes'
  },
  '4e-bo2020:fractions': {
    level: '4e',
    bo: BO_REFS['4e'].id,
    domain: 'Nombres et calculs',
    attendu: 'Opérations sur les fractions (addition, soustraction, multiplication, division, inverse)'
  },
  '4e-bo2020:puissances': {
    level: '4e',
    bo: BO_REFS['4e'].id,
    domain: 'Nombres et calculs',
    attendu: 'Puissances de 10 (exposants positifs/négatifs), écriture scientifique et puissances d’entiers'
  },
  '4e-bo2020:litteral': {
    level: '4e',
    bo: BO_REFS['4e'].id,
    domain: 'Nombres et calculs',
    attendu: 'Calcul littéral : développer k(a + b) et (a + b)(c + d), réduire et factoriser'
  },
  '4e-bo2020:equations': {
    level: '4e',
    bo: BO_REFS['4e'].id,
    domain: 'Nombres et calculs',
    attendu: 'Résolution d’équations du premier degré (ax + b = c et ax + b = cx + d)'
  },
  '4e-bo2020:prop-vitesse': {
    level: '4e',
    bo: BO_REFS['4e'].id,
    domain: 'Organisation et gestion de données, fonctions',
    attendu: 'Quatrième proportionnelle, vitesse moyenne (v = d/t) et conversions km/h ↔ m/s'
  },
  '4e-bo2020:stats': {
    level: '4e',
    bo: BO_REFS['4e'].id,
    domain: 'Organisation et gestion de données, fonctions',
    attendu: 'Statistiques : moyenne pondérée et médiane d’une série'
  },
  '4e-bo2020:proba': {
    level: '4e',
    bo: BO_REFS['4e'].id,
    domain: 'Organisation et gestion de données, fonctions',
    attendu: 'Probabilités d’événements élémentaires, incompatibles et contraires'
  },
  '4e-bo2020:pythagore': {
    level: '4e',
    bo: BO_REFS['4e'].id,
    domain: 'Espace et géométrie',
    attendu: 'Théorème de Pythagore, réciproque et contraposée, racine carrée'
  },
  '4e-bo2020:cosinus': {
    level: '4e',
    bo: BO_REFS['4e'].id,
    domain: 'Espace et géométrie',
    attendu: 'Cosinus d’un angle aigu dans un triangle rectangle'
  },
  '4e-bo2020:transformations': {
    level: '4e',
    bo: BO_REFS['4e'].id,
    domain: 'Espace et géométrie',
    attendu: 'Translation, rotation et agrandissement-réduction'
  },
  '4e-bo2020:solides': {
    level: '4e',
    bo: BO_REFS['4e'].id,
    domain: 'Grandeurs et mesures',
    attendu: 'Pyramides et cônes de révolution (volumes) et repérage dans un pavé droit'
  },
  '4e-bo2020:algo': {
    level: '4e',
    bo: BO_REFS['4e'].id,
    domain: 'Algorithmique et programmation',
    attendu: 'Variables accumulatrices, boucles et tests logiques composés'
  },

  // --- 3e (BO n° 31 du 30 juillet 2020 & Repères BO n° 22 du 29 mai 2019) ---
  '3e-bo2020:arithmetique': {
    level: '3e',
    bo: BO_REFS['3e'].id,
    domain: 'Nombres et calculs',
    attendu: 'Décomposition en facteurs premiers, PGCD et fractions irréductibles'
  },
  '3e-bo2020:racines': {
    level: '3e',
    bo: BO_REFS['3e'].id,
    domain: 'Nombres et calculs',
    attendu: 'Racines carrées et calculs avec puissances d’exposants relatifs'
  },
  '3e-bo2020:identites': {
    level: '3e',
    bo: BO_REFS['3e'].id,
    domain: 'Nombres et calculs',
    attendu: 'Identité remarquable a² − b² = (a − b)(a + b) et factorisation'
  },
  '3e-bo2020:equations': {
    level: '3e',
    bo: BO_REFS['3e'].id,
    domain: 'Nombres et calculs',
    attendu: 'Équation produit nul (ax + b)(cx + d) = 0 et équation x² = a'
  },
  '3e-bo2020:inequations': {
    level: '3e',
    bo: BO_REFS['3e'].id,
    domain: 'Nombres et calculs',
    attendu: 'Résolution d’inéquations du premier degré à une inconnue'
  },
  '3e-bo2020:fonctions': {
    level: '3e',
    bo: BO_REFS['3e'].id,
    domain: 'Organisation et gestion de données, fonctions',
    attendu: 'Notion de fonction (image, antécédent), fonctions linéaires et affines'
  },
  '3e-bo2020:evolution': {
    level: '3e',
    bo: BO_REFS['3e'].id,
    domain: 'Organisation et gestion de données, fonctions',
    attendu: 'Pourcentages d’augmentation et de diminution (coefficient multiplicateur)'
  },
  '3e-bo2020:stats-proba': {
    level: '3e',
    bo: BO_REFS['3e'].id,
    domain: 'Organisation et gestion de données, fonctions',
    attendu: 'Indicateurs statistiques (étendue, médiane, moyenne) et probabilités à deux épreuves'
  },
  '3e-bo2020:thales': {
    level: '3e',
    bo: BO_REFS['3e'].id,
    domain: 'Espace et géométrie',
    attendu: 'Théorème de Thalès (configurations classique et papillon) et réciproque'
  },
  '3e-bo2020:trigo': {
    level: '3e',
    bo: BO_REFS['3e'].id,
    domain: 'Espace et géométrie',
    attendu: 'Trigonométrie dans le triangle rectangle (sinus, cosinus, tangente)'
  },
  '3e-bo2020:homothetie': {
    level: '3e',
    bo: BO_REFS['3e'].id,
    domain: 'Espace et géométrie',
    attendu: 'Homothéties (rapport k positif ou négatif) et effet sur longueurs, aires et volumes'
  },
  '3e-bo2020:sphere-sections': {
    level: '3e',
    bo: BO_REFS['3e'].id,
    domain: 'Grandeurs et mesures',
    attendu: 'Sphère et boule (aire 4πR², volume 4/3 πR³), sections planes et repérage sur la sphère'
  },
  '3e-bo2020:algo': {
    level: '3e',
    bo: BO_REFS['3e'].id,
    domain: 'Algorithmique et programmation',
    attendu: 'Programmes de calcul, blocs paramétrés et simulation aléatoire'
  }
});
