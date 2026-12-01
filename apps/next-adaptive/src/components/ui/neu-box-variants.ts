import { cva, type VariantProps } from 'class-variance-authority';

/**
 * The site's neubrutalist box: a hard border and a hard offset shadow.
 * Kept apart from the component so Client Components can use the classes without importing `cn`
 * (its class tables are about 25 kB gzipped, and belong on the server).
 */
export const neuBoxVariants = cva('overflow-hidden border-bunker', {
  variants: {
    size: {
      sm: 'rounded-sm border-2 shadow-neu-4',
      md: 'rounded-sm border-[2.5px] shadow-neu-5',
      lg: 'rounded-sm border-[3px] shadow-neu-6',
      xl: 'rounded-md border-[3.5px] shadow-neu-6',
    },
    tone: {
      portage: 'bg-portage',
      chalky: 'bg-chalky',
      white: 'bg-pure-white',
    },
  },
  defaultVariants: { size: 'md', tone: 'portage' },
});

export type NeuBoxVariants = VariantProps<typeof neuBoxVariants>;
