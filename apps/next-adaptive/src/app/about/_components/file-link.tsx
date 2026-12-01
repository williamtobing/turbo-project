import { Icon } from '~/components/icons/icon';
import { externalLinkLine, folder5Fill } from '~/components/icons/paths';
import { ExternalLink } from '~/components/ui/external-link';

type FileLinkProps = {
  /** The short name under the folder */
  label: string;
  /** What it is, for screen readers: "The Version One (V1)" */
  description: string;
  href: string;
  testId: string;
};

/** A small folder inside the explorer window. It opens an outside page in a new tab. */
export const FileLink = ({ label, description, href, testId }: FileLinkProps) => (
  <ExternalLink
    href={href}
    className="group flex flex-col items-center rounded-sm"
    data-testid={testId}
  >
    <Icon
      path={folder5Fill}
      className="size-10 text-bright-gray group-hover:text-daisy-bush group-focus-visible:text-daisy-bush"
    />
    <span className="flex items-center gap-0.5 px-0.5 text-sm font-medium group-hover:bg-daisy-bush/90 group-hover:text-pure-white group-focus-visible:bg-daisy-bush/90 group-focus-visible:text-pure-white">
      <span aria-hidden>{label}</span>
      <span className="sr-only">{description}</span>
      <Icon path={externalLinkLine} className="size-3.5" />
    </span>
  </ExternalLink>
);
