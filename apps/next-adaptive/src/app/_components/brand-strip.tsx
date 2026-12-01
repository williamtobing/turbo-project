import { type ReactNode } from 'react';
import Image from 'next/image';

import { brandLogos } from '~/assets/brands';
import { Marquee } from '~/components/ui/marquee';
import { neuBoxVariants } from '~/components/ui/neu-box-variants';
import { brands, type Brand } from '~/content/brands';
import { cn } from '~/lib/utils';

/**
 * How each brand's tile looks. The logos are static SVG files, so the strip (which shows every
 * tile twice) costs a few cached requests instead of repeating their markup in the page.
 * AMODA and Nomadden are plain wordmarks, not their logos. `alt` is empty throughout: the tile
 * already carries the brand name as text for screen readers.
 */
const tiles: Record<Brand['key'], { className: string; mark: ReactNode }> = {
  amoda: {
    // Not bunker: the tile would swallow its own border and shadow
    className: 'bg-bright-gray',
    mark: (
      <p className="text-center leading-tight font-extrabold text-my-white">
        AMODA
        <span className="block text-[0.625rem] font-semibold text-chalky">for Builders</span>
      </p>
    ),
  },
  nomadden: {
    className: 'bg-chalky',
    mark: <p className="text-center font-extrabold">Nomadden</p>,
  },
  'juragan-material': {
    className: 'bg-pure-white',
    mark: <Image src={brandLogos.juraganMaterial} alt="" className="h-auto w-20" />,
  },
  'pintap-kupon': {
    className: 'bg-kupon-blue',
    mark: (
      <div className="mt-1 flex flex-col items-center">
        <Image src={brandLogos.pintapKupon} alt="" className="size-12" />
        <p className="text-xs font-bold text-pure-white">KUPON</p>
      </div>
    ),
  },
  'pintap-retail': {
    className: 'bg-retail-blue',
    mark: <Image src={brandLogos.pintapRetail} alt="" className="mt-1.5" />,
  },
  'pintap-mitra': {
    className: 'bg-mitra-white',
    mark: <Image src={brandLogos.pintapMitra} alt="" />,
  },
  'xl-axiata': {
    className: 'bg-pure-white',
    mark: <Image src={brandLogos.xlAxiata} alt="" />,
  },
  'xl-axiata-business': {
    className: 'bg-axiata-blue',
    mark: (
      <div>
        <Image src={brandLogos.xlAxiataWhite} alt="" />
        <p className="float-right -mt-0.5 text-[0.45rem] text-pure-white">business solution</p>
      </div>
    ),
  },
};

export const BrandStrip = () => (
  <section aria-labelledby="brand-strip-heading" className="space-y-3">
    <h2 id="brand-strip-heading" className="text-2xl font-bold underline md:text-[1.75rem]">
      Built for
    </h2>

    <Marquee label="the list of brands" testId="chkPauseBrands_Home">
      {brands.map((brand) => (
        <li
          key={brand.key}
          className={cn(
            neuBoxVariants({ size: 'lg' }),
            'flex size-25 shrink-0 items-center justify-center md:size-30',
            tiles[brand.key].className
          )}
        >
          <span className="sr-only">{brand.name}</span>
          <span aria-hidden>{tiles[brand.key].mark}</span>
        </li>
      ))}
    </Marquee>
  </section>
);
