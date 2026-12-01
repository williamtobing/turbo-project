import { defaultThemeId, isThemeId, themeStorageKey, type ThemeId } from '~/config/themes';

/**
 * The chosen theme, held where the CSS reads it: `data-theme` on `<html>`. `localStorage` only
 * remembers it for the next visit. Made for `useSyncExternalStore`.
 */

const listeners = new Set<() => void>();

const notify = () => {
  for (const listener of listeners) {
    listener();
  }
};

/** `null` when nothing valid is remembered, or storage cannot be read */
const readStoredTheme = (): ThemeId | null => {
  try {
    const stored = localStorage.getItem(themeStorageKey);

    return isThemeId(stored) ? stored : null;
  } catch {
    return null;
  }
};

/**
 * Makes the page match the remembered theme, and says whether that changed anything.
 * Two things can move the attribute away from it behind the store's back: React, when a hydration
 * fails and it renders `<html>` again with the server's default; and the browser, when it brings
 * the page back from its back/forward cache after the theme was changed on another page.
 */
const followStoredTheme = () => {
  const stored = readStoredTheme();

  if (!stored || stored === document.documentElement.dataset.theme) {
    return false;
  }

  document.documentElement.dataset.theme = stored;

  return true;
};

/** Another tab picked a theme: follow it. A cleared or unknown value means the default. */
const onStorage = (event: StorageEvent) => {
  if (event.key !== themeStorageKey && event.key !== null) {
    return;
  }

  document.documentElement.dataset.theme = isThemeId(event.newValue)
    ? event.newValue
    : defaultThemeId;
  notify();
};

/** A page in the back/forward cache hears no `storage` event, so it catches up when it returns */
const onPageShow = (event: PageTransitionEvent) => {
  if (event.persisted && followStoredTheme()) {
    notify();
  }
};

export const subscribeToTheme = (listener: () => void) => {
  if (listeners.size === 0) {
    window.addEventListener('storage', onStorage);
    window.addEventListener('pageshow', onPageShow);
  }
  listeners.add(listener);
  // No need to notify: React reads the snapshot again right after it has subscribed
  followStoredTheme();

  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) {
      window.removeEventListener('storage', onStorage);
      window.removeEventListener('pageshow', onPageShow);
    }
  };
};

export const getTheme = (): ThemeId => {
  const { theme } = document.documentElement.dataset;

  return isThemeId(theme) ? theme : defaultThemeId;
};

/** The server cannot know the visitor's choice, so it renders the default */
export const getServerTheme = (): ThemeId => defaultThemeId;

export const setTheme = (theme: ThemeId) => {
  document.documentElement.dataset.theme = theme;

  try {
    localStorage.setItem(themeStorageKey, theme);
  } catch {
    // Storage can be blocked or full. The theme still applies until the page is loaded afresh.
  }

  notify();
};
