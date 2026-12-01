import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { navItems } from '~/content/navigation';
import { ExplorerWindow } from './explorer-window';

const setup = (currentHref: string) =>
  render(
    <ExplorerWindow title="Field notes" page="Test" currentHref={currentHref}>
      <p>Observed two herons.</p>
    </ExplorerWindow>
  );

describe('ExplorerWindow', () => {
  it('shows the title as the page heading and in the address bar, with the pane beside the list', () => {
    setup('/about');

    expect(screen.getByRole('heading', { level: 1, name: 'Field notes' })).toBeInTheDocument();
    expect(screen.getAllByText('Field notes')).toHaveLength(2);
    expect(screen.getByText('Observed two herons.')).toBeVisible();
  });

  it('lists every page of the site as a link, in order', () => {
    setup('/about');

    const links = within(screen.getByRole('navigation', { name: 'Pages' })).getAllByRole('link');

    expect(links.map((link) => link.textContent)).toEqual(navItems.map((item) => item.label));
    expect(links.map((link) => link.getAttribute('href'))).toEqual(
      navItems.map((item) => item.href)
    );
  });

  it.each(navItems.map((item) => [item.label, item.href]))(
    'marks %s as the current page when it is showing',
    (label, href) => {
      setup(href);

      const list = within(screen.getByRole('navigation', { name: 'Pages' }));
      const current = list.getAllByRole('link').filter((link) => link.hasAttribute('aria-current'));

      expect(current).toHaveLength(1);
      expect(current[0]).toHaveTextContent(label);
      expect(current[0]).toHaveAttribute('aria-current', 'page');
    }
  );

  it('shows a status bar only when it is given a status', () => {
    const { unmount } = setup('/about');
    expect(screen.queryByText('4 folders')).not.toBeInTheDocument();
    unmount();

    render(
      <ExplorerWindow title="Field notes" page="Test" currentHref="/about" status="4 folders">
        <p>Observed two herons.</p>
      </ExplorerWindow>
    );
    expect(screen.getByText('4 folders')).toBeVisible();
  });

  it('names its links for the page it is on', () => {
    setup('/about');

    expect(screen.getByTestId('lnkProjects_Test')).toHaveAttribute('href', '/projects');
    expect(screen.getByTestId('lnkTimeline_Test')).toHaveAttribute('href', '/timeline');
    expect(screen.getByTestId('lnkBack_Test')).toHaveAccessibleName('Back to home');
  });
});
