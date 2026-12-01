import { Icon } from '~/components/icons/icon';
import { neuBoxVariants } from '~/components/ui/neu-box-variants';
import { tools } from '~/content/tools';
import { cn } from '~/lib/utils';

export const Tools = () => (
  <section aria-labelledby="tools-heading" className="space-y-3">
    <h2 id="tools-heading" className="text-2xl font-bold underline md:text-[1.75rem]">
      Tools
    </h2>

    <ul className="flex flex-wrap gap-2 pb-1.5">
      {tools.map((tool) => (
        <li
          key={tool.name}
          className={cn(
            neuBoxVariants({ size: 'sm', tone: 'white' }),
            'flex items-center gap-1.5 px-2 py-1.5'
          )}
        >
          {/* The name is written next to the mark, so the mark itself is decoration */}
          <Icon path={tool.iconPath} style={{ color: tool.color }} />
          <span className="text-sm font-semibold">{tool.name}</span>
        </li>
      ))}
    </ul>
  </section>
);
