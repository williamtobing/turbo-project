import { afterEach, describe, expect, it, vi } from 'vitest';

import { defaultThemeId, themeStorageKey } from '~/config/themes';
import { getServerTheme, getTheme, setTheme, subscribeToTheme } from './theme-store';

/** What the browser sends to the other tabs when one tab writes to `localStorage` */
const storageEvent = (key: string | null, newValue: string | null) =>
  new StorageEvent('storage', { key, newValue });

describe('theme store', () => {
  afterEach(() => {
    vi.restoreAllMocks();
    localStorage.clear();
    document.documentElement.removeAttribute('data-theme');
  });

  it('reads the theme from the html element, falling back to the default', () => {
    expect(getTheme()).toBe(defaultThemeId);

    document.documentElement.dataset.theme = 'sky';
    expect(getTheme()).toBe('sky');

    document.documentElement.dataset.theme = 'no-such-theme';
    expect(getTheme()).toBe(defaultThemeId);
  });

  it('renders the default on the server', () => {
    expect(getServerTheme()).toBe(defaultThemeId);
  });

  it('applies a theme, remembers it and tells its subscribers', () => {
    const listener = vi.fn();
    const unsubscribe = subscribeToTheme(listener);

    setTheme('lavender');

    expect(document.documentElement.dataset.theme).toBe('lavender');
    expect(localStorage.getItem(themeStorageKey)).toBe('lavender');
    expect(listener).toHaveBeenCalledTimes(1);

    unsubscribe();
    setTheme('sand');
    expect(listener).toHaveBeenCalledTimes(1);
  });

  it('still applies the theme when storage is blocked', () => {
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new DOMException('Blocked', 'SecurityError');
    });

    expect(() => {
      setTheme('sunny');
    }).not.toThrow();
    expect(getTheme()).toBe('sunny');
  });

  it('follows a theme picked in another tab', () => {
    const listener = vi.fn();
    const unsubscribe = subscribeToTheme(listener);

    window.dispatchEvent(storageEvent(themeStorageKey, 'sky'));
    expect(getTheme()).toBe('sky');
    expect(listener).toHaveBeenCalledTimes(1);

    // Another key is none of its business
    window.dispatchEvent(storageEvent('something-else', 'sand'));
    expect(getTheme()).toBe('sky');
    expect(listener).toHaveBeenCalledTimes(1);

    // Storage was cleared (`key` is null), or holds something unknown: back to the default
    window.dispatchEvent(storageEvent(null, null));
    expect(getTheme()).toBe(defaultThemeId);

    unsubscribe();
    window.dispatchEvent(storageEvent(themeStorageKey, 'sand'));
    expect(getTheme()).toBe(defaultThemeId);
  });

  it('puts the remembered theme back when something reset the attribute before it subscribes', () => {
    localStorage.setItem(themeStorageKey, 'sand');
    // What React does after a failed hydration: the server's default again
    document.documentElement.dataset.theme = defaultThemeId;

    const unsubscribe = subscribeToTheme(vi.fn());

    expect(getTheme()).toBe('sand');
    unsubscribe();
  });

  it('leaves the attribute alone on subscribing when nothing valid is remembered', () => {
    document.documentElement.dataset.theme = 'sky';

    const unsubscribe = subscribeToTheme(vi.fn());
    expect(getTheme()).toBe('sky');
    unsubscribe();

    localStorage.setItem(themeStorageKey, 'no-such-theme');
    const unsubscribeAgain = subscribeToTheme(vi.fn());
    expect(getTheme()).toBe('sky');
    unsubscribeAgain();
  });

  it('catches up with the remembered theme when the page returns from the back/forward cache', () => {
    const listener = vi.fn();
    const unsubscribe = subscribeToTheme(listener);
    setTheme('sky');
    listener.mockClear();

    // The theme was changed on another page while this one sat in the cache
    localStorage.setItem(themeStorageKey, 'lavender');

    // An ordinary first show is not a return from the cache
    window.dispatchEvent(new PageTransitionEvent('pageshow', { persisted: false }));
    expect(getTheme()).toBe('sky');
    expect(listener).not.toHaveBeenCalled();

    window.dispatchEvent(new PageTransitionEvent('pageshow', { persisted: true }));
    expect(getTheme()).toBe('lavender');
    expect(listener).toHaveBeenCalledTimes(1);

    // Nothing changed since: nothing to tell
    window.dispatchEvent(new PageTransitionEvent('pageshow', { persisted: true }));
    expect(listener).toHaveBeenCalledTimes(1);

    unsubscribe();
  });
});
