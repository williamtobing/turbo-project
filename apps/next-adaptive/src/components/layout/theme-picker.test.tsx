import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it } from 'vitest';

import { defaultThemeId, themes, themeStorageKey } from '~/config/themes';
import { ThemePicker } from './theme-picker';

describe('ThemePicker', () => {
  afterEach(() => {
    localStorage.clear();
    document.documentElement.removeAttribute('data-theme');
  });

  it('offers every theme as a named radio button, with the default chosen', () => {
    render(<ThemePicker />);

    const group = screen.getByRole('radiogroup', { name: 'Theme' });
    const radios = within(group).getAllByRole('radio');

    expect(radios.map((radio) => radio.getAttribute('value'))).toEqual(
      themes.map((theme) => theme.id)
    );
    for (const theme of themes) {
      expect(within(group).getByRole('radio', { name: theme.name })).toBeInTheDocument();
    }
    expect(within(group).getByRole('radio', { checked: true })).toHaveAttribute(
      'value',
      defaultThemeId
    );
  });

  it('starts on the theme the page already has', () => {
    document.documentElement.dataset.theme = 'sand';

    render(<ThemePicker />);

    expect(screen.getByTestId('rbtnThemeSand_Footer')).toBeChecked();
    expect(screen.getByTestId('rbtnThemeClassic_Footer')).not.toBeChecked();
  });

  it('applies and remembers the theme that is picked', async () => {
    // Any theme but the default: a click on the radio button that is already chosen does nothing
    const picked = themes.find((theme) => theme.id !== defaultThemeId) ?? themes[0];
    const user = userEvent.setup();
    render(<ThemePicker />);

    await user.click(screen.getByRole('radio', { name: picked.name }));

    expect(screen.getByRole('radio', { name: picked.name })).toBeChecked();
    expect(document.documentElement.dataset.theme).toBe(picked.id);
    expect(localStorage.getItem(themeStorageKey)).toBe(picked.id);
  });

  it('draws each swatch as a window in its own theme, whatever the page is set to', () => {
    document.documentElement.dataset.theme = 'sand';

    render(<ThemePicker />);

    for (const theme of themes) {
      const radio = screen.getByRole('radio', { name: theme.name });
      const swatch = radio.parentElement?.querySelector('[data-theme]');
      const [titleBar, body] = swatch?.children ?? [];

      // The role classes resolve against the nearest `data-theme`: the swatch's own
      expect(swatch).toHaveAttribute('data-theme', theme.id);
      expect(swatch).toHaveClass('bg-surface');
      expect(titleBar).toHaveClass('bg-chrome');
      expect(body).toHaveClass('bg-paper');
    }
  });

  it('is hidden where it could not work: without JavaScript and with forced colours', () => {
    render(<ThemePicker />);

    expect(screen.getByRole('radiogroup')).toHaveClass('noscript:hidden', 'forced-colors:hidden');
  });

  it('asks the browser not to restore a choice of its own when the page is revisited', () => {
    render(<ThemePicker />);

    for (const radio of screen.getAllByRole('radio')) {
      expect(radio).toHaveAttribute('autocomplete', 'off');
    }
  });

  it('marks the focused swatch with a class that outranks the chosen one, not one that follows it', () => {
    render(<ThemePicker />);

    const swatch = screen
      .getByTestId('rbtnThemeSky_Footer')
      .parentElement?.querySelector('[data-theme]');

    // Two classes set the same property; only the one naming both states may be the focus mark
    expect(swatch).toHaveClass('peer-checked:ring-offset-bunker');
    expect(swatch).toHaveClass('peer-checked:peer-focus-visible:ring-offset-pure-white');
  });
});
