/**
 * Runs on staged files before each commit (via husky).
 * ESLint looks up the config next to each file, so every workspace uses its own eslint.config.ts.
 * tooling/* is only formatted: it has no ESLint config of its own (it is the config).
 *
 * @type {import('lint-staged').Configuration}
 */
const config = {
  'apps/**/*.{ts,tsx}': (files) => {
    const list = files.map((file) => JSON.stringify(file)).join(' ');
    return [
      `eslint --flag v10_config_lookup_from_file --fix --max-warnings 0 --no-warn-ignored ${list}`,
      `prettier --write ${list}`,
    ];
  },
  'tooling/**/*.ts': 'prettier --write',
  '*.{js,mjs,cjs,json,css,md,yaml,yml}': 'prettier --write --ignore-unknown',
};

export default config;
