/** Plugins that ship no types of their own. */
declare module 'eslint-plugin-import' {
  import { type ESLint } from 'eslint';

  const plugin: ESLint.Plugin;
  export default plugin;
}

declare module 'eslint-plugin-jsx-a11y' {
  import { type ESLint, type Linter } from 'eslint';

  const plugin: ESLint.Plugin & {
    flatConfigs: { recommended: Linter.Config; strict: Linter.Config };
  };
  export default plugin;
}

declare module '@next/eslint-plugin-next' {
  import { type ESLint, type Linter } from 'eslint';

  const plugin: ESLint.Plugin & {
    configs: {
      recommended: { rules: Linter.RulesRecord };
      'core-web-vitals': { rules: Linter.RulesRecord };
    };
  };
  export default plugin;
}
