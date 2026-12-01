import { type Metadata } from 'next';

import { siteConfig } from '~/config/site';
import { profile } from '~/content/profile';

/** The share image drawn by `app/opengraph-image.tsx` */
export const shareImage = {
  url: '/opengraph-image',
  width: 1200,
  height: 630,
  alt: `${siteConfig.name}, ${profile.headline}`,
} as const;

/**
 * Open Graph fields every page shares. A page that sets its own `openGraph` replaces the parent's
 * whole object (metadata merging is shallow), so pages spread this and add their title and URL.
 * The description is left out on purpose: Next.js fills it from each page's own `description`.
 */
export const baseOpenGraph: NonNullable<Metadata['openGraph']> = {
  type: 'website',
  siteName: siteConfig.name,
  locale: 'en_US',
  images: [shareImage],
};
