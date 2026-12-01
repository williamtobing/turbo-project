import { type Ref } from 'react';
import Link from 'next/link';
import { cx } from 'class-variance-authority';

import { Icon } from '~/components/icons/icon';
import {
  checkboxMultipleBlankLine,
  closeLine,
  squareLine,
  subtractLine,
} from '~/components/icons/paths';

type ButtonControl = {
  /** Accessible name: "Minimise Internal tools platform" */
  label: string;
  testId: string;
  onClick: () => void;
  /** For a control that shows or hides something: is it showing now? */
  expanded?: boolean;
  ref?: Ref<HTMLButtonElement>;
};

type LinkControl = {
  label: string;
  testId: string;
  /** A page of this site: the control navigates instead of acting on the window */
  href: string;
};

export type WindowControl = ButtonControl | LinkControl;

type WindowControlsProps = {
  /** `sm` for cards, `md` for a full-page window or a pop-up */
  size?: 'sm' | 'md';
  minimize?: WindowControl;
  /** `restore: true` draws the two-squares icon of a window that is already enlarged */
  maximize?: WindowControl & { restore?: boolean };
  close?: WindowControl;
  className?: string;
};

type Slot = {
  key: 'minimize' | 'maximize' | 'close';
  iconPath: string;
  control: WindowControl | undefined;
};

const boxClassName = 'border-bunker flex items-center justify-center rounded-sm border-2';

/** A control that does something lifts on hover and presses in when clicked */
const interactiveClassName =
  'bg-chrome cursor-pointer transition-colors duration-150 motion-reduce:transition-none active:translate-x-px active:translate-y-px';

/**
 * The minimise, maximise and close boxes of a window title bar.
 * A box that is given something to do is a real button (or a link, when it leads to a page) with
 * a hover and a pressed state; a box that is given nothing is decoration and hidden from
 * assistive technology.
 */
export const WindowControls = ({
  size = 'sm',
  minimize,
  maximize,
  close,
  className,
}: WindowControlsProps) => {
  const slots: Slot[] = [
    { key: 'minimize', iconPath: subtractLine, control: minimize },
    {
      key: 'maximize',
      iconPath: maximize?.restore ? checkboxMultipleBlankLine : squareLine,
      control: maximize,
    },
    { key: 'close', iconPath: closeLine, control: close },
  ];
  // Interactive boxes are at least 24px, the smallest target WCAG 2.5.8 allows
  const sizeClassName = size === 'sm' ? 'size-6' : 'size-7';
  const iconClassName = size === 'sm' ? 'size-4' : 'size-5';

  return (
    <div className={cx('flex shrink-0 gap-1', className)}>
      {slots.map(({ key, iconPath, control }) => {
        const icon = <Icon path={iconPath} className={iconClassName} />;

        if (!control) {
          return (
            // Faded, so a box that does nothing does not look like one that works
            <span key={key} aria-hidden className={cx(boxClassName, sizeClassName, 'opacity-40')}>
              {icon}
            </span>
          );
        }

        const controlClassName = cx(
          boxClassName,
          sizeClassName,
          interactiveClassName,
          // Exactly one hover fill per box. `cx` keeps both of two `hover:bg-*` classes, and which
          // one wins is then decided by their order in the stylesheet, not here.
          key === 'close' ? 'hover:bg-daisy-bush hover:text-pure-white' : 'hover:bg-paper'
        );
        const label = <span className="sr-only">{control.label}</span>;

        return 'href' in control ? (
          <Link
            key={key}
            href={control.href}
            className={controlClassName}
            data-testid={control.testId}
          >
            {icon}
            {label}
          </Link>
        ) : (
          <button
            key={key}
            ref={control.ref}
            type="button"
            className={controlClassName}
            aria-expanded={control.expanded}
            onClick={control.onClick}
            data-testid={control.testId}
          >
            {icon}
            {label}
          </button>
        );
      })}
    </div>
  );
};
