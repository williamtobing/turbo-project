import { WindowCard } from '~/components/ui/window-card';
import { projects } from '~/content/projects';
import { cn } from '~/lib/utils';

type ProjectsProps = {
  /** The page it is shown on, for `data-testid`s */
  page?: string;
  /** Spacing around the section; the home page's by default */
  className?: string;
};

export const Projects = ({ page = 'Home', className = 'px-4' }: ProjectsProps) => (
  <section aria-labelledby="projects-heading" className={cn('space-y-3', className)}>
    <h2 id="projects-heading" className="text-2xl font-bold underline md:text-3xl">
      Recent projects
    </h2>

    <ul className="grid grid-cols-1 gap-6 md:grid-cols-2">
      {projects.map((project) => (
        <li key={project.id}>
          <WindowCard
            name={`${project.name}, ${project.kind.toLowerCase()}`}
            caption={`${project.kind} · ${project.period}`}
            testId={{ name: project.id, page }}
          >
            <article className="space-y-3">
              <h3 className="text-lg font-bold">
                {project.name}
                {/* Two cards share a product name; the kind tells their headings apart */}
                <span className="sr-only">, {project.kind}</span>
              </h3>
              <p className="text-sm font-semibold">{project.about}</p>

              <ul className="list-disc space-y-1 pl-5 text-sm font-medium">
                {project.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>

              <ul aria-label="Stack" className="flex flex-wrap gap-1.5 pt-1">
                {project.stack.map((item) => (
                  <li
                    key={item}
                    className="rounded-sm border-2 border-bunker bg-pure-white px-1.5 text-xs font-semibold"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          </WindowCard>
        </li>
      ))}
    </ul>
  </section>
);
