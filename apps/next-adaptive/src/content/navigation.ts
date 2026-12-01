import { z } from 'zod';

import { githubFill, linkedinBoxFill } from '~/components/icons/paths';
import { siteConfig } from '~/config/site';
import { testIdNameSchema } from '~/lib/test-id';

export const navItemSchema = z.object({
  label: z.string().min(1),
  href: z.string().min(1),
  /** Used in `data-testid`s */
  id: testIdNameSchema,
});
export type NavItem = z.infer<typeof navItemSchema>;

/** A page of this site: a path that starts with one slash */
const pageSchema = navItemSchema.extend({ href: z.string().regex(/^\/(?!\/)\S*$/) });

/** A link that leaves the site, with the icon shown where there is no room for the label */
export const profileLinkSchema = navItemSchema.extend({
  href: z.httpUrl(),
  iconPath: z.string().min(1),
});
export type ProfileLink = z.infer<typeof profileLinkSchema>;

export const navItems = pageSchema.array().parse([
  { label: 'Home', href: '/', id: 'Home' },
  { label: 'About', href: '/about', id: 'About' },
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
