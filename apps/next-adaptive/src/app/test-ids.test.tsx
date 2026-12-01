import { render } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import AboutPage from './about/page';
import NotFound from './not-found';
import HomePage from './page';
import ProjectsPage from './projects/page';
import TimelinePage from './timeline/page';

vi.mock('next/navigation', () => ({
  usePathname: () => '/',
}));

/** jsdom has neither observer; the carousel only needs them to exist */
const ObserverStub = function () {
  return { observe: vi.fn(), unobserve: vi.fn(), disconnect: vi.fn(), takeRecords: () => [] };
};

/** `<prefix><Name>_<Page>`, with the prefixes this site uses */
const TEST_ID_PATTERN = /^(btn|lnk|chk|rbtn)[A-Z][A-Za-z0-9]*_[A-Z][A-Za-z0-9]*$/;

describe('data-testid convention', () => {
  beforeEach(() => {
    vi.stubGlobal('IntersectionObserver', ObserverStub);
    vi.stubGlobal('ResizeObserver', ObserverStub);
    vi.stubGlobal(
      'matchMedia',
      vi.fn(() => ({ matches: false, addEventListener: vi.fn(), removeEventListener: vi.fn() }))
    );
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it.each([
    ['home', <HomePage key="home" />],
    ['about', <AboutPage key="about" />],
    ['projects', <ProjectsPage key="projects" />],
    ['timeline', <TimelinePage key="timeline" />],
    ['not found', <NotFound key="not-found" />],
  ])(
    'gives every link, button, input and folder toggle on the %s page a well-formed, unique id',
    (_name, page) => {
      const { container } = render(page);

      const controls = [...container.querySelectorAll('a, button, input, summary')];
      const ids = controls.map((control) => control.getAttribute('data-testid'));

      expect(controls.length).toBeGreaterThan(0);
      for (const id of ids) {
        expect(id).toMatch(TEST_ID_PATTERN);
      }
      expect(new Set(ids).size).toBe(ids.length);
    }
  );
});
