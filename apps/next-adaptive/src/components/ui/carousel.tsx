'use client';

import { useCallback, useSyncExternalStore, type ReactNode } from 'react';
import { cx } from 'class-variance-authority';
import useEmblaCarousel from 'embla-carousel-react';

import { Icon } from '~/components/icons/icon';
import { arrowLeftSLine, arrowRightSLine } from '~/components/icons/paths';

type CarouselProps = {
  /** One element per slide; each becomes a list item */
  children: ReactNode[];
  /** What the row holds, in lower case: "Scroll the {label} back" */
  label: string;
  /** For `data-testid`s: `btnPrev<name>_<page>` and `btnNext<name>_<page>` */
  testId: { name: string; page: string };
  className?: string;
};

const buttonClassName =
  'border-bunker bg-pure-white flex size-7 cursor-pointer items-center justify-center rounded-sm border-2 aria-disabled:cursor-default aria-disabled:opacity-40';

/**
 * A row that can be dragged or swiped, moved one slide at a time with its two buttons (so nobody
 * has to drag: WCAG 2.5.7), and tabbed through, which scrolls the focused slide into view.
 * The slides are rendered on the server and passed in; only the scrolling runs in the browser.
 */
export const Carousel = ({ children, label, testId, className }: CarouselProps) => {
  const [viewportRef, emblaApi] = useEmblaCarousel({
    align: 'start',
    dragFree: true,
    containScroll: 'trimSnaps',
  });

  const subscribe = useCallback(
    (onChange: () => void) => {
      if (!emblaApi) return () => undefined;

      emblaApi.on('select', onChange).on('reInit', onChange);
      return () => {
        emblaApi.off('select', onChange).off('reInit', onChange);
      };
    },
    [emblaApi]
  );
  const canScrollPrev = useSyncExternalStore(
    subscribe,
    () => emblaApi?.canScrollPrev() ?? false,
    () => false
  );
  const canScrollNext = useSyncExternalStore(
    subscribe,
    () => emblaApi?.canScrollNext() ?? false,
    () => false
  );

  return (
    <div className={cx('relative', className)}>
      {/* `aria-disabled` instead of `disabled`: a button that reaches the end keeps keyboard focus */}
      <div className="absolute -top-10 right-0 flex gap-1">
        <button
          type="button"
          className={buttonClassName}
          aria-disabled={!canScrollPrev}
          onClick={() => emblaApi?.scrollPrev()}
          data-testid={`btnPrev${testId.name}_${testId.page}`}
        >
          <Icon path={arrowLeftSLine} className="size-5" />
          <span className="sr-only">Scroll the {label} back</span>
        </button>
        <button
          type="button"
          className={buttonClassName}
          aria-disabled={!canScrollNext}
          onClick={() => emblaApi?.scrollNext()}
          data-testid={`btnNext${testId.name}_${testId.page}`}
        >
          <Icon path={arrowRightSLine} className="size-5" />
          <span className="sr-only">Scroll the {label} forward</span>
        </button>
      </div>

      {/*
       * `relative` clips the screen-reader-only text inside the slides along with them.
       * Each slide carries 4px of room on its top and left (taken back by the negative margins
       * here), so a focus ring is not cut off by the clipping.
       */}
      <div
        ref={viewportRef}
        className="relative -mt-1 -ml-1 cursor-grab overflow-hidden active:cursor-grabbing"
      >
        <ul className="flex touch-pan-y">
          {children.map((slide, index) => (
            <li key={index} className="shrink-0 pt-1 pr-1.5 pb-1.5 pl-1">
              {slide}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};
