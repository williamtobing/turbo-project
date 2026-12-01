import { describe, expect, it } from 'vitest';

import { siteConfig } from '~/config/site';
import { navItems } from '~/content/navigation';
import sitemap from './sitemap';

describe('sitemap', () => {
  it('lists every page of the navigation once, as an absolute URL on the canonical host', () => {
    const urls = sitemap().map((entry) => entry.url);

    expect(urls).toHaveLength(navItems.length);
    expect(new Set(urls).size).toBe(urls.length);
    for (const url of urls) {
      expect(url.startsWith(siteConfig.url)).toBe(true);
      expect(() => new URL(url)).not.toThrow();
    }
  });

  it('gives the home page its bare address, without a trailing slash', () => {
    expect(sitemap().map((entry) => entry.url)).toContain(siteConfig.url);
  });
});
