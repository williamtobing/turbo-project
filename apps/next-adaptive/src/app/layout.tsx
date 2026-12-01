import { type ReactNode } from 'react';
import { type Metadata, type Viewport } from 'next';
import { Plus_Jakarta_Sans } from 'next/font/google';

import { baseOpenGraph } from '~/config/metadata';
import { siteConfig } from '~/config/site';
import { profile } from '~/content/profile';

import '~/app/styles.css';

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  style: ['normal', 'italic'],
  variable: '--font-plus-jakarta-sans',
});

/**
 * Defaults for every route. The canonical URL and `og:url` are not here: each page sets its own,
 * so a page that forgets (and the 404 page) does not claim to be the home page.
 */
export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.name,
    template: `%s | ${siteConfig.name}`,
  },
  description: profile.summary,
  keywords: profile.keywords,
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  creator: siteConfig.name,
  openGraph: { ...baseOpenGraph, title: siteConfig.name },
  // The title, description and image of the card come from each page's Open Graph values
  twitter: { card: 'summary_large_image' },
};

export const viewport: Viewport = {
  themeColor: siteConfig.themeColor,
};

type RootLayoutProps = Readonly<{ children: ReactNode }>;

const RootLayout = ({ children }: RootLayoutProps) => (
  <html lang={siteConfig.locale}>
    <body className={`${jakarta.variable} font-sans antialiased`}>{children}</body>
  </html>
);

export default RootLayout;
