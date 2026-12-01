import { type ComponentProps } from 'react';
import { cx } from 'class-variance-authority';

type IconProps = Omit<ComponentProps<'svg'>, 'children' | 'path' | 'viewBox'> & {
  /** One of the exports of `./paths` */
  path: string;
  /** Accessible name. Without it the icon is decoration and hidden from assistive technology. */
  title?: string;
};

/**
 * A 24x24 single-path icon. It takes its colour from the text colour (`text-*`).
 * Its default size comes from the `width` and `height` attributes, which any `size-*` class
 * overrides; so no class merging is needed and the icon stays cheap inside Client Components.
 */
export const Icon = ({ path, title, className, ...props }: IconProps) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    width="24"
    height="24"
    fill="currentColor"
    className={cx('shrink-0', className)}
    role={title ? 'img' : undefined}
    aria-label={title}
    aria-hidden={title ? undefined : true}
    {...props}
  >
    <path d={path} />
  </svg>
);
