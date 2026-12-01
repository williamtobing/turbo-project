import { Icon } from '~/components/icons/icon';
import { closeLine, squareLine, subtractLine } from '~/components/icons/paths';
import { cn } from '~/lib/utils';

type WindowControlsProps = {
  /** `sm` for cards, `md` for a full-page window */
  size?: 'sm' | 'md';
  className?: string;
};

/** The minimise, maximise and close boxes of a window title bar. Decoration only: they do nothing. */
export const WindowControls = ({ size = 'sm', className }: WindowControlsProps) => (
  <div aria-hidden className={cn('flex gap-1', className)}>
    {[subtractLine, squareLine, closeLine].map((path) => (
      <span
        key={path}
        className={cn(
          'flex items-center justify-center rounded-sm border-2 border-bunker',
          size === 'md' && 'size-6'
        )}
      >
        <Icon path={path} className={size === 'sm' ? 'size-4' : 'size-5'} />
      </span>
    ))}
  </div>
);
