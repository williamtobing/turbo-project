import {
  siExpo,
  siNextdotjs,
  siReact,
  siReactquery,
  siShadcnui,
  siTailwindcss,
  siTurborepo,
  siTypescript,
  siVitest,
  siZod,
  type SimpleIcon,
} from 'simple-icons';
import { z } from 'zod';

import { testIdNameSchema } from '~/lib/test-id';

export const techSchema = z.object({
  /** Used in `data-testid`s */
  id: testIdNameSchema,
  name: z.string().min(1),
  /** The technology's own site */
  url: z.httpUrl(),
  /** Brand colour as `#rrggbb`: the tile turns this colour on hover */
  color: z.string().regex(/^#[0-9a-f]{6}$/i),
  /** Text colour that stays readable on the brand colour */
  onColor: z.enum(['light', 'dark']),
  iconPath: z.string().min(1),
});
export type Tech = z.infer<typeof techSchema>;

type TechInput = Pick<Tech, 'id' | 'url' | 'onColor'> & {
  icon: SimpleIcon;
  /** Only when it should read differently from the brand's own name */
  name?: string;
};

const fromBrand = ({ id, icon, name, url, onColor }: TechInput) => ({
  id,
  name: name ?? icon.title,
  url,
  color: `#${icon.hex}`,
  onColor,
  iconPath: icon.path,
});

const techInputs: TechInput[] = [
  { id: 'Next', icon: siNextdotjs, url: 'https://nextjs.org', onColor: 'light' },
  { id: 'React', icon: siReact, url: 'https://react.dev', onColor: 'dark' },
  { id: 'TypeScript', icon: siTypescript, url: 'https://www.typescriptlang.org', onColor: 'light' },
  { id: 'Tailwind', icon: siTailwindcss, url: 'https://tailwindcss.com', onColor: 'dark' },
  {
    id: 'Expo',
    icon: siExpo,
    name: 'React Native + Expo',
    url: 'https://expo.dev',
    onColor: 'light',
  },
  {
    id: 'TanStackQuery',
    icon: siReactquery,
    name: 'TanStack Query',
    url: 'https://tanstack.com/query',
    onColor: 'dark',
  },
  { id: 'Zod', icon: siZod, url: 'https://zod.dev', onColor: 'dark' },
  { id: 'Shadcn', icon: siShadcnui, url: 'https://ui.shadcn.com', onColor: 'light' },
  { id: 'Vitest', icon: siVitest, url: 'https://vitest.dev', onColor: 'dark' },
  { id: 'Turborepo', icon: siTurborepo, url: 'https://turborepo.dev', onColor: 'dark' },
];

/** What I work with day to day, most used first. Brand marks and colours come from Simple Icons. */
export const techStack = techSchema.array().parse(techInputs.map(fromBrand));
