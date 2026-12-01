import { type Metadata } from 'next';

import { Scribble } from '~/components/illustrations/scribble';
import { JsonLd } from '~/components/layout/json-ld';
import { SiteFooter } from '~/components/layout/site-footer';
import { baseOpenGraph } from '~/config/metadata';
import { siteConfig } from '~/config/site';
import { experiences } from '~/content/experience';
import { profileLinks } from '~/content/navigation';
import { profile } from '~/content/profile';
import { techStack } from '~/content/tech-stack';
import { BrandStrip } from './_components/brand-strip';
import { Hero } from './_components/hero';
import { PhoneMockup } from './_components/phone-mockup';
import { Projects } from './_components/projects';
import { Roles } from './_components/roles';
import { TechStack } from './_components/tech-stack';
import { Timeline } from './_components/timeline';
import { Tools } from './_components/tools';

export const metadata: Metadata = {
  alternates: { canonical: '/' },
  openGraph: { ...baseOpenGraph, title: siteConfig.name, url: '/' },
};

const currentEmployer = experiences.find((item) => item.end === null)?.organization;

const HomePage = () => (
  <>
    <JsonLd
      data={{
        '@context': 'https://schema.org',
        '@type': 'Person',
        name: siteConfig.name,
        url: siteConfig.url,
        jobTitle: profile.jobTitle,
        description: profile.summary,
        address: {
          '@type': 'PostalAddress',
          addressLocality: profile.location.city,
          addressCountry: profile.location.countryCode,
        },
        sameAs: profileLinks.map((link) => link.href),
        knowsAbout: techStack.map((tech) => tech.name),
        ...(currentEmployer && { worksFor: { '@type': 'Organization', name: currentEmployer } }),
      }}
    />

    <main className="bg-my-white">
      <div className="mx-auto max-w-7xl space-y-8 pt-4 pb-12">
        <Hero />

        <div className="flex px-4 lg:gap-8">
          <PhoneMockup />

          <div className="w-full min-w-0 space-y-6">
            <Roles />
            <Scribble aria-hidden className="mx-auto h-auto w-full max-w-xl" />
            <TechStack />
            <BrandStrip />
            <Tools />
          </div>
        </div>

        <Projects />
        <Timeline items={experiences} />
      </div>
    </main>

    <SiteFooter />
  </>
);

export default HomePage;
