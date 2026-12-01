'use client';

import { useState, type ReactNode } from 'react';
import { cx } from 'class-variance-authority';

import { neuBoxVariants } from '~/components/ui/neu-box-variants';
import { WindowControls } from '~/components/ui/window-controls';

type PageWindowProps = {
  /** The window title, which is also the page's `<h1>` */
  title: string;
  /** The row under the title bar: back button, address bar */
  toolbar: ReactNode;
  children: ReactNode;
  /** A short line for the bar along the bottom of the window: what the pane holds */
  statusBar?: ReactNode;
  /** Where the close button leads: closing a page-sized window means leaving the page */
  closeHref: string;
  /** For `data-testid`s: `btnMinimize_<page>` and so on */
  page: string;
};

/**
 * A whole page drawn as one desktop window, with working title-bar buttons: minimise folds it down
 * to its title bar, maximise lets it fill the screen edge to edge, and close goes back to the page
 * it was opened from. It renders the page's `<main>`, because maximising removes that element's
 * padding.
 */
export const PageWindow = ({
  title,
  toolbar,
  children,
  statusBar,
  closeHref,
  page,
}: PageWindowProps) => {
  const [isMinimized, setIsMinimized] = useState(false);
  const [isMaximized, setIsMaximized] = useState(false);

  return (
    <main className={cx('flex flex-1 flex-col bg-my-white', !isMaximized && 'p-4')}>
      <div
        className={cx(
          neuBoxVariants({ size: 'xl' }),
          'flex w-full flex-col',
          // `!` because the box classes set a border of their own, later in the stylesheet
          isMaximized ? 'rounded-none border-0! shadow-none' : 'mx-auto max-w-7xl',
          !isMinimized && 'flex-1'
        )}
      >
        <header>
          <div
            className={cx(
              'flex items-center justify-between',
              !isMinimized && 'border-b-2 border-bunker'
            )}
          >
            <h1 className="pl-1.5 text-lg font-medium">{title}</h1>
            <WindowControls
              size="md"
              className="p-1"
              minimize={{
                label: isMinimized ? `Restore the ${title} window` : `Minimise the ${title} window`,
                testId: `btnMinimize_${page}`,
                expanded: !isMinimized,
                onClick: () => setIsMinimized((wasMinimized) => !wasMinimized),
              }}
              maximize={{
                restore: isMaximized,
                label: isMaximized
                  ? `Put the ${title} window back to its normal size`
                  : `Let the ${title} window fill the screen`,
                testId: `btnMaximize_${page}`,
                onClick: () => setIsMaximized((wasMaximized) => !wasMaximized),
              }}
              close={{
                label: `Close the ${title} window and go back to home`,
                testId: `lnkClose_${page}`,
                href: closeHref,
              }}
            />
          </div>

          <div hidden={isMinimized}>{toolbar}</div>
        </header>

        <div hidden={isMinimized} className="flex flex-1 flex-col bg-chalky md:flex-row">
          {children}
        </div>

        {statusBar !== undefined && (
          <p
            hidden={isMinimized}
            className="border-t-2 border-bunker px-2 py-0.5 text-xs font-semibold"
          >
            {statusBar}
          </p>
        )}
      </div>
    </main>
  );
};
