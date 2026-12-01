import { type Metadata } from 'next';
import Link from 'next/link';

import { Icon } from '~/components/icons/icon';
import {
  arrowLeftLine,
  arrowRightSLine,
  folder3Line,
  home4Line,
  profileLine,
} from '~/components/icons/paths';
import { SiteFooter } from '~/components/layout/site-footer';
import { neuBoxVariants } from '~/components/ui/neu-box-variants';
import { WindowControls } from '~/components/ui/window-controls';
import { baseOpenGraph } from '~/config/metadata';
import { siteConfig } from '~/config/site';
import { profileLinks } from '~/content/navigation';
import { profile } from '~/content/profile';
import { siteHistory, siteStory } from '~/content/site-history';
import { cn } from '~/lib/utils';
import { FileLink } from './_components/file-link';

export const metadata: Metadata = {
  title: 'About',
  description: `About ${siteConfig.name}, a frontend engineer in ${profile.location.city}, ${profile.location.country}, and the history of this website.`,
  alternates: { canonical: '/about' },
  openGraph: { ...baseOpenGraph, title: `About | ${siteConfig.name}`, url: '/about' },
};

const sidebarItemClassName =
  'flex items-center gap-1 rounded-sm border-2 border-transparent font-medium hover:border-bunker';

const AboutPage = () => (
  // One viewport tall in total: the window takes whatever height the footer leaves
  <div className="flex min-h-dvh flex-col">
    <main className="flex flex-1 flex-col bg-my-white p-4">
      <div
        className={cn(
          neuBoxVariants({ size: 'xl' }),
          'mx-auto flex w-full max-w-7xl flex-1 flex-col border-2'
        )}
      >
        <header>
          <div className="flex items-center justify-between border-b-2 border-bunker">
            <h1 className="pl-1.5 text-lg font-medium">About</h1>
            <WindowControls size="md" className="p-1" />
          </div>

          <div className="flex gap-1 border-b-2 border-bunker p-1">
            <Link
              href="/"
              className="rounded-sm border-2 border-bunker hover:bg-daisy-bush/50"
              data-testid="lnkBack_About"
            >
              <Icon path={arrowLeftLine} />
              <span className="sr-only">Back to home</span>
            </Link>

            <p className="flex w-full items-center gap-0.5 rounded-sm border-2 border-bunker pl-0.5 font-medium">
              <Icon path={folder3Line} />
              <Icon path={arrowRightSLine} />
              About
            </p>
          </div>
        </header>

        <div className="flex flex-1 bg-chalky">
          <nav
            aria-label="Folders"
            className="hidden w-1/5 min-w-32 shrink-0 space-y-1 border-r-2 border-bunker p-1 md:block"
          >
            <Link href="/" className={sidebarItemClassName} data-testid="lnkHome_About">
              <Icon path={home4Line} />
              Home
            </Link>
            <Link
              href="/about"
              aria-current="page"
              className={cn(sidebarItemClassName, 'border-bunker')}
              data-testid="lnkAbout_About"
            >
              <Icon path={profileLine} />
              About
            </Link>
          </nav>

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
        </div>
      </div>
    </main>

    <SiteFooter />
  </div>
);

export default AboutPage;
