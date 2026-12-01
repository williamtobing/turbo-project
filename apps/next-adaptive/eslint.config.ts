import { defineConfig } from 'eslint/config';

import { baseConfig } from '@repo/eslint-config/base';
import { nextjsConfig } from '@repo/eslint-config/nextjs';
import { reactConfig } from '@repo/eslint-config/react';

export default defineConfig({ ignores: ['.next/**'] }, baseConfig, reactConfig, nextjsConfig, {
  // The pre-commit hook runs ESLint from the repository root; the Next.js rules look for the app here
  settings: { next: { rootDir: import.meta.dirname } },
});
