import { fileURLToPath } from 'node:url';
import react from '@vitejs/plugin-react';
import { defineConfig, type Plugin } from 'vitest/config';

/**
 * Next.js turns an imported image into `{ src, width, height }`; Vite would hand back a URL string.
 * This gives tests the Next.js shape, so components that pass an SVG to `next/image` can render.
 */
const svgAsStaticImage: Plugin = {
  name: 'svg-as-static-image',
  enforce: 'pre',
  load: (id) =>
    id.endsWith('.svg')
      ? `export default ${JSON.stringify({ src: id, width: 24, height: 24 })};`
      : null,
};

export default defineConfig({
  plugins: [svgAsStaticImage, react()],
  resolve: {
    alias: { '~': fileURLToPath(new URL('./src', import.meta.url)) },
  },
  test: {
    environment: 'jsdom',
    setupFiles: ['./vitest.setup.ts'],
    include: ['src/**/*.test.{ts,tsx}'],
  },
});
