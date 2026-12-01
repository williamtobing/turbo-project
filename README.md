# [Turborepo](https://turborepo.dev) project for [williamtobing.com](https://www.williamtobing.com)

The source of my personal website. One Next.js app (`apps/next-adaptive`) in a pnpm + Turborepo
workspace, with shared lint, format, TypeScript and Tailwind config in `tooling/*`.

## Requirements

- Node.js 26 (`nvm use` reads `.nvmrc`)
- pnpm (`npm install -g pnpm`; any recent version switches itself to the one pinned in
  `packageManager`)

pnpm is pinned to version 10 on purpose: it is the newest major that every Vercel build image
carries, and its lockfile is the format Vercel reads to pick the package manager.

## Commands

```bash
pnpm install
```

```bash
pnpm dev
```

| Command                             | What it does                                          |
| ----------------------------------- | ----------------------------------------------------- |
| `pnpm dev`                          | Development server on http://localhost:3000           |
| `pnpm build`                        | Production build                                      |
| `pnpm lint` / `pnpm lint:fix`       | ESLint with type-checked rules; warnings fail         |
| `pnpm format` / `pnpm format:fix`   | Prettier in each workspace (check / write)            |
| `pnpm typecheck`                    | Type check of the app and of the shared ESLint config |
| `pnpm test`                         | Unit and component tests (Vitest)                     |
| `pnpm --filter next-adaptive icons` | Regenerate the icon paths after editing the icon list |
| `pnpm --filter next-adaptive <cmd>` | Run a script in one workspace only                    |
| `pnpm build --force`                | Build without the Turborepo cache                     |

See the [Turborepo CLI reference](https://turborepo.dev/docs/reference) for more.

## Layout

```text
apps/next-adaptive        the website (Next.js App Router, React 19, Tailwind CSS 4)
  src/app                 routes; a route's own components live in its `_components`
  src/components          shared components: ui, icons, illustrations, layout
  src/content             what the site says about me, as typed data validated by Zod
  src/config              facts about the site itself (URL, links, metadata)
  src/assets              static files that components import (brand logos)
  src/lib                 small pure helpers, each with a test next to it
  scripts                 the icon generator
tooling/eslint            @repo/eslint-config
tooling/prettier          @repo/prettier-config
tooling/tailwind          @repo/tailwind-config (PostCSS)
tooling/typescript        @repo/tsconfig
```

Versions live once, in the `catalog:` of `pnpm-workspace.yaml`. Workspaces refer to them with
`"catalog:"` and never pin a version themselves.

## Updating the content

Edit the files in `apps/next-adaptive/src/content`. Each one parses its data with a Zod schema when
it is imported, so a mistyped month, a missing field or a timeline out of order fails `pnpm build`
instead of reaching the site.

- `experience.ts`: the timeline, newest first, on the home page and on `/timeline`. Months are
  written `YYYY-MM`; `end: null` means "Present" and belongs to the first entry only.
- `projects.ts`: the recent projects, on the home page and on `/projects`.
- `tech-stack.ts`, `tools.ts`, `brands.ts`: the other home page sections.
- `profile.ts`: the greeting, the roles, the About text and the footer note.
- `navigation.ts`: the pages of the site and the links to my profiles. The phone menu, the page
  list inside the window pages and the sitemap all read the list of pages, so a new page shows up
  in all three by being added there (it still needs its `src/app/<route>/page.tsx`).
- `site-history.ts`: the earlier versions of this site and the paragraph about them.
- `greetings.ts`: the hellos on the phone's screen, in spoken languages and in code.

Short interface labels (section headings, "Hi there,", button names) stay in the components.

## Code style

- Arrow-function components and pure functions; no classes.
- Strict TypeScript: no `any`, no non-null `!`. Types come from Zod schemas (`z.infer`).
- Type imports inline: `import { type Foo, bar } from '...'`.
- Named exports; default exports only where Next.js needs them (page, layout).
- Server Components by default. `'use client'` only on the leaves that need the browser
  (menu drawer, carousel, window cards, the phone's greeting). Those join classes with `cx`; `cn`, which also resolves
  conflicting classes, stays on the server because its tables are heavy.
- Interactive elements get a `data-testid`: `<prefix><Name>_<Page>`, such as `btnMenu_Home`
  (`btn` button or folder toggle, `lnk` link, `chk` checkbox). A test checks every page for it.
- Commits follow [Conventional Commits](https://www.conventionalcommits.org); a hook checks them.

## Keeping the documents current

Every change updates the documents in the same piece of work, and every feature gets its own commit.

- `README.md` (this file): commands, layout, the content files, the code style.
- `docs/HANDOFF.md`: what was asked for, what was done, what is still open, what could come next.
- `docs/SITE-REWRITE-2026-12.md`: add a dated entry to section 10 with the before and after, and
  say which earlier statements it replaces. Refresh the pictures in `docs/images` if the page
  looks different.

## Credits

- Interface icons: [Remix Icon](https://remixicon.com) v3.5.0, Apache License 2.0.
- Technology and tool marks: [Simple Icons](https://simpleicons.org), CC0 1.0. The brands they
  show belong to their owners.
- Company and product logos are trademarks of their owners, shown to say where I have worked.
