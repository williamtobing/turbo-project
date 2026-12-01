import { Icon } from '~/components/icons/icon';
import { briefcaseLine, graduationCapLine } from '~/components/icons/paths';
import { type Experience } from '~/content/experience';
import { formatYearMonth } from '~/lib/date';
import { cn } from '~/lib/utils';

type TimelineListProps = {
  /** Newest first */
  items: Experience[];
};

const cellClassName = 'px-2 py-1.5 align-top';
const headerClassName = cn(cellClassName, 'text-xs font-bold tracking-wide uppercase');

/**
 * The timeline as an explorer's details view: one row per entry, with columns for the name, the
 * period and the status, the way a folder lists its files with their dates. It is a real table,
 * so a screen reader announces each cell with its column and its row.
 *
 * The status column is left out on the narrowest screens, where the period already tells it.
 */
export const TimelineList = ({ items }: TimelineListProps) => (
  <table className="w-full border-collapse text-left">
    <caption className="sr-only">Where I have worked and studied, newest first</caption>
    <thead>
      <tr className="border-b-2 border-bunker">
        <th scope="col" className={headerClassName}>
          Name
        </th>
        <th scope="col" className={headerClassName}>
          Period
        </th>
        <th scope="col" className={cn(headerClassName, 'hidden sm:table-cell')}>
          Status
        </th>
      </tr>
    </thead>
    <tbody>
      {items.map((item) => {
        const isCurrent = item.end === null;

        return (
          <tr key={item.id} className="border-b border-bunker/20 hover:bg-pure-white/50">
            <th scope="row" className={cn(cellClassName, 'font-semibold')}>
              <span className="flex gap-1.5">
                {/* An entry without an organisation is the years of study */}
                <Icon path={item.organization ? briefcaseLine : graduationCapLine} />
                {item.title}
              </span>
            </th>
            {/* On the narrowest screens the period may break after the dash; a date itself never breaks */}
            <td className={cn(cellClassName, 'text-sm min-[400px]:whitespace-nowrap')}>
              <time dateTime={item.start} className="whitespace-nowrap">
                {formatYearMonth(item.start)}
              </time>
              {' - '}
              {item.end === null ? (
                'Present'
              ) : (
                <time dateTime={item.end} className="whitespace-nowrap">
                  {formatYearMonth(item.end)}
                </time>
              )}
            </td>
            <td className={cn(cellClassName, 'hidden text-sm sm:table-cell')}>
              {isCurrent ? <strong>In progress...</strong> : 'Finished'}
            </td>
          </tr>
        );
      })}
    </tbody>
  </table>
);
