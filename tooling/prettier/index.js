import { fileURLToPath } from 'node:url';

/** @typedef {import("prettier").Config} PrettierConfig */
/** @typedef {import("prettier-plugin-tailwindcss").PluginOptions} TailwindConfig */
/** @typedef {import("@ianvs/prettier-plugin-sort-imports").PluginConfig} SortImportsConfig */

/**
 * Single quotes, width 100, es5 trailing commas, LF, sorted imports and sorted Tailwind classes.
 *
 * @type { PrettierConfig | SortImportsConfig | TailwindConfig }
 */
const config = {
  singleQuote: true,
  printWidth: 100,
  trailingComma: 'es5',
  endOfLine: 'lf',
  plugins: ['@ianvs/prettier-plugin-sort-imports', 'prettier-plugin-tailwindcss'],
  // The site's own theme, so its colours and shadows are sorted like built-in utilities.
  // An absolute path, because every workspace loads this config from its own folder.
  tailwindStylesheet: fileURLToPath(
    new URL('../../apps/next-adaptive/src/app/styles.css', import.meta.url)
  ),
  tailwindFunctions: ['cn', 'cva', 'cx'],
  // No <TYPES> groups: type imports stay inline (`import { type Foo, bar }`), as ESLint requires
  importOrder: [
    '^(react/(.*)$)|^(react$)',
    '^(next/(.*)$)|^(next$)',
    '<THIRD_PARTY_MODULES>',
    '',
    '^@repo/(.*)$',
    '',
    '^~/',
    '^[../]',
    '^[./]',
  ],
  importOrderParserPlugins: ['typescript', 'jsx', 'decorators-legacy'],
  importOrderTypeScriptVersion: '5.0.0',
};

export default config;
