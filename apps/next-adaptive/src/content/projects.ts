import { z } from 'zod';

import { testIdNameSchema } from '~/lib/test-id';

export const projectSchema = z.object({
  /** Used in `data-testid`s */
  id: testIdNameSchema,
  name: z.string().min(1),
  /** What kind of thing it is, shown in the window title bar */
  kind: z.string().min(1),
  /** Years, as text: "2023 - now" */
  period: z.string().min(1),
  /** What the product is, in one sentence */
  about: z.string().min(1),
  /** What I did on it */
  highlights: z.array(z.string().min(1)).min(1).max(4),
  stack: z.array(z.string().min(1)).min(1),
});
export type Project = z.infer<typeof projectSchema>;

/**
 * Recent work, newest first. Everything here is employer work in private repositories, so it is
 * described at the level of a CV: what the product is and what I built, with no internal detail.
 */
export const projects = projectSchema.array().parse([
  {
    id: 'InternalTools',
    name: 'Internal tools platform',
    kind: 'Monorepo',
    period: '2026',
    about: 'A suite of internal tools, one Next.js app per tool, served under one domain.',
    highlights: [
      'Set up the Turborepo and pnpm monorepo on the create-t3-turbo layout: shared ESLint, Prettier, TypeScript and Tailwind config packages and one dependency catalog.',
      'Implemented the design system in code from its Figma design, on shadcn/ui and Base UI, with a docs app and a test per component.',
      'Set up and documented a type-safe full-stack pattern with tRPC, Drizzle and Zod, with endpoint tests against a seeded database and browser tests in Playwright.',
    ],
    stack: ['Next.js 16', 'Turborepo', 'tRPC', 'Drizzle', 'Playwright'],
  },
  {
    id: 'BuildersWeb',
    name: 'AMODA for Builders',
    kind: 'Web app',
    period: '2023 - now',
    about: 'A construction project management platform for contractors and project owners.',
    highlights: [
      'Bootstrapped the web app and its engineering baseline: strict TypeScript, type-checked linting, commit hooks and a CI check on every pull request.',
      'Built the interactive Gantt chart on a commercial Gantt component (dependencies, critical path, custom progress bars) and the first version of the S-curve of planned against actual progress.',
      'Made English and Indonesian localisation enforceable with a custom ESLint rule that fails CI when untranslated text reaches the shared text component.',
    ],
    stack: ['Next.js', 'TypeScript', 'TanStack Query', 'Zod', 'shadcn/ui', 'Vitest'],
  },
  {
    id: 'BuildersMobile',
    name: 'AMODA for Builders',
    kind: 'Mobile app',
    period: '2024 - now',
    about: 'The same platform on site, for iOS and Android from one React Native codebase.',
    highlights: [
      'Built the S-curve progress view with Victory Native and Skia, with PDF and spreadsheet export through the native save and share flows.',
      'Built a reusable in-app camera and rolled it out across the quality-check, inspection and attendance flows.',
      'Replaced two legacy Zustand stores and moved the Redux-backed company and collaborator screens to TanStack Query hooks, and added offline handling.',
    ],
    stack: ['React Native', 'Expo', 'TanStack Query', 'Zod', 'Skia'],
  },
  {
    id: 'Nomadden',
    name: 'Nomadden',
    kind: 'Web and mobile',
    period: '2023 - now',
    about:
      'A hospitality platform: a booking site and app for guests, and a back office for the properties.',
    highlights: [
      'Built core back-office features: reservation booking, unit allocation and check-in, availability timelines, a drag-and-drop restaurant order board and voucher campaigns.',
      'Bootstrapped the guest booking website and built the first version of its core flows: sign-in, property search, checkout and booking history.',
      'Added client-side role-based access, feature flags and the unit-test stack to the back office, and Sentry error monitoring to both web apps.',
    ],
    stack: ['Next.js', 'GraphQL', 'TanStack Query', 'Expo', 'Sentry'],
  },
]);
