import { type CSSProperties } from 'react';

import { Icon } from '~/components/icons/icon';
import { Carousel } from '~/components/ui/carousel';
import { ExternalLink } from '~/components/ui/external-link';
import { neuBoxVariants } from '~/components/ui/neu-box-variants';
import { techStack } from '~/content/tech-stack';
import { cn } from '~/lib/utils';

export const TechStack = () => (
  <section aria-labelledby="tech-stack-heading" className="space-y-3">
    <h2 id="tech-stack-heading" className="text-2xl font-bold underline md:text-[1.75rem]">
      Tech stack
    </h2>

    <Carousel label="tech stack" testId={{ name: 'TechStack', page: 'Home' }}>
      {techStack.map((tech) => (
        <ExternalLink
          key={tech.id}
          href={tech.url}
          style={{ '--brand': tech.color } as CSSProperties}
          className={cn(
            neuBoxVariants({ size: 'md', tone: 'white' }),
            'group flex h-40 w-36 flex-col items-center justify-center gap-3 rounded-lg px-2',
            // Only the two colours animate: `transition-colors` would also fade the focus ring in
            'transition-[color,background-color] duration-500 ease-out motion-reduce:transition-none',
            'hover:bg-(--brand) focus-visible:bg-(--brand)',
            tech.onColor === 'light'
              ? 'hover:text-pure-white focus-visible:text-pure-white'
              : 'hover:text-bunker focus-visible:text-bunker'
          )}
          data-testid={`lnk${tech.id}_Home`}
        >
          <Icon
            path={tech.iconPath}
            className={cn(
              'size-16 text-(--brand) transition duration-500 ease-out motion-reduce:transition-none',
              'group-hover:scale-110 group-hover:text-current group-focus-visible:scale-110 group-focus-visible:text-current',
              tech.id === 'React' && 'motion-safe:animate-spin-slow'
            )}
          />
          <span className="text-center text-sm font-bold">{tech.name}</span>
        </ExternalLink>
      ))}
    </Carousel>
  </section>
);
