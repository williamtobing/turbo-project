import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { defaultThemeId, isThemeId, themeInitScript, themes, themeStorageKey } from './themes';

// Not `new URL(…, import.meta.url)`: Vite rewrites that pattern into an asset address
const css = readFileSync(resolve(import.meta.dirname, '../app/styles.css'), 'utf8');

const ROLES = ['surface', 'chrome', 'paper'] as const;
type Role = (typeof ROLES)[number];

/** `--color-<name>: #rrggbb` → the palette, by name */
const palette = new Map(
  [...css.matchAll(/--color-([a-z-]+):\s*(#[0-9a-f]{6});/g)].map((match) => [match[1], match[2]])
);

/** The role declarations inside one block of CSS: role → the name of the palette colour */
const readRoles = (block: string) =>
  new Map(
    [...block.matchAll(/--color-([a-z-]+):\s*var\(--color-([a-z-]+)\);/g)].map((match) => [
      match[1],
      match[2],
    ])
  );

/** `[data-theme='<id>'] { … }` → what each theme in the stylesheet does */
const cssThemes = new Map(
  [...css.matchAll(/\[data-theme='([a-z]+)'\]\s*\{([^}]*)\}/g)].map((match) => [
    match[1],
    readRoles(match[2] ?? ''),
  ])
);

/** WCAG 2 relative luminance of `#rrggbb` */
const luminance = (hex: string) => {
  const [red = 0, green = 0, blue = 0] = [1, 3, 5].map((start) => {
    const channel = Number.parseInt(hex.slice(start, start + 2), 16) / 255;

    return channel <= 0.03928 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
  });

  return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
};

/** WCAG 2 contrast ratio between two palette colours, by name */
const contrast = (first: string, second: string) => {
  const [lighter = 0, darker = 0] = [first, second]
    .map((name) => luminance(palette.get(name) ?? ''))
    .sort((a, b) => b - a);

  return (lighter + 0.05) / (darker + 0.05);
};

const colorOf = (themeId: string, role: Role) => cssThemes.get(themeId)?.get(role) ?? '';

describe('themes', () => {
  it('lists each theme once, with an id made of lowercase letters', () => {
    const ids = themes.map((theme) => theme.id);
    const names = themes.map((theme) => theme.name);

    for (const id of ids) {
      expect(id).toMatch(/^[a-z]+$/);
    }
    expect(new Set(ids).size).toBe(ids.length);
    expect(new Set(names).size).toBe(names.length);
    expect(ids).toContain(defaultThemeId);
  });

  it('has exactly one rule in the stylesheet per theme', () => {
    // Every rule that mentions `data-theme`, so a second rule for a theme shows up as a duplicate
    const ruleIds = [...css.matchAll(/\[data-theme='?([a-z]+)'?\][^{,]*[{,]/g)].map(
      (match) => match[1]
    );

    expect(ruleIds.sort()).toEqual(themes.map((theme) => theme.id).sort());
  });

  it.each(themes.map((theme) => theme.id))(
    'casts the three roles of "%s" from the palette, each a different colour',
    (id) => {
      const roles = cssThemes.get(id);

      expect([...(roles?.keys() ?? [])].sort()).toEqual([...ROLES].sort());
      for (const role of ROLES) {
        expect(palette.has(colorOf(id, role))).toBe(true);
      }
      expect(new Set(ROLES.map((role) => colorOf(id, role))).size).toBe(ROLES.length);
    }
  );

  it.each(themes.map((theme) => theme.id))('keeps the text readable in "%s"', (id) => {
    // Body text, the accent and the muted grey all sit on the page and inside windows
    for (const role of ['surface', 'paper'] as const) {
      for (const ink of ['bunker', 'daisy-bush', 'bright-gray']) {
        expect(contrast(ink, colorOf(id, role))).toBeGreaterThanOrEqual(4.5);
      }
    }

    // Title bars carry body text; the menu drawer shows the current page in the accent, large
    expect(contrast('bunker', colorOf(id, 'chrome'))).toBeGreaterThanOrEqual(4.5);
    expect(contrast('daisy-bush', colorOf(id, 'chrome'))).toBeGreaterThanOrEqual(3);
  });

  it('gives no theme a look of its own twice', () => {
    const looks = themes.map((theme) => ROLES.map((role) => colorOf(theme.id, role)).join(' '));

    expect(new Set(looks).size).toBe(looks.length);
  });

  it('uses the default theme for the fallback roles of the palette', () => {
    const themeBlock = /@theme\s*\{([\s\S]*?)\n\}/.exec(css)?.[1] ?? '';
    const fallback = readRoles(themeBlock);

    for (const role of ROLES) {
      expect(fallback.get(role)).toBe(colorOf(defaultThemeId, role));
    }
  });

  it('tells a theme id from anything else', () => {
    expect(isThemeId('sky')).toBe(true);
    expect(isThemeId('Sky')).toBe(false);
    expect(isThemeId(null)).toBe(false);
    expect(isThemeId(undefined)).toBe(false);
  });
});

describe('themeInitScript', () => {
  /** Runs the script the way the browser does: as the text of a `<script>` element */
  const runScript = () => {
    const script = document.createElement('script');
    script.textContent = themeInitScript;
    document.body.append(script);
    script.remove();
  };

  afterEach(() => {
    vi.restoreAllMocks();
    localStorage.clear();
    document.documentElement.removeAttribute('data-theme');
  });

  it('applies the remembered theme', () => {
    localStorage.setItem(themeStorageKey, 'sand');
    document.documentElement.dataset.theme = defaultThemeId;

    runScript();

    expect(document.documentElement.dataset.theme).toBe('sand');
  });

  it('leaves the default alone when nothing, or something unknown, is remembered', () => {
    document.documentElement.dataset.theme = defaultThemeId;

    runScript();
    expect(document.documentElement.dataset.theme).toBe(defaultThemeId);

    localStorage.setItem(themeStorageKey, 'no-such-theme');
    runScript();
    expect(document.documentElement.dataset.theme).toBe(defaultThemeId);
  });

  it('does not throw when storage is blocked', () => {
    const getItem = vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new DOMException('Blocked', 'SecurityError');
    });
    // An inline script's exception does not reach the code that added the script; the window
    // reports it as an `error` event, so that is where to look
    const onError = vi.fn();
    window.addEventListener('error', onError);
    document.documentElement.dataset.theme = defaultThemeId;

    runScript();
    window.removeEventListener('error', onError);

    expect(getItem).toHaveBeenCalledWith(themeStorageKey);
    expect(onError).not.toHaveBeenCalled();
    expect(document.documentElement.dataset.theme).toBe(defaultThemeId);
  });

  it('cannot close its own script tag', () => {
    expect(themeInitScript).not.toContain('<');
  });
});
