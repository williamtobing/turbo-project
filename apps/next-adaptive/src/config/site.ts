/** Facts about the site itself. Content about William lives in `~/content`. */
export const siteConfig = {
  name: 'William Suarez Lumbantobing',
  /** The apex domain redirects to www, so www is the canonical address */
  url: 'https://www.williamtobing.com',
  locale: 'en',
  /**
   * Two palette colours as plain values, for the places CSS variables cannot reach
   * (browser UI, generated images). Keep them equal to `--color-daisy-bush` and `--color-my-white`.
   */
  themeColor: '#41228e',
  backgroundColor: '#eaeeff',
  links: {
    linkedin: 'https://www.linkedin.com/in/williamtobing',
    github: 'https://github.com/williamtobing',
    source: 'https://github.com/williamtobing/turbo-project',
  },
} as const;
