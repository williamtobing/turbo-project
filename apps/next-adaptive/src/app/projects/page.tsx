import { type Metadata } from 'next';

import { ExplorerWindow } from '~/components/layout/explorer-window';
import { baseOpenGraph } from '~/config/metadata';
import { siteConfig } from '~/config/site';
import { projects } from '~/content/projects';
import { ProjectFolders } from './_components/project-folders';

export const metadata: Metadata = {
  title: 'Recent projects',
  description: `What ${siteConfig.name} has been building lately: the products, what he did on each, and the stack.`,
  alternates: { canonical: '/projects' },
  openGraph: {
    ...baseOpenGraph,
    title: `Recent projects | ${siteConfig.name}`,
    url: '/projects',
  },
};

/** The same projects as on the home page, laid out as the folders of an explorer window. */
const ProjectsPage = () => (
  <ExplorerWindow
    title="Recent projects"
    page="Projects"
    currentHref="/projects"
    status={`${projects.length} folders`}
  >
    <div className="w-full min-w-0 p-3 text-sm font-medium md:p-4 md:text-base">
      <ProjectFolders projects={projects} page="Projects" />
    </div>
  </ExplorerWindow>
);

export default ProjectsPage;
