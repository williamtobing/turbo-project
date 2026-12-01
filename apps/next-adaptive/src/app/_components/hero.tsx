import { SiteMenu } from '~/components/layout/site-menu';
import { FolderLink } from '~/components/ui/folder-link';
import { navItems, profileLinks } from '~/content/navigation';
import { profile } from '~/content/profile';

export const Hero = () => (
  <header className="relative px-4">
    <div className="flex">
      <h1>
        <span className="text-4xl font-bold lg:text-5xl">Hi there,</span>
        <br />
        <span className="text-5xl font-extrabold sm:text-6xl lg:text-8xl">
          I am <span className="text-daisy-bush">{profile.firstName}</span>
        </span>
        <br />
        <span className="text-2xl font-medium italic sm:text-3xl lg:text-4xl">
          a {profile.headline}
        </span>
      </h1>

      <nav aria-label="Shortcuts" className="hidden flex-1 items-end justify-center gap-16 lg:flex">
        <FolderLink label="About" href="/about" testId="lnkAbout_Home" />
        {profileLinks.map((link) => (
          <FolderLink
            key={link.id}
            label={link.label}
            href={link.href}
            external
            testId={`lnk${link.id}_Home`}
          />
        ))}
      </nav>
    </div>

    <SiteMenu
      page="Home"
      items={navItems.map(({ id, label, href }) => ({ id, label, href }))}
      externalLinks={profileLinks.map(({ id, label, href }) => ({ id, label, href }))}
      className="absolute top-0 right-4"
    />
  </header>
);
