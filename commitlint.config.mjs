/** Conventional commits (feat:, fix:, chore: ...), with the extra types this repo has always used. */
const config = {
  extends: ['@commitlint/config-conventional'],
  rules: {
    'type-enum': [
      2,
      'always',
      ['build', 'chore', 'ci', 'docs', 'feat', 'fix', 'perf', 'refactor', 'temp', 'test', 'vercel'],
    ],
    'body-max-line-length': [0, 'always', Infinity],
  },
};

export default config;
