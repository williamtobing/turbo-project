import { defineConfig } from 'eslint/config';

import { baseConfig } from '@repo/eslint-config/base';
import { nextjsConfig } from '@repo/eslint-config/nextjs';
import { reactConfig } from '@repo/eslint-config/react';

export default defineConfig(
  { ignores: ['.next/**'] },
  baseConfig,
  reactConfig,
  nextjsConfig,
  {
    // The pre-commit hook runs ESLint from the repository root; the Next.js rules look for the app here
    settings: { next: { rootDir: import.meta.dirname } },
  },
  {
    // The one module whose job is to wrap console.error (it filters a known report from the 3D runtime)
    files: ['src/lib/unsupported-layer-reports.ts', 'src/lib/unsupported-layer-reports.test.ts'],
    rules: { 'no-console': 'off' },
  }
);
