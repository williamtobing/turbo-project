/**
 * The colour themes a visitor can pick in the footer. Only the names live here: which palette
 * colour plays which role in a theme is in `~/app/styles.css`, under `[data-theme='<id>']`.
 * To add a theme, add it here and add its rule there (a test fails if the two disagree).
 */
export const themes = [
  { id: 'classic', name: 'Classic' },
  { id: 'lavender', name: 'Lavender' },
  { id: 'sky', name: 'Sky' },
  { id: 'sand', name: 'Sand' },
  { id: 'sunny', name: 'Sunny' },
] as const;

export type Theme = (typeof themes)[number];
export type ThemeId = Theme['id'];

/** What a first-time visitor sees, and what the server renders */
export const defaultThemeId: ThemeId = 'classic';

/** The `localStorage` key the choice is remembered under */
export const themeStorageKey = 'theme';

export const isThemeId = (value: unknown): value is ThemeId =>
  themes.some((theme) => theme.id === value);

/**
 * Runs before the page is painted, so a returning visitor never sees the default theme flash by.
 * It only accepts an id from the list above; anything else in storage is ignored.
 */
export const themeInitScript = `(function(){try{var t=localStorage.getItem(${JSON.stringify(themeStorageKey)});if(${JSON.stringify(themes.map((theme) => theme.id))}.indexOf(t)>-1)document.documentElement.dataset.theme=t}catch(e){}})()`;
