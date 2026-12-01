/// <reference types="./types.d.ts" />

import jsxA11y from 'eslint-plugin-jsx-a11y';
import reactPlugin from 'eslint-plugin-react';
import reactHooks from 'eslint-plugin-react-hooks';
import { defineConfig } from 'eslint/config';

/** The plugin types these as possibly missing; drop the ones that are */
const reactFlatConfigs = [
  reactPlugin.configs.flat.recommended,
  reactPlugin.configs.flat['jsx-runtime'],
].filter((config) => config !== undefined);

export const reactConfig = defineConfig({
  files: ['**/*.ts', '**/*.tsx'],
  extends: [
    ...reactFlatConfigs,
    reactHooks.configs.flat['recommended-latest'],
    jsxA11y.flatConfigs.recommended,
  ],
  languageOptions: {
    globals: { React: 'writable' },
  },
  settings: {
    react: { version: 'detect' },
  },
  rules: {
    // TypeScript checks props; unknown DOM attributes must still be caught
    'react/prop-types': 'off',
    'react/no-unknown-property': 'error',
    // Components are arrow functions, like everything else
    'react/function-component-definition': [
      'error',
      { namedComponents: 'arrow-function', unnamedComponents: 'arrow-function' },
    ],
    // A stale dependency list is a bug, not a warning
    'react-hooks/exhaustive-deps': 'error',
  },
});
