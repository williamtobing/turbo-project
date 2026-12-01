import { Icon } from '~/components/icons/icon';
import { ThemePicker } from '~/components/layout/theme-picker';
import { ExternalLink } from '~/components/ui/external-link';
import { neuBoxVariants } from '~/components/ui/neu-box-variants';
import { siteConfig } from '~/config/site';
import { profileLinks } from '~/content/navigation';
import { profile } from '~/content/profile';
import { cn } from '~/lib/utils';

export const SiteFooter = () => (
  <footer className="bg-dark-gunmetal text-my-white">
    <div className="mx-auto max-w-7xl space-y-8 p-4">
      <p className="text-xs font-semibold md:text-base">{profile.footerNote}</p>

      <div className="flex items-end justify-between">
        <p className="space-y-2 text-xs font-semibold md:text-sm">
          <span className="block">Best regards,</span>
          <span className="block">{profile.firstName}</span>
        </p>

        <ul className="flex gap-2">
          {profileLinks.map((link) => (
            <li key={link.id}>
              <ExternalLink
                href={link.href}
                className={cn(
                  neuBoxVariants({ size: 'sm' }),
                  // The ring sits outside the offset shadow, which has the ring's own colour
                  'block border-portage bg-bunker text-chalky shadow-chalky hover:bg-daisy-bush focus-visible:outline-offset-4'
                )}
                data-testid={`lnk${link.id}_Footer`}
              >
                <Icon path={link.iconPath} className="size-8" />
                <span className="sr-only">
                  {profile.firstName} on {link.label}
                </span>
              </ExternalLink>
            </li>
          ))}
        </ul>
      </div>
    </div>

    {/*
     * The bottom bar. Its colours are fixed, so the theme swatches read the same in any theme.
     * From `md` up it is as tall as before the swatches came: 24px of swatch in 4px of padding.
     */}
    <div className="bg-bunker">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-x-6 gap-y-3 px-4 py-3 md:flex-row md:justify-between md:py-1">
        <p className="text-center text-xs font-semibold italic md:text-left">
          Built by <span className="text-portage">{siteConfig.name}</span>. The source code is
          available on{' '}
          <ExternalLink
            href={siteConfig.links.source}
            className="text-chalky underline"
            data-testid="lnkSource_Footer"
          >
            GitHub
          </ExternalLink>
          .
        </p>

        <ThemePicker />
      </div>
    </div>
  </footer>
);
