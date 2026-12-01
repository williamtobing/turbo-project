# Handoff: continuing this work with any AI agent

Written 2 December 2026. Read this first if you are an AI agent (or a person) picking up the work
on this repository. It says what the owner asked for, what was done, what was decided and why, what
is still open, and what could come next. The full before/after record of the rewrite is in
[SITE-REWRITE-2026-12.md](SITE-REWRITE-2026-12.md); the day-to-day rules for working in the repo
are in [../AGENTS.md](../AGENTS.md) and [../README.md](../README.md).

## 1. Where things stand

| What           | State                                                                                                                                                                                        |
| -------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Repository     | `williamtobing/turbo-project` on GitHub (public). It builds https://www.williamtobing.com                                                                                                    |
| Local clone    | `~/Code/_dash/turbo-project` (`~/Code/_dash` is only a folder that holds repos)                                                                                                              |
| Branch         | `hot-main/FE-030`, cut from `main` at `9e5375e`                                                                                                                                              |
| Pushed?        | Yes, on 2 December 2026, with a [pull request](https://github.com/williamtobing/turbo-project/pull/30) into `main`. **Not merged**, so nothing is on the live site                           |
| Live site      | Still the old version (what `main` builds)                                                                                                                                                   |
| Checks         | `prettier --check`, `pnpm lint`, `pnpm typecheck`, `pnpm test`, `pnpm build` all pass                                                                                                        |
| Verified where | Locally, in Chromium only. On GitHub the first CI run passed, and the first Vercel preview build passed and serves every page prerendered. Nothing was looked at in a browser on the preview |

The owner checked the result locally and then asked for the push and the pull request. **Do not
merge or deploy until he asks**, and push further commits only when he asks. Section 6 has the
steps that are left.

## 2. What the owner asked for, in order

1. **"I want to maybe finish and refactor this: williamtobing.com."** He supplied an export of
   notes about himself as background, mainly for the software-engineering parts.
2. **Start, with these conditions:**
   - The repo must live in its own subfolder (`_dash/turbo-project`), not directly in `_dash`.
   - "Just find the most fit in upgrade or anything that can work, and then update the content."
   - Do it on a new branch that he will merge to `main` later.
   - Use his LinkedIn profile as the reference for his career.
   - Find out how he codes and what he has done recently from the other projects on his machine
     (repositories, pull requests and the ticket details in them).
3. **Not push yet. Instead:**
   - A comprehensive document of the major changes, with every detail and the before/after.
   - Fix the "6 Issues" that the Next.js dev overlay showed.
   - Do not say "professionally since 2021"; say "6+ years of professional experience".
   - Make the window-style cards more interactive: hover on the title-bar buttons, a pop-up
     dialog window when maximise is pressed, dragging the window, "a good fit, enough variation".
4. **This document**: a guide so the work can continue with any other AI agent.
5. **Revamp the phone's screen.** Greet the visitor the way a new phone's first screen does: an
   endless rotation of "hello" in many languages, and, for variety, hello in TypeScript,
   JavaScript, CSS and HTML, the languages he works in. On a commit of its own.
6. **Keep every document up to date with each new change.** This is a standing rule, not a
   one-off: see section 8.
7. **More entries in the window's side list.** Next to Home and About, add Recent projects and
   Timeline; show their content in the right-hand pane the way About does, with the same content
   as on the home page.
8. **Not as windows inside a window.** The first version reused the home page's window cards in the
   pane. He rejected that: the content should be the same, but shown in a way that makes sense
   inside a folder window.
9. **A more refreshing view, with the same colours.** Keep the current palette and vary it by
   mixing the colours he already uses; put a selector in the bottom bar so a look can be chosen.
   On a commit of its own.

He prefers recommendations backed by official documentation and evidence over opinion.

## 3. What was done

Each item is described in detail, with before/after, in `SITE-REWRITE-2026-12.md`.

**Investigation (no code changes)**

- Found the real source of the live site. `turbo-project` builds it; the repo `next-web` that
  claims the domain is an abandoned predecessor.
- Audited `main`: 84 verified findings. The root cause of most: every page was a Client Component
  that picked a "browser" or "mobile" copy of itself from the user agent, so the server sent only
  a spinner.
- Read his LinkedIn profile and his recent work, and had every statement about that work
  fact-checked before it went on the site.

**The rewrite (commit `refactor: rebuild the site on Next 16 as one server-rendered tree`)**

- One responsive, server-rendered tree per route. `/` and `/about` are static and their HTML holds
  the whole page. The browser/mobile copies, the loader and the debug route are gone.
- Toolchain: Next 14.2.4 → 16.4.6, React 18 → 19, Tailwind 3 → 4, TypeScript 5.1 → 6.0, ESLint 8 →
  9 (flat config, type-checked), Turborepo 1 → 2, pnpm 8 → 10, Node pinned to 26, Husky 8 → 9.
  Shared config lives in `tooling/*`. Versions are pinned once in the `catalog:` of
  `pnpm-workspace.yaml`.
- Content brought up to December 2026 and moved into `apps/next-adaptive/src/content` as data
  validated by Zod.
- Accessibility, metadata and performance work: real links and buttons, keyboard and focus
  handling, pause control on the marquee, reduced-motion support, per-page canonical URLs, a
  generated share image, sitemap, robots, structured data, a 404 page.
- Tests with Vitest (135 at the time of writing), a CI workflow, a README.
- An independent review of the rewrite produced 67 verified findings, none blocking. All were
  fixed except the ones that are the owner's decision (section 5) and a few optional refactors.

**After his feedback (three later commits)**

- `fix:` a filter that dropped the 3D runtime's reports about layers it could not draw (the 117
  `console.error` calls behind the "6 Issues"). It was removed again together with the 3D scene.
- `feat:` the About text says "6+ years of professional experience".
- `feat:` working window buttons. Cards minimise, pop out into a draggable native `<dialog>`, and
  close into a "Reopen" placeholder. The About window folds, fills the screen, and its close
  button leads home. See `src/components/ui/window-card.tsx`, `page-window.tsx` and
  `window-controls.tsx`.

**The phone's screen (one commit, `feat: greet visitors on the phone with a rotating hello`)**

- The phone on the desktop layout says hello in rotation: 18 spoken languages set large, and
  TypeScript, JavaScript, CSS and HTML as a few lines in a small editor window. It has a pause
  button and starts paused with "reduce motion". See `src/content/greetings.ts` and
  `src/app/_components/hello-screen.tsx`.
- It replaces the 3D scene. Gone with it: the two Spline packages (about 2 MB of JavaScript from a
  CDN), the error boundary around the scene, and the console filter. The site now loads nothing
  from other hosts.

**Pages inside the window (three commits)**

- `/projects` and `/timeline` are pages of their own, drawn in the same explorer window as About.
  The window's list of pages has four entries and is also shown on small screens, across the top.
- First commit (`feat: give recent projects and the timeline their own pages in the window`): the
  routes, the shared layout `src/components/layout/explorer-window.tsx`, and the list of pages in
  `navItems` (`src/content/navigation.ts`), which also feeds the phone menu and the sitemap.
- Second commit (`feat: show projects and the timeline as folder contents, not windows`), after
  his feedback: projects are folders that open (`src/app/projects/_components/project-folders.tsx`),
  the timeline is a details list, a table (`src/app/timeline/_components/timeline-list.tsx`), and
  the window has a status bar. Same content files as the home page; different presentation.
- Third commit (`fix: small defects found in review of the window pages`): the timeline's period
  no longer runs off very narrow screens, a project's period is readable by screen readers, and
  a maximised window really has no border.
- Lesson worth keeping: "the same content" means the same information, not the same components.
  Inside a window, show things the way a folder would: lists, folders, files, a status bar.

**Colour themes (one commit, `feat: let visitors pick a colour theme made from the palette`)**

- Five themes: Classic (the look so far, and the default), Lavender, Sky, Sand and Sunny. None adds
  a colour. Each decides which palette colour plays three roles: `surface` (the page), `chrome`
  (window title bars and their buttons, the role chips, the menu drawer) and `paper` (the inside of
  a window). `sky-blue`, a colour of his 2023 palette that the rewrite had dropped as unused, is
  back for the Sky theme.
- The selector is a row of five small windows in the footer's bottom bar, each drawn in its own
  theme: at the right from 768px up, centred under the credit line on narrower screens. They are radio buttons, so the arrow keys work. The choice is kept in
  `localStorage` and applied before the page is painted.
- Where to look: the theme rules in `src/app/styles.css`, the list in `src/config/themes.ts`,
  `src/lib/theme-store.ts`, `src/components/layout/theme-picker.tsx`, and `src/app/layout.tsx`
  for the start-up script. The README has a section "Colour themes" on adding one.
- The agent composed and named the four new themes. The owner looked at all five on 2 December
  2026 and said they look good, so they stay as they are, with Classic as the default. The README
  section "Colour themes" says where a combination, a name or the default is changed.
- Not themed on purpose: the footer, the brand tiles, the phone's body and screen, the share
  image, and all text colours. (One thing on the phone's screen does follow the
  theme: the title bar of the small code window takes the chrome colour. Its body stays white.)
- The selector is hidden where it could not work: with JavaScript off, and with forced colours.
- An independent review of the change, before it was committed, found one real defect and it was
  fixed in the same commit: renaming a hover class had flipped which of two hover fills on a
  window's close box won, so the box turned pale with a white icon. See the gotcha in section 8.

**Documents**

- `docs/SITE-REWRITE-2026-12.md`: the before/after record, written in seven sections and
  fact-checked against the code, with screenshots in `docs/images/site-rewrite/`.
- `docs/HANDOFF.md` (this file) and `AGENTS.md`.

## 4. Decisions already made, and why

Change these only with a reason; each was checked.

| Decision                                                    | Why                                                                                                                                                                                          |
| ----------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| One responsive tree, no user-agent split                    | The split forced client-only rendering, duplicated every page, and broke tablets and unknown devices                                                                                         |
| Versions mirror his own current project template            | That template is his written standard (Next 16, React 19, Tailwind 4, TypeScript 6, ESLint 9, Turborepo 2, Vitest)                                                                           |
| pnpm **10**, not 12 as in his template                      | Vercel's build image always has pnpm 6–10; 11 and 12 only where present. pnpm 12 writes a lockfile that older pnpm cannot read                                                               |
| TypeScript 6, not 7                                         | typescript-eslint 8 does not support TypeScript 7 yet                                                                                                                                        |
| Node from `engines` (`26.x`) in the app's `package.json`    | Vercel reads `engines` from the project's Root Directory, and has retired Node 18 and 20                                                                                                     |
| Keep the workspace and the folder name `apps/next-adaptive` | The Vercel project's Root Directory points at that folder. Renaming it breaks the deploy                                                                                                     |
| `cn` on the server, `cx` in Client Components               | `cn` (class merging with conflict resolution) carries about 25 kB gzip of tables; nothing on the client needs it                                                                             |
| Content reaches Client Components as props                  | Importing `~/content/*` in a Client Component pulls Zod into the browser bundle                                                                                                              |
| Icons generated from Remix Icon 3.5.0                       | Same glyphs the old site pasted by hand, Apache 2.0 licence, reproducible with `pnpm --filter next-adaptive icons`                                                                           |
| Brand logos as static SVG files                             | The marquee shows each twice and the page payload repeats markup; inlining them made the HTML 374 kB                                                                                         |
| The phone shows rotating greetings instead of the 3D scene  | The owner asked for it. It also removed about 2 MB of third-party JavaScript, the site's only requests to other hosts, and the console noise                                                 |
| Employer work described at CV level only                    | The site and the repo are public; the employer's repositories are private                                                                                                                    |
| A theme re-casts the palette; it never adds a colour        | The owner asked to keep his palette and vary it. Three roles are enough to change the page, the window bars and the window bodies                                                            |
| Every theme keeps a light page                              | Text in `bunker`, `daisy-bush` and `bright-gray` sits on the page and in windows. A test computes the contrast and fails below WCAG AA                                                       |
| The theme is set by a small inline script, not by React     | It must run before the first paint, or a returning visitor sees the default theme flash. React then leaves the attribute alone; if a failed hydration ever resets it, the store puts it back |
| A hand-written store, not a theme library                   | It is about 100 lines on React's own `useSyncExternalStore`, adds no dependency, and keeps the routes static                                                                                 |

## 5. Still the owner's decision

Ask him before changing or publishing any of these.

1. **Product names.** The site names "AMODA for Builders" and "Nomadden" and says Nomadden belongs
   to AMODA. Whether that may be public is his call. The text is in `src/content/projects.ts`,
   `profile.ts` and `brands.ts`. A neutral fallback is "a hospitality booking platform".
2. **Hero title.** The hero says "a Software Engineer" (his original wording). LinkedIn says
   Frontend Engineer. `profile.ts` has `headline` (hero) and `jobTitle` (search engines) apart.
3. **The site's own story.** The About page still says "the second version of version 4" and
   "developed myself", and lists the latest version as V4.1. See `src/content/site-history.ts`.
4. **Lists that were inferred from his repositories, not given by him:** the four roles (Mobile
   Developer and Design Systems replaced UI Designer and Web Designer), the tech stack, and the
   tools (VS Code was removed because it is not installed on his machine).
5. **"College, Aug 2017 – Aug 2020"** was carried over from the old site; LinkedIn did not confirm it.
6. **The list of greetings** in `src/content/greetings.ts` was chosen by the agent. It includes
   "Horas" (Batak) as a guess at a personal touch; remove or reorder anything that does not fit.
7. **Projects and the timeline now appear twice.** The home page still shows both sections as
   window cards, and `/projects` and `/timeline` show the same content as folders and a table.
   Whether the home sections stay, get shorter, or link to the new pages is his call. So is
   whether the folders on `/projects` start open (as now) or closed.

## 6. How to ship it (only when he asks)

1. Settle section 5, at least item 1.
2. `git push -u origin hot-main/FE-030`, then open a pull request into `main`. Done on 2 December
   2026: https://github.com/williamtobing/turbo-project/pull/30. Step 1 was not settled first, so it still stands before a merge.
3. Watch the CI run (format, lint, typecheck, test, build). Its first run, on the pull request,
   passed in 52 seconds.
4. The Vercel preview build passed on the first try (2 December 2026); its log was not read. If
   a later one fails, read the Vercel preview build log. Expect it to detect `pnpm-lock.yaml` version 9 and pnpm 10.
   If the install fails, check the project settings: Root Directory `apps/next-adaptive`, and
   **"Include files outside the root directory in the Build Step" must be on**, because the
   lockfile and `tooling/*` now sit above the app folder. Remove any install or build command
   override that is not pnpm or turbo based.
5. On the preview deployment: view the page source (it should contain the text), check the
   response is cached, and paste the URL into a link-preview checker for the share image. The first
   two were checked on 2 December 2026 and hold; the link-preview checker and a look at the
   preview in a browser are still to do. The address is in Vercel's comment on the pull request.
6. Merge. To roll back, revert the merge commit or promote the previous deployment in Vercel.

## 7. What could come next

Roughly by value. None of these was asked for unless marked.

**Finish what is open**

- The review of the window feature left two things open on purpose (section 8 of
  `SITE-REWRITE-2026-12.md`): each card adds three buttons to the tab order (39 on the home page),
  and moving the pop-up is pointer-only.
- A dark theme, or one with a strongly coloured page. Not possible with the three roles alone:
  text and borders are `bunker` everywhere, so it needs roles for the text, the accent and the
  hard shadows first. The contrast test in `themes.test.ts` will say when a theme is unreadable.
- The theme selector lives in the footer, and the 404 page has no footer. The 404 page follows the
  chosen theme but cannot change it, and because the store listens for other tabs only while a
  selector is mounted, a 404 page open in another tab keeps its theme until it is loaded again.
- Follow the system's light or dark setting for a first-time visitor, once a dark theme exists.
- For a returning visitor with another theme, the selector's ring sits on Classic until the
  scripts have run (the page itself is right from the first paint). Drawing the ring from the
  attribute on `<html>` instead of from the radio button's state would fix it.
- The phone's greeting is only on the desktop layout, as the phone itself is. Showing it on small
  screens too would need a design for it.
- Replace the plain-text AMODA and Nomadden tiles with real logos, if he may use them. Put the SVG
  in `src/assets/brands/`, add it to `index.ts`, and use it in `src/app/_components/brand-strip.tsx`.

**Content and pages**

- More pages: a page per project (the list page `/projects` exists now), Blog, Contact. A new page
  needs a route under `src/app` and an entry in `navItems`.
- Bold and italic in the share image: add Plus Jakarta Sans font files and pass them to
  `ImageResponse` in `src/app/opengraph-image.tsx`.
- A `LICENSE` file. The footer says the source is available on GitHub, but the repo has no licence.

**Quality**

- Browser tests with Playwright (his template uses it): the menu, the carousel, the windows, the
  page list and folders of the window pages, the 404 page. Visual regression screenshots at 390, 768, 1024 and 1440 px.
- Test in Safari and Firefox and with a screen reader. Nothing but Chromium was used so far.
- Dependabot or Renovate, so versions do not freeze again as they did from 2023 to 2026.
- Make the maximised window's classes exclusive. `page-window.tsx` adds `rounded-none`,
  `shadow-none` and `border-0!` on top of the box's own classes and so depends on the order of the
  stylesheet, the kind of conflict that broke the close box's hover during the theme work.
- Security headers. The site loads nothing from other hosts, but a Content-Security-Policy has to
  allow the inline scripts: Next.js's own, and the one that applies the theme (`themeInitScript` in
  `src/config/themes.ts`). A hash for that one works with static pages; a nonce would not.

**Upgrades to revisit later**

- pnpm 12 once Vercel carries it in every build image.
- TypeScript 7 once typescript-eslint supports it; ESLint 10.

## 8. Rules and gotchas for whoever continues

**Environment**

- Use Node 26. On his machine the shell default is Node 24:
  `export PATH="$HOME/.nvm/versions/node/v26.13.0/bin:$PATH"` (or `nvm use`).
- pnpm switches itself to the version in `packageManager`. With `CI=true`, `pnpm install` is a
  frozen install; after changing dependencies run `pnpm install --no-frozen-lockfile`.
- Stop the dev server before reinstalling `node_modules`.
- `python3` does not work on his machine (Xcode licence not accepted); use `node`.

**Code** (the README has the full list; the linter enforces most of it, with zero warnings allowed)

- Arrow functions, no classes, no `any`, no non-null `!`, inline type imports, named exports.
- Server Components by default. A Client Component must not import `~/content/*` or `cn`.
- Every link, button, input and folder toggle (`<summary>`) needs
  `data-testid="<prefix><Name>_<Page>"` (`btn`, `lnk`, `chk`, `rbtn` for a radio button; `dlg` for
  dialogs; a `<summary>` takes `btn`). `src/app/test-ids.test.tsx` fails if one is missing or duplicated.
- Content goes in `src/content`. The Zod schemas fail the build on a bad month, a missing field or
  a timeline out of order.
- A new icon: add its Remix Icon name to `scripts/generate-icons.ts`, then run
  `pnpm --filter next-adaptive icons`. Do not edit `src/components/icons/paths.ts` by hand.
- Tailwind 4: the theme is in `src/app/styles.css`; colour names are kebab-case
  (`bg-daisy-bush`). Prettier sorts classes, so run `pnpm format:fix`.
- The page background, window title bars and window bodies take `bg-surface`, `bg-chrome` and
  `bg-paper`, not a palette colour, so they follow the visitor's theme. Check a new component in
  all five themes: a background that equals the one behind it in some theme hides a hover state.
- `cx` keeps both of two conflicting classes (`hover:bg-paper hover:bg-daisy-bush`), and the
  order of the rules in the generated stylesheet picks the winner. Renaming a class
  can therefore change what a visitor sees. Give an element one class per property and state;
  `window-controls.test.tsx` shows how to test for it.
- jsdom has no modal dialogs, pointer capture, layout, `matchMedia` or observers; the tests stub
  them. Look at `window-card.test.tsx` and `test-ids.test.tsx` before writing similar tests.
- A test that reads a source file takes the path from `import.meta.dirname` (see
  `themes.test.ts`), not from `new URL('…', import.meta.url)`: Vite rewrites that pattern into an
  asset address. An error thrown by an inline `<script>` that a test adds does not reach the test;
  listen for the window's `error` event.

**Git**

- Conventional Commits; a hook checks the message and runs ESLint and Prettier on staged files.
  Allowed types: `build`, `chore`, `ci`, `docs`, `feat`, `fix`, `perf`, `refactor`, `temp`, `test`,
  `vercel`.
- Branch from `main`; the repo's history uses names like `hot-main/FE-030`.
- Never push, open a pull request, merge or deploy without his say-so.

**Documents**

- Update the documents with every change, in the same piece of work: `README.md`, this file
  (sections 1 to 3 and 7), and a dated entry in section 10 of `SITE-REWRITE-2026-12.md` with the
  before and after. Refresh the pictures if the page looks different.
- Give each feature its own commit, apart from earlier work.

**Privacy**

- This repository and the website are public. Do not write internal codenames, client names,
  ticket details or anything else from his employer's private repositories into code, content,
  commit messages or documents here.
- Those repositories sit beside this one under `~/Code`. They may be read as a reference for how
  he works; never copy code out of them and never change them.

## 9. Asking the next agent to continue

A prompt that works:

> Read `docs/HANDOFF.md`, `AGENTS.md` and `README.md` in `~/Code/_dash/turbo-project`, then
> `git log --oneline main..HEAD` and `git status`. We are on branch `hot-main/FE-030`, which is pushed
> and has an open pull request into `main`. Do not push or merge unless I say so. Next I want: _(your request)_.
