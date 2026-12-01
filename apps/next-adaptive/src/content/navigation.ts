import { z } from 'zod';

import {
  briefcaseLine,
  githubFill,
  historyLine,
  home4Line,
  linkedinBoxFill,
  profileLine,
} from '~/components/icons/paths';
import { siteConfig } from '~/config/site';
import { testIdNameSchema } from '~/lib/test-id';

export const navItemSchema = z.object({
  label: z.string().min(1),
  href: z.string().min(1),
  /** Used in `data-testid`s */
  id: testIdNameSchema,
});
export type NavItem = z.infer<typeof navItemSchema>;

/** A page of this site: a path that starts with one slash, and the icon it has in a window's side list */
export const pageLinkSchema = navItemSchema.extend({
  href: z.string().regex(/^\/(?!\/)\S*$/),
  iconPath: z.string().min(1),
});
export type PageLink = z.infer<typeof pageLinkSchema>;

/** A link that leaves the site, with the icon shown where there is no room for the label */
export const profileLinkSchema = navItemSchema.extend({
  href: z.httpUrl(),
  iconPath: z.string().min(1),
});
export type ProfileLink = z.infer<typeof profileLinkSchema>;

/**
 * Every page, in the order menus list them. The phone menu, the side list of the window pages and
 * the sitemap all read this, so a new page appears in all three by being added here.
 */
export const navItems = pageLinkSchema.array().parse([
  { label: 'Home', href: '/', id: 'Home', iconPath: home4Line },
  { label: 'About', href: '/about', id: 'About', iconPath: profileLine },
  { label: 'Recent projects', href: '/projects', id: 'Projects', iconPath: briefcaseLine },
  { label: 'Timeline', href: '/timeline', id: 'Timeline', iconPath: historyLine },
]);

/** Where else to find me. The menu, the hero, the About page and the footer all read this list. */
export const profileLinks = profileLinkSchema.array().parse([
  {
    label: 'LinkedIn',
    href: siteConfig.links.linkedin,
    id: 'LinkedIn',
    iconPath: linkedinBoxFill,
  },
  { label: 'GitHub', href: siteConfig.links.github, id: 'GitHub', iconPath: githubFill },
]);
