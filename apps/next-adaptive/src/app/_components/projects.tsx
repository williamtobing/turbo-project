import { neuBoxVariants } from '~/components/ui/neu-box-variants';
import { WindowControls } from '~/components/ui/window-controls';
import { projects } from '~/content/projects';
import { cn } from '~/lib/utils';

export const Projects = () => (
  <section aria-labelledby="projects-heading" className="space-y-3 px-4">
    <h2 id="projects-heading" className="text-2xl font-bold underline md:text-3xl">
      Recent projects
    </h2>

    <ul className="grid grid-cols-1 gap-6 md:grid-cols-2">
      {projects.map((project) => (
        <li key={project.id} className={cn(neuBoxVariants({ size: 'xl' }), 'flex flex-col')}>
          <div className="flex items-center justify-between gap-2 p-1 pl-2">
            <p className="text-xs font-bold tracking-wide uppercase">
              {project.kind} · {project.period}
            </p>
            <WindowControls />
          </div>

          <article className="flex-1 space-y-3 bg-chalky p-3.5">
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
        </li>
      ))}
    </ul>
  </section>
);
