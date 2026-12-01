# Agents

The source of [williamtobing.com](https://www.williamtobing.com): one Next.js app
(`apps/next-adaptive`) in a pnpm + Turborepo workspace, with shared config in `tooling/*`.

Read these before changing anything:

- [README.md](README.md): commands, layout, how to update the content, the colour themes, and the
  code style. Every change follows that code style, whatever the agent.
- [docs/HANDOFF.md](docs/HANDOFF.md): what the owner asked for, what was done and why, what is
  still his decision, and what could come next.
- [docs/SITE-REWRITE-2026-12.md](docs/SITE-REWRITE-2026-12.md): the before/after record of the
  December 2026 rewrite.

## Commands

Use Node 26 (`nvm use`). pnpm switches itself to the version pinned in `packageManager`.

- `pnpm install`
- `pnpm dev`: http://localhost:3000
- `pnpm lint` / `pnpm lint:fix`: ESLint with type-checked rules; warnings fail
- `pnpm format` / `pnpm format:fix`; `pnpm exec prettier --check .` covers the root files too
- `pnpm typecheck`
- `pnpm test`
- `pnpm build`: every route must come out static (`○`)
- `pnpm --filter next-adaptive icons`: regenerate the icon paths

All six checks must pass before a commit. Do not disable a lint rule to get around it.

## Rules that are easy to break

1. Server Components by default. A Client Component must not import `~/content/*` (it pulls Zod
   into the browser) or `cn` from `~/lib/utils` (use `cx` from `class-variance-authority`).
2. Every link, button, input and folder toggle (`<summary>`) gets
   `data-testid="<prefix><Name>_<Page>"`: `btn` (also for a `<summary>`), `lnk`, `chk`, `rbtn` (radio
   button), and `dlg` for dialogs. A test checks every page.
3. What the site says about the owner lives in `apps/next-adaptive/src/content`, validated by Zod.
4. Do not rename `apps/next-adaptive`: the Vercel project builds from that folder.
5. Versions live once, in the `catalog:` of `pnpm-workspace.yaml`.
6. Do not edit `src/components/icons/paths.ts` by hand; it is generated.
7. This repository and the site are public. Nothing from the owner's employer beyond what the site
   already says: no internal codenames, client names or ticket details.
8. Conventional Commits. Never push, open a pull request, merge or deploy unless the owner asks.
9. Update the documents with every change, in the same piece of work: `README.md`,
   `docs/HANDOFF.md`, and a dated entry in section 10 of `docs/SITE-REWRITE-2026-12.md`. Give each
   feature its own commit.
10. Colours come from the palette in `src/app/styles.css`; do not add one without the owner asking.
    The page background, window title bars and window bodies use the role classes `bg-surface`,
    `bg-chrome` and `bg-paper`, never a palette colour directly, or they stop following the theme
    the visitor picked. A theme only re-casts palette colours into those roles (README, "Colour
    themes").
11. `cx` does not resolve conflicting classes. Never give one element two classes for the same
    property under the same variant (two `hover:bg-*`): the stylesheet's order decides which
    wins, and renaming a class can change it. Pick one with a condition. One older exception is
    left, the maximised window in `page-window.tsx` (`rounded-none`, `shadow-none` and `border-0!`
    over the box's own classes). Do not copy it.
