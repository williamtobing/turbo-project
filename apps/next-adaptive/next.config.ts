import { type NextConfig } from 'next';

const config: NextConfig = {
  /** Do not send the `x-powered-by: Next.js` response header */
  poweredByHeader: false,
};

export default config;
