import { type Metadata } from 'next';

import { ExplorerWindow } from '~/components/layout/explorer-window';
import { baseOpenGraph } from '~/config/metadata';
import { siteConfig } from '~/config/site';
import { experiences } from '~/content/experience';
import { Timeline } from '../_components/timeline';

export const metadata: Metadata = {
  title: 'Timeline',
  description: `Where ${siteConfig.name} has worked and studied, newest first.`,
  alternates: { canonical: '/timeline' },
  openGraph: { ...baseOpenGraph, title: `Timeline | ${siteConfig.name}`, url: '/timeline' },
};

/** The home page's timeline, on a page of its own inside the explorer window. */
const TimelinePage = () => (
  <ExplorerWindow title="Timeline" page="Timeline" currentHref="/timeline">
    <Timeline items={experiences} page="Timeline" className="w-full min-w-0 p-3 md:p-4" />
  </ExplorerWindow>
);

export default TimelinePage;
