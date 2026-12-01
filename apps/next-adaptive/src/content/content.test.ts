import { describe, expect, it } from 'vitest';

import { brands } from './brands';
import { timelineSchema } from './experience';
import { navItems, profileLinks } from './navigation';
import { projects } from './projects';
import { siteHistory } from './site-history';
import { techStack } from './tech-stack';
import { tools } from './tools';

/**
 * Importing a content module already validates its data with Zod, at build time too.
 * These check the rules a single-item schema cannot express.
 */
describe('content', () => {
  it.each([
    ['projects', projects.map((item) => item.id)],
    ['tech stack', techStack.map((item) => item.id)],
    ['navigation', [...navItems, ...profileLinks].map((item) => item.id)],
    ['brands', brands.map((item) => item.key)],
    ['tools', tools.map((item) => item.name)],
    ['site history', siteHistory.map((item) => item.id)],
  ])('has no duplicate ids in %s', (_name, ids) => {
    expect(new Set(ids).size).toBe(ids.length);
  });
});

describe('timelineSchema', () => {
  const current = { id: 'Now', title: 'Now', organization: 'A', start: '2023-09', end: null };
  const earlier = {
    id: 'Before',
    title: 'Before',
    organization: 'B',
    start: '2021-03',
    end: '2023-08',
  };

  it('accepts a timeline that is newest first with one current position on top', () => {
    expect(timelineSchema.safeParse([current, earlier]).success).toBe(true);
  });

  it.each([
    ['is not newest first', [earlier, current]],
    ['has no current position', [{ ...current, end: '2024-01' }, earlier]],
    ['has two current positions', [current, { ...earlier, end: null }]],
    ['ends before it starts', [current, { ...earlier, end: '2020-01' }]],
  ])('rejects a timeline that %s', (_reason, items) => {
    expect(timelineSchema.safeParse(items).success).toBe(false);
  });
});
