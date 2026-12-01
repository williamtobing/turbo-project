import { Icon } from '~/components/icons/icon';
import {
  arrowRightSLine,
  fileTextLine,
  folder3Line,
  folderOpenLine,
} from '~/components/icons/paths';
import { type Project } from '~/content/projects';

type ProjectFoldersProps = {
  projects: Project[];
  /** The page it is shown on, for `data-testid`s */
  page: string;
};

/**
 * The projects as the contents of a folder: each one is a folder that opens to show what it is,
 * what I did on it (one "file" per point) and the stack it is built on.
 *
 * A folder is a native `<details>` element: it opens and closes without JavaScript, from the
 * keyboard too, and its contents are in the page whether it is open or not. They start open, so
 * the page reads from top to bottom like the same section on the home page.
 */
export const ProjectFolders = ({ projects, page }: ProjectFoldersProps) => (
  <ul className="space-y-1">
    {projects.map((project) => (
      <li key={project.id}>
        <details open className="group">
          <summary
            className="flex cursor-pointer list-none flex-wrap items-center gap-x-1.5 rounded-sm border-2 border-transparent px-1 py-0.5 hover:border-bunker [&::-webkit-details-marker]:hidden"
            data-testid={`btnFolder${project.id}_${page}`}
          >
            <Icon
              path={arrowRightSLine}
              className="transition-transform group-open:rotate-90 motion-reduce:transition-none"
            />
            <Icon path={folder3Line} className="group-open:hidden" />
            <Icon path={folderOpenLine} className="hidden group-open:block" />
            <h2 className="font-bold">
              {project.name}
              {/* Two folders share a product name; the kind tells their headings apart */}
              <span className="sr-only">, {project.kind}</span>
            </h2>
            {/* The kind is already read out with the name; the period is said only here */}
            <span className="ml-auto text-xs font-semibold tracking-wide text-bright-gray uppercase">
              <span aria-hidden>{project.kind} · </span>
              {project.period}
            </span>
          </summary>

          {/* Indented behind a rule, the way an explorer draws what is inside a folder */}
          <div className="mt-1 mb-4 ml-4 space-y-2 border-l-2 border-bunker pl-4">
            <p className="font-semibold">{project.about}</p>

            <ul className="space-y-1">
              {project.highlights.map((highlight) => (
                <li key={highlight} className="flex gap-1.5">
                  <Icon path={fileTextLine} className="mt-0.5 size-5" />
                  <span>{highlight}</span>
                </li>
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
          </div>
        </details>
      </li>
    ))}
  </ul>
);
