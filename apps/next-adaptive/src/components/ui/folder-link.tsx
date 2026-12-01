import Link from 'next/link';

import { Folder } from '~/components/illustrations/folder';
import { ExternalLink } from '~/components/ui/external-link';

type FolderLinkProps = {
  label: string;
  href: string;
  testId: string;
  /** Opens in a new tab and says so */
  external?: boolean;
};

const linkClassName = 'group flex flex-col items-center rounded-sm';

/** A desktop folder that is a real link: one click or Enter opens it. */
export const FolderLink = ({ label, href, testId, external = false }: FolderLinkProps) => {
  const content = (
    <>
      <Folder className="size-24" />
      <span className="px-1 text-2xl font-bold group-hover:bg-daisy-bush/90 group-hover:text-pure-white group-focus-visible:bg-daisy-bush/90 group-focus-visible:text-pure-white">
        {label}
      </span>
    </>
  );

  return external ? (
    <ExternalLink href={href} className={linkClassName} data-testid={testId}>
      {content}
    </ExternalLink>
  ) : (
    <Link href={href} className={linkClassName} data-testid={testId}>
      {content}
    </Link>
  );
};
