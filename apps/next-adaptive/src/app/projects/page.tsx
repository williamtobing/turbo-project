import { type Metadata } from 'next';

import { ExplorerWindow } from '~/components/layout/explorer-window';
import { baseOpenGraph } from '~/config/metadata';
import { siteConfig } from '~/config/site';
import { Projects } from '../_components/projects';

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

/** The home page's project cards, on a page of their own inside the explorer window. */
const ProjectsPage = () => (
  <ExplorerWindow title="Recent projects" page="Projects" currentHref="/projects">
    <Projects page="Projects" className="w-full min-w-0 p-3 md:p-4" />
  </ExplorerWindow>
);

export default ProjectsPage;
