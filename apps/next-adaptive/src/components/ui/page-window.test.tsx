import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';

import { PageWindow } from './page-window';

const setup = () => {
  const user = userEvent.setup();
  render(
    <PageWindow title="Notes" page="Test" closeHref="/" toolbar={<p>Address bar</p>}>
      <p>Observed two herons.</p>
    </PageWindow>
  );

  return { user };
};

describe('PageWindow', () => {
  it('shows the title as the page heading, with the toolbar and the content', () => {
    setup();

    expect(screen.getByRole('heading', { level: 1, name: 'Notes' })).toBeInTheDocument();
    expect(screen.getByText('Address bar')).toBeVisible();
    expect(screen.getByText('Observed two herons.')).toBeVisible();
  });

  it('minimises to its title bar and restores', async () => {
    const { user } = setup();
    const minimize = screen.getByTestId('btnMinimize_Test');

    await user.click(minimize);

    expect(screen.getByText('Address bar')).not.toBeVisible();
    expect(screen.getByText('Observed two herons.')).not.toBeVisible();
    expect(minimize).toHaveAttribute('aria-expanded', 'false');

    await user.click(minimize);

    expect(screen.getByText('Observed two herons.')).toBeVisible();
    expect(minimize).toHaveAttribute('aria-expanded', 'true');
  });

  it('fills the screen when maximised and goes back to its normal size', async () => {
    const { user } = setup();
    const maximize = screen.getByTestId('btnMaximize_Test');
    const main = screen.getByRole('main');

    await user.click(maximize);

    expect(main).not.toHaveClass('p-4');
    expect(maximize).toHaveAccessibleName('Put the Notes window back to its normal size');

    await user.click(maximize);

    expect(main).toHaveClass('p-4');
    expect(maximize).toHaveAccessibleName('Let the Notes window fill the screen');
  });

  it('shows a status bar when it is given one, and folds it away with the window', async () => {
    const user = userEvent.setup();
    render(
      <PageWindow title="Notes" page="Test" closeHref="/" toolbar={null} statusBar="4 folders">
        <p>Observed two herons.</p>
      </PageWindow>
    );
    expect(screen.getByText('4 folders')).toBeVisible();

    await user.click(screen.getByTestId('btnMinimize_Test'));
    expect(screen.getByText('4 folders')).not.toBeVisible();

    await user.click(screen.getByTestId('btnMinimize_Test'));
    expect(screen.getByText('4 folders')).toBeVisible();
  });

  it('closes by leading back to the page it came from', () => {
    setup();

    const close = screen.getByTestId('lnkClose_Test');
    expect(close).toHaveAttribute('href', '/');
    expect(close).toHaveAccessibleName('Close the Notes window and go back to home');
  });
});
