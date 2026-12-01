import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { type Experience } from '~/content/experience';
import { Timeline } from './timeline';

/** Made-up entries: the test is about the component, so it must not break when the real timeline changes */
const items: Experience[] = [
  {
    id: 'Park',
    title: 'Gardener at Example Park',
    organization: 'Example Park',
    start: '2023-09',
    end: null,
  },
  {
    id: 'Nursery',
    title: 'Apprentice at Example Nursery',
    organization: 'Example Nursery',
    start: '2021-03',
    end: '2023-08',
  },
];

describe('Timeline', () => {
  it('shows one card per item, in the order given', () => {
    render(<Timeline items={items} />);

    const headings = screen.getAllByRole('heading', { level: 3 });
    expect(headings.map((heading) => heading.textContent)).toEqual([
      'Gardener at Example Park',
      'Apprentice at Example Nursery',
    ]);
  });

  it('marks an item without an end month as in progress and the others as finished', () => {
    render(<Timeline items={items} />);

    const [current, finished] = screen.getAllByRole('list')[0]?.children ?? [];
    if (!(current instanceof HTMLElement) || !(finished instanceof HTMLElement)) {
      throw new Error('Expected two cards');
    }

    expect(within(current).getByText('In progress...')).toBeInTheDocument();
    expect(current).toHaveTextContent('Sep 2023 - Present');
    expect(within(finished).getByText('Finished')).toBeInTheDocument();
    expect(finished).toHaveTextContent('Mar 2021 - Aug 2023');
  });

  it('writes machine-readable months next to the formatted ones', () => {
    render(<Timeline items={items} />);

    const start = screen.getByText('Sep 2023');
    expect(start.tagName).toBe('TIME');
    expect(start).toHaveAttribute('datetime', '2023-09');
  });
});
