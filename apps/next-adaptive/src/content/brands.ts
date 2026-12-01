import { z } from 'zod';

export const brandSchema = z.object({
  /** Which tile to draw; each key has a logo or a wordmark in `brand-strip.tsx` */
  key: z.enum([
    'amoda',
    'nomadden',
    'juragan-material',
    'pintap-kupon',
    'pintap-retail',
    'pintap-mitra',
    'xl-axiata',
    'xl-axiata-business',
  ]),
  /** Read out for the tile, since a logo alone says nothing to a screen reader */
  name: z.string().min(1),
});
export type Brand = z.infer<typeof brandSchema>;

/** Products and companies I have built for, newest first. */
export const brands = brandSchema.array().parse([
  { key: 'amoda', name: 'AMODA for Builders' },
  { key: 'nomadden', name: 'Nomadden' },
  { key: 'juragan-material', name: 'Juragan Material' },
  { key: 'pintap-kupon', name: 'Pintap Kupon' },
  { key: 'pintap-retail', name: 'Pintap Retail' },
  { key: 'pintap-mitra', name: 'Pintap Mitra' },
  { key: 'xl-axiata', name: 'XL Axiata' },
  { key: 'xl-axiata-business', name: 'XL Axiata Business Solutions' },
]);
