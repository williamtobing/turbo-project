import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { type Project } from '~/content/projects';
import { ProjectFolders } from './project-folders';

/** Made-up projects: the test is about the component, not about the real content */
const projects: Project[] = [
  {
    id: 'Heronry',
    name: 'Heron count',
    kind: 'Web app',
    period: '2026',
    about: 'Counts herons.',
    highlights: ['Built the counter.', 'Drew the map.'],
    stack: ['Binoculars', 'Paper'],
  },
  {
    id: 'HeronryMobile',
    name: 'Heron count',
    kind: 'Mobile app',
    period: '2025 - now',
    about: 'Counts herons in the field.',
    highlights: ['Made it work offline.'],
    stack: ['Boots'],
  },
];

const setup = () => render(<ProjectFolders projects={projects} page="Test" />);

describe('ProjectFolders', () => {
  it('shows one folder per project, open, with what is inside', () => {
    const { container } = setup();

    const folders = container.querySelectorAll('details');
    expect(folders).toHaveLength(2);
    for (const folder of folders) expect(folder).toHaveAttribute('open');

    const [first] = folders;
    if (!first) throw new Error('No folder was rendered');
    expect(within(first).getByText('Counts herons.')).toBeInTheDocument();
    expect(within(first).getByText('Built the counter.')).toBeInTheDocument();
    expect(within(first).getByText('Drew the map.')).toBeInTheDocument();
    expect(
      within(within(first).getByRole('list', { name: 'Stack' }))
        .getAllByRole('listitem')
        .map((item) => item.textContent)
    ).toEqual(['Binoculars', 'Paper']);
  });

  it('tells two folders with the same product name apart by their kind', () => {
    setup();

    expect(
      screen.getAllByRole('heading', { level: 2 }).map((heading) => heading.textContent)
    ).toEqual(['Heron count, Web app', 'Heron count, Mobile app']);
  });

  it('shows the kind and the period on the folder row', () => {
    setup();

    expect(screen.getByTestId('btnFolderHeronry_Test')).toHaveTextContent('Web app · 2026');
    expect(screen.getByTestId('btnFolderHeronryMobile_Test')).toHaveTextContent(
      'Mobile app · 2025 - now'
    );
  });

  it('lets a screen reader hear the period, and the kind only once', () => {
    setup();
    const row = screen.getByTestId('btnFolderHeronry_Test');

    expect(within(row).getByText('2026').closest('[aria-hidden]')).toBeNull();
    expect(
      within(row)
        .getByText(/Web app ·/)
        .closest('[aria-hidden]')
    ).not.toBeNull();
  });

  it('draws nothing that looks like a window inside the window', () => {
    const { container } = setup();

    // The home page's cards carry these three buttons; a folder row must not
    expect(container.querySelector('[data-testid^="btnMinimize"]')).not.toBeInTheDocument();
    expect(container.querySelector('dialog')).not.toBeInTheDocument();
  });
});
