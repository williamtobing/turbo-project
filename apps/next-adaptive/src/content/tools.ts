import {
  siClaude,
  siCursor,
  siDocker,
  siFigma,
  siGithub,
  siSpotify,
  type SimpleIcon,
} from 'simple-icons';
import { z } from 'zod';

export const toolSchema = z.object({
  name: z.string().min(1),
  /** Brand colour as `#rrggbb` */
  color: z.string().regex(/^#[0-9a-f]{6}$/i),
  iconPath: z.string().min(1),
});
export type Tool = z.infer<typeof toolSchema>;

/** Brand mark and colour come from Simple Icons; the name is mine where the product differs from the brand */
const fromBrand = (icon: SimpleIcon, name = icon.title) => ({
  name,
  color: `#${icon.hex}`,
  iconPath: icon.path,
});

/** What I reach for most days. */
export const tools = toolSchema
  .array()
  .parse([
    fromBrand(siCursor),
    fromBrand(siClaude, 'Claude Code'),
    fromBrand(siGithub),
    fromBrand(siFigma),
    fromBrand(siDocker),
    fromBrand(siSpotify),
  ]);
