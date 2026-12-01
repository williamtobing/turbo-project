import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

import { SiteMenu } from './site-menu';

vi.mock('next/navigation', () => ({
  usePathname: () => '/about',
}));

const setup = () => {
  const user = userEvent.setup();
  render(
    <>
      <SiteMenu
        page="Test"
        items={[
          { label: 'Home', href: '/', id: 'Home' },
          { label: 'About', href: '/about', id: 'About' },
        ]}
        externalLinks={[{ label: 'GitHub', href: 'https://github.com/example', id: 'GitHub' }]}
      />
      <a href="/behind">A link on the page behind the drawer</a>
    </>
  );

  return {
    user,
    openButton: screen.getByTestId('btnMenu_Test'),
    closeButton: screen.getByTestId('btnMenuClose_Test'),
    drawer: screen.getByRole('navigation', { name: 'Main', hidden: true }),
  };
};

describe('SiteMenu', () => {
  it('starts closed: the drawer is inert, so its links cannot be reached', () => {
    const { openButton, drawer } = setup();

    expect(openButton).toHaveAttribute('aria-expanded', 'false');
    expect(drawer).toHaveAttribute('inert');
  });

  it('opens from the button and moves focus into the drawer', async () => {
    const { user, openButton, closeButton, drawer } = setup();

    await user.click(openButton);

    expect(openButton).toHaveAttribute('aria-expanded', 'true');
    expect(drawer).not.toHaveAttribute('inert');
    expect(closeButton).toHaveFocus();
  });

  it('closes on Escape and gives focus back to the button', async () => {
    const { user, openButton, drawer } = setup();
    await user.click(openButton);

    await user.keyboard('{Escape}');

    expect(drawer).toHaveAttribute('inert');
    expect(openButton).toHaveFocus();
  });

  it('closes from the close button and from the backdrop', async () => {
    const { user, openButton, closeButton, drawer } = setup();

    await user.click(openButton);
    await user.click(closeButton);
    expect(drawer).toHaveAttribute('inert');

    await user.click(openButton);
    await user.click(screen.getByTestId('btnMenuBackdrop_Test'));
    expect(drawer).toHaveAttribute('inert');
  });

  it('keeps Tab inside the open drawer, in both directions', async () => {
    const { user, openButton, closeButton } = setup();
    await user.click(openButton);
    const lastLink = screen.getByTestId('lnkGitHubMenu_Test');

    // Forward from the last link wraps to the first control instead of leaving for the page
    lastLink.focus();
    await user.tab();
    expect(closeButton).toHaveFocus();

    // Backward from the first control wraps to the last link
    await user.tab({ shift: true });
    expect(lastLink).toHaveFocus();
  });

  it('closes when a link is chosen and gives focus back to the button', async () => {
    const { user, openButton, drawer } = setup();
    await user.click(openButton);

    await user.click(screen.getByTestId('lnkAboutMenu_Test'));

    expect(drawer).toHaveAttribute('inert');
    expect(openButton).toHaveFocus();
  });

  it('marks the link of the current page', async () => {
    const { user, openButton } = setup();
    await user.click(openButton);

    expect(screen.getByRole('link', { name: 'About' })).toHaveAttribute('aria-current', 'page');
    expect(screen.getByRole('link', { name: 'Home' })).not.toHaveAttribute('aria-current');
  });

  it('opens outside links in a new tab and says so', async () => {
    const { user, openButton } = setup();
    await user.click(openButton);

    const link = screen.getByTestId('lnkGitHubMenu_Test');
    expect(link).toHaveAccessibleName(expect.stringMatching(/^GitHub\s*\(opens in a new tab\)$/));
    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', 'noreferrer');
  });
});
