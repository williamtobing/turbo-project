import { type Metadata } from 'next';

import { ExplorerWindow } from '~/components/layout/explorer-window';
import { baseOpenGraph } from '~/config/metadata';
import { siteConfig } from '~/config/site';
import { experiences } from '~/content/experience';
import { TimelineList } from './_components/timeline-list';

export const metadata: Metadata = {
  title: 'Timeline',
  description: `Where ${siteConfig.name} has worked and studied, newest first.`,
  alternates: { canonical: '/timeline' },
  openGraph: { ...baseOpenGraph, title: `Timeline | ${siteConfig.name}`, url: '/timeline' },
};

/** The same timeline as on the home page, laid out as the details view of an explorer window. */
const TimelinePage = () => (
  <ExplorerWindow
    title="Timeline"
    page="Timeline"
    currentHref="/timeline"
    status={`${experiences.length} items`}
  >
    {/* Scrolls sideways as a last resort, for visitors who enlarge their text a lot */}
    <div className="w-full min-w-0 overflow-x-auto p-1 font-medium md:p-2">
      <TimelineList items={experiences} />
    </div>
  </ExplorerWindow>
);

export default TimelinePage;
