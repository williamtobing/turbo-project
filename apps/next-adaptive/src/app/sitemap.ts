import { type MetadataRoute } from 'next';

import { siteConfig } from '~/config/site';
import { navItems } from '~/content/navigation';

const sitemap = (): MetadataRoute.Sitemap =>
  navItems.map((item) => ({
    url: `${siteConfig.url}${item.href === '/' ? '' : item.href}`,
    changeFrequency: 'monthly',
    priority: item.href === '/' ? 1 : 0.7,
  }));

export default sitemap;
