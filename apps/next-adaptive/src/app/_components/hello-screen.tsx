'use client';

import { useEffect, useState, useSyncExternalStore } from 'react';
import { cx } from 'class-variance-authority';

import { Icon } from '~/components/icons/icon';
import { pauseFill, playFill } from '~/components/icons/paths';
import { neuBoxVariants } from '~/components/ui/neu-box-variants';
import { WindowControls } from '~/components/ui/window-controls';
import { type Greeting } from '~/content/greetings';

type HelloScreenProps = {
  /**
   * What to say, in order; the first is what the server renders. Passed in by a Server Component,
   * so the content module (and Zod, which validates it) stays out of the browser bundle.
   */
  greetings: Greeting[];
  /** For the `data-testid` of the pause button: `btnPauseGreetings_<page>` */
  page: string;
};

/** How long a greeting stays up. Code takes longer to read than a word. */
const WORD_MS = 2200;
const CODE_MS = 4200;

const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';

const subscribe = (onChange: () => void) => {
  const mediaQuery = window.matchMedia(REDUCED_MOTION_QUERY);
  mediaQuery.addEventListener('change', onChange);
  return () => mediaQuery.removeEventListener('change', onChange);
};
const getSnapshot = () => window.matchMedia(REDUCED_MOTION_QUERY).matches;
const getServerSnapshot = () => false;

/**
 * The phone's screen: "hello", one language after another, without end. Spoken languages are set
 * large; the four programming languages appear as a few lines in a small editor window.
 *
 * It is decoration (the page's own heading already greets), so the rotation is hidden from
 * assistive technology. Because it keeps changing by itself it has a pause button
 * (WCAG 2.2.2 Pause, Stop, Hide), and with "reduce motion" on it starts paused and changes
 * without a fade when played.
 */
export const HelloScreen = ({ greetings, page }: HelloScreenProps) => {
  const prefersReducedMotion = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const [index, setIndex] = useState(0);
  /** `null` until the visitor has pressed the button; until then the motion preference decides */
  const [pausedByVisitor, setPausedByVisitor] = useState<boolean | null>(null);
  const isPaused = pausedByVisitor ?? prefersReducedMotion;

  useEffect(() => {
    if (isPaused) return undefined;

    const timer = setTimeout(
      () => setIndex((current) => (current + 1) % greetings.length),
      greetings[index]?.kind === 'code' ? CODE_MS : WORD_MS
    );
    return () => clearTimeout(timer);
  }, [greetings, index, isPaused]);

  return (
    <div className="flex h-full flex-col">
      <p className="sr-only">Hello, in {greetings.length} languages.</p>

      <ul aria-hidden className="relative flex-1">
        {greetings.map((greeting, position) => {
          const isActive = position === index;

          return (
            <li
              key={greeting.kind === 'spoken' ? greeting.lang : greeting.fileName}
              data-active={isActive}
              className={cx(
                'absolute inset-0 flex flex-col items-center justify-center gap-4 px-6 text-center',
                'transition duration-700 ease-out motion-reduce:transition-none',
                isActive ? 'opacity-100' : 'pointer-events-none translate-y-3 opacity-0'
              )}
            >
              {greeting.kind === 'spoken' ? (
                <p
                  lang={greeting.lang}
                  dir={greeting.dir}
                  className={cx(
                    'text-6xl leading-tight font-extrabold',
                    position % 2 === 0 ? 'text-daisy-bush' : 'text-bunker'
                  )}
                >
                  {greeting.text}
                </p>
              ) : (
                <div className={cx(neuBoxVariants({ size: 'md' }), 'w-full text-left')}>
                  <div className="flex items-center justify-between gap-2 p-1 pl-2">
                    <p className="font-mono text-xs font-bold">{greeting.fileName}</p>
                    <WindowControls />
                  </div>
                  <pre className="overflow-hidden bg-pure-white p-3 font-mono text-sm leading-relaxed">
                    <code>{greeting.code}</code>
                  </pre>
                </div>
              )}

              <p className="text-sm font-semibold tracking-widest text-bright-gray uppercase">
                {greeting.language}
              </p>
            </li>
          );
        })}
      </ul>

      <div className="flex flex-col items-center gap-5 pb-4">
        <button
          type="button"
          className={cx(
            neuBoxVariants({ size: 'sm', tone: 'white' }),
            'flex size-9 cursor-pointer items-center justify-center hover:bg-chalky'
          )}
          onClick={() => setPausedByVisitor(!isPaused)}
          data-testid={`btnPauseGreetings_${page}`}
        >
          <Icon path={isPaused ? playFill : pauseFill} className="size-5" />
          <span className="sr-only">{isPaused ? 'Play the greetings' : 'Pause the greetings'}</span>
        </button>

        {/* The bar at the bottom of a phone's screen */}
        <span aria-hidden className="h-1.5 w-32 rounded-full bg-bunker" />
      </div>
    </div>
  );
};
