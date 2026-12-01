import { z } from 'zod';

import { codeSSlashLine, globalLine, layout5Line, smartphoneLine } from '~/components/icons/paths';

export const profileSchema = z.object({
  /** How the home page greets: "I am {firstName}" */
  firstName: z.string().min(1),
  /** "a {headline}" under the name: how I describe myself */
  headline: z.string().min(1),
  /** My current job title, for search engines */
  jobTitle: z.string().min(1),
  location: z.object({
    city: z.string().min(1),
    country: z.string().min(1),
    /** ISO 3166-1 alpha-2 */
    countryCode: z.string().regex(/^[A-Z]{2}$/),
  }),
  /** One or two sentences for search results and link previews; they are cut off after about 160 characters */
  summary: z.string().min(50).max(160),
  keywords: z.array(z.string().min(1)).min(1),
  /** The About page, one paragraph per item */
  bio: z.array(z.string().min(1)).min(1),
  roles: z.array(z.object({ label: z.string().min(1), iconPath: z.string().min(1) })).length(4),
  /** The note above the signature in the footer */
  footerNote: z.string().min(1),
});
export type Profile = z.infer<typeof profileSchema>;

export const profile = profileSchema.parse({
  firstName: 'William',
  headline: 'Software Engineer',
  jobTitle: 'Frontend Engineer',
  location: { city: 'Jakarta', country: 'Indonesia', countryCode: 'ID' },
  summary:
    "Hi! This is William's website. William is a frontend engineer in Jakarta who builds web and mobile products with React, Next.js, TypeScript and React Native.",
  keywords: [
    'William Suarez Lumbantobing',
    'Frontend Engineer',
    'Software Engineer',
    'Portfolio',
    'React',
    'Next.js',
    'TypeScript',
    'React Native',
    'Jakarta',
  ],
  bio: [
    "Hi, I'm William, a frontend engineer based in Jakarta, Indonesia. I build web and mobile products with React, Next.js, TypeScript and React Native, and I have been building for the web professionally since 2021.",
    'Since September 2023 I have been at AMODA, where I work on AMODA for Builders, a construction project management platform for the web and mobile, and on Nomadden, a hospitality booking platform. Before that I was a frontend engineer at Juragan Material and Pintap, and a full-stack web developer at XL Axiata.',
    'These days a lot of my time goes to the things around the features: design systems, tests, lint rules that keep a codebase honest, CI, and figuring out how to work well with AI coding agents.',
  ],
  roles: [
    { label: 'Frontend Engineer', iconPath: codeSSlashLine },
    { label: 'Web Developer', iconPath: globalLine },
    { label: 'Mobile Developer', iconPath: smartphoneLine },
    { label: 'Design Systems', iconPath: layout5Line },
  ],
  footerNote:
    'This website is a site that I developed myself for personal publication purposes. Thank you for visiting my website. May we all be well and always in good health.',
});
