import { createCn } from 'cn/config';

/**
 * Class merger (clsx + conflict resolution) that knows this site's custom shadows, so
 * `shadow-neu-4` is treated as a shadow size and not mistaken for a shadow colour.
 */
export const cn = createCn({
  extend: {
    classGroups: {
      shadow: [{ shadow: ['neu-4', 'neu-5', 'neu-6'] }],
    },
  },
});
