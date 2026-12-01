'use client';

import { useEffect, useId, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cx } from 'class-variance-authority';

import { Icon } from '~/components/icons/icon';
import { closeLine, menuUnfoldFill } from '~/components/icons/paths';
import { ScribbleUnderline } from '~/components/illustrations/scribble-underline';
import { ExternalLink } from '~/components/ui/external-link';
import { neuBoxVariants } from '~/components/ui/neu-box-variants';
import { type NavItem } from '~/content/navigation';

type SiteMenuProps = {
  /** The page it sits on, for `data-testid`s: `btnMenu_Home`, `lnkAboutMenu_Home` */
  page: string;
  /**
   * The pages of the site. Passed in by a Server Component instead of imported here, so the
   * content modules (and Zod, which validates them) stay out of the browser bundle.
   */
  items: NavItem[];
  /** Links that leave the site; they open in a new tab */
  externalLinks: NavItem[];
  className?: string;
};

/**
 * The menu button and the drawer it opens, for screens too narrow for the desktop shortcuts.
 *
 * While closed the drawer is `inert`: off screen, out of the tab order and hidden from screen
 * readers. While open it keeps Tab inside itself, because the page behind it is covered; Escape,
 * the close button, the backdrop and choosing a link all close it and hand focus back to the
 * menu button.
 *
 * Classes are joined with `cx`, not `cn`: nothing here needs conflict resolution, and it keeps the
 * merge tables out of the browser bundle.
 */
export const SiteMenu = ({ page, items, externalLinks, className }: SiteMenuProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const drawerId = useId();
  const drawerRef = useRef<HTMLElement>(null);
  const openButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const close = () => {
    setIsOpen(false);
    openButtonRef.current?.focus();
  };

  useEffect(() => {
    if (!isOpen) return;

    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
        openButtonRef.current?.focus();
        return;
      }
      if (event.key !== 'Tab') return;

      const drawer = drawerRef.current;
      const focusable = [...(drawer?.querySelectorAll<HTMLElement>('a[href], button') ?? [])];
      const first = focusable.at(0);
      const last = focusable.at(-1);
      if (!drawer || !first || !last) return;

      const isInside = drawer.contains(document.activeElement);
      if (event.shiftKey && (document.activeElement === first || !isInside)) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (document.activeElement === last || !isInside)) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  return (
    <>
      <button
        ref={openButtonRef}
        type="button"
        className={cx(neuBoxVariants({ size: 'sm' }), 'cursor-pointer p-1 lg:hidden', className)}
        aria-expanded={isOpen}
        aria-controls={drawerId}
        onClick={() => setIsOpen((wasOpen) => !wasOpen)}
        data-testid={`btnMenu_${page}`}
      >
        <Icon path={menuUnfoldFill} className="size-5" />
        <span className="sr-only">Main menu</span>
      </button>

      <button
        type="button"
        tabIndex={-1}
        aria-hidden
        className={cx(
          'fixed inset-0 z-10 cursor-default bg-bunker/50 transition-opacity duration-500 motion-reduce:transition-none',
          isOpen ? 'opacity-100' : 'pointer-events-none opacity-0'
        )}
        onClick={close}
        data-testid={`btnMenuBackdrop_${page}`}
      />

      <nav
        ref={drawerRef}
        id={drawerId}
        aria-label="Main"
        inert={!isOpen}
        className={cx(
          'fixed inset-y-0 right-0 z-20 w-4/5 max-w-lg overflow-y-auto border-l-4 border-bunker bg-portage',
          'transition-transform duration-500 ease-out motion-reduce:transition-none',
          isOpen ? 'translate-x-0' : 'translate-x-full'
        )}
      >
        <div className="flex justify-end p-4">
          <button
            ref={closeButtonRef}
            type="button"
            className={cx(neuBoxVariants({ size: 'sm', tone: 'chalky' }), 'cursor-pointer p-1')}
            onClick={close}
            data-testid={`btnMenuClose_${page}`}
          >
            <Icon path={closeLine} className="size-5" />
            <span className="sr-only">Close menu</span>
          </button>
        </div>

        <ul className="space-y-8 pr-8 pb-8">
          {items.map((item) => {
            const isCurrent = item.href === pathname;

            return (
              <li key={item.id} className="flex flex-col items-end">
                <Link
                  href={item.href}
                  aria-current={isCurrent ? 'page' : undefined}
                  className={cx(
                    'text-3xl font-semibold',
                    isCurrent ? 'text-daisy-bush' : 'hover:text-daisy-bush'
                  )}
                  onClick={close}
                  data-testid={`lnk${item.id}Menu_${page}`}
                >
                  {item.label}
                </Link>
                {isCurrent && (
                  <ScribbleUnderline aria-hidden className="-mt-1 h-5 w-40 text-daisy-bush" />
                )}
              </li>
            );
          })}

          {externalLinks.map((link) => (
            <li key={link.id} className="flex flex-col items-end">
              <ExternalLink
                href={link.href}
                className="text-xl font-semibold hover:underline"
                data-testid={`lnk${link.id}Menu_${page}`}
              >
                {link.label}
              </ExternalLink>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
};
