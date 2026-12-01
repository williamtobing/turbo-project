import { type ReactNode } from 'react';

import { Icon } from '~/components/icons/icon';
import { pauseFill, playFill } from '~/components/icons/paths';
import { cn } from '~/lib/utils';

type MarqueeProps = {
  /** The items, as `<li>` elements. They are rendered twice so the loop has no gap. */
  children: ReactNode;
  /** What is scrolling, for the pause control: "Pause {label}" */
  label: string;
  testId: string;
  className?: string;
};

/**
 * One copy of the items. Each copy is at least as wide as the strip and slides left by its own
 * width plus the gap, so the second copy lands exactly where the first one started.
 * It pauses while the strip is hovered and for as long as the checkbox is ticked.
 */
const trackClassName = cn(
  'flex min-w-full shrink-0 justify-around gap-(--marquee-gap) pb-1.5',
  'animate-marquee motion-reduce:animate-none',
  'group-hover/strip:[animation-play-state:paused]',
  'group-has-[:checked]/marquee:[animation-play-state:paused]'
);

/**
 * An endless horizontal strip, in CSS only.
 * The checkbox pauses it for good (WCAG 2.2.2 Pause, Stop, Hide asks for a control that stays
 * paused; hovering only pauses for as long as it lasts). With "reduce motion" switched on nothing
 * moves: one copy is shown, wrapped onto as many rows as it needs.
 */
export const Marquee = ({ children, label, testId, className }: MarqueeProps) => (
  <div className={cn('group/marquee relative [--marquee-gap:0.5rem]', className)}>
    <label
      className={cn(
        'absolute -top-10 right-0 flex size-7 cursor-pointer items-center justify-center rounded-sm border-2 border-bunker bg-pure-white',
        'has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-daisy-bush',
        'motion-reduce:hidden'
      )}
    >
      <input type="checkbox" className="peer sr-only" data-testid={testId} />
      <span className="sr-only">Pause {label}</span>
      <Icon path={pauseFill} className="size-4 peer-checked:hidden" />
      <Icon path={playFill} className="hidden size-4 peer-checked:block" />
    </label>

    {/* `relative`, so the screen-reader-only names inside the tiles are clipped along with them */}
    <div className="group/strip relative flex gap-(--marquee-gap) overflow-hidden">
      <ul
        className={cn(
          trackClassName,
          'motion-reduce:w-full motion-reduce:flex-wrap motion-reduce:justify-start'
        )}
      >
        {children}
      </ul>
      <ul aria-hidden className={cn(trackClassName, 'motion-reduce:hidden')}>
        {children}
      </ul>
    </div>
  </div>
);
