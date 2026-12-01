import { WindowCard } from '~/components/ui/window-card';
import { type Experience } from '~/content/experience';
import { formatYearMonth } from '~/lib/date';
import { cn } from '~/lib/utils';

type TimelineProps = {
  /** Newest first */
  items: Experience[];
  /** The page it is shown on, for `data-testid`s */
  page?: string;
  /** Spacing around the section; the home page's by default */
  className?: string;
};

export const Timeline = ({ items, page = 'Home', className = 'px-4' }: TimelineProps) => (
  <section aria-labelledby="timeline-heading" className={cn('space-y-3', className)}>
    <h2 id="timeline-heading" className="text-2xl font-bold underline md:text-3xl">
      Timeline
    </h2>

    <ol className="grid grid-cols-1 gap-6 md:grid-cols-2">
      {items.map((item) => {
        const isCurrent = item.end === null;

        return (
          <li key={item.id}>
            <WindowCard name={item.title} testId={{ name: `Timeline${item.id}`, page }}>
              <div className="space-y-1">
                <div>
                  <h3 className="text-lg font-bold">{item.title}</h3>
                  <p className="text-xs font-semibold">
                    <time dateTime={item.start}>{formatYearMonth(item.start)}</time>
                    {' - '}
                    {item.end === null ? (
                      'Present'
                    ) : (
                      <time dateTime={item.end}>{formatYearMonth(item.end)}</time>
                    )}
                  </p>
                </div>

                {/* A progress bar in the spirit of an installer: full when the chapter is closed */}
                <div aria-hidden className="h-5 w-full border-2 border-bunker bg-pure-white">
                  <div
                    className={cn(
                      'h-full bg-gray-chateau',
                      isCurrent ? 'w-[95%] motion-safe:animate-pulse' : 'w-full'
                    )}
                  />
                </div>
                <p className="font-semibold">{isCurrent ? 'In progress...' : 'Finished'}</p>
              </div>
            </WindowCard>
          </li>
        );
      })}
    </ol>
  </section>
);
