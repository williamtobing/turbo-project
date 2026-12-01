import { type ReactNode } from 'react';
import Link from 'next/link';

import { Icon } from '~/components/icons/icon';
import { arrowLeftLine, arrowRightSLine, folder3Line } from '~/components/icons/paths';
import { SiteFooter } from '~/components/layout/site-footer';
import { PageWindow } from '~/components/ui/page-window';
import { navItems } from '~/content/navigation';
import { cn } from '~/lib/utils';

type ExplorerWindowProps = {
  /** The window title, the page's `<h1>` and the last part of its address bar */
  title: string;
  /** For `data-testid`s: `lnkHome_<page>`, `btnMinimize_<page>` and so on */
  page: string;
  /** The path of the page being shown, to mark it in the side list */
  currentHref: string;
  /** What the right-hand pane shows */
  children: ReactNode;
  /** A line for the bar along the bottom of the window, such as "4 folders" */
  status?: string;
};

/**
 * A whole page drawn as a file-explorer window: title bar, a toolbar with a back button and an
 * address, a list of the site's pages to pick from, the chosen page's content beside it, and
 * optionally a status bar along the bottom.
 * Each entry of the list is a page of its own (a link), so every pane has an address, is in the
 * server-rendered HTML and works without JavaScript.
 *
 * The list stands at the side from the `md` breakpoint up; below it, it lies across the top and
 * wraps onto a second row, so the page being shown is never scrolled out of sight.
 */
export const ExplorerWindow = ({
  title,
  page,
  currentHref,
  children,
  status,
}: ExplorerWindowProps) => (
  // One viewport tall in total: the window takes whatever height the footer leaves
  <div className="flex min-h-dvh flex-col">
    <PageWindow
      title={title}
      page={page}
      closeHref="/"
      statusBar={status}
      toolbar={
        <div className="flex gap-1 border-b-2 border-bunker p-1">
          <Link
            href="/"
            className="rounded-sm border-2 border-bunker hover:bg-daisy-bush/50"
            data-testid={`lnkBack_${page}`}
          >
            <Icon path={arrowLeftLine} />
            <span className="sr-only">Back to home</span>
          </Link>

          <p className="flex w-full items-center gap-0.5 rounded-sm border-2 border-bunker pl-0.5 font-medium">
            <Icon path={folder3Line} />
            <Icon path={arrowRightSLine} />
            {title}
          </p>
        </div>
      }
    >
      <nav
        aria-label="Pages"
        className="flex shrink-0 flex-wrap gap-1 border-b-2 border-bunker p-1 md:block md:w-1/5 md:min-w-44 md:space-y-1 md:border-r-2 md:border-b-0"
      >
        {navItems.map((item) => {
          const isCurrent = item.href === currentHref;

          return (
            <Link
              key={item.id}
              href={item.href}
              aria-current={isCurrent ? 'page' : undefined}
              className={cn(
                'flex shrink-0 items-center gap-1 rounded-sm border-2 border-transparent pr-1 font-medium whitespace-nowrap hover:border-bunker',
                isCurrent && 'border-bunker'
              )}
              data-testid={`lnk${item.id}_${page}`}
            >
              <Icon path={item.iconPath} />
              {item.label}
            </Link>
          );
        })}
      </nav>

      {children}
    </PageWindow>

    <SiteFooter />
  </div>
);
