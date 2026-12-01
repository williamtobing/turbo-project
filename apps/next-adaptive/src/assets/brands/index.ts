import { type StaticImageData } from 'next/image';

import juraganMaterial from './juragan-material.svg';
import pintapKupon from './pintap-kupon.svg';
import pintapMitra from './pintap-mitra.svg';
import pintapRetail from './pintap-retail.svg';
import xlAxiataWhite from './xl-axiata-white.svg';
import xlAxiata from './xl-axiata.svg';

/**
 * Brand logos as static files. Next.js types every `*.svg` import as `any`; what the bundler
 * returns is the same `{ src, width, height }` object as for other images, so it is typed here once.
 */
export const brandLogos = {
  juraganMaterial: juraganMaterial as StaticImageData,
  pintapKupon: pintapKupon as StaticImageData,
  pintapMitra: pintapMitra as StaticImageData,
  pintapRetail: pintapRetail as StaticImageData,
  xlAxiata: xlAxiata as StaticImageData,
  xlAxiataWhite: xlAxiataWhite as StaticImageData,
} as const;
