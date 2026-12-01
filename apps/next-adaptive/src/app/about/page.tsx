import { type Metadata } from 'next';

import { ExplorerWindow } from '~/components/layout/explorer-window';
import { baseOpenGraph } from '~/config/metadata';
import { siteConfig } from '~/config/site';
import { profileLinks } from '~/content/navigation';
import { profile } from '~/content/profile';
import { siteHistory, siteStory } from '~/content/site-history';
import { FileLink } from './_components/file-link';

export const metadata: Metadata = {
  title: 'About',
  description: `About ${siteConfig.name}, a frontend engineer in ${profile.location.city}, ${profile.location.country}, and the history of this website.`,
  alternates: { canonical: '/about' },
  openGraph: { ...baseOpenGraph, title: `About | ${siteConfig.name}`, url: '/about' },
};

const AboutPage = () => (
  <ExplorerWindow title="About" page="About" currentHref="/about">
    <div className="max-w-3xl space-y-8 p-3 font-medium md:p-4">
      <section aria-labelledby="about-me-heading" className="space-y-2">
        <h2 id="about-me-heading" className="text-xl font-bold underline">
          About me
        </h2>
        {profile.bio.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}

        <ul className="flex gap-4 pt-2">
          {profileLinks.map((link) => (
            <li key={link.id}>
              <FileLink
                label={link.label}
                description={`${profile.firstName} on ${link.label}`}
                href={link.href}
                testId={`lnk${link.id}_About`}
              />
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="about-site-heading" className="space-y-2">
        <h2 id="about-site-heading" className="text-xl font-bold underline">
          About this website
        </h2>
        {siteStory.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}

        <ul className="flex flex-wrap gap-4 pt-2">
          {siteHistory.map((item) => (
            <li key={item.id}>
              <FileLink
                label={item.version}
                description={item.title}
                href={item.url}
                testId={`lnk${item.id}_About`}
              />
            </li>
          ))}
        </ul>
      </section>
    </div>
  </ExplorerWindow>
);

export default AboutPage;
