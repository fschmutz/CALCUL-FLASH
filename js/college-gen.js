/**
 * Collège chapter generators (6e extension + 5e + 4e + 3e), one module per grade:
 *   - 6e: BO n° 16 du 17 avril 2025 (MENE2504620A)
 *   - 5e: BO n° 10 du 5 mars 2026 (MENE2602912A)
 *   - 4e & 3e: BO n° 31 du 30 juillet 2020 & Repères BO n° 22 du 29 mai 2019
 */

import { gProp6 } from './college-6e.js';
import { gRel5, gFrac5, gLit5, gOgd5, gGeom5, gAlgo5 } from './college-5e.js';
import { gRel4, gLit4, gOgd4, gPyth4, gGeom4, gAlgo4 } from './college-4e.js';
import { gArith3, gLit3, gFonc3, gThal3, gGeom3, gAlgo3 } from './college-3e.js';

export const COLLEGE_FAMILY_FNS = {
  prop6: gProp6,
  rel5: gRel5,
  frac5: gFrac5,
  lit5: gLit5,
  ogd5: gOgd5,
  geom5: gGeom5,
  algo5: gAlgo5,
  rel4: gRel4,
  lit4: gLit4,
  ogd4: gOgd4,
  pyth4: gPyth4,
  geom4: gGeom4,
  algo4: gAlgo4,
  arith3: gArith3,
  lit3: gLit3,
  fonc3: gFonc3,
  thal3: gThal3,
  geom3: gGeom3,
  algo3: gAlgo3
};
