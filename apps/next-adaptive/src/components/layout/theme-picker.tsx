'use client';

import { useId, useSyncExternalStore } from 'react';

import { themes, type ThemeId } from '~/config/themes';
import { getServerTheme, getTheme, setTheme, subscribeToTheme } from '~/lib/theme-store';

/** `sky` → `ThemeSky`: the name part of a test id comes from the id, never from display text */
const testIdName = (id: ThemeId) => `Theme${id.charAt(0).toUpperCase()}${id.slice(1)}`;

/**
 * The theme choice in the footer's bottom bar: one radio button per theme, drawn as a tiny window
 * in that theme's own colours. Each swatch carries `data-theme`, so the role classes inside it
 * (`bg-surface`, `bg-chrome`, `bg-paper`) resolve to its theme and not to the page's.
 * Native radio buttons: the arrow keys move between the themes without any code here.
 * The chosen swatch gets a ring with a dark gap, which shows whatever colours the swatch has. With
 * keyboard focus the gap turns white: both marks fit in the 4px the bar leaves around a swatch.
 * (Arrow keys choose as they move, so the focused swatch is always the chosen one. The focus class
 * names both states, which makes it the more specific of the two gap colours.)
 *
 * Hidden where it could not keep its promise: without JavaScript the radio buttons would still
 * move but change nothing, and with forced colours every background is the system's, so a theme
 * has nothing to show and the ring, a box shadow, is not drawn.
 */
export const ThemePicker = () => {
  const labelId = useId();
  const currentTheme = useSyncExternalStore(subscribeToTheme, getTheme, getServerTheme);

  return (
    <div
      role="radiogroup"
      aria-labelledby={labelId}
      className="flex items-center gap-2.5 forced-colors:hidden noscript:hidden"
    >
      <span id={labelId} className="text-xs font-semibold">
        Theme
      </span>

      {themes.map((theme) => (
        <label key={theme.id} title={theme.name} className="relative cursor-pointer">
          <input
            type="radio"
            name="theme"
            value={theme.id}
            checked={theme.id === currentTheme}
            onChange={() => setTheme(theme.id)}
            // Or the browser, coming back to the page, restores a choice the page does not have
            autoComplete="off"
            className="peer sr-only"
            data-testid={`rbtn${testIdName(theme.id)}_Footer`}
          />
          <span
            aria-hidden
            data-theme={theme.id}
            className="flex h-6 w-8 flex-col rounded-sm border-2 border-gray-chateau bg-surface p-0.5 peer-checked:ring-2 peer-checked:ring-chalky peer-checked:ring-offset-2 peer-checked:ring-offset-bunker peer-checked:peer-focus-visible:ring-offset-pure-white hover:border-pure-white"
          >
            <span className="h-1.5 shrink-0 rounded-t-xs border border-bunker bg-chrome" />
            <span className="flex-1 rounded-b-xs border border-t-0 border-bunker bg-paper" />
          </span>
          <span className="sr-only">{theme.name}</span>
        </label>
      ))}
    </div>
  );
};
