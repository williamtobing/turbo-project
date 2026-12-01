import { z } from 'zod';

import { testIdNameSchema } from '~/lib/test-id';

export const siteVersionSchema = z.object({
  /** Used in `data-testid`s */
  id: testIdNameSchema,
  version: z.string().min(1),
  title: z.string().min(1),
  url: z.httpUrl(),
});
export type SiteVersion = z.infer<typeof siteVersionSchema>;

/** What the About page says about the site itself, one paragraph per item. */
export const siteStory = z
  .array(z.string().min(1))
  .min(1)
  .parse([
    'This website is the 4th version of the portfolio site that I developed myself. And this fourth version is currently a refined version of the previous version 4. So this website is the second version of version 4 😃',
    "Let's have a look at the history:",
  ]);

/** Every version of this portfolio, oldest first. */
export const siteHistory = siteVersionSchema.array().parse([
  {
    id: 'V1',
    version: 'V1',
    title: 'The Version One (V1)',
    url: 'https://williamtobing.github.io/1st',
  },
  {
    id: 'V2',
    version: 'V2',
    title: 'The Version Two (V2)',
    url: 'https://williamtobing.github.io',
  },
  {
    id: 'V3',
    version: 'V3',
    title: 'The Version Three (V3)',
    url: 'https://old.williams.pages.dev',
  },
  {
    id: 'V4',
    version: 'V4',
    title: 'The Version Four (V4)',
    url: 'https://williams.pages.dev',
  },
  {
    id: 'V41',
    version: 'V4.1',
    title: 'The Latest V4 Refinement (V4.1)',
    url: 'https://www.williamtobing.com',
  },
]);
