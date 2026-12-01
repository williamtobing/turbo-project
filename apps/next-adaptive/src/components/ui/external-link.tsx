import { type ComponentProps } from 'react';

type ExternalLinkProps = Omit<ComponentProps<'a'>, 'target' | 'rel'>;

/**
 * A link that leaves the site. It opens in a new tab and says so to screen readers, in one place,
 * so no outside link can forget either half.
 */
export const ExternalLink = ({ children, ...props }: ExternalLinkProps) => (
  <a target="_blank" rel="noreferrer" {...props}>
    {children}
    <span className="sr-only"> (opens in a new tab)</span>
  </a>
);
