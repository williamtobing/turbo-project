import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { type Experience } from '~/content/experience';
import { TimelineList } from './timeline-list';

/** Made-up entries: the test is about the component, not about the real timeline */
const items: Experience[] = [
  {
    id: 'Park',
    title: 'Gardener at Example Park',
    organization: 'Example Park',
    start: '2023-09',
    end: null,
  },
  {
    id: 'School',
    title: 'Garden school',
    organization: null,
    start: '2019-08',
    end: '2023-08',
  },
];

describe('TimelineList', () => {
  it('is a table with a row per entry and a header for each column', () => {
    render(<TimelineList items={items} />);

    const table = screen.getByRole('table', {
      name: 'Where I have worked and studied, newest first',
    });
    expect(
      within(table)
        .getAllByRole('columnheader')
        .map((cell) => cell.textContent)
    ).toEqual(['Name', 'Period', 'Status']);
    expect(
      within(table)
        .getAllByRole('rowheader')
        .map((cell) => cell.textContent)
    ).toEqual(['Gardener at Example Park', 'Garden school']);
  });

  it('writes the period with machine-readable months, and Present for an entry that is still going', () => {
    render(<TimelineList items={items} />);
    const [, current, finished] = screen.getAllByRole('row');
    if (!current || !finished) throw new Error('Expected two rows under the header');

    expect(current).toHaveTextContent('Sep 2023 - Present');
    expect(finished).toHaveTextContent('Aug 2019 - Aug 2023');
    expect(within(finished).getByText('Aug 2019')).toHaveAttribute('datetime', '2019-08');
    expect(within(finished).getByText('Aug 2023')).toHaveAttribute('datetime', '2023-08');
  });

  it('says which entry is in progress and which are finished', () => {
    render(<TimelineList items={items} />);
    const [, current, finished] = screen.getAllByRole('row');
    if (!current || !finished) throw new Error('Expected two rows under the header');

    expect(within(current).getByText('In progress...')).toBeInTheDocument();
    expect(within(finished).getByText('Finished')).toBeInTheDocument();
  });
});
