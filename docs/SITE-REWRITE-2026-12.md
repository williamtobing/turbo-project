# The December 2026 rewrite of williamtobing.com: before and after

This document records everything that changed between `main` (commit `9e5375e`, which is what the
live site runs) and the branch `hot-main/FE-030`. It is a reference: read the summary and the
pictures, then go to the section you need.

- **Before** means `main`. Read any old file with `git show main:<path>`.
- **After** means the branch. Sizes are measured on a local production build, not on Vercel or on a real device. The
  branch was pushed and a pull request opened on 2 December 2026; it is not merged.
- For what was asked, what is still open and how to continue the work, see [HANDOFF.md](HANDOFF.md).
- Changes made after this record was first written are in
  [section 10](#10-changes-since-this-record-was-first-written). Where it differs from sections 1 to
  9, section 10 is right. The summary and the pictures below are kept current.

## Summary

|                                    | Before                                                                     | After                                                                                                                                                                  |
| ---------------------------------- | -------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| What the server sends for `/`      | A spinner. 28,032 bytes; with JavaScript off: 0 headings, 0 links, 0 words | The whole page. 251 kB (52 kB gzip); with JavaScript off: 19 headings, 22 links, about 1,090 words                                                                     |
| How pages are rendered             | On every request (`no-store`), then again in the browser                   | Once, at build time; every route is static and cacheable                                                                                                               |
| Layout for phone and desktop       | Two copies of every page, picked from the user agent in the browser        | One responsive tree per page, CSS breakpoints                                                                                                                          |
| First-load JavaScript              | 179 kB for `/`, 154 kB for `/about` (Next 14's own figure)                 | 161 kB for `/`, 142 kB for `/about`, `/projects` and `/timeline` (gzip sum of the scripts the HTML references; counted differently, so not a like-for-like comparison) |
| Pages                              | `/`, `/about`, and a debug route                                           | `/`, `/about`, `/projects`, `/timeline`, and a 404 page                                                                                                                |
| Framework                          | Next.js 14.2.4 (an unsupported release line), React 18                     | Next.js 16.4.6, React 19                                                                                                                                               |
| Styling                            | Tailwind CSS 3, JavaScript config                                          | Tailwind CSS 4, theme in CSS                                                                                                                                           |
| Language and lint                  | TypeScript 5.1; ESLint 8 with `.eslintrc`                                  | TypeScript 6.0; ESLint 9 flat config with type-checked rules, zero warnings allowed                                                                                    |
| Workspace                          | pnpm 8, Turborepo 1, no Node pin, two lockfiles                            | pnpm 10, Turborepo 2, Node 26, one lockfile, one version catalog, shared config in `tooling/*`                                                                         |
| Tests and CI                       | None                                                                       | 135 unit and component tests; a workflow that checks format, lint, types, tests and build                                                                              |
| Commit hooks                       | Present but not executable, so they never ran                              | Run ESLint and Prettier on staged files and check the commit message                                                                                                   |
| Content                            | Frozen in August 2023 ("Juragan Material, Feb 2023 - Present")             | December 2026, from LinkedIn and recent work; kept as data validated at build time                                                                                     |
| Navigation                         | Double-click handlers on `div`s and `window.open`                          | Links and buttons; keyboard and screen-reader support                                                                                                                  |
| Window title-bar buttons           | Decoration                                                                 | Work: minimise, pop out into a draggable window, close and reopen                                                                                                      |
| Search and sharing                 | One static metadata object; 120x120 share image                            | Per-page titles and canonical URLs, 1200x630 share image, sitemap, robots, structured data, 404 page                                                                   |
| Console in development             | "6 Issues" (117 errors from the 3D scene)                                  | None                                                                                                                                                                   |
| On the phone's screen              | A 3D scene, with about 2 MB of JavaScript fetched from another host        | "Hello" in 18 spoken and 4 programming languages, in rotation, with a pause button                                                                                     |
| Colour themes                      | One look                                                                   | Five, each made by re-casting the same palette; picked in the footer and remembered by the browser                                                                     |
| Requests to other hosts on a visit | Cloudinary (logo images) and Spline (the 3D scene)                         | None                                                                                                                                                                   |

The whole diff, without the lockfile and this folder: 193 files changed, 5953 insertions(+), 6538 deletions(-).

### Commits on the branch

Oldest first. Later documentation commits come after these.

| Commit    | Subject                                                                     |
| --------- | --------------------------------------------------------------------------- |
| `658c35d` | refactor: rebuild the site on Next 16 as one server-rendered tree           |
| `27f0903` | ci: check format, lint, types, tests and build on every pull request        |
| `8473b27` | docs: rewrite the README for the new setup                                  |
| `3a700b1` | fix: stop the 3D scene's unsupported-layer reports from filling the console |
| `25da969` | feat: say "6+ years of professional experience" in the About text           |
| `9feff30` | feat: make the window title-bar buttons work                                |
| `0f7e997` | docs: add a handoff guide for continuing the work with any agent            |
| `02ed141` | fix: tighten the pop-up window after review                                 |
| `52570ba` | docs: add the before/after record of the rewrite                            |
| `397fa3b` | docs: bring the test counts in the change record up to date                 |
| `f2e42b1` | feat: greet visitors on the phone with a rotating hello                     |
| `db7ce1f` | docs: record the phone's hello screen and the rule to keep docs current     |
| `503354d` | feat: give recent projects and the timeline their own pages in the window   |
| `a7d5030` | feat: show projects and the timeline as folder contents, not windows        |
| `364c42b` | fix: small defects found in review of the window pages                      |
| `e23d608` | docs: record the two window pages and their folder-style design             |
| `a4d2ff7` | feat: let visitors pick a colour theme made from the palette                |
| `3410bd4` | docs: record the colour themes and how to add one                           |
| `1ccbce3` | docs: note that the owner approved the five themes                          |

### Pictures

|                          | Before (live site)                                     | After (new build)                                     |
| ------------------------ | ------------------------------------------------------ | ----------------------------------------------------- |
| Home, desktop            | ![](images/site-rewrite/before-home-desktop.jpg)       | ![](images/site-rewrite/after-home-desktop.jpg)       |
| Home, phone              | ![](images/site-rewrite/before-home-mobile.jpg)        | ![](images/site-rewrite/after-home-mobile.jpg)        |
| About, desktop           | ![](images/site-rewrite/before-about-desktop.jpg)      | ![](images/site-rewrite/after-about-desktop.jpg)      |
| About, phone             | ![](images/site-rewrite/before-about-mobile.jpg)       | ![](images/site-rewrite/after-about-mobile.jpg)       |
| Home with JavaScript off | ![](images/site-rewrite/before-without-javascript.jpg) | ![](images/site-rewrite/after-without-javascript.jpg) |
| Share image              | ![](images/site-rewrite/before-share-image.png)        | ![](images/site-rewrite/after-share-image.png)        |

The two pages added to the window, on a desktop and on a phone:

| Recent projects                                     | Timeline                                            |
| --------------------------------------------------- | --------------------------------------------------- |
| ![](images/site-rewrite/after-projects-desktop.jpg) | ![](images/site-rewrite/after-timeline-desktop.jpg) |
| ![](images/site-rewrite/after-projects-mobile.jpg)  | ![](images/site-rewrite/after-timeline-mobile.jpg)  |

The four themes beside Classic, and the selector in the footer that picks one:

| Lavender                                                  | Sky                                                  |
| --------------------------------------------------------- | ---------------------------------------------------- |
| ![](images/site-rewrite/after-theme-lavender-desktop.jpg) | ![](images/site-rewrite/after-theme-sky-desktop.jpg) |

| Sand                                                  | Sunny                                                  |
| ----------------------------------------------------- | ------------------------------------------------------ |
| ![](images/site-rewrite/after-theme-sand-desktop.jpg) | ![](images/site-rewrite/after-theme-sunny-desktop.jpg) |

![The theme selector in the footer's bottom bar](images/site-rewrite/after-theme-picker.png)

The phone's screen, on a spoken greeting and on a code greeting:

|                                                   |                                                        |
| ------------------------------------------------- | ------------------------------------------------------ |
| ![](images/site-rewrite/after-phone-greeting.jpg) | ![](images/site-rewrite/after-phone-code-greeting.jpg) |

New in the after version:

| Menu drawer (phone)                            | A card popped out and dragged                           | Minimised, closed and hovered cards                      |
| ---------------------------------------------- | ------------------------------------------------------- | -------------------------------------------------------- |
| ![](images/site-rewrite/after-menu-mobile.jpg) | ![](images/site-rewrite/after-window-popup-desktop.jpg) | ![](images/site-rewrite/after-window-states-desktop.jpg) |

| About window filling the screen                            | 404 page                                             |
| ---------------------------------------------------------- | ---------------------------------------------------- |
| ![](images/site-rewrite/after-about-maximized-desktop.jpg) | ![](images/site-rewrite/after-not-found-desktop.jpg) |

## Contents

- [1. Rendering and architecture](#1-rendering-and-architecture)
- [2. Toolchain, dependencies and configuration](#2-toolchain-dependencies-and-configuration)
- [3. Pages and components](#3-pages-and-components)
- [4. Content](#4-content)
- [5. Accessibility, SEO and performance](#5-accessibility-seo-and-performance)
- [6. Code standard and tests](#6-code-standard-and-tests)
- [7. Defects fixed, what is left, and how to check and ship it](#7-defects-fixed-what-is-left-and-how-to-check-and-ship-it)
- [8. Review of the interactive windows](#8-review-of-the-interactive-windows)
- [9. How this document was made](#9-how-this-document-was-made)
- [10. Changes since this record was first written](#10-changes-since-this-record-was-first-written)

## 1. Rendering and architecture

This section compares `main` at commit `9e5375e` (before; what the live site runs) with branch `hot-main/FE-030` at commit `9feff30` (after; the last commit that touches code). Sizes of built files are read from the production build in `apps/next-adaptive/.next`. Figures marked "live site" or "recorded during the work" were measured while the work was done and cannot be re-derived from the repository.

Four terms are used throughout:

- A **Server Component** is a React component that runs only on the server (here: once, at build time). Its output is HTML; none of its code is sent to the browser.
- A **Client Component** is a file that starts with `'use client'`. Its code is also sent to the browser, where React attaches state and event handlers to the HTML the server produced. That step is called **hydration**.
- **Prerendering** (shown as `○ Static` in the Next.js build output) means the HTML is produced once by `next build` and the same file is returned for every request. The opposite (`ƒ Dynamic`) renders the page again for each request.
- The **RSC payload** is the serialised description of the server-rendered tree that React needs in the browser to hydrate and to move between pages. Next.js inlines it in the HTML and also stores it as a `.rsc` file.

### 1.1 How a request is served, end to end

Before, the server answered every request for `/` and `/about` with a page that held only a loading spinner, and the browser built the real page after it had downloaded and run the JavaScript. After, each page is complete HTML produced once at build time, and JavaScript only adds behaviour to five components.

#### Before: a request for `/`

1. `app/page.tsx` is one line, `export { default } from '@/modules/home/Home.page';`. The file it points to, `modules/home/Home.page.tsx`, starts with `'use client'`.
2. Next.js rendered the route on the server for each request (see 1.3). `HomePage` keeps a state value `isWindowLoading` that starts as `true` and is set to `false` only inside `useEffect`. Effects do not run on the server, so the server output was always `<PageLoader />`: a full-height box with four spinning React icons.
3. The browser received that HTML: 28,032 bytes on the live site, with only the spinner in its body. With JavaScript switched off the page had 0 headings, 0 links and 0 words.
4. The browser downloaded the route's JavaScript (179 kB "First Load JS" in the Next 14 build output) and hydrated the spinner.
5. The first effect set `isWindowLoading` to `false`. The second render read `isBrowser` and `isMobile` from `react-device-detect` and picked one of two page trees (see 1.2).
6. The chosen tree was rendered in the browser. Only at this point did the headings, the text and the links exist. The desktop tree then fetched the 3D runtime with `React.lazy`, and the seven tech-stack logos were remote images hosted on `res.cloudinary.com`, loaded through `next/image` (with the default configuration used here, the browser asks the site's own `/_next/image` endpoint, which fetches the file from Cloudinary).

#### After: a request for `/`

1. `next build` renders `src/app/page.tsx`, a Server Component, once. It writes `.next/server/app/index.html` (226,981 bytes) and `index.rsc` (95,893 bytes).
2. The server returns that stored file. Every visitor and every user agent gets the same bytes. The local production server answers with `x-nextjs-prerender: 1`, `x-nextjs-cache: HIT` and `Cache-Control: s-maxage=31536000`.
3. The browser can show the whole page from the HTML and one stylesheet (34,658 bytes; 7,166 bytes gzip). With JavaScript off the page has 19 headings (1 `h1`, 5 `h2`, 13 `h3`), 20 links and about 1,010 words. Differences between small and large screens are CSS breakpoints (`min-[400px]`, `sm`, `md`, `lg`) on the one tree.
4. The JavaScript then hydrates the four Client Components the home page uses: the menu drawer, the tech-stack carousel, the window cards and the 3D scene wrapper. The built HTML references 8 script files for this (532,259 bytes; 163,808 bytes gzip at level 9; the `noModule` polyfill, a ninth file, is not counted). This figure is computed differently from the "First Load JS" column of the old build output and should not be set against it number for number; section 5 covers performance.
5. The 3D scene is the only part that is not in the HTML. `spline-scene.tsx` renders nothing unless the media query `(min-width: 64rem) and (prefers-reduced-motion: no-preference)` matches, and only then fetches the Spline runtime, whose chunks no page's HTML references.

#### `/about`, before and after

Before, `/about` worked exactly like `/`: `app/about/page.tsx` re-exported `modules/about/About.page.tsx`, a second copy of the same gate, and the server sent the spinner (build output: 1.95 kB page, 154 kB First Load JS). After, `src/app/about/page.tsx` is a Server Component prerendered to `about.html` (62,656 bytes) with 1 `h1`, 2 `h2` and 14 links in the HTML. It uses one Client Component, `PageWindow`, and references 7 script files (476,570 bytes; 142,963 bytes gzip, counted as above).

#### At a glance

| Item                          | Before                                                                                        | After                                                                | Why                                         |
| ----------------------------- | --------------------------------------------------------------------------------------------- | -------------------------------------------------------------------- | ------------------------------------------- |
| HTML the server sends for `/` | Spinner only; 28,032 bytes (live site)                                                        | Whole page; 226,981 bytes                                            | The content no longer depends on JavaScript |
| Content with JavaScript off   | 0 headings, 0 links, 0 words                                                                  | 19 headings, 20 links, about 1,010 words                             | Same                                        |
| When the HTML is produced     | On each request (`ƒ`)                                                                         | Once, at build (`○`)                                                 | Nothing on the page depends on the request  |
| Cache headers                 | `private, no-cache, no-store, max-age=0, must-revalidate`; `x-vercel-cache: MISS` (live site) | `s-maxage=31536000`; `x-nextjs-cache: HIT` (local production server) | A prerendered file can be cached            |
| What decides the layout       | User agent, read in the browser after mount                                                   | CSS breakpoints                                                      | Decision 1, see 1.2                         |
| Page trees per route          | 2 (browser, mobile) behind a gate                                                             | 1                                                                    | Same                                        |
| Files with `'use client'`     | 2, covering the whole app                                                                     | 5 leaf components                                                    | See 1.5                                     |
| Remote images                 | 7 tech-stack logos hosted on `res.cloudinary.com`, through `next/image`                       | None; the marks are inline SVG paths                                 | See 1.7                                     |
| Outside sources left          | Cloudinary (for the logos) and the Spline scene                                               | The Spline scene, at `lg` width and above without reduced motion     | Same scene URL as before                    |

About 47% of the new home HTML (106,258 of 226,981 bytes) is the inline RSC payload: the page is carried twice, once as markup and once as the description React hydrates from. This is how the App Router works and was not changed.

![Home page on the live site with JavaScript off: only the spinner](images/site-rewrite/before-without-javascript.jpg)

![Home page of the new build with JavaScript off: the full page](images/site-rewrite/after-without-javascript.jpg)

### 1.2 The mount gate, `PageLoader` and the user-agent check

Before, a gate component in the browser chose between two copies of every page from the user agent. After, the gate, the loader and the user-agent library are gone and each route has one responsive tree.

A mount gate is a component that shows a placeholder until its first `useEffect` has run, which only happens in a browser. `modules/home/Home.page.tsx` and `modules/about/About.page.tsx` were two copies of the same 27-line gate; they differ in six lines (the names of the trees they import). Both carry the comment `// TODO: add global wrapper to handle user agent`. Each gate imports its browser tree and its mobile tree statically, so both were sent to every visitor.

The gate made its decisions in this order:

| Step | Condition                                                              | Rendered                                                                                                           |
| ---- | ---------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| 1    | `isWindowLoading` (true on the server and on the first browser render) | `PageLoader` (`components/organisms/PageLoader.organism.tsx`): four `IcoReact` icons spinning in a full-height box |
| 2    | `isBrowser` from `react-device-detect`                                 | `Home.browser.tsx` or `About.browser.tsx`                                                                          |
| 3    | `isMobile` from `react-device-detect`                                  | `Home.mobile.tsx` or `About.mobile.tsx`                                                                            |
| 4    | Neither                                                                | The text "Device not detected", centred in a full-height box                                                       |

The reasons for replacing this with one server-rendered tree (decision 1) are:

- **It forced the gate.** Because the tree was chosen from the user agent in the browser, the server could send only the spinner. At least one tree also could not have run on the server as written: `About.browser.tsx` reads `location.pathname` while rendering (line 161), and Node has no `location`.
- **It duplicated every page.** Ignoring indentation and order, and matching each desktop line at most once, 271 of the 354 non-blank lines of `Home.mobile.tsx` (77%) and 125 of the 142 non-blank lines of `About.mobile.tsx` (88%) also occur in the desktop file. Counting every mobile line that occurs anywhere in the desktop file, the figures are 296 of 354 (84%) and 125 of 142 (88%), which is the 84 to 88% recorded during the work.
- **The copies had drifted.** The mobile home tree had no "Tools" section and no folder shortcuts. Its timeline showed one start month per card where the desktop one showed a date range and a progress bar, from a separate data array whose `progress` values were never read. Its copy of the tech-stack data contained the class `hover:textWhite`, a typo for `hover:text-pureWhite`. The desktop home page had its own inline footer, while the mobile trees used `Footer.organism.tsx`.
- **Tablets got the phone layout.** A device whose user agent identifies it as a tablet was sent to the mobile tree, and `Home.mobile.tsx` wraps the page in `max-w-lg`, a 512 px column.
- **Anything else got no page.** A device that was neither produced "Device not detected".

The desktop tree already carried `md:` and `lg:` classes and a menu button with `lg:hidden`, so part of the responsive work existed and was duplicated by the mobile tree.

After, none of these files exist. `react-device-detect` is no longer a dependency, and the string "Device not detected" does not occur in the source or in the build. Tablets and narrow desktop windows get the same tree as everyone else: below the `lg` breakpoint (64rem) the folder shortcuts and the phone are hidden and the menu button is shown; from `md` the card grids have two columns.

### 1.3 Static versus per-request rendering

Before, both content routes were rendered on demand. After, every route is prerendered at build time.

| Item              | Before (Next 14.2.4 build output, live site)    | After (Next 16.4.6, build in `.next`)                                                                                      |
| ----------------- | ----------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| `/`               | `ƒ` dynamic; 26.7 kB page; 179 kB First Load JS | `○` static                                                                                                                 |
| `/about`          | `ƒ` dynamic; 1.95 kB page; 154 kB First Load JS | `○` static                                                                                                                 |
| `/ngrok-test`     | `○` static                                      | Removed                                                                                                                    |
| Other routes      | Not recorded                                    | `○` static: `/_not-found`, `/apple-icon`, `/icon.svg`, `/opengraph-image`, `/robots.txt`, `/sitemap.xml`, `/twitter-image` |
| Shared JavaScript | 87.4 kB                                         | See 1.1                                                                                                                    |
| Revalidation      | Not applicable                                  | `initialRevalidateSeconds: false` for every route                                                                          |

**Why the old pages were dynamic.** Nothing in the old code asked for per-request rendering: a search of `main` finds no `cookies()`, `headers()`, `searchParams`, `fetch()` and no `dynamic` or `revalidate` export. The cause recorded during the work is the shape of the page files: each `page.tsx` was a server file whose default export was a re-exported Client Component, and Next 14 marked such a route `ƒ`. This could not be checked again for this document, because it would need a build of `main`. The live response headers agree with a per-request route: `cache-control: private, no-cache, no-store, max-age=0, must-revalidate` and `x-vercel-cache: MISS`. So the server did work on every request to produce the same spinner.

**Why the new pages are static.** The pages are Server Components that read only imported TypeScript modules (`src/content`, `src/config`). The branch contains no `process.env` read, no `fetch()`, no request API and no route segment configuration. `.next/prerender-manifest.json` lists the nine routes above plus `/favicon.ico` and `/_global-error` (an error page Next.js generates itself; there is no `global-error.tsx` in the source), all with `initialRevalidateSeconds: false`, and an empty `dynamicRoutes` object. `.next/server/app/index.meta` records the header `x-nextjs-prerender: 1`.

A consequence to keep in mind: a change to the content appears on the site only after a new build and deployment.

Not verified: the branch has not been deployed, so the "after" headers come from the local production server and not from Vercel.

### 1.4 Routes

Before, the app had three pages and five metadata files in `app/` (`favicon.ico`, two share images and their two alt-text files). After, it has two pages, a designed 404 page and seven metadata routes.

| Route                    | Before                                                                                             | After                                                                                           | Why                                           |
| ------------------------ | -------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- | --------------------------------------------- |
| `/`                      | `app/page.tsx`, a re-export of the gate                                                            | `src/app/page.tsx`, the page itself                                                             | See 1.1                                       |
| `/about`                 | `app/about/page.tsx`, a re-export of the gate                                                      | `src/app/about/page.tsx`                                                                        | See 1.1                                       |
| `/ngrok-test`            | `app/ngrok-test/page.tsx`: showed `NEXT_PUBLIC_NGROK_TEST_URL` as a link, or "ngrokUrl is not set" | Deleted; the dev server answers 404                                                             | A leftover test page                          |
| Unknown address          | Next.js built-in 404 (no `not-found.tsx`)                                                          | `src/app/not-found.tsx`, prerendered as `/_not-found` (20,894 bytes)                            | A 404 in the site's own style with a way home |
| `/robots.txt`            | None                                                                                               | `src/app/robots.ts`                                                                             | See section 5                                 |
| `/sitemap.xml`           | None                                                                                               | `src/app/sitemap.ts`: one entry per item of `navItems`                                          | See section 5                                 |
| Share image (Open Graph) | `app/opengraph-image.png`, 120x120, 3,743 bytes, with `opengraph-image.alt.txt`                    | `src/app/opengraph-image.tsx`: a 1200x630 PNG drawn at build time, served at `/opengraph-image` | See section 5                                 |
| Share image (Twitter)    | `app/twitter-image.png`, the same bytes as the Open Graph file, with `twitter-image.alt.txt`       | `src/app/twitter-image.tsx`, which re-exports the Open Graph image; served at `/twitter-image`  | One picture, one source                       |
| `/apple-icon`            | None                                                                                               | `src/app/apple-icon.tsx`: 180x180 PNG drawn at build time                                       | Home-screen icon for iOS                      |
| `/icon.svg`              | None                                                                                               | `src/app/icon.svg`: the React glyph in the theme colour                                         | Vector favicon                                |
| `/favicon.ico`           | `app/favicon.ico`                                                                                  | `src/app/favicon.ico`, byte-identical                                                           | Not changed                                   |

Neither branch has API routes, hand-written route handlers (`route.ts`), middleware, Server Actions, `loading.tsx` or `error.tsx`. The only environment variable the old app read was `NEXT_PUBLIC_NGROK_TEST_URL`; the new app reads none.

![The new 404 page](images/site-rewrite/after-not-found-desktop.jpg)

### 1.5 The Server and Client Component boundary

Before, two files carried `'use client'` and between them they pulled the whole application into the browser bundle. After, five files carry it, each a leaf that needs the browser, and everything else is rendered on the server only.

**Before.** `git grep "use client" main` finds two files: `modules/home/Home.page.tsx` and `modules/about/About.page.tsx`. A `'use client'` file turns everything it imports into client code, so all 55 files under `modules/`, `components/`, `hooks/` and `utils/` were in the client module graph: both page trees, the content arrays written inside them, `dayjs`, `clsx`, `tailwind-merge`, `react-device-detect`, the carousel and ticker libraries, and every icon and logo, used or not, because the barrel files (an `index.ts` that re-exports its folder) import all of them into one object. Five icons (`IcoMenuFold`, `IcoPages`, `IcoSoundModule`, `IcoSpotify`, `IcoTerminalBox`) and two logos (`TheLogoOne`, `TheLogoTwo`) were never used. Only `app/layout.tsx`, the three `page.tsx` files and the tool configuration ran on the server alone (`theme.config.ts` was imported from both sides).

**After.** `git grep "use client"` on the branch finds five source files:

| File                                   | Used on        | Why it needs the browser                                                                                                                                                                                                                                  |
| -------------------------------------- | -------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `src/components/layout/site-menu.tsx`  | `/`            | Open and closed state; `usePathname`; moves focus; a `keydown` listener on `document` for Escape and for keeping Tab inside the drawer                                                                                                                    |
| `src/components/ui/carousel.tsx`       | `/`            | `useEmblaCarousel` measures and drags the row; `useSyncExternalStore` tracks whether the previous and next buttons can scroll                                                                                                                             |
| `src/components/ui/window-card.tsx`    | `/` (13 cards) | State for open, minimised and closed; `dialog.showModal()`; pointer events and pointer capture for dragging; `flushSync`; focus handling                                                                                                                  |
| `src/app/_components/spline-scene.tsx` | `/`            | `window.matchMedia` through `useSyncExternalStore`; `next/dynamic` with `ssr: false`, which Next.js only allows in a Client Component; a loaded flag; an effect that filters `console.error` for as long as the scene is shown; the `catchError` boundary |
| `src/components/ui/page-window.tsx`    | `/about`       | State for minimised and maximised                                                                                                                                                                                                                         |

The build confirms the list: the client reference manifest of `/` names `site-menu.tsx`, `spline-scene.tsx`, `window-card.tsx` and `carousel.tsx`; the manifest of `/about` names `page-window.tsx`; the manifest of `/_not-found` names no file of the app. Embla and the home page's four Client Components sit together in one chunk of 56,633 bytes (21,107 bytes gzip); `PageWindow` is in a chunk of 18,088 bytes (7,549 bytes gzip) that only `/about` references.

Seven modules have no directive but are imported by Client Components, so their code is also in the browser bundle. `icons/icon.tsx`, `icons/paths.ts`, `ui/external-link.tsx`, `ui/neu-box-variants.ts` and `ui/window-controls.tsx` are imported from both sides; `illustrations/scribble-underline.tsx` and `lib/unsupported-layer-reports.ts` are imported only by a Client Component. None of the seven imports `cn` or a content module. Of the 23 path strings in `paths.ts`, only the 10 that these client-side modules import appear in the client chunks. `window-controls.tsx` contains an `onClick`, but receives a function only when a Client Component uses it; the 404 page, a Server Component, passes it a link (`href`) and no function.

The component tree of each route, with Client Components marked:

```text
RootLayout                               src/app/layout.tsx
└─ HomePage                              src/app/page.tsx
   ├─ JsonLd
   ├─ main
   │  ├─ Hero
   │  │  ├─ FolderLink x3
   │  │  └─ SiteMenu                     [client]
   │  ├─ PhoneMockup
   │  │  ├─ Iphone14Pro
   │  │  └─ SplineScene                  [client] -> Spline runtime, browser only
   │  ├─ Roles
   │  ├─ Scribble
   │  ├─ TechStack -> Carousel           [client], 10 server-rendered slides as children
   │  ├─ BrandStrip -> Marquee           CSS only
   │  ├─ Tools
   │  ├─ Projects -> WindowCard x4       [client], server-rendered body as children
   │  └─ Timeline -> WindowCard x9       [client], server-rendered body as children
   └─ SiteFooter

RootLayout
└─ AboutPage                             src/app/about/page.tsx
   ├─ PageWindow                         [client], toolbar and body rendered on the server
   │  ├─ WindowControls
   │  ├─ toolbar: back link, address bar
   │  ├─ nav "Folders"
   │  └─ two sections with FileLink x2 and FileLink x5
   └─ SiteFooter

RootLayout
└─ NotFound                              src/app/not-found.tsx, no Client Component
   ├─ WindowControls                     close box as a link to /
   └─ link "Back to home"
```

The old root layout set `suppressHydrationWarning` on `<body>`; the new one does not.

### 1.6 How data reaches the Client Components

Before, the data lived inside the client-rendered page files. After, the data lives in server-only content modules and reaches a Client Component only as props or as already rendered children; no Client Component imports a content module.

| Client Component | What it receives                                                                                                              | From                   | What stays on the server                                                       |
| ---------------- | ----------------------------------------------------------------------------------------------------------------------------- | ---------------------- | ------------------------------------------------------------------------------ |
| `SiteMenu`       | `items` (the two pages) and `externalLinks` (`id`, `label`, `href` of the profile links; the icon paths are stripped); `page` | `Hero`                 | `content/navigation.ts` and its Zod schemas                                    |
| `Carousel`       | `children`: ten rendered slides; `label`; `testId`                                                                            | `TechStack`            | `content/tech-stack.ts`, `simple-icons`, `cn`                                  |
| `WindowCard`     | `name`, `caption` (project cards only), `testId`; `children`: the rendered card body                                          | `Projects`, `Timeline` | `content/projects.ts`, `content/experience.ts`, `lib/date.ts`, `cn`            |
| `PageWindow`     | `title`, `toolbar`, `children`, `closeHref`, `page`                                                                           | `AboutPage`            | `content/profile.ts`, `content/navigation.ts`, `content/site-history.ts`, `cn` |
| `SplineScene`    | Nothing                                                                                                                       | `PhoneMockup`          | Not applicable; its constants are in the file                                  |

The one import from `~/content` in a Client Component is `import { type NavItem } from '~/content/navigation'` in `site-menu.tsx`, a type-only import that leaves no code behind. A comment on the `items` prop states the rule. `Timeline`, a Server Component, also takes its list as a prop (`<Timeline items={experiences} />`), which lets its test pass in its own data.

What this keeps out of the browser bundle (decision 6):

- **Zod.** Every content module validates its data with Zod when it is imported. Because only Server Components import them, Zod runs at build time and is not shipped.
- **The class-merge tables.** Server Components merge classes with `cn` from `src/lib/utils.ts`, built on the `cn` package (0.5.2), which also resolves conflicting Tailwind classes. Client Components and the shared modules join classes with `cx` from `class-variance-authority`, which only concatenates. A comment in `neu-box-variants.ts` puts the cost of the tables at about 25 kB gzip.
- **The content itself and the Simple Icons data.** Text and SVG paths arrive as HTML and RSC payload, not as JavaScript.

Checked in the build: no file in `.next/static/chunks` contains a Zod error code (`too_small`, `invalid_format`), a marker of the merge tables (`GROUP_COUNT`, `classGroups`, `createCn`), the path data of the Simple Icons marks tested (Spotify, Next.js, Docker) or a content string such as "Internal tools platform". The Zod and merge-table markers and the content string are present in `.next/server/chunks`.

Still open: the rule is a convention. No lint rule stops a Client Component from importing a content module or `cn`.

### 1.7 Folder structure and the old-path to new-path map

Before, the source sat at the root of the app in an atomic-design layout with one module folder per page. After, it sits under `src/`, grouped by what a file is for, and shared tool configuration has its own workspace packages under `tooling/`. As git counts it, every one of the 88 files tracked on `main` was deleted, modified or moved (72 deleted, 12 modified, 4 moved); 91 files were added.

```text
BEFORE  apps/next-adaptive/
  app/                    routes, layout, globals.css, favicon, share images
  components/
    atoms/Icon            23 icon components and a barrel
    atoms/Illustration    4 illustrations and a barrel
    atoms/Logo            9 logos and a barrel
    molecules/            NeuBox
    organisms/            Footer, PageLoader, Sidebar
  hooks/                  useToggle
  modules/<page>/         <Page>.page.tsx (the gate), browser/, mobile/
  utils/                  cn, DateFormat
  public/                 next.svg, vercel.svg
  theme.config.ts, tailwind.config.ts, next.config.js, .eslintrc.js, ...

AFTER   apps/next-adaptive/
  src/app/                routes; a route's own components in its _components folder
  src/components/ui       shared interface pieces
  src/components/icons    the Icon component and the generated paths
  src/components/illustrations
  src/components/layout   menu, footer, JSON-LD
  src/content/            what the site says, as typed data validated by Zod
  src/config/             facts about the site itself
  src/assets/brands/      logo files that components import
  src/lib/                small helpers; three of the four have a test beside them
  scripts/                the icon generator
        tooling/eslint, tooling/prettier, tooling/tailwind, tooling/typescript
```

The workspace layout and the folder name `apps/next-adaptive` were kept, because the Vercel project's Root Directory points at that folder (decision 5). The name no longer describes how the app renders.

#### Every file on `main` and where it went

The first table lists files at the repository root. Paths in the six tables after it are relative to `apps/next-adaptive/`, except new paths that start with `tooling/`, which are at the repository root; the last two tables shorten old paths to the part below `components/atoms/`.

**Repository root (11 files)**

| Old path                | Now                                   | Note                                                                                 |
| ----------------------- | ------------------------------------- | ------------------------------------------------------------------------------------ |
| `.gitignore`            | `.gitignore`, modified                | Also carries the rules of the app's own ignore file                                  |
| `.husky/commit-msg`     | Same path, mode 100644 to 100755      | One line: `pnpm exec commitlint --edit "$1"`                                         |
| `.husky/pre-commit`     | Same path, mode 100644 to 100755      | One line: `pnpm exec lint-staged`                                                    |
| `.vscode/settings.json` | Same path, modified                   | See section 2                                                                        |
| `README.md`             | Same path, rewritten (26 to 93 lines) |                                                                                      |
| `commitlint.config.cjs` | `commitlint.config.mjs`               |                                                                                      |
| `package.json`          | Same path, modified                   | The `lint-staged` block moved to `lint-staged.config.mjs`                            |
| `pnpm-lock.yaml`        | Same path, regenerated                |                                                                                      |
| `pnpm-workspace.yaml`   | Same path, modified                   | `packages/*` (a folder that never existed) became `tooling/*`; version catalog added |
| `prettier.config.cjs`   | `tooling/prettier/index.js`           |                                                                                      |
| `turbo.json`            | Same path, modified                   |                                                                                      |

**App configuration and `public/` (12 files)**

| Old path             | Now                                                                      | Note                                                                                                                         |
| -------------------- | ------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------- |
| `.eslintrc.js`       | `eslint.config.ts` and `tooling/eslint/base.ts`, `react.ts`, `nextjs.ts` |                                                                                                                              |
| `.gitignore`         | Deleted                                                                  | Rules merged into the root `.gitignore`                                                                                      |
| `README.md`          | Deleted                                                                  | The create-next-app starter text                                                                                             |
| `next.config.js`     | `next.config.ts`                                                         | `images.domains` for Cloudinary removed; `poweredByHeader: false` added                                                      |
| `package.json`       | Same path, modified                                                      | Version 0.1.0 to 0.2.0                                                                                                       |
| `pnpm-lock.yaml`     | Deleted                                                                  | A second lockfile inside the app (2,728 lines)                                                                               |
| `postcss.config.js`  | Same path, modified                                                      | Re-exports `@repo/tailwind-config/postcss-config`                                                                            |
| `tailwind.config.ts` | Deleted                                                                  | Theme moved to `@theme` in `src/app/styles.css`; 36 shadow utilities became 3 variables                                      |
| `theme.config.ts`    | Deleted                                                                  | 27 palette entries became 14 CSS variables in `styles.css`; two values repeated in `src/config/site.ts` for generated images |
| `tsconfig.json`      | Same path, modified                                                      | Extends `@repo/tsconfig/base.json`; alias `~/*`                                                                              |
| `public/next.svg`    | Deleted                                                                  | Never referenced                                                                                                             |
| `public/vercel.svg`  | Deleted                                                                  | Never referenced                                                                                                             |

**`app/` (10 files)**

| Old path                      | Now                                          | Note                             |
| ----------------------------- | -------------------------------------------- | -------------------------------- |
| `app/page.tsx`                | `src/app/page.tsx`                           | Was a one-line re-export         |
| `app/about/page.tsx`          | `src/app/about/page.tsx`                     | Was a one-line re-export         |
| `app/layout.tsx`              | `src/app/layout.tsx`                         |                                  |
| `app/globals.css`             | `src/app/styles.css`                         |                                  |
| `app/favicon.ico`             | `src/app/favicon.ico`                        | Unchanged                        |
| `app/ngrok-test/page.tsx`     | Deleted                                      |                                  |
| `app/opengraph-image.png`     | `src/app/opengraph-image.tsx`                | Drawn at build time              |
| `app/opengraph-image.alt.txt` | `shareImage.alt` in `src/config/metadata.ts` | Was "william's web logo"         |
| `app/twitter-image.png`       | `src/app/twitter-image.tsx`                  |                                  |
| `app/twitter-image.alt.txt`   | `shareImage.alt` in `src/config/metadata.ts` | Was "william's web logo" as well |

**`modules/`, `hooks/`, `utils/` (9 files)**

| Old path                                              | Now                                                                                                                                                                                                                                                                                                                                                                                                                                      | Note                                                         |
| ----------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| `modules/home/Home.page.tsx`                          | Deleted                                                                                                                                                                                                                                                                                                                                                                                                                                  | The gate                                                     |
| `modules/home/browser/Home.browser.tsx` (595 lines)   | `src/app/page.tsx`; `src/app/_components/hero.tsx`, `phone-mockup.tsx`, `spline-scene.tsx`, `roles.tsx`, `tech-stack.tsx`, `brand-strip.tsx`, `tools.tsx`, `timeline.tsx`; `src/components/ui/folder-link.tsx`, `carousel.tsx`, `marquee.tsx`, `window-card.tsx`, `window-controls.tsx`; `src/components/layout/site-footer.tsx`; its data arrays to `src/content/profile.ts`, `tech-stack.ts`, `brands.ts`, `tools.ts`, `experience.ts` | Split by section                                             |
| `modules/home/mobile/Home.mobile.tsx` (374 lines)     | The same files, for the parts it had (no phone, folder shortcuts or Tools)                                                                                                                                                                                                                                                                                                                                                               | Nothing mobile-only remains                                  |
| `modules/about/About.page.tsx`                        | Deleted                                                                                                                                                                                                                                                                                                                                                                                                                                  | The gate                                                     |
| `modules/about/browser/About.browser.tsx` (215 lines) | `src/app/about/page.tsx`; `src/app/about/_components/file-link.tsx`; `src/components/ui/page-window.tsx`, `window-controls.tsx`; `siteData` to `src/content/site-history.ts`                                                                                                                                                                                                                                                             |                                                              |
| `modules/about/mobile/About.mobile.tsx` (152 lines)   | The same files                                                                                                                                                                                                                                                                                                                                                                                                                           |                                                              |
| `hooks/index.ts`                                      | Deleted                                                                                                                                                                                                                                                                                                                                                                                                                                  | Barrel                                                       |
| `hooks/useToggle.tsx`                                 | Deleted                                                                                                                                                                                                                                                                                                                                                                                                                                  | The menu keeps its own `useState` in `site-menu.tsx`         |
| `utils/index.ts`                                      | `src/lib/utils.ts` (`cn`) and `src/lib/date.ts` (`formatYearMonth`)                                                                                                                                                                                                                                                                                                                                                                      | `DateFormat` had 12 formatters; only `toShortMonth` was used |

**`components/molecules`, `components/organisms`, `components/atoms/index.ts` (7 files)**

| Old path                                       | Now                                     | Note                                                                                                            |
| ---------------------------------------------- | --------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| `components/atoms/index.ts`                    | Deleted                                 | Barrel                                                                                                          |
| `components/molecules/NeuBox.molecule.tsx`     | `src/components/ui/neu-box-variants.ts` | A class recipe (`cva`) instead of a wrapper component                                                           |
| `components/molecules/index.ts`                | Deleted                                 | Barrel                                                                                                          |
| `components/organisms/Footer.organism.tsx`     | `src/components/layout/site-footer.tsx` |                                                                                                                 |
| `components/organisms/PageLoader.organism.tsx` | Deleted                                 | There is nothing left to wait for                                                                               |
| `components/organisms/Sidebar.organism.tsx`    | `src/components/layout/site-menu.tsx`   | Now also owns the menu button, the open state and a close button; the backdrop was already part of the old file |
| `components/organisms/index.ts`                | Deleted                                 | Barrel                                                                                                          |

**`components/atoms/Illustration` and `components/atoms/Logo` (15 files)**

| Old path                       | Now                                                         | Note                                                                |
| ------------------------------ | ----------------------------------------------------------- | ------------------------------------------------------------------- |
| `Illustration/Folder.tsx`      | `src/components/illustrations/folder.tsx`                   | Highlight by CSS hover and focus instead of an `isHighlighted` prop |
| `Illustration/IPhone14Pro.tsx` | `src/components/illustrations/iphone-14-pro.tsx`            |                                                                     |
| `Illustration/Vector197.tsx`   | `src/components/illustrations/scribble.tsx`                 |                                                                     |
| `Illustration/Vector218.tsx`   | `src/components/illustrations/scribble-underline.tsx`       |                                                                     |
| `Illustration/index.ts`        | Deleted                                                     | Barrel                                                              |
| `Logo/JuraganMaterial.tsx`     | `src/assets/brands/juragan-material.svg`                    | Same paths, as a static file                                        |
| `Logo/PintapKupon.tsx`         | `src/assets/brands/pintap-kupon.svg`                        |                                                                     |
| `Logo/PintapMitra.tsx`         | `src/assets/brands/pintap-mitra.svg`                        |                                                                     |
| `Logo/PintapRetail.tsx`        | `src/assets/brands/pintap-retail.svg`                       |                                                                     |
| `Logo/XLAxiata.tsx`            | `src/assets/brands/xl-axiata.svg` and `xl-axiata-white.svg` | The `reverse` prop became a second file                             |
| `Logo/Spotify.tsx`             | Deleted                                                     | The mark now comes from `simple-icons` in `src/content/tools.ts`    |
| `Logo/VSCode.tsx`              | Deleted                                                     | VS Code is no longer in the tools list                              |
| `Logo/TheLogoOne.tsx`          | Deleted                                                     | Never used                                                          |
| `Logo/TheLogoTwo.tsx`          | Deleted                                                     | Never used                                                          |
| `Logo/index.ts`                | Deleted                                                     | Barrel                                                              |

The five company logos became six static SVG files because the home page HTML repeated their markup: the strip shows every tile twice and the RSC payload repeats it again. The recorded effect was a drop from 374 kB to about 232 kB of HTML; the current build's `index.html` is 226,981 bytes. In the built page each logo is an `<img>` that points at a hashed file under `/_next/static/media/` (12 `<img>` tags for 6 files).

**`components/atoms/Icon` (24 files)**

Each old icon file held two pasted SVGs, a `line` and a `fill` variant, chosen by a prop. The 23 files were replaced by one generated file, `src/components/icons/paths.ts`, with one path string per export, and one component, `src/components/icons/icon.tsx`. `scripts/generate-icons.ts` writes `paths.ts` from the `remixicon` package, version 3.5.0 (Apache 2.0), the set the old glyphs were pasted from: 17 of the 23 exported paths are identical to a path in the old files (decision 7).

| Old file              | New export in `paths.ts` | Note                                                                                                   |
| --------------------- | ------------------------ | ------------------------------------------------------------------------------------------------------ |
| `IcoArrowLeft.tsx`    | `arrowLeftLine`          |                                                                                                        |
| `IcoArrowRightS.tsx`  | `arrowRightSLine`        |                                                                                                        |
| `IcoClose.tsx`        | `closeLine`              | Both old variants held the same path                                                                   |
| `IcoCodeSSlash.tsx`   | `codeSSlashLine`         | Both old variants held the same path                                                                   |
| `IcoExternalLink.tsx` | `externalLinkLine`       |                                                                                                        |
| `IcoFolder3.tsx`      | `folder3Line`            |                                                                                                        |
| `IcoFolder5.tsx`      | `folder5Fill`            |                                                                                                        |
| `IcoGithub.tsx`       | `githubFill`             |                                                                                                        |
| `IcoGlobal.tsx`       | `globalLine`             |                                                                                                        |
| `IcoHome4.tsx`        | `home4Line`              |                                                                                                        |
| `IcoLayout5.tsx`      | `layout5Line`            |                                                                                                        |
| `IcoLinkedinBox.tsx`  | `linkedinBoxFill`        |                                                                                                        |
| `IcoMacbook.tsx`      | None                     | Its role chip was replaced; see section 4                                                              |
| `IcoMenuFold.tsx`     | None                     | Never used                                                                                             |
| `IcoMenuUnfold.tsx`   | `menuUnfoldFill`         |                                                                                                        |
| `IcoPages.tsx`        | None                     | Never used                                                                                             |
| `IcoProfile.tsx`      | `profileLine`            |                                                                                                        |
| `IcoReact.tsx`        | `reactjsFill`            | The old site used only the `line` variant, and only in `PageLoader`; the new site uses the `fill` path |
| `IcoSoundModule.tsx`  | None                     | Never used                                                                                             |
| `IcoSpotify.tsx`      | None                     | Never used                                                                                             |
| `IcoSquare.tsx`       | `squareLine`             |                                                                                                        |
| `IcoSubtract.tsx`     | `subtractLine`           |                                                                                                        |
| `IcoTerminalBox.tsx`  | None                     | Never used                                                                                             |
| `index.ts`            | Deleted                  | Barrel                                                                                                 |

Six exports are new: `arrowLeftSLine`, `checkboxMultipleBlankLine`, `dragMove2Line`, `pauseFill`, `playFill` and `smartphoneLine`.

#### Every file on the branch and what it is for

A test file is named in the row of the file it tests. "New" means the file has no predecessor on `main`.

**`apps/next-adaptive/src/app` (26 files)**

| File                                                    | What it is for                                                                                                            | Origin                                                                          |
| ------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| `layout.tsx`                                            | Root layout: font, default metadata, theme colour                                                                         | `app/layout.tsx`                                                                |
| `page.tsx`                                              | Home page; also writes the JSON-LD `Person` data                                                                          | Both home trees                                                                 |
| `about/page.tsx`                                        | About page                                                                                                                | Both About trees                                                                |
| `about/_components/file-link.tsx`                       | Small folder that opens an outside page                                                                                   | The `Folder` component inside the About trees                                   |
| `not-found.tsx`                                         | 404 page                                                                                                                  | New                                                                             |
| `robots.ts`                                             | `/robots.txt`                                                                                                             | New                                                                             |
| `sitemap.ts`, `sitemap.test.ts`                         | `/sitemap.xml`                                                                                                            | New                                                                             |
| `opengraph-image.tsx`                                   | 1200x630 share image                                                                                                      | Replaces the PNG                                                                |
| `twitter-image.tsx`                                     | Re-exports the share image                                                                                                | Replaces the PNG                                                                |
| `apple-icon.tsx`                                        | 180x180 icon for iOS                                                                                                      | New                                                                             |
| `icon.svg`                                              | Vector favicon                                                                                                            | New                                                                             |
| `favicon.ico`                                           | Favicon                                                                                                                   | Unchanged                                                                       |
| `styles.css`                                            | Tailwind import, theme variables, base styles                                                                             | `app/globals.css`, `tailwind.config.ts`, `theme.config.ts`                      |
| `test-ids.test.tsx`                                     | Renders the three pages and checks that every link, button and input has a well-formed, unique `data-testid`              | New                                                                             |
| `_components/hero.tsx`                                  | Greeting, desktop shortcuts, menu                                                                                         | Home trees                                                                      |
| `_components/phone-mockup.tsx`                          | Phone illustration with the 3D scene on its screen                                                                        | `Home.browser.tsx`                                                              |
| `_components/spline-scene.tsx`, `spline-scene.test.tsx` | Loads the 3D scene in the browser when the screen is wide and motion is allowed; shows the site's mark if the scene fails | `Home.browser.tsx`                                                              |
| `_components/roles.tsx`                                 | The four role chips                                                                                                       | Home trees                                                                      |
| `_components/tech-stack.tsx`                            | "Tech stack" carousel                                                                                                     | Home trees                                                                      |
| `_components/brand-strip.tsx`                           | "Built for" strip of brand tiles                                                                                          | The logo ticker of the home trees, which the old pages headed "Recent projects" |
| `_components/tools.tsx`                                 | "Tools" list                                                                                                              | `Home.browser.tsx`                                                              |
| `_components/projects.tsx`                              | "Recent projects" cards                                                                                                   | New                                                                             |
| `_components/timeline.tsx`, `timeline.test.tsx`         | "Timeline" cards                                                                                                          | Home trees                                                                      |

**`apps/next-adaptive/src/components` (22 files)**

| File                                         | What it is for                                             | Origin                                                        |
| -------------------------------------------- | ---------------------------------------------------------- | ------------------------------------------------------------- |
| `icons/icon.tsx`, `icon.test.tsx`            | One 24x24 single-path icon component                       | The 23 icon files                                             |
| `icons/paths.ts`                             | Generated path strings                                     | The 23 icon files                                             |
| `illustrations/folder.tsx`                   | Desktop folder                                             | `Illustration/Folder.tsx`                                     |
| `illustrations/iphone-14-pro.tsx`            | Phone frame                                                | `Illustration/IPhone14Pro.tsx`                                |
| `illustrations/scribble.tsx`                 | Hand-drawn stroke                                          | `Illustration/Vector197.tsx`                                  |
| `illustrations/scribble-underline.tsx`       | Underline of the current menu item                         | `Illustration/Vector218.tsx`                                  |
| `layout/site-menu.tsx`, `site-menu.test.tsx` | Menu button and drawer                                     | `Sidebar.organism.tsx` and the menu buttons of the home trees |
| `layout/site-footer.tsx`                     | Footer of the home and About pages (the 404 page has none) | `Footer.organism.tsx` and the inline desktop footer           |
| `layout/json-ld.tsx`, `json-ld.test.tsx`     | Structured data script                                     | New                                                           |
| `ui/carousel.tsx`                            | Draggable row with previous and next buttons               | Replaces the Splide carousel                                  |
| `ui/marquee.tsx`                             | Endless strip in CSS with a pause control                  | Replaces `react-ticker` and `react-page-visibility`           |
| `ui/external-link.tsx`                       | Link that opens a new tab and says so                      | New                                                           |
| `ui/folder-link.tsx`                         | Desktop folder that is a real link                         | The `Folder` component inside `Home.browser.tsx`              |
| `ui/neu-box-variants.ts`                     | Border and shadow classes of the site's boxes              | `NeuBox.molecule.tsx`                                         |
| `ui/window-card.tsx`, `window-card.test.tsx` | Card drawn as a window with working title-bar buttons      | The timeline card markup of `Home.browser.tsx`; behaviour new |
| `ui/page-window.tsx`, `page-window.test.tsx` | Whole page drawn as a window                               | The window frame of the About trees; behaviour new            |
| `ui/window-controls.tsx`                     | The minimise, maximise and close boxes                     | Markup repeated in three old files                            |

**`apps/next-adaptive/src/content`, `config`, `lib`, `assets` (25 files)**

| File                                                                                                                                      | What it is for                                                                               | Origin                                                                |
| ----------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- | --------------------------------------------------------------------- |
| `content/profile.ts`                                                                                                                      | First name, headline, job title, location, summary, keywords, About text, roles, footer note | Text and `roleData` inside the old trees and `app/layout.tsx`         |
| `content/experience.ts`                                                                                                                   | Timeline entries and their schema                                                            | `timelineData` (two copies)                                           |
| `content/projects.ts`                                                                                                                     | Project cards                                                                                | New                                                                   |
| `content/tech-stack.ts`                                                                                                                   | Tech-stack entries from `simple-icons`                                                       | `techStackData` (two copies)                                          |
| `content/tools.ts`                                                                                                                        | Tools from `simple-icons`                                                                    | Inline markup                                                         |
| `content/brands.ts`                                                                                                                       | Brands of the strip                                                                          | `projectData` (two copies)                                            |
| `content/navigation.ts`                                                                                                                   | The site's pages and profile links                                                           | `navOptions` in `Sidebar.organism.tsx` and URLs repeated in the trees |
| `content/site-history.ts`                                                                                                                 | Earlier versions of the site and the text about them                                         | `siteData` in `About.browser.tsx`                                     |
| `content/content.test.ts`                                                                                                                 | No duplicate ids; the timeline rules                                                         | New                                                                   |
| `config/site.ts`                                                                                                                          | Name, canonical URL, locale, two colours, links                                              | Values repeated in the old files                                      |
| `config/metadata.ts`                                                                                                                      | Shared Open Graph fields and the share image                                                 | New                                                                   |
| `lib/utils.ts`, `utils.test.ts`                                                                                                           | `cn`                                                                                         | `utils/index.ts`                                                      |
| `lib/date.ts`, `date.test.ts`                                                                                                             | `formatYearMonth` and the `YYYY-MM` schema                                                   | `DateFormat` in `utils/index.ts`                                      |
| `lib/test-id.ts`                                                                                                                          | Schema for the name part of a `data-testid`                                                  | New                                                                   |
| `lib/unsupported-layer-reports.ts`, `unsupported-layer-reports.test.ts`                                                                   | Drops the 3D runtime's reports about layers it cannot draw                                   | New                                                                   |
| `assets/brands/index.ts`                                                                                                                  | Typed map of the six logo files                                                              | New                                                                   |
| `assets/brands/juragan-material.svg`, `pintap-kupon.svg`, `pintap-mitra.svg`, `pintap-retail.svg`, `xl-axiata.svg`, `xl-axiata-white.svg` | Brand logos                                                                                  | The five logo components                                              |

**Rest of the app, `tooling/` and the repository root (34 files)**

| File                                                                                                                                                                | What it is for                                                                    | Origin                                             |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------- | -------------------------------------------------- |
| `apps/next-adaptive/scripts/generate-icons.ts`                                                                                                                      | Writes `paths.ts` from `remixicon`                                                | New                                                |
| `apps/next-adaptive/eslint.config.ts`                                                                                                                               | Flat ESLint config of the app                                                     | `.eslintrc.js`                                     |
| `apps/next-adaptive/next.config.ts`                                                                                                                                 | Next.js config                                                                    | `next.config.js`                                   |
| `apps/next-adaptive/vitest.config.ts`, `vitest.setup.ts`                                                                                                            | Test runner config and setup                                                      | New                                                |
| `apps/next-adaptive/package.json`, `postcss.config.js`, `tsconfig.json`                                                                                             | App manifest and tool config                                                      | Modified                                           |
| `tooling/eslint/base.ts`, `react.ts`, `nextjs.ts`, `types.d.ts`, `package.json`, `tsconfig.json`                                                                    | `@repo/eslint-config`                                                             | New                                                |
| `tooling/prettier/index.js`, `package.json`                                                                                                                         | `@repo/prettier-config`                                                           | `prettier.config.cjs`                              |
| `tooling/tailwind/postcss-config.js`, `package.json`                                                                                                                | `@repo/tailwind-config`                                                           | New                                                |
| `tooling/typescript/base.json`, `package.json`                                                                                                                      | `@repo/tsconfig`                                                                  | New                                                |
| `.github/workflows/ci.yml`                                                                                                                                          | Format, lint, type, test and build check on pull requests and on pushes to `main` | New                                                |
| `.nvmrc`                                                                                                                                                            | Node version (26.13.0)                                                            | New                                                |
| `.prettierignore`                                                                                                                                                   | Keeps Prettier off the lockfile                                                   | New                                                |
| `lint-staged.config.mjs`                                                                                                                                            | What runs on staged files                                                         | The `lint-staged` block of the root `package.json` |
| `commitlint.config.mjs`                                                                                                                                             | Commit message rules                                                              | `commitlint.config.cjs`                            |
| `.gitignore`, `.husky/commit-msg`, `.husky/pre-commit`, `.vscode/settings.json`, `README.md`, `package.json`, `pnpm-lock.yaml`, `pnpm-workspace.yaml`, `turbo.json` | As before                                                                         | Modified                                           |

Section 2 covers the configuration files in detail and section 6 covers the tests.

### 1.8 Naming and layout conventions

Before, files followed atomic design with PascalCase names, role suffixes, barrels and default exports. After, files are grouped by purpose with kebab-case names, direct imports and named exports.

| Aspect              | Before                                                                                                                                                                          | After                                                                                                                   |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| Source root         | The app root                                                                                                                                                                    | `src/`                                                                                                                  |
| Component groups    | `components/atoms`, `molecules`, `organisms`                                                                                                                                    | `components/ui`, `icons`, `illustrations`, `layout`                                                                     |
| Page code           | `modules/<page>/<Page>.page.tsx` with `browser/` and `mobile/` subfolders                                                                                                       | `src/app/<route>/page.tsx`; components only that route uses in `_components` beside it                                  |
| File names          | PascalCase with a role suffix: `Home.page.tsx`, `Home.browser.tsx`, `Home.mobile.tsx`, `Footer.organism.tsx`, `NeuBox.molecule.tsx`, `IcoReact.tsx`; `useToggle.tsx` for a hook | kebab-case without suffix: `window-card.tsx`, `site-menu.tsx`; tests as `<name>.test.ts` or `.test.tsx` beside the file |
| Barrels             | Seven re-exporting `index.ts` files                                                                                                                                             | None; every import names the file. The one `index.ts`, in `assets/brands`, types six SVG imports                        |
| Exports             | A default export in 50 of the 61 `.ts` and `.tsx` files; icons reached as `Icon.IcoReact`                                                                                       | Named exports; a default export only in the nine files of `src/app` where Next.js requires one                          |
| Component style     | `React.FC` (46 uses)                                                                                                                                                            | Arrow functions with a typed props object; no `React.FC`                                                                |
| Import alias        | `@/*` to the app root                                                                                                                                                           | `~/*` to `./src/*`                                                                                                      |
| Content             | Arrays inside the page components, one copy per device tree                                                                                                                     | `src/content/*.ts`, validated by Zod                                                                                    |
| Colours and shadows | `theme.config.ts` and `tailwind.config.ts`                                                                                                                                      | `@theme` in `src/app/styles.css`                                                                                        |
| Tests               | None                                                                                                                                                                            | Beside the code they test                                                                                               |

A folder whose name starts with an underscore, such as `_components`, is a Next.js private folder: it is left out of routing, so components can live next to the route that uses them.

Arrow-function components, inline type imports and the import order are enforced by ESLint and Prettier (`tooling/eslint/react.ts`, `tooling/eslint/base.ts`, `tooling/prettier/index.js`). Still open: kebab-case file names and named exports are followed by every file under `src/` but no lint rule enforces them.

### 1.9 File and line counts

The app's hand-written source went from 60 files and 3,540 lines to 50 files and 2,708 lines, with 13 test files where there were none.

| Measure                                                   | Before (`main`)                                           | After (`9feff30`)                                         |
| --------------------------------------------------------- | --------------------------------------------------------- | --------------------------------------------------------- |
| Tracked files, whole repository                           | 88                                                        | 107                                                       |
| Tracked files under `apps/next-adaptive/`                 | 77                                                        | 81                                                        |
| Tracked files under `tooling/`                            | 0                                                         | 12                                                        |
| App source, `.ts` and `.tsx`, hand-written, without tests | 60 files, 3,540 lines, 186,400 bytes                      | 50 files, 2,708 lines, 106,565 bytes                      |
| Of which page code                                        | `modules/`: 6 files, 1,390 lines                          | `src/app/`: 19 files, 903 lines                           |
| Of which SVG pasted into components                       | `components/atoms/`: 40 files, 1,769 lines, 128,278 bytes | `illustrations/` and `icons/icon.tsx`: 5 files, 204 lines |
| Generated icon paths                                      | None                                                      | 1 file, 72 lines, 11,390 bytes                            |
| Tests                                                     | None                                                      | 13 files, 768 lines, 76 tests                             |
| Styles and theme config                                   | `globals.css` 28 lines, `tailwind.config.ts` 66 lines     | `styles.css` 74 lines                                     |
| Lockfiles                                                 | 2 (5,053 and 2,728 lines)                                 | 1 (5,835 lines)                                           |

`git diff --shortstat main 9feff30` reports 179 files changed, 9,295 insertions and 10,671 deletions. Without the two lockfiles it is 177 files, 4,380 insertions and 3,810 deletions.

How this was counted: file lists come from `git ls-tree -r --name-only <ref>`, lines from `git show <ref>:<path> | wc -l` and bytes from `git cat-file -s`. "App source" before is every `.ts` and `.tsx` file under `app/`, `components/`, `hooks/`, `modules/` and `utils/` plus `theme.config.ts`. After, it is every `.ts` and `.tsx` file under `src/` except `*.test.*` and the generated `src/components/icons/paths.ts`. Lockfiles, configuration files, images, SVG assets and Markdown are left out. Prettier's print width went from 80 to 100 columns, so line counts are not a like-for-like measure; bytes are given for that reason.

A later commit on the branch, `0f7e997`, adds only documentation (`AGENTS.md`, `docs/HANDOFF.md` and 17 screenshots under `docs/images/site-rewrite/`). It changes nothing under `apps/` or `tooling/` and is not counted above.

### 1.10 What was not changed, and what is still open

Not changed:

- The framework and router: Next.js App Router with one root layout, and the two page addresses `/` and `/about`.
- The workspace layout, the app's folder name `apps/next-adaptive` and its package name `next-adaptive` (decision 5).
- `favicon.ico`, byte for byte.
- The 3D scene: the same Spline scene URL, still fetched only in the browser. Before, the desktop tree loaded it at any window width; now it loads only from the `lg` width and without reduced motion.
- The font, Plus Jakarta Sans through `next/font/google`.
- The absence of a backend: no API routes, no data fetching, no database, no middleware on either branch.

Still open:

- The branch has not been deployed. Static rendering and the cache headers were checked against the local production server only.
- `README.md` names three Client Components ("menu drawer, carousel, 3D scene"). The last code commit added two more, `window-card.tsx` and `page-window.tsx`, and the sentence was not updated.
- The rule that Client Components take content as props and use `cx` instead of `cn` is a convention; nothing checks it (see 1.6).
- File naming and named exports are conventions; nothing checks them (see 1.8).
- The folder name `next-adaptive` describes the old approach. Renaming it means changing the Vercel project's Root Directory at the same moment.

## 2. Toolchain, dependencies and configuration

Every tool in the install, check and build chain moved to a current major version, the configuration moved out of the app into four small workspace packages under `tooling/`, and every dependency version now lives in one file. Nothing in this section changes what a visitor sees; it changes how the site is installed, checked and built.

### Versions at a glance

The table gives the version that was actually installed on `main` (the resolved version in `main`'s `pnpm-lock.yaml`) and the version installed now (the catalog in `pnpm-workspace.yaml`, which matches `node_modules`).

| Tool             | Before (`main`)        | After                                  | Why                                                                                                                |
| ---------------- | ---------------------- | -------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| Next.js          | 14.2.4                 | 16.4.6                                 | 14.2.4 is on a release line Next.js lists as unsupported, and npm flags it deprecated for a security vulnerability |
| React, React DOM | 18.2.0                 | 19.3.1                                 | Versions mirror the owner's current project template                                                               |
| TypeScript       | 5.1.6                  | 6.0.3                                  | Template version; not 7, because `typescript-eslint` 8.72.1 accepts `typescript >=4.8.4 <6.1.0`                    |
| Tailwind CSS     | 3.3.3                  | 4.3.5                                  | Template version                                                                                                   |
| ESLint           | 8.46.0, `.eslintrc.js` | 9.39.5, flat config                    | Template version                                                                                                   |
| Prettier         | 3.0.1                  | 3.9.10                                 | Kept and bumped                                                                                                    |
| Turborepo        | 1.10.12                | 2.11.10                                | Template version                                                                                                   |
| pnpm             | 8.6.12                 | 10.34.9                                | See "Package manager"                                                                                              |
| Node.js          | not pinned             | 26.13.0 (`.nvmrc`), `26.x` (`engines`) | See "Node.js"                                                                                                      |
| Husky            | 8.0.0                  | 9.1.7                                  | The hooks now run                                                                                                  |
| lint-staged      | 13.2.3                 | 17.6.0                                 | Kept and bumped                                                                                                    |
| commitlint       | 17.6.7                 | 21.2.4                                 | Kept and bumped                                                                                                    |
| Test runner      | none                   | Vitest 5.1.0                           | New; the tests are described elsewhere in this document                                                            |

### Package manager: pnpm 8.6.12 to 10.34.9

pnpm moved up two major versions, the stale second lockfile inside the app was deleted, and versions moved into a catalog. A catalog is a pnpm feature: a list of package versions in `pnpm-workspace.yaml`; a `package.json` then writes `"next": "catalog:"` instead of a version number.

| Item                                   | Before                                                                     | After                                                                             |
| -------------------------------------- | -------------------------------------------------------------------------- | --------------------------------------------------------------------------------- |
| `packageManager` (root `package.json`) | `pnpm@8.6.12`                                                              | `pnpm@10.34.9`                                                                    |
| Root lockfile                          | `pnpm-lock.yaml`, `lockfileVersion: '6.0'`, 5,053 lines                    | `pnpm-lock.yaml`, `lockfileVersion: '9.0'`, 5,835 lines, with a `catalogs:` block |
| Second lockfile                        | `apps/next-adaptive/pnpm-lock.yaml`, `lockfileVersion: '6.0'`, 2,728 lines | Deleted                                                                           |
| Workspace folders                      | `apps/*`, `packages/*`                                                     | `apps/*`, `tooling/*`                                                             |
| Where versions are written             | In each `package.json`; a mix of exact versions and `^` ranges             | Only in `pnpm-workspace.yaml`; every entry is an exact version                    |
| Specifiers in `package.json`           | Version numbers, one GitHub URL                                            | `catalog:`, `catalog:react19`, `workspace:*`                                      |
| Other workspace settings               | None                                                                       | `linkWorkspacePackages: true`; `publicHoistPattern` for the two Prettier plugins  |
| `.npmrc`                               | None                                                                       | None                                                                              |

- **Why 10 and not 12.** The owner's template uses pnpm 12. Vercel's build image always carries pnpm 6 to 10; it has 11 and 12 only where present and only through an explicit pin, and pnpm 12 writes a two-document lockfile that older pnpm versions cannot read. The README gives a shorter version of the same reason: pnpm 10 "is the newest major that every Vercel build image carries, and its lockfile is the format Vercel reads to pick the package manager".
- **The second lockfile was stale.** It was last touched in commit `f240ff7` ("feat(FE-002): rename app"), listed 12 packages where the app's `package.json` had 24, and recorded `next` 13.4.13 while the app asked for 14.2.4.
- **`packages/*` matched nothing.** `main` has no `packages` folder. The shared packages now live in `tooling/`.
- **The catalog.** The default catalog has 41 entries. A second, named catalog `react19` holds four: `react` and `react-dom` 19.3.1, `@types/react` and `@types/react-dom` 19.3.0. None of the six `package.json` files writes a dependency version of its own: every dependency is `catalog:`, `catalog:react19` or `workspace:*`.
- **`publicHoistPattern`.** `@ianvs/prettier-plugin-sort-imports` and `prettier-plugin-tailwindcss` are linked into the root `node_modules`, because, as the comment in the file says, Prettier loads its plugins by name from the workspace root.
- **Lockfile importers.** The new lockfile lists six projects: the root, `apps/next-adaptive`, and the four `tooling/*` packages.

### Node.js

Node was not pinned anywhere on `main`. It is now pinned in three places.

| Item                                           | Before | After              |
| ---------------------------------------------- | ------ | ------------------ |
| `.nvmrc`                                       | None   | `26.13.0`          |
| `engines` in root `package.json`               | None   | `"node": "26.x"`   |
| `engines` in `apps/next-adaptive/package.json` | None   | `"node": "26.x"`   |
| `@types/node`                                  | 20.4.8 | 26.6.6             |
| Node in CI                                     | No CI  | Read from `.nvmrc` |

The app carries its own `engines` field because Vercel reads `engines` from the project's Root Directory, which is `apps/next-adaptive`, and Vercel has retired Node 18 and 20. Several of the new tools also declare a minimum Node version in their own `engines` field: lint-staged 17.6.0 declares `node >=22.22.1`, commitlint 21.2.4 `>=22.12.0`, Next.js 16.4.6 `>=20.9.0`. The `icons` script runs a TypeScript file directly with `node scripts/generate-icons.ts`, with no extra loader.

### Dependencies of the root `package.json`

The root went from 8 to 10 `devDependencies`; it has no `dependencies` on `main` or now. The root also gained `"name": "turbo-project"`, `"engines"` and `"prettier": "@repo/prettier-config"`.

| Package                           | Before (specifier, resolved) | After         | What happened                                                                     |
| --------------------------------- | ---------------------------- | ------------- | --------------------------------------------------------------------------------- |
| `@commitlint/cli`                 | `^17.6.7`, 17.6.7            | 21.2.4        | Kept, bumped                                                                      |
| `@commitlint/config-conventional` | `^17.6.7`, 17.6.7            | 21.2.4        | Kept, bumped                                                                      |
| `@turbo/gen`                      | `^1.10.12`, 1.10.12          | Removed       | `main` has no generator configuration and nothing uses it                         |
| `husky`                           | `^8.0.0`, 8.0.0              | 9.1.7         | Kept, bumped                                                                      |
| `lint-staged`                     | `^13.2.3`, 13.2.3            | 17.6.0        | Kept, bumped; config moved to its own file                                        |
| `prettier`                        | `^3.0.1`, 3.0.1              | 3.9.10        | Kept, bumped                                                                      |
| `prettier-plugin-tailwindcss`     | `^0.4.1`, 0.4.1              | 0.8.1         | Moved into `@repo/prettier-config`                                                |
| `turbo`                           | `^1.10.12`, 1.10.12          | 2.11.10       | Kept, bumped                                                                      |
| `@repo/prettier-config`           | —                            | `workspace:*` | Added: the shared Prettier config                                                 |
| `eslint`                          | —                            | 9.39.5        | Added: the pre-commit hook runs `eslint` from the repository root                 |
| `jiti`                            | —                            | 2.7.0         | Added: ESLint needs it to load a TypeScript config file (`eslint.config.ts`)      |
| `typescript`                      | —                            | 6.0.3         | Added: `.vscode/settings.json` points the editor at `node_modules/typescript/lib` |

### Dependencies of the app (`apps/next-adaptive/package.json`)

The app went from 12 `dependencies` and 12 `devDependencies` to 10 and 21. Its version went from `0.1.0` to `0.2.0`, and it gained `"type": "module"`, `"engines"` and `"prettier": "@repo/prettier-config"`.

#### `dependencies` on `main`

| Package                    | Before (specifier, resolved)                          | After                | What happened and why                                                                            |
| -------------------------- | ----------------------------------------------------- | -------------------- | ------------------------------------------------------------------------------------------------ |
| `next`                     | `14.2.4`                                              | 16.4.6               | Kept, bumped (see the first table)                                                               |
| `react`                    | `18.2.0`                                              | 19.3.1               | Kept, bumped                                                                                     |
| `react-dom`                | `18.2.0`                                              | 19.3.1               | Kept, bumped                                                                                     |
| `@splinetool/react-spline` | `^4.0.0`, 4.0.0                                       | 4.2.0                | Kept, bumped; renders the 3D scene                                                               |
| `@splinetool/runtime`      | `^1.9.82`, 1.9.82                                     | 2.0.225              | Kept, bumped; peer dependency of the package above, never imported directly                      |
| `@splidejs/react-splide`   | `github:williamtobing/react-splide`, commit `bd53701` | Removed              | Replaced by `embla-carousel-react`; the old one was a personal GitHub fork                       |
| `clsx`                     | `^2.0.0`, 2.0.0                                       | Removed from the app | Replaced by `cn` on the server and `cx` in Client Components                                     |
| `tailwind-merge`           | `^1.14.0`, 1.14.0                                     | Removed              | Replaced by `cn`                                                                                 |
| `dayjs`                    | `^1.11.9`, 1.11.9                                     | Removed              | Replaced by `Intl.DateTimeFormat` (the time-zone defect is described elsewhere in this document) |
| `react-device-detect`      | `^2.2.3`, 2.2.3                                       | Removed              | Replaced by CSS breakpoints (described elsewhere in this document)                               |
| `react-ticker`             | `^1.3.2`, 1.3.2                                       | Removed              | Replaced by a CSS-only marquee                                                                   |
| `react-page-visibility`    | `^7.0.0`, 7.0.0                                       | Removed              | Only served the ticker                                                                           |

#### `devDependencies` on `main`

| Package                            | Before (specifier, resolved) | After                | What happened and why                                                                                                                               |
| ---------------------------------- | ---------------------------- | -------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| `typescript`                       | `5.1.6`                      | 6.0.3                | Kept, bumped                                                                                                                                        |
| `eslint`                           | `8.46.0`                     | 9.39.5               | Kept, bumped                                                                                                                                        |
| `tailwindcss`                      | `3.3.3`                      | 4.3.5                | Kept, bumped; `styles.css` imports it                                                                                                               |
| `@types/node`                      | `20.4.8`                     | 26.6.6               | Kept, bumped                                                                                                                                        |
| `@types/react`                     | `18.2.18`                    | 19.3.0               | Kept, bumped                                                                                                                                        |
| `@types/react-dom`                 | `18.2.7`                     | 19.3.0               | Kept, bumped                                                                                                                                        |
| `@types/react-page-visibility`     | `^6.4.1`, 6.4.1              | Removed              | Its library was removed                                                                                                                             |
| `@typescript-eslint/eslint-plugin` | `^6.3.0`, 6.3.0              | Removed from the app | Replaced by `typescript-eslint` 8.72.1 in `@repo/eslint-config`                                                                                     |
| `eslint-config-next`               | `^13.4.13`, 13.4.13          | Removed              | Replaced by `@next/eslint-plugin-next` 16.4.6 plus the React plugins, in `@repo/eslint-config`. It was a Next 13 config on a Next 14 app            |
| `eslint-config-prettier`           | `^9.0.0`, 9.0.0              | Removed              | Not replaced. The presets in use now switch on no layout rules such as `indent`, `quotes` or `semi`, so there is nothing of that kind to switch off |
| `postcss`                          | `8.4.27`                     | 8.5.32               | Moved into `@repo/tailwind-config`                                                                                                                  |
| `autoprefixer`                     | `10.4.14`                    | Removed              | Tailwind 4's own pipeline adds vendor prefixes (`@tailwindcss/node` depends on `lightningcss`)                                                      |

#### Added to the app

| Package                                                                                   | Version       | Kind          | Why                                                                        |
| ----------------------------------------------------------------------------------------- | ------------- | ------------- | -------------------------------------------------------------------------- |
| `cn`                                                                                      | 0.5.2         | dependency    | Class merging on the server; replaces `clsx` + `tailwind-merge`            |
| `class-variance-authority`                                                                | 0.7.1         | dependency    | `cva` for the box variants; `cx` joins classes in Client Components        |
| `embla-carousel-react`                                                                    | 8.6.0         | dependency    | The carousels                                                              |
| `simple-icons`                                                                            | 16.38.1       | dependency    | Technology and tool marks and their brand colours (CC0)                    |
| `zod`                                                                                     | 4.6.7         | dependency    | Validates the content modules when they are imported                       |
| `@repo/eslint-config`, `@repo/prettier-config`, `@repo/tailwind-config`, `@repo/tsconfig` | `workspace:*` | devDependency | The shared configuration packages                                          |
| `vitest`                                                                                  | 5.1.0         | devDependency | Test runner                                                                |
| `vite`                                                                                    | 8.3.6         | devDependency | Peer dependency of Vitest                                                  |
| `@vitejs/plugin-react`                                                                    | 6.2.1         | devDependency | JSX in tests                                                               |
| `jsdom`                                                                                   | 31.0.0        | devDependency | Browser environment for tests                                              |
| `@testing-library/react`                                                                  | 16.3.3        | devDependency | Component tests                                                            |
| `@testing-library/dom`                                                                    | 10.4.2        | devDependency | Peer dependency of `@testing-library/react`                                |
| `@testing-library/jest-dom`                                                               | 7.0.1         | devDependency | DOM matchers, loaded in `vitest.setup.ts`                                  |
| `@testing-library/user-event`                                                             | 14.6.1        | devDependency | Simulated clicks and typing                                                |
| `remixicon`                                                                               | 3.5.0         | devDependency | Source of the interface icons for `scripts/generate-icons.ts` (Apache 2.0) |
| `jiti`                                                                                    | 2.7.0         | devDependency | Lets ESLint load `eslint.config.ts`                                        |
| `prettier`                                                                                | 3.9.10        | devDependency | The app's `format` and `icons` scripts                                     |

The class-merging split is deliberate: `cn` resolves conflicting Tailwind classes and its tables weigh about 25 kB gzipped, so it stays on the server; Client Components use `cx`, which only joins strings. `cx` is `clsx` under another name (`class-variance-authority` exports `cx = clsx`), so `clsx` 2.1.1 is still in the lockfile as a dependency of that package. `tailwind-merge`, `dayjs`, `react-device-detect`, `react-ticker`, `react-page-visibility` and the Splide fork are gone from the lockfile entirely.

#### Dependencies of the new `tooling/*` packages

| Package                 | Dependencies                                                                                                                                                                                                                                                                                                                                                                  |
| ----------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `@repo/eslint-config`   | `@eslint/compat` 2.1.1, `@eslint/js` 9.39.5, `@next/eslint-plugin-next` 16.4.6, `eslint-plugin-import` 2.32.0, `eslint-plugin-jsx-a11y` 6.10.2, `eslint-plugin-react` 7.37.5, `eslint-plugin-react-hooks` 7.1.1, `eslint-plugin-turbo` 2.11.10, `typescript-eslint` 8.72.1. Dev: `@repo/prettier-config`, `@repo/tsconfig`, `@types/node`, `eslint`, `prettier`, `typescript` |
| `@repo/prettier-config` | `@ianvs/prettier-plugin-sort-imports` 4.7.1, `prettier` 3.9.10, `prettier-plugin-tailwindcss` 0.8.1                                                                                                                                                                                                                                                                           |
| `@repo/tailwind-config` | `@tailwindcss/postcss` 4.3.5, `postcss` 8.5.32, `tailwindcss` 4.3.5. Dev: `@repo/prettier-config`, `prettier`                                                                                                                                                                                                                                                                 |
| `@repo/tsconfig`        | None                                                                                                                                                                                                                                                                                                                                                                          |

### Turborepo 1 to 2

Turborepo is the task runner that runs a script in every workspace and caches the result. Version 2 renames the `pipeline` key to `tasks` and hides undeclared environment variables from tasks by default ("strict" mode; version 1 was "loose"). `turbo.json` was rewritten for both.

| Key                    | Before                            | After                                                               |
| ---------------------- | --------------------------------- | ------------------------------------------------------------------- |
| `$schema`              | `https://turbo.build/schema.json` | `https://turborepo.dev/schema.json`                                 |
| Task map               | `pipeline`                        | `tasks`                                                             |
| `ui`                   | Not set                           | `"tui"` (the terminal interface)                                    |
| `globalDependencies`   | `["**/.env.*local"]`              | Removed                                                             |
| `globalPassThroughEnv` | Not set                           | `["NODE_ENV", "CI", "VERCEL", "VERCEL_ENV", "npm_lifecycle_event"]` |

| Task        | Before                                                         | After                                                                                     |
| ----------- | -------------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| `build`     | `dependsOn: ["^build"]`; outputs `.next/**`, `!.next/cache/**` | Same `dependsOn`; outputs `.next/**`, `!.next/cache/**`, `!.next/dev/**`, `next-env.d.ts` |
| `dev`       | `cache: false`, `persistent: true`                             | Unchanged                                                                                 |
| `lint`      | `outputs: []`                                                  | `dependsOn: ["^topo"]`; outputs `.cache/.eslintcache`                                     |
| `format`    | `outputs: []`                                                  | Outputs `.cache/.prettiercache`; `outputLogs: "new-only"`                                 |
| `typecheck` | Did not exist                                                  | `dependsOn: ["^topo"]`; outputs `.cache/tsbuildinfo.json`                                 |
| `test`      | Did not exist                                                  | `outputs: []`                                                                             |
| `clean`     | Did not exist                                                  | `cache: false`                                                                            |
| `topo`      | Did not exist                                                  | `dependsOn: ["^topo"]`                                                                    |

- **`globalPassThroughEnv`** is a list of environment variables that every task may read without the value becoming part of the cache key. It is needed because of strict mode. The app itself reads no environment variable now; on `main` the `/ngrok-test` page read `NEXT_PUBLIC_NGROK_TEST_URL`, which `turbo.json` did not declare.
- **`topo`** is what Turborepo's documentation calls a Transit Node: no workspace has a `topo` script, so it runs nothing, but `lint` and `typecheck` depend on it (`^topo`), which makes their cache aware of changes in the workspace packages they use (for example `@repo/eslint-config`) while the tasks still run in parallel.
- **`!.next/dev/**`**: the Next 16 development server keeps its own output in `.next/dev`, next to a production build; it is kept out of the cached build output.
- **`next-env.d.ts`** is generated and git-ignored, so it is stored as a build output and comes back on a cache hit.
- **Which workspaces a task reaches**: `build`, `dev`, `lint` and `test` exist only in the app; `typecheck` in the app and `@repo/eslint-config`; `format` and `clean` in the app and in the `eslint`, `prettier` and `tailwind` packages. `@repo/tsconfig` has no scripts.
- Turborepo 2 also includes the root `engines` field in its cache key, so a change of the `engines` value invalidates the cache.

### New workspace packages in `tooling/`

On `main` all configuration sat in the app folder or the root. It is now four private packages that workspaces list as `workspace:*` dependencies.

| File                                 | What it configures                                                                                                                                                                 |
| ------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `tooling/eslint/package.json`        | `@repo/eslint-config`; exports `./base`, `./react`, `./nextjs`; scripts `clean`, `format`, `typecheck`                                                                             |
| `tooling/eslint/base.ts`             | Ignores, core and TypeScript rules, the code-style rules, parser options (see "ESLint")                                                                                            |
| `tooling/eslint/react.ts`            | React, React Hooks and accessibility (`jsx-a11y`) rules for `.ts` and `.tsx`                                                                                                       |
| `tooling/eslint/nextjs.ts`           | The `recommended` and `core-web-vitals` rules of `@next/eslint-plugin-next`                                                                                                        |
| `tooling/eslint/types.d.ts`          | Type declarations for three plugins that ship none: `eslint-plugin-import`, `eslint-plugin-jsx-a11y`, `@next/eslint-plugin-next`. Needed because the config files are type-checked |
| `tooling/eslint/tsconfig.json`       | Extends `@repo/tsconfig/base.json`, adds `types: ["node"]`                                                                                                                         |
| `tooling/prettier/package.json`      | `@repo/prettier-config`; exports `.` (the file `./index.js`); scripts `clean`, `format`                                                                                            |
| `tooling/prettier/index.js`          | All Prettier options and both plugins (see "Prettier")                                                                                                                             |
| `tooling/tailwind/package.json`      | `@repo/tailwind-config`; exports `./postcss-config`; scripts `clean`, `format`                                                                                                     |
| `tooling/tailwind/postcss-config.js` | One PostCSS plugin, `@tailwindcss/postcss`                                                                                                                                         |
| `tooling/typescript/package.json`    | `@repo/tsconfig`; `files: ["*.json"]`; no scripts, no dependencies                                                                                                                 |
| `tooling/typescript/base.json`       | The compiler options every workspace extends (see "TypeScript")                                                                                                                    |

`@repo/tailwind-config` holds only the PostCSS setup. The theme itself is in the app, in `src/app/styles.css`.

### ESLint 8 to 9

The old config was one legacy `.eslintrc.js` in the app that extended five presets and set six rules, three of them only as warnings. The new one is a flat config (ESLint 9's format: one `eslint.config.*` file that exports a list of config objects), written in TypeScript, type-aware, and with no warnings allowed.

#### Before: `apps/next-adaptive/.eslintrc.js`

- Plugin: `@typescript-eslint`.
- Extends: `next`, `next/core-web-vitals`, `eslint:recommended`, `plugin:@typescript-eslint/recommended`, `prettier`.
- Script: `eslint "**/*.{js,jsx,ts,tsx}"`, with no warning limit, so a warning never failed anything. A second script, `lint:next`, ran `next lint`.

| Rule set in the file                | Before | After                                     |
| ----------------------------------- | ------ | ----------------------------------------- |
| `arrow-body-style`                  | error  | error                                     |
| `react/no-unknown-property`         | error  | error                                     |
| `@typescript-eslint/no-unused-vars` | warn   | error; names starting with `_` are exempt |
| `no-unused-vars`                    | off    | off (the TypeScript rule replaces it)     |
| `no-console`                        | warn   | error, with one file-scoped exception     |
| `no-alert`                          | warn   | error                                     |

#### After: `apps/next-adaptive/eslint.config.ts`

The app's file combines an ignore for `.next/**`, then `baseConfig`, `reactConfig` and `nextjsConfig` from `@repo/eslint-config`, then two small objects of its own (below). The script is `eslint --max-warnings 0`.

Presets in use:

- `base.ts`: `eslint.configs.recommended`; `typescript-eslint` `recommended`, `recommendedTypeChecked` and `stylisticTypeChecked`. "Type-checked" rules ask the TypeScript compiler for types (`parserOptions.projectService: true`), which lets them catch, for example, a promise that nobody awaits.
- `react.ts`: `eslint-plugin-react` `flat.recommended` and `flat['jsx-runtime']`; `eslint-plugin-react-hooks` `flat['recommended-latest']`; `eslint-plugin-jsx-a11y` `flatConfigs.recommended`.
- `nextjs.ts`: `@next/eslint-plugin-next` `recommended` and `core-web-vitals`.

Rules the shared config sets explicitly. All are at `error` except the two marked off:

| Rule                                             | Setting                                          | Purpose                                                               |
| ------------------------------------------------ | ------------------------------------------------ | --------------------------------------------------------------------- |
| `turbo/no-undeclared-env-vars`                   | error                                            | An environment variable used in code must be declared in `turbo.json` |
| `@typescript-eslint/no-explicit-any`             | error                                            | No `any`                                                              |
| `@typescript-eslint/no-non-null-assertion`       | error                                            | No `!` assertions                                                     |
| `@typescript-eslint/no-unnecessary-condition`    | `allowConstantLoopConditions: true`              | No checks the types prove pointless                                   |
| `@typescript-eslint/no-unused-vars`              | `argsIgnorePattern` and `varsIgnorePattern` `^_` | No unused names                                                       |
| `@typescript-eslint/no-misused-promises`         | `checksVoidReturn.attributes: false`             | Async handlers allowed in JSX attributes only                         |
| `@typescript-eslint/consistent-type-imports`     | `inline-type-imports`                            | `import { type Foo, bar }`                                            |
| `import/consistent-type-specifier-style`         | `prefer-inline`                                  | Same, from the import plugin                                          |
| `@typescript-eslint/consistent-type-definitions` | off                                              | `type` and `interface` both allowed                                   |
| `func-style`                                     | `expression`                                     | Functions are expressions, not declarations                           |
| `prefer-arrow-callback`                          | error                                            | Arrow callbacks                                                       |
| `arrow-body-style`                               | error                                            | No braces around a single returned expression                         |
| `no-restricted-syntax`                           | `ClassDeclaration, ClassExpression`              | No classes                                                            |
| `no-console`                                     | error                                            | No console calls                                                      |
| `no-alert`                                       | error                                            | No `alert`, `confirm`, `prompt`                                       |
| `react/prop-types`                               | off                                              | TypeScript checks props                                               |
| `react/no-unknown-property`                      | error                                            | Unknown DOM attributes are caught                                     |
| `react/function-component-definition`            | arrow functions                                  | Components are arrow functions                                        |
| `react-hooks/exhaustive-deps`                    | error                                            | A stale dependency list is an error, not a warning                    |

Counted with `eslint --print-config` for `src/app/page.tsx`, 245 rules are configured: 193 at `error`, 16 at `warn`, 36 off. The 193 errors are 52 core rules, 66 `@typescript-eslint`, 19 `react`, 15 `react-hooks`, 31 `jsx-a11y`, 8 `@next/next`, 1 `turbo` and 1 `import`. The 16 warnings are 14 `@next/next` rules (including `no-img-element`) and 2 `react-hooks` rules; because of `--max-warnings 0` they fail `pnpm lint` too. `reportUnusedDisableDirectives` is on, and the source contains no `eslint-disable` comment.

The app's own two objects:

- `settings.next.rootDir` is set to the app folder, because the pre-commit hook runs ESLint from the repository root and the Next.js rules look for the app from there.
- **The `no-console` exception.** `no-console` is switched off for exactly two files, `src/lib/unsupported-layer-reports.ts` and its test. That module's whole job is to wrap `console.error`: while the 3D scene loads, the Spline runtime calls `console.error` 117 times for layers of type "Drawing" that it cannot draw, and the Next.js development overlay showed them as "6 Issues". The module drops exactly those reports and passes everything else through. Every other file keeps the rule at `error` (checked: `src/lib/utils.ts` reports it as error, the exempt module and its test as off).

What ESLint ignores or does not reach: everything the root `.gitignore` ignores (read with `includeIgnoreFile`), every `*.config.*` file, and `.next/**`. Only the app has a `lint` script, so the files in `tooling/` and the root `.mjs` config files are formatted and, for `tooling/eslint`, type-checked, but not linted.

### Prettier

Prettier stayed on major version 3, but the config moved from the root file `prettier.config.cjs` to the package `@repo/prettier-config` (`tooling/prettier/index.js`), which five `package.json` files reference with `"prettier": "@repo/prettier-config"`.

| Option                         | Before                        | After                                                                |
| ------------------------------ | ----------------------------- | -------------------------------------------------------------------- |
| `singleQuote`                  | `true`                        | `true`                                                               |
| `printWidth`                   | `80`                          | `100`                                                                |
| `tabWidth`                     | `2`                           | Not set (Prettier's default is 2)                                    |
| `trailingComma`                | `'es5'`                       | `'es5'`                                                              |
| `endOfLine`                    | `'crlf'`                      | `'lf'`                                                               |
| `plugins`                      | `prettier-plugin-tailwindcss` | `@ianvs/prettier-plugin-sort-imports`, `prettier-plugin-tailwindcss` |
| `tailwindStylesheet`           | Not set                       | Absolute path to `apps/next-adaptive/src/app/styles.css`             |
| `tailwindFunctions`            | Not set                       | `['cn', 'cva', 'cx']`                                                |
| `importOrder`                  | Not set                       | See below                                                            |
| `importOrderParserPlugins`     | Not set                       | `['typescript', 'jsx', 'decorators-legacy']`                         |
| `importOrderTypeScriptVersion` | Not set                       | `'5.0.0'`                                                            |

- **`endOfLine`.** The old value was `'crlf'` although every tracked file on `main` used LF (no tracked file contains a carriage return), so the old `format` script, which wrote files, would have rewritten the line endings of every file it matched.
- **Tailwind class sorting.** `prettier-plugin-tailwindcss` sorts class names in the order Tailwind emits them. With Tailwind 4 it must be told where the stylesheet is (`tailwindStylesheet`) so that the site's own colours and shadows sort like built-in utilities. `tailwindFunctions` makes it also sort classes inside calls to `cn`, `cva` and `cx`.
- **Why the path is absolute.** The plugin resolves the path relative to the Prettier config file. Here every workspace loads the config through its own `package.json`, so a relative path would point somewhere different in each workspace. The config builds an absolute path from its own location with `fileURLToPath(new URL('../../apps/next-adaptive/src/app/styles.css', import.meta.url))`.
- **Before**, the option for the Tailwind 3 config (`tailwindConfig`) was not set, and the Tailwind config sat in `apps/next-adaptive/`, not next to `prettier.config.cjs`.
- **Import sorting** is new. The order is: `react`; `next`; other packages; a blank line; `@repo/*`; a blank line; `~/` imports; then relative imports. There is no separate group for type imports: they stay inline (`import { type Foo, bar }`), as ESLint requires.

`pnpm exec prettier --check .` run from the root passes on the current tree.

### TypeScript 5.1.6 to 6.0.3

The app's `tsconfig.json` shrank to a few lines that extend `@repo/tsconfig/base.json`. Two strictness options were added and the compile target moved from ES5 to ES2022.

| Option                             | Before (`apps/next-adaptive/tsconfig.json`)                   | After (effective)                      | Set in                                               |
| ---------------------------------- | ------------------------------------------------------------- | -------------------------------------- | ---------------------------------------------------- |
| `extends`                          | —                                                             | `@repo/tsconfig/base.json`             | app                                                  |
| `target`                           | `es5`                                                         | `ES2022`                               | base                                                 |
| `lib`                              | `dom`, `dom.iterable`, `esnext`                               | `ES2022`, `dom`, `dom.iterable`        | app (base: `ES2022`)                                 |
| `module`                           | `esnext`                                                      | `Preserve`                             | base                                                 |
| `moduleResolution`                 | `bundler`                                                     | `Bundler`                              | base                                                 |
| `moduleDetection`                  | Not set                                                       | `force`                                | base                                                 |
| `strict`                           | `true`                                                        | `true`                                 | base                                                 |
| `noUncheckedIndexedAccess`         | Not set                                                       | `true`                                 | base                                                 |
| `allowJs`                          | `true`                                                        | `true`                                 | base                                                 |
| `checkJs`                          | Not set                                                       | `true`                                 | base                                                 |
| `skipLibCheck`                     | `true`                                                        | `true`                                 | base                                                 |
| `esModuleInterop`                  | `true`                                                        | `true`                                 | base                                                 |
| `resolveJsonModule`                | `true`                                                        | `true`                                 | base                                                 |
| `isolatedModules`                  | `true`                                                        | `true`                                 | base                                                 |
| `noEmit`                           | `true`                                                        | `true`                                 | base                                                 |
| `incremental`                      | `true`                                                        | `true`                                 | base                                                 |
| `tsBuildInfoFile`                  | Not set                                                       | `${configDir}/.cache/tsbuildinfo.json` | base                                                 |
| `forceConsistentCasingInFileNames` | `true`                                                        | Not set; on by default in TypeScript 6 | —                                                    |
| `jsx`                              | `preserve`                                                    | `preserve`                             | app                                                  |
| `plugins`                          | `next`                                                        | `next`                                 | app                                                  |
| `paths`                            | `@/*` to `./*`                                                | `~/*` to `./src/*`                     | app                                                  |
| `include`                          | `next-env.d.ts`, `**/*.ts`, `**/*.tsx`, `.next/types/**/*.ts` | `.`, `.next/types/**/*.ts`             | app                                                  |
| `exclude`                          | `node_modules`                                                | `node_modules`                         | app (base: `node_modules`, `build`, `dist`, `.next`) |

- `noUncheckedIndexedAccess` makes `array[i]` have the type `T | undefined`, so code must handle a missing element.
- The old `target: es5` could not have stayed as it was: TypeScript 6.0.3 rejects it with error TS5107 ("deprecated and will stop functioning in TypeScript 7.0") unless the error is silenced with `"ignoreDeprecations": "6.0"`.
- The import alias changed from `@/` (the app root) to `~/` (the new `src` folder). `vitest.config.ts` defines the same alias.
- `main` had no `typecheck` script; types were checked only inside `next build`. Now `pnpm typecheck` runs `next typegen && tsc --noEmit` in the app (`next typegen` writes the route types that `next-env.d.ts` imports) and `tsc --noEmit` in `@repo/eslint-config`.

### Tailwind CSS 3 to 4: from a JavaScript config to a CSS theme

Tailwind 4 is configured in CSS. The two files `apps/next-adaptive/tailwind.config.ts` and `apps/next-adaptive/theme.config.ts` were deleted, and `apps/next-adaptive/app/globals.css` was replaced by `apps/next-adaptive/src/app/styles.css`, which now holds the whole theme.

| Item                         | Before                                                                                                                         | After                                                                                                 |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------- |
| Entry                        | `@tailwind base; @tailwind components; @tailwind utilities;`                                                                   | `@import 'tailwindcss';`                                                                              |
| Where classes are looked for | `content`: `./pages/**`, `./components/**`, `./modules/**`, `./app/**` (`pages` did not exist)                                 | No list; Tailwind 4 finds the source files itself                                                     |
| Colours                      | `theme.extend.colors` spread from `palette` in `theme.config.ts`: 27 colours                                                   | 14 `--color-*` variables in `@theme`                                                                  |
| Colour names                 | camelCase: `bg-daisyBush`                                                                                                      | kebab-case: `bg-daisy-bush`                                                                           |
| Colours in components        | 36 source files imported `palette` from `theme.config.ts` to use hex strings in props and SVG fills                            | Classes, or `var(--color-…)` in CSS                                                                   |
| Font                         | `fontFamily.sans: ['var(--font-plus-jakarta-sans)']`, no fallback                                                              | `--font-sans: var(--font-plus-jakarta-sans), ui-sans-serif, system-ui, sans-serif` in `@theme inline` |
| Shadows                      | 36 `boxShadow` entries                                                                                                         | 3 `--shadow-neu-*` variables                                                                          |
| Animations                   | `spin-2s`                                                                                                                      | `spin-slow`, `marquee`, `window-pop`                                                                  |
| `variants`                   | `extend: { animation: ['hover','focus'], filter: ['hover','focus'] }`, a setting from Tailwind 2 that Tailwind 3 does not need | Removed                                                                                               |
| `plugins`                    | `[]`                                                                                                                           | None                                                                                                  |

#### The palette

Fourteen colours were kept with the same values (the hex digits are now lower case) and thirteen were dropped. The comment group "original" became "accent" and "external" became "brands shown in the 'Built for' strip".

| Old name           | Hex       | New variable            | Status                                                                  |
| ------------------ | --------- | ----------------------- | ----------------------------------------------------------------------- |
| `pureWhite`        | `#FFFFFF` | `--color-pure-white`    | Kept                                                                    |
| `myWhite`          | `#EAEEFF` | `--color-my-white`      | Kept                                                                    |
| `grayChateau`      | `#98A0A8` | `--color-gray-chateau`  | Kept                                                                    |
| `brightGray`       | `#424756` | `--color-bright-gray`   | Kept                                                                    |
| `darkGunmetal`     | `#182730` | `--color-dark-gunmetal` | Kept                                                                    |
| `bunker`           | `#101820` | `--color-bunker`        | Kept                                                                    |
| `portage`          | `#879BE8` | `--color-portage`       | Kept                                                                    |
| `dullLavender`     | `#A387E8` | `--color-dull-lavender` | Kept                                                                    |
| `daisyBush`        | `#41228E` | `--color-daisy-bush`    | Kept                                                                    |
| `chalky`           | `#E8D487` | `--color-chalky`        | Kept                                                                    |
| `kuponBlue`        | `#64B0F4` | `--color-kupon-blue`    | Kept                                                                    |
| `retailBlue`       | `#2A3588` | `--color-retail-blue`   | Kept                                                                    |
| `mitraWhite`       | `#FFFAFB` | `--color-mitra-white`   | Kept                                                                    |
| `axiataBlue`       | `#164396` | `--color-axiata-blue`   | Kept                                                                    |
| `mirage`           | `#1C2030` | —                       | Dropped; not used anywhere on `main`                                    |
| `skyBlue`          | `#87CBE8` | —                       | Dropped; used by the page loader and one transparent element, both gone |
| `jmGreen`          | `#006664` | —                       | Dropped; only inside one logo component, now a static SVG file          |
| `jmYellow`         | `#F9B023` | —                       | Dropped; same logo                                                      |
| `nextBlack`        | `#010100` | —                       | Dropped; hover colour of a tech-stack tile                              |
| `reactBlue`        | `#60DBFB` | —                       | Dropped; same                                                           |
| `typescriptBlue`   | `#3178C6` | —                       | Dropped; same                                                           |
| `javascriptYellow` | `#FCDD01` | —                       | Dropped; same                                                           |
| `laravelOrange`    | `#F9322C` | —                       | Dropped; same                                                           |
| `tailwindBlue`     | `#0EA4E8` | —                       | Dropped; same                                                           |
| `vueGreen`         | `#43B882` | —                       | Dropped; same                                                           |
| `vsCodeBlue`       | `#007ACC` | —                       | Dropped; one use in the desktop home page                               |
| `spotifyGreen`     | `#1DB954` | —                       | Dropped; only inside the Spotify logo component                         |

Only `mirage` was unused on `main`. The other twelve were in use there and became unnecessary in the rewrite: tech-stack tiles and tool marks now take their colour from the Simple Icons data (tech-stack tiles through a `--brand` CSS variable set on each tile, tool marks through an inline `color` style), and the company logos are SVG files that carry their own colours.

Two places still repeat palette values in TypeScript because CSS variables cannot reach them: `themeColor` and `backgroundColor` in `src/config/site.ts` (browser UI and generated images) and three colours in `src/app/opengraph-image.tsx`. A comment in `site.ts` says to keep them equal to the CSS variables; nothing enforces it.

#### Shadows

Before, `tailwind.config.ts` generated one class per colour and size: 12 colours times 3 sizes, 36 classes named `shadow-neu-<colour>-<size>`. Four of them were used on `main` (`shadow-neu-chalky-4`, `shadow-neu-bunker-4`, `-5`, `-6`).

Now there are three sizes and the colour is a separate class:

```css
--shadow-neu-4: 4px 4px 0 var(--color-bunker);
--shadow-neu-5: 5px 5px 0 var(--color-bunker);
--shadow-neu-6: 6px 6px 0 var(--color-bunker);
```

`shadow-neu-4` gives a `bunker` shadow; `shadow-neu-4 shadow-chalky` gives a `chalky` one, using Tailwind's ordinary shadow-colour utilities (in the built CSS the class reads `4px 4px 0 var(--tw-shadow-color,var(--color-bunker))`). So `shadow-neu-chalky-4` became `shadow-neu-4 shadow-chalky`, and `shadow-neu-bunker-6` became `shadow-neu-6`. `src/lib/utils.ts` tells `cn` that `neu-4`, `neu-5` and `neu-6` are shadow sizes, so that it does not mistake them for a shadow colour and drop one of the two classes.

#### Animations and keyframes

| Name                 | Before                                                  | After                                             | Used by                                                      |
| -------------------- | ------------------------------------------------------- | ------------------------------------------------- | ------------------------------------------------------------ |
| `animate-spin-2s`    | `spin 2s linear infinite`                               | Removed                                           | The page-loader spinner (four icons), which no longer exists |
| `animate-spin-slow`  | Written inline as `animate-[spin_100s_linear_infinite]` | `--animate-spin-slow: spin 100s linear infinite`  | The React mark in the tech stack                             |
| `animate-marquee`    | — (the `react-ticker` library)                          | `--animate-marquee: marquee 40s linear infinite`  | The "Built for" strip                                        |
| `animate-window-pop` | —                                                       | `--animate-window-pop: window-pop 150ms ease-out` | A window card popping out                                    |

Two keyframes are defined inside `@theme`. `marquee` moves each copy of the strip left by its own width plus the gap between copies (`translateX(calc(-100% - var(--marquee-gap, 0px)))`). `window-pop` starts at `scale: 0.96` and `opacity: 0`; it uses the `scale` property, not `transform`, because dragging a window sets `transform`. The built-in `animate-pulse` is still used.

#### What `@theme inline` is for

A value in a plain `@theme` block becomes a CSS variable on `:root`, and utilities refer to that variable. The font variable `--font-plus-jakarta-sans` is set by `next/font` on `<body>`, where `:root` cannot see it. `@theme inline` tells Tailwind to write the value into the utility itself. In the built CSS the class reads `.font-sans{font-family:var(--font-plus-jakarta-sans), ui-sans-serif, system-ui, sans-serif}` and no `--font-sans` variable exists.

#### Base styles

| Rule                    | Before (`app/globals.css`)                                    | After (`src/app/styles.css`)                                                 |
| ----------------------- | ------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| `body`                  | `bg-grayChateau`                                              | `bg-gray-chateau text-bunker`                                                |
| `h1, h2, h3, p`         | `text-bunker`                                                 | Removed; the colour is inherited from `body`                                 |
| `a`                     | `no-underline`                                                | Removed                                                                      |
| `::selection`           | `bg-daisyBush text-pureWhite`, plus a `::-moz-selection` copy | `bg-daisy-bush text-pure-white`, one rule                                    |
| `:focus-visible`        | —                                                             | A 2px `daisy-bush` outline with a 2px offset, everywhere                     |
| `footer :focus-visible` | —                                                             | The outline turns `chalky`, because the purple disappears on the dark footer |

The focus ring is described in more detail elsewhere in this document.

### PostCSS

| Item    | Before                                           | After                                                                                                  |
| ------- | ------------------------------------------------ | ------------------------------------------------------------------------------------------------------ |
| File    | `apps/next-adaptive/postcss.config.js`, CommonJS | Same path, an ES module of one line: `export { default } from '@repo/tailwind-config/postcss-config';` |
| Plugins | `tailwindcss`, `autoprefixer`                    | `@tailwindcss/postcss`                                                                                 |

### `next.config`

| Item              | Before                                                                  | After                                                        |
| ----------------- | ----------------------------------------------------------------------- | ------------------------------------------------------------ |
| File              | `apps/next-adaptive/next.config.js`, CommonJS, typed by a JSDoc comment | `apps/next-adaptive/next.config.ts`, typed with `NextConfig` |
| `images.domains`  | `['res.cloudinary.com']`                                                | Removed                                                      |
| `poweredByHeader` | Not set (Next.js default: `true`)                                       | `false`                                                      |

`images.domains` allowed `next/image` to load the tech-stack logos from Cloudinary. Those marks are now inline SVG paths from Simple Icons, and `next/image` only loads the local SVG files in `src/assets/brands`, so no remote host is needed. (Next 16 also marks `images.domains` as deprecated in favour of `images.remotePatterns`.) `poweredByHeader: false` stops the `x-powered-by: Next.js` response header; the responses of the local development server carry no such header.

### Git hooks: Husky 8 to 9, lint-staged, commitlint

On `main` the hooks existed but never ran. They run now, and they do less work per commit than the old configuration asked for.

#### Husky and the two hook files

| Item                    | Before                                                                             | After                              |
| ----------------------- | ---------------------------------------------------------------------------------- | ---------------------------------- |
| Husky                   | 8.0.0                                                                              | 9.1.7                              |
| `prepare` script        | `husky install`                                                                    | `husky`                            |
| File mode of both hooks | `100644`, not executable                                                           | `100755`                           |
| `.husky/pre-commit`     | `#!/usr/bin/env sh`, a line loading `_/husky.sh`, then `npx lint-staged`           | `pnpm exec lint-staged`            |
| `.husky/commit-msg`     | Same two header lines, then `npx --no -- commitlint --edit ${1}`                   | `pnpm exec commitlint --edit "$1"` |
| Effect                  | Git skipped both hooks on macOS and Linux, so lint-staged and commitlint never ran | Both run on every commit           |

Husky 9 hook files are plain command lists. `husky` (run by `prepare` after every install) points git's `core.hooksPath` at the generated, git-ignored folder `.husky/_`, whose wrappers start each hook file with `sh -e`. Husky 9 labels the two old header lines as deprecated and says they will fail in version 10. Where there is no `.git` folder, `husky` prints a message and still exits with code 0, so `prepare` does not break an install outside a git checkout.

#### lint-staged

lint-staged runs commands on the files staged for a commit. Its config moved from a `lint-staged` key in the root `package.json` to `lint-staged.config.mjs`.

|        | Files                                 | Commands                                                                                                                      |
| ------ | ------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| Before | `apps/next-adaptive/**/*.{ts,tsx}`    | `turbo run lint --`, then `turbo run format -- -w`                                                                            |
| Before | `apps/**/*.{json,css,sass,scss,md}`   | `turbo run format -- -w`                                                                                                      |
| Before | `*.{json,md}`                         | `turbo run format -- -w`                                                                                                      |
| After  | `apps/**/*.{ts,tsx}`                  | `eslint --flag v10_config_lookup_from_file --fix --max-warnings 0 --no-warn-ignored <files>`, then `prettier --write <files>` |
| After  | `tooling/**/*.ts`                     | `prettier --write`                                                                                                            |
| After  | `*.{js,mjs,cjs,json,css,md,yaml,yml}` | `prettier --write --ignore-unknown`                                                                                           |

- **Before, as written** (read from the configuration, not executed), the staged file names were handed to `turbo run`, which passes them on to the app's `lint` and `format` scripts next to those scripts' own globs. A commit would therefore have linted and rewritten the whole app, with CRLF line endings. None of that happened, because the hooks did not run.
- **Now** only the staged files are touched. ESLint is called directly, not through Turborepo.
- `--flag v10_config_lookup_from_file` makes ESLint look for the config file starting from each linted file. The hook runs in the repository root, which has no ESLint config; with the flag, a file in `apps/next-adaptive` finds `apps/next-adaptive/eslint.config.ts`.
- `--no-warn-ignored` keeps a staged but ignored file (any `*.config.*` file) from producing a warning, which `--max-warnings 0` would turn into a failed commit.
- `tooling/*` is only formatted: it has no ESLint config of its own, since it is the config.

#### commitlint

| Item                   | Before                                                                                | After                           |
| ---------------------- | ------------------------------------------------------------------------------------- | ------------------------------- |
| File                   | `commitlint.config.cjs`                                                               | `commitlint.config.mjs`         |
| Preset                 | `@commitlint/config-conventional`                                                     | Unchanged                       |
| Allowed types          | `build`, `chore`, `docs`, `feat`, `fix`, `perf`, `refactor`, `temp`, `test`, `vercel` | The same ten plus `ci`          |
| `body-max-line-length` | `[0]` (off)                                                                           | `[0, 'always', Infinity]` (off) |

Checked with the installed commitlint: `ci: …` passes, `style: …` is rejected with the list of eleven types, a message without a type is rejected, and a 200-character body line passes.

### Scripts

`main` had no `typecheck`, no `test`, and no way to check formatting without rewriting files. Both `package.json` files now separate checking from fixing.

#### Root `package.json`

| Script             | Before                             | After                                                                                         |
| ------------------ | ---------------------------------- | --------------------------------------------------------------------------------------------- |
| `prepare`          | `husky install`                    | `husky`                                                                                       |
| `build`            | `turbo run build`                  | `turbo run build`                                                                             |
| `dev`              | `turbo run dev`                    | `turbo run dev --continue`                                                                    |
| `lint`             | `turbo run lint`                   | `turbo run lint --continue -- --cache --cache-location .cache/.eslintcache`                   |
| `lint:fix`         | —                                  | `turbo run lint --continue -- --fix --cache --cache-location .cache/.eslintcache`             |
| `format`           | `turbo run format` (rewrote files) | `turbo run format --continue -- --cache --cache-location .cache/.prettiercache` (checks only) |
| `format:fix`       | —                                  | `turbo run format --continue -- --write --cache --cache-location .cache/.prettiercache`       |
| `typecheck`        | —                                  | `turbo run typecheck`                                                                         |
| `test`             | —                                  | `turbo run test`                                                                              |
| `clean`            | —                                  | `git clean -xdf node_modules`                                                                 |
| `clean:workspaces` | —                                  | `turbo run clean`                                                                             |

#### App `apps/next-adaptive/package.json`

| Script       | Before                                        | After                                                                              |
| ------------ | --------------------------------------------- | ---------------------------------------------------------------------------------- |
| `dev`        | `next dev`                                    | `next dev`                                                                         |
| `build`      | `next build`                                  | `next build`                                                                       |
| `start`      | `next start`                                  | `next start`                                                                       |
| `lint`       | `eslint "**/*.{js,jsx,ts,tsx}"`               | `eslint --max-warnings 0`                                                          |
| `lint:next`  | `next lint`                                   | Removed; the Next 16 command line has no `lint` command                            |
| `format`     | `prettier -w "**/*.{js,jsx,ts,tsx,json,css}"` | `prettier --check . --ignore-path ../../.gitignore`                                |
| `typecheck`  | —                                             | `next typegen && tsc --noEmit`                                                     |
| `test`       | —                                             | `vitest run`                                                                       |
| `test:watch` | —                                             | `vitest`                                                                           |
| `icons`      | —                                             | `node scripts/generate-icons.ts && prettier --write src/components/icons/paths.ts` |
| `clean`      | —                                             | `git clean -xdf .cache .next .turbo node_modules`                                  |

The tooling packages have `clean` and `format` (`eslint`, `prettier`, `tailwind`) and `typecheck` (`eslint` only). ESLint, Prettier and TypeScript each keep a cache file in the workspace's git-ignored `.cache` folder. `next build` now runs with Turbopack (the build log reads "Next.js 16.4.6 (Turbopack)").

One gap: the workspace `format` scripts only see their own folder, so `pnpm format` does not check root-level files or `tooling/typescript`. `pnpm exec prettier --check .` from the root covers everything, and that is the command CI uses.

### CI workflow (new)

`main` had no workflow. `.github/workflows/ci.yml` adds one job that runs the same checks as a developer would locally.

- **Triggers:** every pull request, and every push to `main`.
- **Concurrency:** group `ci-${{ github.ref }}` with `cancel-in-progress: true`, so a new push cancels the run still in progress for the same branch.
- **Permissions:** `contents: read`.
- **Job:** `check` ("Lint, typecheck, test and build"), `ubuntu-latest`, 15-minute timeout.

| Step                                | What it does                                                                            |
| ----------------------------------- | --------------------------------------------------------------------------------------- |
| 1. `actions/checkout@v7`            | Checks out the code                                                                     |
| 2. `pnpm/action-setup@v6`           | Installs pnpm, taking the version from `packageManager`                                 |
| 3. `actions/setup-node@v7`          | Installs the Node version in `.nvmrc`, with the pnpm cache                              |
| 4. `pnpm install --frozen-lockfile` | Installs exactly what the lockfile says; fails if the lockfile is out of date           |
| 5. `pnpm exec prettier --check .`   | Format check from the root, so root-level files are included                            |
| 6. `pnpm lint`                      | ESLint, no warnings allowed                                                             |
| 7. `pnpm typecheck`                 | `next typegen`, then `tsc --noEmit` in the app; `tsc --noEmit` in `@repo/eslint-config` |
| 8. `pnpm test`                      | Vitest (76 tests in 13 files)                                                           |
| 9. `pnpm build`                     | Production build                                                                        |

The workflow has not run yet: the branch exists only locally (there is no `origin/hot-main/FE-030`). The action versions are as written in the file and could not be checked without network access.

### Other root files

#### `.gitignore`

The app's own `apps/next-adaptive/.gitignore` was deleted and its rules merged into the root file. This matters beyond git: ESLint (`includeIgnoreFile`) and the workspace `format` scripts (`--ignore-path ../../.gitignore`) both read the root file.

| Entry                                                                                             | Before                                                     | After                    |
| ------------------------------------------------------------------------------------------------- | ---------------------------------------------------------- | ------------------------ |
| `node_modules`, `.pnp`, `.pnp.js`, `.DS_Store`, `*.pem`, `npm-debug.log*`, `.turbo`               | Both files                                                 | Root                     |
| `coverage`, `.next/`, `out/`, `build`, `next-env.d.ts`, `*.tsbuildinfo`, `.vercel`, `.env*.local` | App file only (the first four anchored with a leading `/`) | Root, unanchored         |
| `.env.local`                                                                                      | Root                                                       | Covered by `.env*.local` |
| `yarn-debug.log*`, `yarn-error.log*`                                                              | Both files                                                 | Removed                  |
| `dist/`, `.cache`, `.env`, `.pnpm-debug.log*`                                                     | —                                                          | New                      |

#### `.nvmrc`, `.prettierignore`, `.vscode/settings.json`

- `.nvmrc` is new and contains `26.13.0`. `nvm use` and the CI workflow read it.
- `.prettierignore` is new and contains one line, `pnpm-lock.yaml`, so that root-level Prettier runs skip the lockfile.

| `.vscode/settings.json`     | Before                                                          | After                                                                                                             |
| --------------------------- | --------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| `editor.formatOnSave`       | `true`                                                          | `true`                                                                                                            |
| `editor.defaultFormatter`   | Not set                                                         | `esbenp.prettier-vscode`                                                                                          |
| `source.fixAll.eslint`      | `true`                                                          | `"explicit"`                                                                                                      |
| `source.fixAll.stylelint`   | `true` (Stylelint was never installed)                          | Removed                                                                                                           |
| `eslint.useFlatConfig`      | Not set                                                         | `true`                                                                                                            |
| `eslint.workingDirectories` | Not set                                                         | `[{ "mode": "auto" }]`                                                                                            |
| `typescript.tsdk`           | Not set                                                         | `node_modules/typescript/lib`                                                                                     |
| Tailwind IntelliSense       | `tailwindCSS.experimental.classRegex` for `clsx(…)` and `cn(…)` | `tailwindCSS.experimental.configFile` pointing at `styles.css`; `tailwindCSS.classFunctions: ["cn", "cva", "cx"]` |

Other file moves in this area: `apps/next-adaptive/README.md` (the unedited `create-next-app` text) and `apps/next-adaptive/public/next.svg` and `vercel.svg` were deleted; the root `README.md` was rewritten. A later commit on the branch, `0f7e997`, adds `AGENTS.md` (together with `docs/HANDOFF.md` and the screenshots); `AGENTS.md` repeats the commands for coding agents and configures nothing.

### Not changed, and still open

- **Kept on purpose:** the workspace layout, the folder `apps/next-adaptive` and the package name `next-adaptive`, because the Vercel project's Root Directory points at that folder. Also unchanged: `build` and `dev` task definitions apart from the extra outputs, the commit types (plus `ci`), single quotes, `es5` trailing commas, two-space indentation, `strict` TypeScript.
- **Not yet proven outside this machine:** the CI workflow has never run, and according to `docs/HANDOFF.md` no Vercel deployment has been built with the new toolchain (pnpm 10, lockfile version 9, Node 26 from `engines`).
- **Deferred upgrades:** pnpm 12 (once every Vercel build image carries it), TypeScript 7 (once `typescript-eslint` supports it), ESLint 10.
- **No automatic dependency updates:** `.github` holds only `workflows/ci.yml`; there is no Dependabot or Renovate config.
- **Small gaps noted above:** `pnpm format` does not reach root-level files; `tooling/*` and `*.config.*` files are not linted; five palette values are repeated in TypeScript.

### What a fresh clone needs

Checked against `README.md`; items the README does not state are marked.

1. **Node.js 26.** `nvm use` reads `.nvmrc` (26.13.0). In the README.
2. **pnpm**, any recent version (`npm install -g pnpm`); the README says it switches itself to the version pinned in `packageManager` (10.34.9).
3. **`pnpm install`.** One lockfile at the root installs all six workspace projects. It also runs `prepare`, which activates the two git hooks (the README mentions the commit-message hook, not how it is installed).
4. **`pnpm dev`** for the development server on http://localhost:3000. In the README.
5. **No `.env` file and no environment variables.** Nothing in the app or in `tooling/` reads `process.env` (not stated in the README, which lists none).
6. **Network access when building.** `src/app/layout.tsx` loads Plus Jakarta Sans through `next/font/google`, which fetches the font files during `pnpm build` and `pnpm dev`; in the browser, the 3D scene is downloaded from `prod.spline.design` (not in the README).
7. **Before pushing,** the five checks CI runs: `pnpm exec prettier --check .`, `pnpm lint`, `pnpm typecheck`, `pnpm test`, `pnpm build`. The README lists the last four and `pnpm format`; the root-wide Prettier command is not in the README, it is in `ci.yml` and `AGENTS.md`.
8. **Optional, for VS Code:** the settings assume the Prettier, ESLint and Tailwind CSS IntelliSense extensions. There is no `.vscode/extensions.json` to suggest them (not in the README).

## 3. Pages and components

This section goes through the site in the order a visitor meets it and records, part by part, what `main` did and what `hot-main/FE-030` does. Paths are relative to `apps/next-adaptive/`: old paths as they were on `main`, new paths as they are in the working tree.

Three terms recur:

- **Browser tree** and **mobile tree**: on `main` every page existed twice, as `modules/<page>/browser/<Page>.browser.tsx` and `modules/<page>/mobile/<Page>.mobile.tsx`. `modules/<page>/<Page>.page.tsx` picked one of them in the browser from the user agent (Section 1).
- **Breakpoints**: the widths at which the single new tree changes its layout. `sm` is 640px, `md` is 768px and `lg` is 1024px; one rule uses a custom 400px.
- **Reduced motion**: the operating-system setting that asks sites to avoid animation. CSS reads it as `prefers-reduced-motion`.

Statements marked "measured" were run in headless Chromium against the dev server at `http://localhost:3210`, with every host other than localhost blocked. No other browser was used. Everything else was read from the code on both branches, from the served HTML and from the production build in `.next`.

### The home page at a glance

One page replaces two. The parts now come in the same order at every width, and the parts that only the browser tree had (scribble, Tools, phone, folder shortcuts) are no longer tied to a device class.

| Before (live site)                                                        | After (new build)                                                       |
| ------------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| ![Home page before, desktop](images/site-rewrite/before-home-desktop.jpg) | ![Home page after, desktop](images/site-rewrite/after-home-desktop.jpg) |
| ![Home page before, phone](images/site-rewrite/before-home-mobile.jpg)    | ![Home page after, phone](images/site-rewrite/after-home-mobile.jpg)    |

| Order | Before, browser tree                                                                                            | Before, mobile tree          | After, every width                                                                                                       |
| ----- | --------------------------------------------------------------------------------------------------------------- | ---------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| 1     | Greeting; folder shortcuts from `lg`                                                                            | Greeting, then role chips    | Greeting; folder shortcuts from `lg`                                                                                     |
| 2     | Phone with 3D scene (from `lg`) beside role chips, scribble, "Tech Stacks", "Recent projects" logo strip, Tools | "Recent projects" logo strip | Phone with 3D scene (from `lg`, motion allowed) beside role chips, scribble, "Tech stack", "Built for" logo strip, Tools |
| 3     | Timeline as window cards                                                                                        | Timeline as plain rows       | "Recent projects" cards (new)                                                                                            |
| 4     | Footer (own copy)                                                                                               | "Tech Stacks"                | Timeline as window cards                                                                                                 |
| 5     |                                                                                                                 | Footer (shared copy)         | Footer                                                                                                                   |

The old files were `modules/home/Home.page.tsx` (the chooser), `modules/home/browser/Home.browser.tsx` (595 lines) and `modules/home/mobile/Home.mobile.tsx` (374 lines). The new page is `src/app/page.tsx` (74 lines), which lays out the parts in `src/app/_components/`. The content width is unchanged: 1280px at most (`max-w-screen-xl` before, `max-w-7xl` now), with the same 16px side padding.

### The loader

The loader is gone, because nothing has to be decided in the browser before the page can be shown.

| Item           | Before                                                                                                                            | After                                  |
| -------------- | --------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------- |
| Component      | `components/organisms/PageLoader.organism.tsx`                                                                                    | none; there is no `loading.tsx` either |
| What it drew   | Four React marks (bunker, purple, yellow, sky blue), each turning once every 2s, the row pulsing, centred on a full-height screen |                                        |
| When it showed | On every visit to `/` and `/about`, until the first `useEffect` of `Home.page.tsx` or `About.page.tsx` had run                    |                                        |
| What came next | Browser tree if `isBrowser`, else mobile tree if `isMobile`, else the text "Device not detected"                                  | The page is already in the HTML        |

The loader was also the whole server response, so it is what stayed on screen when JavaScript did not run:

| Before, JavaScript off                                                | After, JavaScript off                                              |
| --------------------------------------------------------------------- | ------------------------------------------------------------------ |
| ![Only the loader](images/site-rewrite/before-without-javascript.jpg) | ![The full page](images/site-rewrite/after-without-javascript.jpg) |

The rendering side of this change is in Section 1.

### The hero and greeting

The words are the same; the three type sizes of the two trees became one responsive scale.

| Line                  | Before, browser tree | Before, mobile tree | After                                |
| --------------------- | -------------------- | ------------------- | ------------------------------------ |
| "Hi there,"           | 36px; 48px from `lg` | 36px                | 36px; 48px from `lg`                 |
| "I am William"        | 60px; 96px from `lg` | 48px                | 48px; 60px from `sm`; 96px from `lg` |
| "a Software Engineer" | 30px; 36px from `lg` | 24px                | 24px; 30px from `sm`; 36px from `lg` |

The new scale keeps each old size where it was seen: the old mobile sizes below 640px, the old browser-tree sizes above. The values were measured at 390px, 640px and 1024px.

- The component is `src/app/_components/hero.tsx`. The name and the role come from `src/content/profile.ts` (`firstName`, `headline`) instead of being typed into two files.
- It is still one `<h1>` of three lines, with the name in `daisy-bush` purple.
- In the mobile tree the role chips sat inside the `<header>` under the greeting. They are now part of the content column at every width.
- Still the owner's decision: the line says "a Software Engineer" (his original wording), while LinkedIn says Frontend Engineer. `profile.ts` keeps `headline` (shown here) apart from `jobTitle` (used for search engines). See Section 4.

### The desktop folder shortcuts

The three folders beside the greeting (About, LinkedIn, GitHub) were buttons that needed a double-click. They are links now.

| Item                  | Before                                                                         | After                                                                                                |
| --------------------- | ------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------- |
| Where                 | Browser tree only, from `lg`                                                   | Every device, from `lg`, inside `<nav aria-label="Shortcuts">`                                       |
| Element               | `<button>` (a local `Folder` component in `Home.browser.tsx`)                  | `<a>`: `src/components/ui/folder-link.tsx`                                                           |
| One click             | Highlighted the folder; a click anywhere else cleared it                       | Opens it                                                                                             |
| Double-click or Enter | About: `router.push('/about')`. LinkedIn, GitHub: `window.open(url, '_blank')` | Not needed; Enter follows the link                                                                   |
| Address               | None in the markup                                                             | `href` in the HTML: `/about`, and the two profile URLs with `target="_blank"` and `rel="noreferrer"` |
| Highlight             | React state per folder plus a `document` click listener                        | CSS only, on hover and on keyboard focus                                                             |
| New-tab notice        | None                                                                           | Hidden text " (opens in a new tab)" on the two outside links                                         |

Because the old folders had no `href`, they could not be opened in a new tab from the context menu, showed no address on hover, and gave a crawler nothing to follow. The highlight looks the same as before (label on 90% purple with white text, folder in the purple gradient; measured on hover). `src/components/illustrations/folder.tsx` draws both colourings and lets CSS show one; its gradient ids come from `useId`, where the old illustration used the same gradient id (`normal_linear`, or `highlight_linear` while highlighted) in all three folders. The outside links are written once, in `src/components/ui/external-link.tsx`, and the list of profiles is `profileLinks` in `src/content/navigation.ts`, which the drawer, the About page and the footer also read.

What is gone on purpose: selecting a folder with one click before opening it.

### The mobile menu drawer

The drawer looks the same, but the old one was a `<div>` that slid off screen, and the new one is a button and a navigation region with full keyboard and focus handling. The old component was `components/organisms/Sidebar.organism.tsx`; the new one is `src/components/layout/site-menu.tsx`, with 8 tests in `site-menu.test.tsx`.

![The drawer open on a phone](images/site-rewrite/after-menu-mobile.jpg)

| Item                             | Before                                                                                               | After                                                                                                     |
| -------------------------------- | ---------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| Trigger                          | A `<div>` with `role="button"`, `aria-label="Main Menu"`, `tabIndex={0}`                             | A `<button>` named "Main menu", with `aria-expanded` and `aria-controls`                                  |
| Keys on the trigger              | Enter only                                                                                           | Enter and Space (measured)                                                                                |
| Where the trigger shows          | Browser tree below `lg`; mobile tree always                                                          | Below `lg`, on the home page                                                                              |
| Closed drawer                    | Moved off screen with `-right-full`; its links stayed in the Tab order and in the accessibility tree | `inert`, and moved off screen with a transform                                                            |
| Opening                          | Focus stayed where it was                                                                            | Focus moves to the drawer's close button                                                                  |
| Tab while open                   | Could walk out into the covered page                                                                 | Stays inside: Home, About, LinkedIn, GitHub, Close, Home (measured); Shift+Tab goes the other way         |
| Escape                           | Nothing                                                                                              | Closes; focus returns to the trigger                                                                      |
| Close button                     | None                                                                                                 | "Close menu", top right of the drawer                                                                     |
| Backdrop                         | A `<div>` with a click handler                                                                       | A `<button>` outside the Tab order and hidden from assistive technology; a click closes and returns focus |
| Links                            | Home, About                                                                                          | Home, About, then LinkedIn and GitHub (new tab)                                                           |
| Current page                     | Yellow text and a scribble; path read from `location.pathname` in an effect                          | `aria-current="page"`, purple text and the same scribble; path from `usePathname()`                       |
| Choosing a link                  | No handler                                                                                           | Home and About close the drawer and return focus; the outside links open a tab and leave it open          |
| Link colours on the purple panel | `my-white` 2.30:1; current page `chalky` 1.80:1                                                      | `bunker` 6.72:1; current page `daisy-bush` 4.28:1 at 30px semibold                                        |
| Motion                           | `right` over 500ms                                                                                   | Transform and backdrop opacity over 500ms; none with reduced motion                                       |

`inert` is an HTML attribute that takes a subtree out of focus order, pointer events and assistive technology at once. The contrast figures are WCAG contrast ratios computed from the palette values.

Unchanged: the panel is 80% of the width up to 512px with a 4px left border (312px on a 390px screen, measured), and the trigger is the same 32px box with the same icon.

The lists of links reach the drawer as props from the Server Component `hero.tsx`. The drawer is a Client Component, and importing `src/content/*` there would put Zod, which validates the content, into the browser bundle.

Limits that remain:

- The About page has no menu, as before. Its back button, its close button and, from `md`, its sidebar lead home.
- The page behind an open drawer is not locked: a mouse wheel over the backdrop still scrolled it (measured). Keyboard focus is kept in by the Tab handler; the page behind is not marked `inert`.

### The phone mock-up and 3D scene

The phone and its animated character are still there on large screens. What changed is when the code loads, who gets it, and what happens when it fails. The new files are `src/app/_components/phone-mockup.tsx` and `src/app/_components/spline-scene.tsx`.

| Item                          | Before                                                                                                                                     | After                                                                                                   |
| ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------- |
| Who sees the phone            | Browser tree, from `lg`                                                                                                                    | Any device from `lg`, unless reduced motion is on                                                       |
| When the 3D code is requested | Whenever the browser tree rendered: the component sat in a container that CSS hid below `lg`, so it loaded at every width                  | Only while `(min-width: 64rem) and (prefers-reduced-motion: no-preference)` matches                     |
| How                           | `React.lazy(() => import('@splinetool/react-spline'))`                                                                                     | `next/dynamic` with `ssr: false`, behind a `useSyncExternalStore` media-query check                     |
| Reduced motion                | Not handled                                                                                                                                | Phone and scene are left out; the content column takes the full width                                   |
| Loading note                  | `<Loading... />` as Suspense fallback, only while the component code loaded                                                                | The same text until the scene reports `onLoad`; the canvas stays transparent until then                 |
| Scene fails to download       | No error boundary                                                                                                                          | Boundary from `catchError` (`next/error`); the React mark, 128px in purple, shows on the phone's screen |
| Console                       | Not filtered. On the rewrite, before the filter was added: 117 `console.error` calls while loading, which Next.js dev showed as "6 Issues" | Those reports are dropped by `src/lib/unsupported-layer-reports.ts`; 0 reach the console                |
| Assistive technology          | Not hidden                                                                                                                                 | The whole phone is `aria-hidden`: decoration                                                            |
| Tests                         | None                                                                                                                                       | `spline-scene.test.tsx` (3), `unsupported-layer-reports.test.ts` (3 cases and a 5-row table)            |

- **Loading.** The server and the first browser render output nothing for the scene (`getServerSnapshot` returns `false`), so the served HTML has an empty phone screen. In the production build, `.next/server/app/index.html` references neither the Spline wrapper nor its runtime; the page's loader chunk lists those files and fetches them when the component first renders. Measured on the dev server: at 1023px wide no runtime file had been requested; widening the same page to 1024px requested 12 files of `@splinetool/runtime`. The dev server (not the production HTML) also sends the small `@splinetool/react-spline` wrapper as an async script at every width.
- **Failure.** The Spline component rethrows a failed scene download during render, which without a boundary replaces the whole page with the error screen. That is the reason for `catchError`. Measured with the scene host unreachable: the page kept all 19 headings, the phone showed the mark, and the one real "Failed to fetch" error still reached the console.
- **Console filter.** The scene file contains hand-drawn layers of type "Drawing" that the runtime cannot draw; it reports each with `console.error(layer)` and carries on. `muteUnsupportedLayerReports()` wraps `console.error` while the scene is on the page and drops a call only when it has exactly one argument and that argument is an object whose `type` is `'Drawing'`. Its return value puts the original back, unless something else has wrapped `console.error` since. The real fix is to export the scene again without those layers; that is still open (Section 7).
- **Unchanged.** The scene URL, the `scale-125` on the canvas, the phone drawing and the pulsing dot in the dynamic island.
- **Tidied.** `src/components/illustrations/iphone-14-pro.tsx` takes its colours from theme classes instead of a palette import, and no longer carries the old file's mask and pattern, which pointed at an image id (`#image0_146_200`) that was not defined in it. The island lost two fully transparent placeholder circles.
- **Still open.** There is no still picture for visitors with reduced motion: they get no phone at all.

### The roles chips

The four chips are now one list that changes size with the width, instead of a large version in one tree and a small one in the other.

| Item       | Before, browser tree                                        | Before, mobile tree                     | After (`src/app/_components/roles.tsx`)                              |
| ---------- | ----------------------------------------------------------- | --------------------------------------- | -------------------------------------------------------------------- |
| Columns    | 1; 2 from `md`                                              | 2                                       | 1; 2 from 400px                                                      |
| Chip size  | Large: 3.5px border, 40px icon, 20px text                   | Small: 2px border, 20px icon, 14px text | Small below `md` (2px border, 24px icon, 14px text); large from `md` |
| Long label | Clipped (`whitespace-nowrap`, `overflow-hidden`)            | Clipped                                 | Wraps onto a second line                                             |
| Markup     | `<div>` grid                                                | `<div>` grid                            | `<ul aria-label="What I do">` of `<li>`                              |
| Labels     | Frontend Engineer, Web Developer, UI Designer, Web Designer | same                                    | Frontend Engineer, Web Developer, Mobile Developer, Design Systems   |

The 400px rule is the only custom breakpoint on the site: measured one column at 399px and two at 400px. The new screenshot above was taken at 390px, so it shows one column where the old site showed two. The reason is in the code: "a clipped job title is worse than a two-line chip". The change of labels is content (Section 4) and is on the list of things the owner has not confirmed.

### The hand-drawn scribble

The scribble under the chips was drawn only in the browser tree. It is now at every width.

- Before: `Illustration.Vector197` in `Home.browser.tsx`, filled from the palette file.
- After: `src/components/illustrations/scribble.tsx`, the same path, filled with `currentColor`, marked `aria-hidden`, centred and at most 576px wide as before.
- The smaller stroke under the current page in the drawer had the same treatment: `Vector218` became `src/components/illustrations/scribble-underline.tsx`.

### The tech stack row

The row of technology tiles changed library, gained buttons and links, and stopped hiding the names. The old code was inline in both `Home.*.tsx` files; the new code is `src/app/_components/tech-stack.tsx` and `src/components/ui/carousel.tsx`.

| Item              | Before                                                                                                                                         | After                                                                                                                                  |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| Library           | `@splidejs/react-splide`, installed from a personal GitHub fork                                                                                | `embla-carousel-react` 8.6.0                                                                                                           |
| Carousels mounted | Browser tree: 1. Mobile tree: 2, one shown                                                                                                     | 1                                                                                                                                      |
| Below 425px       | Browser tree: the row was hidden and the heading stood alone. Mobile tree: a 3-per-page carousel                                               | The same row as everywhere                                                                                                             |
| From 425px        | A free-width carousel (in the mobile tree, the second instance)                                                                                |                                                                                                                                        |
| Moving the row    | Drag or swipe; no arrow buttons (`arrows: false`)                                                                                              | Drag, swipe, or the previous and next buttons                                                                                          |
| Tiles             | Not links; the `link` field in the data was never used                                                                                         | Links to each technology's site, in a new tab                                                                                          |
| Logo              | Raster image from Cloudinary through `next/image`, 100px, all marked `priority`                                                                | Inline SVG mark from Simple Icons, 64px, in the brand colour                                                                           |
| Name              | Browser tree: transparent until hover. Mobile tree: always shown                                                                               | Always shown under the mark                                                                                                            |
| Hover             | Browser tree: fill turns a hand-picked brand colour over 1s, the logo grows 1.2 to 1.75 times and a white name covers it. Mobile tree: nothing | Fill turns the brand colour over 0.5s; text turns white or dark as the brand needs; the mark takes the text colour and grows 1.1 times |
| Keyboard focus    | Tiles could not be focused                                                                                                                     | Same change as hover plus the focus ring; the focused tile is scrolled into view                                                       |
| React mark        | One turn per 100s                                                                                                                              | The same, only when motion is allowed                                                                                                  |
| Tiles             | 7: Next.js, React.js, TypeScript, Tailwind CSS, Vue.js, JavaScript, Laravel                                                                    | 10: Next.js, React, TypeScript, Tailwind CSS, React Native + Expo, TanStack Query, Zod, shadcn/ui, Vitest, Turborepo                   |
| Heading           | "Tech Stacks"                                                                                                                                  | "Tech stack"                                                                                                                           |

- **The 425px quirks.** The mobile tree instantiated Splide twice and rendered all seven priority images twice, then showed one copy by CSS. The browser tree had only the wide copy, wrapped in `hidden min-[425px]:block`, so a desktop window narrower than 425px showed a heading with nothing under it.
- **The carousel.** Embla runs with `align: 'start'`, `dragFree: true` (the row glides freely and does not snap) and `containScroll: 'trimSnaps'`. The tiles are rendered on the server and passed in as children; only the scrolling runs in the browser. Each tile is a link of 144 by 160px inside an `<li>` (154 by 170px with the room left around it for the shadow and the focus ring; measured).
- **The buttons.** Two 28px boxes sit at the top right of the heading, named "Scroll the tech stack back" and "Scroll the tech stack forward". They use `aria-disabled` instead of `disabled`, so a button that reaches the end keeps keyboard focus, and they fade to 40% when there is nowhere to go. Measured: back is disabled at the start, both are enabled after one step, forward is disabled at the end. The buttons exist so that nobody has to drag (WCAG 2.5.7).
- **Colours taken from each brand.** `src/content/tech-stack.ts` reads each mark and its hex colour from the `simple-icons` package and adds `onColor`, which says whether text on that colour should be light or dark. The tile receives the colour as the CSS variable `--brand`. Measured: the TypeScript tile turns `rgb(49, 120, 198)` with white text on hover; the Zod tile turns `rgb(64, 138, 255)` with dark text on keyboard focus. The lowest text contrast on a brand colour is white on TypeScript blue at 4.53:1. The old tiles put white on every colour, including 1.36:1 on JavaScript yellow and 1.61:1 on React blue.
- **Keyboard.** Measured at 390px: tabbing through all ten tiles kept every focused tile inside the visible row.
- **Without JavaScript** all ten tiles are in the HTML; the two buttons and dragging need the script.
- Which technologies are listed is content (Section 4).

### The brand strip

The moving strip of logos kept its look, lost both of its libraries, gained a pause control and two tiles, and was renamed, because "Recent projects" now names the real project cards.

| Item                     | Before                                                                      | After                                                                                                                                   |
| ------------------------ | --------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| Heading                  | "Recent projects"                                                           | "Built for"                                                                                                                             |
| How it moves             | `react-ticker` (`mode="chain"`, `speed={5}`)                                | A CSS animation: `src/components/ui/marquee.tsx` and the `marquee` keyframes in `src/app/styles.css`                                    |
| Tab hidden               | `react-page-visibility` unmounted the ticker and mounted it again on return | No code                                                                                                                                 |
| Pause control            | None                                                                        | A checkbox drawn as a 28px box at the top right of the heading                                                                          |
| Hover                    | No effect                                                                   | Pauses while the pointer is over the strip                                                                                              |
| Reduced motion           | Not handled                                                                 | Nothing moves; the tiles wrap onto rows; the pause control is hidden                                                                    |
| Tiles                    | 6                                                                           | 8: AMODA for Builders and Nomadden first, then the six old ones                                                                         |
| Tile size                | Browser tree 120px; mobile tree 100px                                       | 100px; 120px from `md`                                                                                                                  |
| Logos                    | Inline SVG components in the JavaScript bundle                              | Static SVG files in `src/assets/brands/`, through `next/image`, lazy-loaded                                                             |
| Names for screen readers | None                                                                        | Hidden text in every tile; the logos have `alt=""`                                                                                      |
| Client JavaScript        | Two libraries and a state hook                                              | None of its own: the strip and the marquee are Server Components (the logo images go through `next/image`, which is a Client Component) |

- **How the loop works.** The strip is a flex row with hidden overflow that holds the list of tiles twice. Each copy is at least as wide as the strip (`min-w-full`) and both run the same animation: over 40s, linear and endless, each slides left by its own width plus the 8px gap. At the end of a cycle the second copy sits exactly where the first one started, so the restart cannot be seen. The second copy is `aria-hidden`, so a screen reader meets each brand once.
- **The pause checkbox.** It is a real `<input type="checkbox">` (`data-testid="chkPauseBrands_Home"`) inside a label named "Pause the list of brands". While it is ticked, a `:has(:checked)` rule sets `animation-play-state: paused` on both copies and the icon changes from pause to play. No JavaScript is involved, so it also works with scripts off. It exists because WCAG 2.2.2 asks for a control that stays paused; hovering pauses only for as long as it lasts. Measured: ticked gives `paused`, unticked gives `running`, pointer over the strip gives `paused`.
- **Reduced motion.** Measured: the first copy has no animation and wraps, the second copy and the pause control have `display: none`.
- **The two wordmark tiles.** AMODA for Builders is near-white (`my-white`) text with a small yellow "for Builders" on a `bright-gray` tile; the code notes that `bunker` would swallow the tile's own border and shadow. Nomadden is dark text on a yellow tile. Both are plain text and not the products' logos. Whether real logos may be used, and whether the two product names may be shown at all, is the owner's decision (Section 4).
- **Why static files.** The strip shows every tile twice and the page's payload repeats the markup, so inline logos were costly: the work measured 374 kB of home-page HTML with them inline and about 232 kB after the change. The `index.html` of the current build is 226,981 bytes.

### Tools

Tools was a pair of unlabelled icons in the browser tree. It is a labelled list at every width.

| Item                | Before                                                          | After (`src/app/_components/tools.tsx`)                                       |
| ------------------- | --------------------------------------------------------------- | ----------------------------------------------------------------------------- |
| Where               | Browser tree only                                               | Every width                                                                   |
| Items               | VS Code, Spotify                                                | Cursor, Claude Code, GitHub, Figma, Docker, Spotify                           |
| Each item           | A white box with a 24px icon; the name only as an SVG `<title>` | A white chip with the mark in its brand colour and the name written beside it |
| Markup              | `<div>`s                                                        | `<ul>` of `<li>`                                                              |
| Source of the marks | Two hand-pasted logo components                                 | `simple-icons`, read in `src/content/tools.ts`                                |

The chips are not links. The choice of tools is content (Section 4).

### The new Recent projects cards

This part is new: four cards between the upper content and the Timeline, each describing one piece of recent work at the level of a CV. The component is `src/app/_components/projects.tsx` and the data is `src/content/projects.ts`.

- The cards are, in order: Internal tools platform (Monorepo, 2026), AMODA for Builders (Web app, 2023 - now), AMODA for Builders (Mobile app, 2024 - now), Nomadden (Web and mobile, 2023 - now).
- Each card is a window card (see "The interactive windows"). The title bar carries the kind and period in small upper-case letters (the CSS `uppercase` class), for example "WEB APP · 2023 - NOW".
- Inside: the name as an `<h3>`, one sentence about the product, three highlights as a bulleted list, and a row of small white chips for the stack (`<ul aria-label="Stack">`).
- Two cards share the name "AMODA for Builders", so each heading carries its kind as hidden text and the headings read differently to a screen reader.
- The grid is one column, two from `md`.
- What the cards say, and whether the product names may be published, is covered in Section 4.

### The Timeline

The two trees held two different timelines: different data shapes, different designs, and different information. There is one list and one design now.

| Item              | Before, browser tree                                                                                                        | Before, mobile tree                                                                                             | After                                                                                       |
| ----------------- | --------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| Data              | `timelineData` in `Home.browser.tsx`: `company`, `description`, `startDate`, `endDate`, `progress` (a class name), `latest` | A second `timelineData` in `Home.mobile.tsx`: `company`, `description`, `date`, `progress` (a number), `latest` | `experiences` in `src/content/experience.ts`: `id`, `title`, `organization`, `start`, `end` |
| Entries           | 7                                                                                                                           | 7                                                                                                               | 9 (Section 4)                                                                               |
| Design            | Window card: title, date range, progress bar, status                                                                        | Purple row: title in white, start month in a yellow tab; the newest row lavender                                | Window card at every width                                                                  |
| Dates shown       | Start and end, or "Present"                                                                                                 | Start only                                                                                                      | Start and end, or "Present"                                                                 |
| Date handling     | `new Date('2023-02')`, formatted in local time with dayjs                                                                   | The same                                                                                                        | `YYYY-MM` strings, formatted in UTC with `Intl.DateTimeFormat`, inside `<time dateTime>`    |
| Progress bar      | Width from the entry's class; pulsing unless the class was `w-[100%]`                                                       | None; the number was never drawn                                                                                | Derived from `end` (rule below)                                                             |
| Markup            | `<div>` grid; title a `<p>` on one line                                                                                     | `<div>`s                                                                                                        | `<ol>` of `<li>`; title an `<h3>` that may wrap                                             |
| Columns           | 1; 2 from `md`                                                                                                              | 1                                                                                                               | 1; 2 from `md`                                                                              |
| Title-bar buttons | Decoration                                                                                                                  | None                                                                                                            | Working                                                                                     |

**The progress bar rule.** An entry whose `end` is `null` is the current one: its bar is 95% wide, pulses when motion is allowed, and its status reads "In progress...". Every other entry has a full bar and reads "Finished". The bar is `aria-hidden`; the status text carries the meaning. The schema in `experience.ts` requires exactly one entry with `end: null` and requires it to be first, so there is always exactly one bar in progress. Before, the browser tree compared a hand-typed class string with `'w-[100%]'`, and the mobile tree stored 0.75 for the same job and never used it.

The component, `src/app/_components/timeline.tsx`, receives the list as a prop and has 3 tests in `timeline.test.tsx`. The local-time formatting is the time-zone defect described in Section 7.

### The footer

Three copies of the footer became one.

| Copy on `main`                                      | Shown on                    | What it held                                                                                         |
| --------------------------------------------------- | --------------------------- | ---------------------------------------------------------------------------------------------------- |
| Inline in `modules/home/browser/Home.browser.tsx`   | Home, browser tree          | Note in 16px text, sign-off, 32px icons, credit line; capped at 1280px                               |
| `components/organisms/Footer.organism.tsx`          | Home and About, mobile tree | The same in 12px text with 24px icons                                                                |
| Inline in `modules/about/browser/About.browser.tsx` | About, browser tree         | Only the credit line, in dark text with the name and the link in purple, at the bottom of the window |

Now `src/components/layout/site-footer.tsx` is used by `/` and `/about`; the 404 page has no footer.

- **Text.** The note and the sign-off ("Best regards, William") are unchanged; the note comes from `profile.footerNote`. The credit line gained its final full stop.
- **Sizes.** The note is 12px, 16px from `md`; the sign-off is 12px, 14px from `md` (measured). The two icons are 32px in a 36px box at every width, so they grew on phones.
- **The two profile buttons** changed fill from `portage` to `bunker`, keeping the yellow icon, the `portage` border and the yellow offset shadow. The yellow icon on `portage` was 1.80:1; on `bunker` it is 12.10:1. Hover turns the fill purple.
- **Names.** The buttons were named by `aria-label` ("Take a look at my LinkedIn account"). They are now named by hidden text ("William on LinkedIn") plus the new-tab notice. The "GitHub" source link keeps its visible text as its name; before, an `aria-label` replaced it.
- **Focus ring.** Inside the footer the ring is yellow instead of the site's purple, which is 1.34:1 on the dark background. On the two buttons it sits 4px out, clear of the offset shadow (measured).
- **Position in the document.** The footer is now a sibling of `<main>`; in both old home trees it was inside `<main>`.
- On the About page the dark footer now also appears on desktop, in place of the credit line inside the window.

### The About page

Before, the About page said one thing: the history of the site's versions. Now the same window also introduces the owner and links to his profiles, and its three title-bar buttons work.

| Before                                                                 | After                                                                |
| ---------------------------------------------------------------------- | -------------------------------------------------------------------- |
| ![About before, desktop](images/site-rewrite/before-about-desktop.jpg) | ![About after, desktop](images/site-rewrite/after-about-desktop.jpg) |
| ![About before, phone](images/site-rewrite/before-about-mobile.jpg)    | ![About after, phone](images/site-rewrite/after-about-mobile.jpg)    |

| Item                           | Before                                                                                                                | After                                                                                                                                     |
| ------------------------------ | --------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| Files                          | `modules/about/About.page.tsx`, `browser/About.browser.tsx` (215 lines), `mobile/About.mobile.tsx` (152 lines)        | `src/app/about/page.tsx` (128 lines), `src/components/ui/page-window.tsx`, `src/app/about/_components/file-link.tsx`                      |
| Title bar                      | "About" as `<h1>`; three decorative boxes                                                                             | The same heading; three working controls                                                                                                  |
| Toolbar                        | Back link (`aria-label="Go back"`) and an address bar reading "About"                                                 | The same; the link is named "Back to home"                                                                                                |
| Sidebar                        | Browser tree only: a Home link and an "About" row that was not a link, outlined when `location.pathname` was `/about` | From `md` on any device: `<nav aria-label="Folders">` with two links; About carries `aria-current="page"` and the outline                 |
| Content                        | One paragraph about the site, "Let's have a look at the history", five version folders                                | "About me": three paragraphs and two profile folders. "About this website": the old paragraph, the history line, the five version folders |
| Version folders                | `<div role="button">`; double-click (browser tree) or click (mobile tree) called `window.open`                        | `<a>` in a new tab; one click or Enter                                                                                                    |
| Folder highlight               | On click, held in state                                                                                               | On hover and keyboard focus, in CSS                                                                                                       |
| Folder name for screen readers | "Folder V1"                                                                                                           | "The Version One (V1) (opens in a new tab)"                                                                                               |
| Footer                         | Browser tree: credit line inside the window. Mobile tree: the dark footer                                             | The dark footer at every width                                                                                                            |
| Title                          | "William Suarez Lumbantobing"                                                                                         | "About \| William Suarez Lumbantobing" (Section 5)                                                                                        |

- **About me.** The paragraphs come from `profile.bio` in `src/content/profile.ts`. The first one says "6+ years of professional experience", as the owner asked. The two folders under them are LinkedIn and GitHub, from the same `profileLinks` list as everywhere else.
- **About this website.** The text and the five addresses (V1, V2, V3, V4, V4.1) are unchanged apart from a colon after "history"; they moved to `src/content/site-history.ts`. Still the owner's decision: the text still calls the site "the second version of version 4" and lists V4.1 as the latest.
- **Layout.** The content is a column of at most 768px with 12px padding, 16px from `md`. The sidebar is a fifth of the window and at least 128px wide: 255px at a 1440px viewport and 146px at 768px (measured). It is hidden below `md`, where the old mobile tree had none either.
- **Page height.** The page is a column at least one viewport tall, in which the window takes whatever the footer leaves. Measured at 1440 by 900: 732px for the window area plus 168px of footer, a document exactly 900px tall with no scrollbar; at 1440 by 1400 the window stretched to match. On a 390 by 844 phone the content is longer than the screen and the page scrolls (1242px). Before, the browser tree gave the whole viewport to the window and had no dark footer; the mobile tree already worked as the page does now.
- What the three buttons do is in the next but one subsection.

### The 404 page

`main` had no `not-found.tsx`, so an unknown address showed the default Next.js 404 page. There is now a page in the site's own style: `src/app/not-found.tsx`.

![The 404 page](images/site-rewrite/after-not-found-desktop.jpg)

- It is a small window, 448px wide at most, centred on a full-height page, with "ERROR 404" in the title bar.
- Inside: the heading "This folder is empty" as `<h1>`, the sentence "The page you are looking for does not exist, or it has moved.", and a white "Back to home" button that is a link.
- Of the three title-bar boxes only close is live: it is a link to `/` named "Close this window and go back to home". The other two are decoration.
- The tab title is "Not found | William Suarez Lumbantobing". The response status is 404 (measured). There is no footer and no menu.
- The debug route `/ngrok-test`, which existed on `main`, is gone and now answers with this page.

### The interactive windows

The minimise, maximise and close boxes in the window title bars were three `<div>`s with icons. They now work, in three places: the 13 cards on the home page (4 projects, 9 timeline entries), the About window and the 404 window. This was the owner's request: hover on the buttons, a pop-up window on maximise, dragging.

| A project card popped out and dragged                                | One card minimised, one closed, one button hovered                    |
| -------------------------------------------------------------------- | --------------------------------------------------------------------- |
| ![Pop-up window](images/site-rewrite/after-window-popup-desktop.jpg) | ![Window states](images/site-rewrite/after-window-states-desktop.jpg) |

#### The title-bar buttons (`src/components/ui/window-controls.tsx`)

One component draws the three boxes. What each box becomes depends on what it is given:

| Given        | Rendered as                                                                                        | Used for                                                    |
| ------------ | -------------------------------------------------------------------------------------------------- | ----------------------------------------------------------- |
| An `onClick` | `<button type="button">` with a hidden label, and `aria-expanded` when it shows or hides something | Every card button; minimise and maximise on About           |
| An `href`    | A `next/link` `<a>` with a hidden label                                                            | Close on About and on the 404 page                          |
| Nothing      | `<span aria-hidden>`, no hover or pressed state                                                    | Minimise in a pop-up; minimise and maximise on the 404 page |

States of a live box:

| State          | Minimise, maximise                              | Close                                              |
| -------------- | ----------------------------------------------- | -------------------------------------------------- |
| At rest        | `portage` fill, 2px dark border, pointer cursor | The same                                           |
| Hover          | Fill turns yellow (`chalky`)                    | Fill turns purple (`daisy-bush`), icon turns white |
| Pressed        | Moves 1px right and 1px down                    | The same                                           |
| Keyboard focus | The site's ring: 2px purple outline, 2px away   | The same                                           |

The colour change takes 150ms and is instant with reduced motion. In the built stylesheet every `hover:` rule sits inside `@media (hover: hover)`, so hover colours do not stick on touch screens; the pressed state applies everywhere. All four states were measured.

| Place         | Before                                              | After                 |
| ------------- | --------------------------------------------------- | --------------------- |
| Cards         | 20px boxes (16px icon and a 2px border), decoration | 24px boxes, 16px icon |
| About window  | 24px boxes, decoration                              | 28px boxes, 20px icon |
| Pop-up window |                                                     | 28px boxes, 20px icon |
| 404 window    |                                                     | 24px boxes            |

24px is the smallest target WCAG 2.5.8 allows, which is why the card boxes grew. The maximise box shows a square; when its window is already enlarged it shows two overlapping squares.

#### The cards (`src/components/ui/window-card.tsx`)

A card starts open, with its content in the server-rendered HTML. Its state is plain React state: nothing is stored, and a reload puts every card back. Without JavaScript the cards are simply open and the buttons do nothing.

| Button   | What it does                                                                                                                            | Name                                                    | Where focus goes                                                         |
| -------- | --------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------- | ------------------------------------------------------------------------ |
| Minimise | Hides the content (`hidden`) and shrinks the card to its title bar, which now shows the card's name. Pressing it again unfolds the card | "Minimise …", then "Restore …"; `aria-expanded` follows | Stays on the button                                                      |
| Maximise | Opens the content in a pop-up window. The card underneath stays as it was                                                               | "Open … in a larger window"                             | To the pop-up's first button; back to this button when the pop-up closes |
| Close    | Replaces the card with a "Reopen" placeholder and removes its content from the page                                                     | "Close …"                                               | To the Reopen button; after reopening, to the card's close button        |

"…" stands for the card's name, for example "Frontend Engineer at AMODA" or "AMODA for Builders, web app". Every row was measured, including opening the pop-up from a minimised card.

**The pop-up dialog.** It is a native modal `<dialog>` opened with `showModal()`. A modal dialog is drawn above the page by the browser, which makes everything behind it inert, closes it on Escape and gives focus back to the element that had it.

- The dialog is named after the card (`aria-label`) and has `data-testid="dlg<Name>_Home"`. The 13 dialogs are in the HTML empty; the content is rendered into one only while it is open.
- The backdrop is `bunker` at 60%. The window is the same box style as a card, at most 672px wide and never taller than the screen (its content scrolls). Measured: 672px on a 900px viewport, 358px on a 390px phone.
- It appears with a 150ms animation from 96% size and transparent. With reduced motion it appears at once.
- Its title bar shows a move icon, the card's name and three boxes: a decorative minimise, "Put … back in the page" (two squares) and "Close the … window". The last two do the same thing.
- It closes four ways: either button, a click outside the window, or Escape. All four were measured, and each returned focus to the card's maximise button.
- Tab moves between the two buttons and the browser's own interface; the page behind cannot be reached (measured).

**Dragging and its limits.**

- Press anywhere on the pop-up's title bar except its buttons, with the primary button, a finger or a pen, and move. The bar captures the pointer, so the drag continues when the pointer leaves the bar. `touch-action: none` on the bar makes a finger drag the window instead of scrolling. The cursor is a grab hand.
- The position is a CSS `transform: translate(x, y)` away from the centre.
- 64px of the window's width always stays inside the screen on the left and on the right; its top edge cannot go above the top of the screen, nor lower than 64px above the bottom. The title bar can therefore always be grabbed again. Measured on a 900 by 900 viewport: dragged far up and left, the window stopped with its right edge at 64px and its top at 0; far down and right, with its left edge and its top at 836px.
- The right mouse button does not drag (measured).
- **Double-click** the title bar to put the window back in the centre (measured).
- Closing the pop-up forgets the position: it opens centred again (measured).
- There is no keyboard way to move the window, and nothing needs it: every piece of content is in the page without dragging.
- The limits are worked out when a drag starts. They are not checked again when the browser window is resized.

**The Reopen placeholder.** A closed card leaves a dashed outline about 50px tall (`min-h-12`; measured 50px) with a folder icon, the card's name and a white "Reopen" button (yellow on hover) whose full name is "Reopen …". The card's `<dialog>` is removed with it.

The behaviour is pinned by 8 tests in `window-card.test.tsx`.

#### The About window (`src/components/ui/page-window.tsx`)

`PageWindow` draws a whole page as one window and renders the page's `<main>`.

| Button   | What it does                                                                                                                                       | Name                                                                                        |
| -------- | -------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| Minimise | Hides the toolbar and the body; the window shrinks to its title bar (42px, measured). The area keeps its height, so the footer stays at the bottom | "Minimise the About window", then "Restore the About window"; `aria-expanded` follows       |
| Maximise | Removes the 16px page padding, the 1280px cap, the rounded corners and the shadow; the icon becomes two squares. Pressing it again undoes this     | "Let the About window fill the screen", then "Put the About window back to its normal size" |
| Close    | A link to `/`: closing a page-sized window means leaving the page                                                                                  | "Close the About window and go back to home"                                                |

![The About window maximised](images/site-rewrite/after-about-maximized-desktop.jpg)

- Measured at 1440 by 900: the window goes from 1280 by 700 at (80, 16) to 1440 by 732 at (0, 0). The footer stays below it; this is not the browser's full-screen mode.
- Focus stays on the pressed button. Enter and Space both work (measured).
- Neither state is stored; a reload restores the normal window.
- 4 tests in `page-window.test.tsx`.

#### The 404 window

It uses the same boxes at the card size. Only close is given something to do, as a link to `/`; minimise and maximise are decoration and hidden from assistive technology (measured: two `<span aria-hidden>` and one `<a>`, each 24 by 24px).

#### Limits and open points found while checking this section

1. **The maximised About window keeps its border.** `page-window.tsx` adds `border-0` when maximised and `border-2` otherwise, but the box style it starts from already has `border-[3.5px]`. The file is a Client Component and joins classes with `cx`, which does not resolve conflicts, and in the built stylesheet `.border-[3.5px]` comes after both other rules. Measured: the border is the same in both states (3.5px, drawn as 3px on a standard screen), and it is visible at the screen edges in the screenshot above. A side effect is that the normal About window has a 3.5px border where `main` had 2px. This is a small open defect.
2. **The `max-width` transition does nothing.** The normal state carries `motion-safe:transition-[max-width]` with 300ms, but `max-width` cannot animate between 1280px and `none`. Measured: the width changes at once in both directions.
3. **The page behind a pop-up still scrolls.** A mouse wheel over the backdrop or over the pop-up scrolled the page underneath (measured at 900 by 900 with two 400px wheel steps: 597px to 997px to 1397px). The same holds behind the menu drawer (0 to 300px with one 300px step).
4. **Browser coverage.** The windows were only run in Chromium. Focus returning to the maximise button relies on the browser having focused that button when it was clicked.
5. A pop-up on a phone is as wide as the card it came from (358px on a 390px screen, measured), so there "a larger window" mostly means a dimmed page and larger buttons.

Section 7 covers what is left overall.

### Responsive behaviour

Before, the layout was chosen once from the user agent and then barely reacted to width. Now one tree reacts to width alone.

**Before: by device.**

| Device, by user agent                                                                 | What it got                                                                                                                                                                                                                  |
| ------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Desktop browser                                                                       | The browser tree at any window width. Inside it: chips and timeline in two columns from 768px; folders, phone and the large greeting from 1024px; the menu button below 1024px; the tech row hidden below 425px              |
| Phone                                                                                 | The mobile tree: one column, with no breakpoint except the carousel swap at 425px                                                                                                                                            |
| Tablet (a user agent that the library reads as a tablet and not as a desktop browser) | The same mobile tree in a 512px column (`max-w-lg`) centred on the grey page background, in portrait and in landscape. No phone, scribble, Tools or folders; the timeline as rows. About in its mobile form, without sidebar |
| Anything else                                                                         | The text "Device not detected"                                                                                                                                                                                               |

Rotating a device or resizing a window never changed the tree.

**After: by width.** Classes are read from `src/app` and `src/components`; the pixel values were measured.

| From                                 | What changes                                                                                                                                                                                                                                                                            |
| ------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Base (every width, until overridden) | Greeting 36, 48, 24px. Menu button shown, folders hidden. No phone, no 3D code. Role chips small, in one column. Section headings 24px. Brand tiles 100px. Project and timeline cards in one column. About: no sidebar, 12px content padding. Footer text 12px                          |
| 400px (`min-[400px]`)                | Role chips in two columns                                                                                                                                                                                                                                                               |
| 640px (`sm`)                         | Greeting lines two and three grow to 60px and 30px                                                                                                                                                                                                                                      |
| 768px (`md`)                         | Role chips large (3.5px border, 40px icon, 20px text, 16px gap). Headings 28px (Tech stack, Built for, Tools) and 30px (Recent projects, Timeline). Brand tiles 120px. Project and timeline cards in two columns. About: sidebar appears, 16px padding. Footer note 16px, sign-off 14px |
| 1024px (`lg`)                        | Greeting 48, 96, 36px. Folder shortcuts appear; the menu button goes. With motion allowed, the phone appears with a 32px gap and the 3D scene loads                                                                                                                                     |
| Above 1280px                         | The content stops growing and stays centred                                                                                                                                                                                                                                             |

- A tablet now gets what its width asks for: at 768px the two-column cards, large chips and About sidebar with the menu button; at 1024px and wider the desktop layout with folders and phone.
- The checks at the edges (399 and 400px, 767 and 768px, 1023 and 1024px) gave the values above, and at 390px the page had no sideways scroll.
- Two rules are not about width: reduced motion removes the phone, the 3D scene, the marquee movement, the spin, the pulse and the transitions; and hover styles apply only where the device can hover.
- The reason for the single tree is in Section 1: the split forced the mount gate, duplicated every page, sent tablets to the 512px column and showed "Device not detected" to anything else.

### Deliberate visual differences from the old design

The palette, the typeface (Plus Jakarta Sans), the hard-bordered boxes with offset shadows, the greeting, the phone, the scene and the window-card look are unchanged. The box style itself carried over one to one: the four sizes of the old `components/molecules/NeuBox.molecule.tsx` (2, 2.5, 3 and 3.5px borders with 4, 5, 6 and 6px shadows) are the four sizes of `neuBoxVariants` in `src/components/ui/neu-box-variants.ts`, and the fill became a `tone` option (`portage`, `chalky`, `white`). These are the places where the new site looks different on purpose.

| Difference                  | Before                                                 | Now                                                                 | Why                                                                                                                                   |
| --------------------------- | ------------------------------------------------------ | ------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| Names on tech tiles         | Browser tree: hidden until hover                       | Always shown                                                        | A name behind a hover cannot be read on a touch screen or with a keyboard; two marks are faint on white (React 1.62:1, Vitest 1.35:1) |
| Tech logos                  | Full-colour raster images from an image host           | One-colour marks in the brand colour                                | One source for marks and colours (Simple Icons, CC0), no outside image host to depend on                                              |
| Tech tile hover             | 1s; logo up to 1.75 times; white name on any colour    | 0.5s; 1.1 times; white or dark text per brand                       | Readable names: white was 1.36:1 on yellow                                                                                            |
| Text on the purple drawer   | `my-white`, current page `chalky`                      | `bunker`, current page `daisy-bush`                                 | 2.30:1 and 1.80:1 became 6.72:1 and 4.28:1                                                                                            |
| Timeline on phones          | White titles on purple rows (2.30:1), start month only | The window card (dark on yellow, 12.10:1) with end month and status | One design, readable, same information everywhere                                                                                     |
| Tool chips                  | Two icons without text                                 | Six chips with the name written out                                 | A mark alone does not name a tool                                                                                                     |
| Title of the logo strip     | "Recent projects"                                      | "Built for"                                                         | It shows brands; the old title now belongs to the project cards                                                                       |
| AMODA and Nomadden tiles    |                                                        | Text wordmarks                                                      | No logo files are used; logos and names are the owner's call                                                                          |
| AMODA tile colour           |                                                        | `bright-gray`, not `bunker`                                         | `bunker` would swallow the tile's border and shadow                                                                                   |
| Focus ring                  | Browser default                                        | 2px purple everywhere; yellow in the footer                         | One visible ring; purple is 1.34:1 on the dark footer                                                                                 |
| Footer profile buttons      | `portage` fill                                         | `bunker` fill, purple on hover                                      | Icon contrast 1.80:1 became 12.10:1                                                                                                   |
| Title-bar boxes             | 20px and 24px                                          | 24px and 28px, with hover and pressed states                        | They are controls now; 24px is the minimum target size                                                                                |
| Folder highlight            | On click, until a click elsewhere                      | On hover and keyboard focus                                         | Folders are links; one click opens them                                                                                               |
| Role chips on narrow phones | Two columns; a label that did not fit was clipped      | One column below 400px, labels may wrap                             | A clipped title is worse than a two-line chip                                                                                         |
| Boxes beside headings       | None                                                   | Carousel arrows; marquee pause                                      | Nobody has to drag; moving content can be stopped                                                                                     |
| Close box in the drawer     | None                                                   | Yellow box at the top right                                         | A visible way to close, and where focus lands                                                                                         |
| Phone with reduced motion   | Shown                                                  | Left out                                                            | Without the scene there is nothing to show on it                                                                                      |
| About on desktop            | Credit line inside the window                          | The dark site footer under the window                               | One footer for the site                                                                                                               |
| Order of parts on phones    | Logo strip, timeline, tech stack                       | The desktop order                                                   | One tree                                                                                                                              |
| Loader                      | Four spinning marks before every page                  | None                                                                | The content is in the HTML                                                                                                            |
| Timeline titles             | Forced onto one line                                   | May wrap                                                            | The `whitespace-nowrap` class was dropped with the move to one card                                                                   |

Differences that are side effects and not decisions:

- The About window's border is 3.5px instead of 2px (open point 1 above).
- `<body>` now has Tailwind's `antialiased` class, which the old layout did not have.
- On phones the brand tiles have the larger box style (3px border, 6px shadow) that only the browser tree used, and the footer icons are 32px instead of 24px.

## 4. Content

The rewrite brought what the site says up to December 2026 and moved every statement about the owner out of the page components into typed data files that are checked when the site is built. Career facts (titles, employers, months) follow the owner's LinkedIn profile, as the comment at the top of the timeline data in `src/content/experience.ts` records; the project descriptions are a fact-checked reading of his recent work written at the level of a CV; the phrase "6+ years of professional experience" is the owner's own stated preference. LinkedIn itself was not re-read for this document.

All paths below are relative to `apps/next-adaptive`. "Before" is `main` (commit `9e5375e`); "after" is the head of `hot-main/FE-030`. After-values were read from the content files and confirmed in the prerendered HTML in `.next/server/app/index.html` and `about.html`.

![Home page before, desktop](images/site-rewrite/before-home-desktop.jpg)

![Home page after, desktop](images/site-rewrite/after-home-desktop.jpg)

### What the site says, before and after

#### Hero

The hero text did not change. The name and the title now come from data instead of being typed in two page files.

| Item                                       | Before                  | After                                                      |
| ------------------------------------------ | ----------------------- | ---------------------------------------------------------- |
| Line 1                                     | "Hi there,"             | "Hi there," (literal in `src/app/_components/hero.tsx`)    |
| Line 2                                     | "I am William"          | "I am William" (`profile.firstName`)                       |
| Line 3                                     | "a Software Engineer"   | "a Software Engineer" (`profile.headline`)                 |
| Shortcut folders (wide screens)            | About, LinkedIn, GitHub | About, LinkedIn, GitHub (the last two from `profileLinks`) |
| Menu entries                               | Home, About             | Home, About, LinkedIn, GitHub                              |
| Menu button name                           | "Main Menu"             | "Main menu"; the drawer adds a "Close menu" button         |
| Text on the phone while the 3D scene loads | `<Loading... />`        | `<Loading... />`                                           |

The 3D scene is the same Spline scene as before (same scene URL). How the folders and the menu behave is covered in section 3.

#### Roles

Two of the four role chips changed. Both old device variants showed the same four.

| #   | Before            | After             | Icon (Remix Icon name)              |
| --- | ----------------- | ----------------- | ----------------------------------- |
| 1   | Frontend Engineer | Frontend Engineer | `code-s-slash` (unchanged)          |
| 2   | Web Developer     | Web Developer     | `global` (unchanged)                |
| 3   | UI Designer       | Mobile Developer  | `layout-5` before, `smartphone` now |
| 4   | Web Designer      | Design Systems    | `macbook` before, `layout-5` now    |

#### Tech stack

The list went from seven entries to ten, and the heading from "Tech Stacks" to "Tech stack". Four entries were kept, three were removed and six were added.

| Before (position, name) | After (position, name) | Link now                         | Brand colour now | Change                                   |
| ----------------------- | ---------------------- | -------------------------------- | ---------------- | ---------------------------------------- |
| 1 Next.js               | 1 Next.js              | `https://nextjs.org`             | `#000000`        | Kept                                     |
| 2 React.js              | 2 React                | `https://react.dev`              | `#61DAFB`        | Renamed; link was `https://reactjs.org/` |
| 3 TypeScript            | 3 TypeScript           | `https://www.typescriptlang.org` | `#3178C6`        | Kept                                     |
| 4 Tailwind CSS          | 4 Tailwind CSS         | `https://tailwindcss.com`        | `#06B6D4`        | Kept                                     |
| 5 Vue.js                | none                   |                                  |                  | Removed                                  |
| 6 JavaScript            | none                   |                                  |                  | Removed                                  |
| 7 Laravel               | none                   |                                  |                  | Removed                                  |
| none                    | 5 React Native + Expo  | `https://expo.dev`               | `#1C2024`        | Added (drawn with the Expo mark)         |
| none                    | 6 TanStack Query       | `https://tanstack.com/query`     | `#FF4154`        | Added                                    |
| none                    | 7 Zod                  | `https://zod.dev`                | `#408AFF`        | Added                                    |
| none                    | 8 shadcn/ui            | `https://ui.shadcn.com`          | `#000000`        | Added                                    |
| none                    | 9 Vitest               | `https://vitest.dev`             | `#00FF74`        | Added                                    |
| none                    | 10 Turborepo           | `https://turborepo.dev`          | `#FF1E56`        | Added                                    |

Before, every entry in `techStackData` carried a `link` (`https://nextjs.org/`, `https://reactjs.org/`, `https://www.typescriptlang.org/`, `https://tailwindcss.com/`, `https://vuejs.org/`, `https://developer.mozilla.org/en-US/docs/Web/JavaScript` and `https://laravel.com/`), but neither device variant rendered it, so the tiles were not links. The desktop variant also kept each name transparent until the pointer was over it; the mobile variant showed the name under the logo. Now each tile is a link to the technology's own site and opens in a new tab, with its name always visible. Before, the logos were raster images fetched from `res.cloudinary.com`; now the marks and colours come from the `simple-icons` package (version 16.38.1, licence CC0-1.0). Names default to the Simple Icons title; two are overridden in `src/content/tech-stack.ts`: "React Native + Expo" (the mark is titled "Expo") and "TanStack Query" (the mark is titled "React Query").

#### Brand strip

The scrolling strip of logos kept its six tiles and gained two at the front. Its heading changed from "Recent projects" to "Built for", because "Recent projects" now heads the new project cards.

| # now | Before                                                | After                                  | Name read to screen readers (new) |
| ----- | ----------------------------------------------------- | -------------------------------------- | --------------------------------- |
| 1     | none                                                  | Text tile: "AMODA" over "for Builders" | AMODA for Builders                |
| 2     | none                                                  | Text tile: "Nomadden"                  | Nomadden                          |
| 3     | Juragan Material logo (was 1)                         | Same logo                              | Juragan Material                  |
| 4     | Pintap Kupon logo with "KUPON" (was 2)                | Same                                   | Pintap Kupon                      |
| 5     | Pintap Retail logo (was 3)                            | Same                                   | Pintap Retail                     |
| 6     | Pintap Mitra logo (was 4)                             | Same                                   | Pintap Mitra                      |
| 7     | XL Axiata logo (was 5)                                | Same                                   | XL Axiata                         |
| 8     | XL Axiata white logo with "business solution" (was 6) | Same                                   | XL Axiata Business Solutions      |

The two new tiles are plain wordmarks, not the companies' logos; the comment in `src/app/_components/brand-strip.tsx` says so. The old `projectData` held only a background class and a logo component per tile; each tile now also has a `name` in `src/content/brands.ts`. The logo drawings are six static SVG files in `src/assets/brands/`: the five company logos, with the XL Axiata one in two colours (see section 3 for why).

#### Tools

The list went from two icons without visible names to six marks with their names written next to them.

| Before              | After                                      | Colour of the mark now |
| ------------------- | ------------------------------------------ | ---------------------- |
| none                | 1 Cursor                                   | `#000000`              |
| none                | 2 Claude Code (Simple Icons mark "Claude") | `#D97757`              |
| none                | 3 GitHub                                   | `#181717`              |
| none                | 4 Figma                                    | `#F24E1E`              |
| none                | 5 Docker                                   | `#2496ED`              |
| Spotify (icon only) | 6 Spotify                                  | `#1ED760`              |
| VS Code (icon only) | removed                                    |                        |

Before, the Tools block existed only in the desktop variant (`Home.browser.tsx`); the mobile variant had none. Now it appears at every width.

#### Recent projects (new)

Four project cards were added under the heading "Recent projects". Nothing like them existed before. They describe employer work in private repositories, so, as the comment in `src/content/projects.ts` states, each says what the product is and what the owner built, with no internal detail. No card links anywhere.

| `id`             | Name                    | Kind           | Period     | Title-bar caption           | Stack tags                                                  |
| ---------------- | ----------------------- | -------------- | ---------- | --------------------------- | ----------------------------------------------------------- |
| `InternalTools`  | Internal tools platform | Monorepo       | 2026       | Monorepo · 2026             | Next.js 16, Turborepo, tRPC, Drizzle, Playwright            |
| `BuildersWeb`    | AMODA for Builders      | Web app        | 2023 - now | Web app · 2023 - now        | Next.js, TypeScript, TanStack Query, Zod, shadcn/ui, Vitest |
| `BuildersMobile` | AMODA for Builders      | Mobile app     | 2024 - now | Mobile app · 2024 - now     | React Native, Expo, TanStack Query, Zod, Skia               |
| `Nomadden`       | Nomadden                | Web and mobile | 2023 - now | Web and mobile · 2023 - now | Next.js, GraphQL, TanStack Query, Expo, Sentry              |

The caption is drawn in capitals by CSS. The text of each card, word for word:

**Internal tools platform.** "A suite of internal tools, one Next.js app per tool, served under one domain."

- "Set up the Turborepo and pnpm monorepo on the create-t3-turbo layout: shared ESLint, Prettier, TypeScript and Tailwind config packages and one dependency catalog."
- "Implemented the design system in code from its Figma design, on shadcn/ui and Base UI, with a docs app and a test per component."
- "Set up and documented a type-safe full-stack pattern with tRPC, Drizzle and Zod, with endpoint tests against a seeded database and browser tests in Playwright."

**AMODA for Builders, web app.** "A construction project management platform for contractors and project owners."

- "Bootstrapped the web app and its engineering baseline: strict TypeScript, type-checked linting, commit hooks and a CI check on every pull request."
- "Built the interactive Gantt chart on a commercial Gantt component (dependencies, critical path, custom progress bars) and the first version of the S-curve of planned against actual progress."
- "Made English and Indonesian localisation enforceable with a custom ESLint rule that fails CI when untranslated text reaches the shared text component."

**AMODA for Builders, mobile app.** "The same platform on site, for iOS and Android from one React Native codebase."

- "Built the S-curve progress view with Victory Native and Skia, with PDF and spreadsheet export through the native save and share flows."
- "Built a reusable in-app camera and rolled it out across the quality-check, inspection and attendance flows."
- "Replaced two legacy Zustand stores and moved the Redux-backed company and collaborator screens to TanStack Query hooks, and added offline handling."

**Nomadden.** "A hospitality platform: a booking site and app for guests, and a back office for the properties."

- "Built core back-office features: reservation booking, unit allocation and check-in, availability timelines, a drag-and-drop restaurant order board and voucher campaigns."
- "Bootstrapped the guest booking website and built the first version of its core flows: sign-in, property search, checkout and booking history."
- "Added client-side role-based access, feature flags and the unit-test stack to the back office, and Sentry error monitoring to both web apps."

#### Timeline

The timeline went from seven entries to nine. The old site still said "Frontend Engineer at Juragan Material, Feb 2023 - Present"; that position now ends in August 2023 and the current position at AMODA sits above it. Two entries were added, one was corrected, four were retitled and two are unchanged.

| # now | Before: title                         | Before: desktop variant              | Before: mobile variant         | Now: title                                        | Now: months and status               | Change                                        |
| ----- | ------------------------------------- | ------------------------------------ | ------------------------------ | ------------------------------------------------- | ------------------------------------ | --------------------------------------------- |
| 1     | none                                  |                                      |                                | Frontend Engineer at AMODA                        | Sep 2023 - Present, "In progress..." | Added                                         |
| 2     | Frontend Engineer at Juragan Material | Feb 2023 - Present, "In progress..." | Feb 2023, tinted as the latest | Frontend Engineer at Juragan Material             | Feb 2023 - Aug 2023, "Finished"      | Corrected: end month added, no longer current |
| 3     | Frontend Engineer at Pintap           | Feb 2022 - Feb 2023, "Finished"      | Feb 2022                       | Frontend Engineer at Pintap                       | Feb 2022 - Feb 2023, "Finished"      | Unchanged                                     |
| 4     | Web Developer at XL Axiata            | Mar 2021 - Feb 2022, "Finished"      | Mar 2021                       | Web Developer at XL Axiata                        | Mar 2021 - Feb 2022, "Finished"      | Unchanged                                     |
| 5     | Freelance at Wedocation               | Nov 2020 - Mar 2021, "Finished"      | Nov 2020                       | Freelance Frontend Engineer at Wedocation         | Nov 2020 - Mar 2021, "Finished"      | Retitled                                      |
| 6     | Mentor at Progate                     | Sep 2020 - Nov 2020, "Finished"      | Sep 2020                       | Frontend Mentor at Progate                        | Sep 2020 - Nov 2020, "Finished"      | Retitled                                      |
| 7     | none                                  |                                      |                                | Web Developer at Dinas Komunikasi dan Informatika | Jun 2020 - Aug 2020, "Finished"      | Added                                         |
| 8     | Intern at Super Indo                  | Jun 2019 - Aug 2019, "Finished"      | Jun 2019                       | Software Developer Intern at Super Indo           | Jun 2019 - Aug 2019, "Finished"      | Retitled                                      |
| 9     | Start College                         | Aug 2017 - Aug 2020, "Finished"      | Aug 2017                       | College                                           | Aug 2017 - Aug 2020, "Finished"      | Retitled; months carried over                 |

Details behind the table:

- The two old variants did not show the same information. The desktop variant showed start and end month, a progress bar and a status line. The mobile variant showed only the start month in a chip and no end month or status; its only sign of the current job was a different background colour (see `images/site-rewrite/before-home-mobile.jpg`). Now there is one layout at every width with both months, the bar and the status.
- The two old copies of `timelineData` had drifted apart in shape: the desktop copy used `startDate`, `endDate` and a `progress` class name (`w-[95%]` or `w-[100%]`); the mobile copy used `date` and a `progress` number (`0.75` or `1`) that was never rendered.
- Before, the status text was derived by comparing the progress class with the string `w-[100%]`. Now it is derived from the data: an entry whose `end` is `null` shows "Present" and "In progress..." with a bar at 95%; every other entry shows "Finished" with a full bar.
- The old month labels in the table are what a visitor in Asia/Jakarta or UTC saw; visitors west of UTC saw the previous month. That defect and its fix are described in section 7.
- The "College" entry overlaps the two 2019 and 2020 entries above it. The data rules allow overlaps; they only order entries by start month.

#### About page

The About page used to say nothing about the owner: it held one paragraph about the site and five folders. It now opens with an "About me" part and keeps the old text, unchanged, under "About this website".

![About page before, desktop](images/site-rewrite/before-about-desktop.jpg)

![About page after, desktop](images/site-rewrite/after-about-desktop.jpg)

| Item                    | Before                                                                                        | After                                                                                                                                         |
| ----------------------- | --------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| Window title and `<h1>` | About                                                                                         | About                                                                                                                                         |
| Address bar text        | About                                                                                         | About                                                                                                                                         |
| Back link name          | "Go back"                                                                                     | "Back to home"                                                                                                                                |
| Side list               | Home, About (desktop variant only)                                                            | Home, About (from the `md` width up)                                                                                                          |
| Headings in the body    | none                                                                                          | "About me", "About this website"                                                                                                              |
| Text about the owner    | none                                                                                          | Three paragraphs, quoted below                                                                                                                |
| Profile links           | none                                                                                          | LinkedIn and GitHub folders, named "William on LinkedIn (opens in a new tab)" and "William on GitHub (opens in a new tab)" for screen readers |
| Text about the site     | One paragraph, quoted below                                                                   | The same paragraph, word for word                                                                                                             |
| Line before the folders | "Let's have a look at the history"                                                            | "Let's have a look at the history:" (colon added)                                                                                             |
| History folders         | V1, V2, V3, V4, V4.1                                                                          | The same five, same addresses                                                                                                                 |
| Footer                  | Desktop variant: only the "Built by" line, inside the window. Mobile variant: the full footer | The full site footer at every width                                                                                                           |

"About me", word for word (`profile.bio` in `src/content/profile.ts`):

1. "Hi, I'm William, a frontend engineer based in Jakarta, Indonesia, with 6+ years of professional experience. I build web and mobile products with React, Next.js, TypeScript and React Native."
2. "Since September 2023 I have been at AMODA, where I work on AMODA for Builders, a construction project management platform for the web and mobile, and on Nomadden, a hospitality booking platform. Before that I was a frontend engineer at Juragan Material and Pintap, and a full-stack web developer at XL Axiata."
3. "These days a lot of my time goes to the things around the features: design systems, tests, lint rules that keep a codebase honest, CI, and figuring out how to work well with AI coding agents."

The first paragraph was reworded once on the branch, at the owner's request. Before commit `25da969` it read "Hi, I'm William, a frontend engineer based in Jakarta, Indonesia. I build web and mobile products with React, Next.js, TypeScript and React Native, and I have been building for the web professionally since 2021." The commit removed the closing clause about 2021 and added "with 6+ years of professional experience" to the first sentence.

The paragraph about the site, before and after (`siteStory[0]` in `src/content/site-history.ts`), ends with a grinning-face emoji, written here as its code point:

"This website is the 4th version of the portfolio site that I developed myself. And this fourth version is currently a refined version of the previous version 4. So this website is the second version of version 4 [U+1F603]"

The site-history list is unchanged in labels and addresses:

| Label | Title                           | Address                               |
| ----- | ------------------------------- | ------------------------------------- |
| V1    | The Version One (V1)            | `https://williamtobing.github.io/1st` |
| V2    | The Version Two (V2)            | `https://williamtobing.github.io`     |
| V3    | The Version Three (V3)          | `https://old.williams.pages.dev`      |
| V4    | The Version Four (V4)           | `https://williams.pages.dev`          |
| V4.1  | The Latest V4 Refinement (V4.1) | `https://www.williamtobing.com`       |

Before, the title existed in `siteData` (as `text`, next to an unused `linkText`) but was never rendered; each folder was announced as "Folder V1" and so on. Now the title is the folder's screen-reader name, followed by "(opens in a new tab)".

#### Footer

The footer text is the same; a full stop was added at the end of the credit line and the link names changed.

| Item          | Before                                                                                                                                                               | After                                                                           |
| ------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| Note          | "This website is a site that I developed myself for personal publication purposes. Thank you for visiting my website. May we all be well and always in good health." | The same, word for word (`profile.footerNote`)                                  |
| Sign-off      | "Best regards," then "William"                                                                                                                                       | The same (`profile.firstName`)                                                  |
| LinkedIn link | `https://www.linkedin.com/in/williamtobing`, named "Take a look at my LinkedIn account"                                                                              | Same address, named "William on LinkedIn (opens in a new tab)"                  |
| GitHub link   | `https://github.com/williamtobing`, named "Take a look at my GitHub account"                                                                                         | Same address, named "William on GitHub (opens in a new tab)"                    |
| Credit line   | "Built by William Suarez Lumbantobing. The source code is available on GitHub"                                                                                       | "Built by William Suarez Lumbantobing. The source code is available on GitHub." |
| Source link   | `https://github.com/williamtobing/turbo-project`, named "Take a look at the code on GitHub"                                                                          | Same address, named "GitHub (opens in a new tab)"                               |

#### Text that was removed, and the new 404 page

- The message "Device not detected", the four-icon loading spinner and the `/ngrok-test` debug page (which printed "ngrokUrl is not set" or a link) are gone; see sections 1 and 3. The dev server now answers `/ngrok-test` with 404.
- A 404 page was added; `main` had none of its own. It says "Error 404", "This folder is empty", "The page you are looking for does not exist, or it has moved." and offers "Back to home".

#### Page titles and metadata

Before, one `metadata` object in `app/layout.tsx` applied to every route, so the About page had the home page's title and description. Now each page has its own title, description and canonical address (the `<link rel="canonical">` that tells search engines which URL is the real one).

| Item               | Before                                                                                                                                                                                      | After                                                                                                                                                                            |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Title, home        | William Suarez Lumbantobing                                                                                                                                                                 | William Suarez Lumbantobing                                                                                                                                                      |
| Title, About       | William Suarez Lumbantobing                                                                                                                                                                 | About \| William Suarez Lumbantobing                                                                                                                                             |
| Title, 404         | no page of its own (Next.js's built-in 404 page)                                                                                                                                            | Not found \| William Suarez Lumbantobing                                                                                                                                         |
| Title template     | none                                                                                                                                                                                        | `%s \| William Suarez Lumbantobing`                                                                                                                                              |
| Description, home  | "Hi! This is William's website. William is a technology enthusiast who always wants to know many things about technological developments. Visit if you want to know more." (168 characters) | "Hi! This is William's website. William is a frontend engineer in Jakarta who builds web and mobile products with React, Next.js, TypeScript and React Native." (157 characters) |
| Description, About | Same as home                                                                                                                                                                                | "About William Suarez Lumbantobing, a frontend engineer in Jakarta, Indonesia, and the history of this website."                                                                 |
| Keywords           | 14: Portfolio, William, Suarez, Tech, Programming, Javascript, Typescript, React, Next, Vue, Laravel, Developer, Fullstack, Software                                                        | 9: William Suarez Lumbantobing, Frontend Engineer, Software Engineer, Portfolio, React, Next.js, TypeScript, React Native, Jakarta                                               |
| Author             | William Suarez Lumbantobing, `https://williamtobing.com/`                                                                                                                                   | William Suarez Lumbantobing, `https://www.williamtobing.com`                                                                                                                     |
| Creator            | not set                                                                                                                                                                                     | William Suarez Lumbantobing                                                                                                                                                      |
| `metadataBase`     | not set                                                                                                                                                                                     | `https://www.williamtobing.com`                                                                                                                                                  |
| Canonical          | none                                                                                                                                                                                        | `https://www.williamtobing.com` (home), `https://www.williamtobing.com/about` (About), none on the 404 page                                                                      |
| Theme colour       | `themeColor: palette.daisyBush` (`#41228E`) inside `metadata`, which Next 14 dropped                                                                                                        | `<meta name="theme-color" content="#41228e">`, from the `viewport` export                                                                                                        |
| `robots.txt`       | none                                                                                                                                                                                        | Allows everything and names the sitemap                                                                                                                                          |
| `sitemap.xml`      | none                                                                                                                                                                                        | Two addresses: home (priority 1) and `/about` (priority 0.7), both "monthly"                                                                                                     |

Open Graph and Twitter values (the tags that chat apps and social networks read to build a link preview). The old `metadata` object had no `openGraph` and no `twitter` key; the only preview material was the two image files. The "Before" column records what the source declared. Which further tags Next 14 derived on its own for the live page, beyond the image and the card type, was not checked for this section.

| Tag                                    | Before                | After, home                                                                                                  | After, About                          |
| -------------------------------------- | --------------------- | ------------------------------------------------------------------------------------------------------------ | ------------------------------------- |
| `og:title`                             | not declared          | William Suarez Lumbantobing                                                                                  | About \| William Suarez Lumbantobing  |
| `og:description`                       | not declared          | The home description                                                                                         | The About description                 |
| `og:url`                               | not declared          | `https://www.williamtobing.com`                                                                              | `https://www.williamtobing.com/about` |
| `og:site_name`                         | not declared          | William Suarez Lumbantobing                                                                                  | Same                                  |
| `og:locale`, `og:type`                 | not declared          | `en_US`, `website`                                                                                           | Same                                  |
| `og:image`                             | The 120x120 logo      | `https://www.williamtobing.com/opengraph-image`, 1200x630                                                    | Same                                  |
| Image alt text                         | "william's web logo"  | "William Suarez Lumbantobing, Software Engineer"                                                             | Same                                  |
| `twitter:card`                         | `summary_large_image` | `summary_large_image`                                                                                        | Same                                  |
| `twitter:title`, `twitter:description` | not declared          | Same as the Open Graph values                                                                                | Same as the Open Graph values         |
| `twitter:image`                        | The same 120x120 logo | `https://www.williamtobing.com/twitter-image` (with a cache-busting query string), the same 1200x630 picture | Same                                  |

The 404 page carries the default title and description in its preview tags, has no `og:url` and no canonical link, and is marked `noindex`. The comment in `src/app/layout.tsx` gives the reason for leaving the canonical out of the defaults: a page that forgets to set its own must not claim to be the home page.

#### Structured data

Before there was none. Now the home page (and only the home page) carries one JSON-LD block, a small machine-readable description for search engines, of type `Person`.

| Field               | Value                                         | Comes from                                                                                   |
| ------------------- | --------------------------------------------- | -------------------------------------------------------------------------------------------- |
| `@context`, `@type` | `https://schema.org`, `Person`                | `src/app/page.tsx`                                                                           |
| `name`              | William Suarez Lumbantobing                   | `siteConfig.name`                                                                            |
| `url`               | `https://www.williamtobing.com`               | `siteConfig.url`                                                                             |
| `jobTitle`          | Frontend Engineer                             | `profile.jobTitle`                                                                           |
| `description`       | The home description                          | `profile.summary`                                                                            |
| `address`           | `PostalAddress`: locality Jakarta, country ID | `profile.location`                                                                           |
| `sameAs`            | The LinkedIn and GitHub addresses             | `profileLinks`                                                                               |
| `knowsAbout`        | The ten tech stack names, in order            | `techStack`                                                                                  |
| `worksFor`          | `Organization` named AMODA                    | The `organization` of the timeline entry whose `end` is `null`; left out when that is `null` |

#### Share image and icons

The picture shown in link previews went from a 120x120 logo to a 1200x630 card drawn at build time; an SVG icon and an Apple touch icon were added; the favicon is the same file.

| Item               | Before                                                                           | After                                                                                                                                                                                                                     |
| ------------------ | -------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Share image        | `app/opengraph-image.png`: static PNG, 120x120, 3,743 bytes, the atom mark alone | `src/app/opengraph-image.tsx`: PNG generated by `ImageResponse` from `next/og`, 1200x630 (48,293 bytes in the current build). It draws a window with "Hi there,", "I am William", "a Software Engineer" and the atom mark |
| Twitter image      | `app/twitter-image.png`, byte-for-byte the same file as the Open Graph one       | `src/app/twitter-image.tsx` re-exports the Open Graph image                                                                                                                                                               |
| Alt text           | `opengraph-image.alt.txt` and `twitter-image.alt.txt`: "william's web logo"      | `shareImage.alt` in `src/config/metadata.ts`: name, comma, `profile.headline`                                                                                                                                             |
| `favicon.ico`      | `app/favicon.ico`, 72x72                                                         | The same file (same git blob), now at `src/app/favicon.ico`                                                                                                                                                               |
| SVG icon           | none                                                                             | `src/app/icon.svg`: the atom mark in `#41228e`                                                                                                                                                                            |
| Apple touch icon   | none                                                                             | `src/app/apple-icon.tsx`: 180x180 PNG, the mark in `#41228e` on `#eaeeff`                                                                                                                                                 |
| Template leftovers | `public/next.svg`, `public/vercel.svg`                                           | Removed; there is no `public` folder                                                                                                                                                                                      |

![Share image before](images/site-rewrite/before-share-image.png)

![Share image after](images/site-rewrite/after-share-image.png)

The words in the share image come from `profile.firstName` and `profile.headline`, so it follows the hero. According to the comment in `opengraph-image.tsx` it is set in the image renderer's built-in font at regular weight, not in the site's Plus Jakarta Sans, because bold and italic would need their own font files.

### Where content lives now

Before, content was typed inside the page components, most of it twice. Now what the site says about the owner is in `src/content`, facts about the site itself are in `src/config`, and components only lay it out.

| Content           | Before (on `main`)                                                                                                                                | Now                                                                                                       |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| Roles             | `roleData` in `modules/home/browser/Home.browser.tsx` and again in `modules/home/mobile/Home.mobile.tsx`                                          | `profile.roles` in `src/content/profile.ts`                                                               |
| Tech stack        | `techStackData`, in both Home files                                                                                                               | `src/content/tech-stack.ts`                                                                               |
| Brand tiles       | `projectData`, in both Home files                                                                                                                 | `src/content/brands.ts` (names and order); `src/app/_components/brand-strip.tsx` (how each tile is drawn) |
| Timeline          | `timelineData`, in both Home files, with different fields                                                                                         | `src/content/experience.ts`                                                                               |
| Tools             | Markup in `Home.browser.tsx` only                                                                                                                 | `src/content/tools.ts`                                                                                    |
| Project cards     | did not exist                                                                                                                                     | `src/content/projects.ts`                                                                                 |
| Site history      | `siteData` in `modules/about/browser/About.browser.tsx`; the paragraph typed in both About files                                                  | `src/content/site-history.ts`                                                                             |
| Menu pages        | `navOptions` in `components/organisms/Sidebar.organism.tsx`                                                                                       | `navItems` in `src/content/navigation.ts`                                                                 |
| Profile addresses | Typed where used: LinkedIn three times, GitHub profile three times, source repository three times                                                 | Once each, in `src/config/site.ts`                                                                        |
| Footer text       | `components/organisms/Footer.organism.tsx`, a second full copy inside `Home.browser.tsx`, and the credit line a third time in `About.browser.tsx` | `profile.footerNote` and `src/components/layout/site-footer.tsx`                                          |
| Metadata          | `app/layout.tsx`                                                                                                                                  | `src/app/layout.tsx` and each page, reading `src/config/site.ts`, `src/config/metadata.ts` and `profile`  |

Each content file describes its data with a Zod schema and runs the data through it when the file is imported. Zod is a TypeScript library that declares the shape of data and checks values against it at run time; the TypeScript types are derived from the schemas with `z.infer`. Three rules are shared:

- **Test-id name** (`testIdNameSchema` in `src/lib/test-id.ts`): a capital letter followed by letters and digits only (`/^[A-Z][A-Za-z0-9]*$/`). Content that feeds a `data-testid` carries such an `id`, so test ids never depend on display text. This is why version V4.1 has the id `V41`.
- **Month** (`yearMonthSchema` in `src/lib/date.ts`): a string `YYYY-MM` with the year from 1900 to 2099 and the month from 01 to 12. `2023-2`, `2023-13` and `2100-01` are rejected.
- **Outside address** (`z.httpUrl()`): an `http` or `https` address with a domain name as host. A relative path, `mailto:`, `ftp:`, `javascript:`, `localhost` and a bare IP address are all rejected.

#### `src/content/profile.ts`

One object, `profile`, checked by `profileSchema`.

| Field                               | Rule                                                           | Used for                                                                     |
| ----------------------------------- | -------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| `firstName`                         | Non-empty text                                                 | Hero, footer sign-off, share image, link names such as "William on LinkedIn" |
| `headline`                          | Non-empty text                                                 | Hero ("a ..."), share image, share image alt text                            |
| `jobTitle`                          | Non-empty text                                                 | Structured data only                                                         |
| `location.city`, `location.country` | Non-empty text                                                 | Structured data (city); About page description (both)                        |
| `location.countryCode`              | Exactly two capital letters                                    | Structured data                                                              |
| `summary`                           | 50 to 160 characters                                           | Default meta description; structured data                                    |
| `keywords`                          | At least one non-empty text                                    | Meta keywords                                                                |
| `bio`                               | At least one non-empty text; one item per paragraph            | "About me"                                                                   |
| `roles`                             | Exactly four items, each `{ label, iconPath }`, both non-empty | Role chips                                                                   |
| `footerNote`                        | Non-empty text                                                 | Footer                                                                       |

#### `src/content/experience.ts`

The timeline, `experiences`, checked by `timelineSchema`, which is a list of `experienceSchema` items.

| Field          | Rule                                        | Used for                                                                      |
| -------------- | ------------------------------------------- | ----------------------------------------------------------------------------- |
| `id`           | Test-id name                                | `data-testid`s of the card's buttons                                          |
| `title`        | Non-empty text                              | Card heading and the name its buttons announce                                |
| `organization` | Non-empty text, or `null`                   | `worksFor` in the structured data (current entry only); not shown on the card |
| `start`        | Month                                       | First month on the card                                                       |
| `end`          | Month, or `null` while it is still going on | Second month, or "Present"                                                    |

Rules beyond the single fields, with the message each one raises (the first is checked on each entry, the others on the list as a whole):

- No entry ends before it starts; the same month is allowed ("An experience cannot end before it starts").
- The list has at least one entry.
- Newest first: each `start` is the same as or earlier than the one above it ("List the timeline newest first").
- Exactly one entry has `end: null`, and it is the first ("Exactly one experience, the first, must be the current one (end: null)").

Months are compared as text, which is correct because the format has a fixed width.

#### `src/content/projects.ts`

The project cards, `projects`, a list checked by `projectSchema`.

| Field        | Rule                                     | Used for                                                       |
| ------------ | ---------------------------------------- | -------------------------------------------------------------- |
| `id`         | Test-id name                             | `data-testid`s                                                 |
| `name`       | Non-empty text                           | Card heading                                                   |
| `kind`       | Non-empty text                           | Title-bar caption; tells apart the two cards that share a name |
| `period`     | Non-empty text, free form ("2023 - now") | Title-bar caption                                              |
| `about`      | Non-empty text                           | First sentence of the card                                     |
| `highlights` | One to four non-empty texts              | Bullet list                                                    |
| `stack`      | At least one non-empty text              | Tags                                                           |

`period` is not a date: nothing compares it with the timeline, and "now" does not update itself.

#### `src/content/tech-stack.ts`

The tech stack tiles, `techStack`, a list checked by `techSchema`. Entries are written in short form (`id`, a Simple Icons `icon`, `url`, `onColor`, optional `name`) and expanded by `fromBrand`, which takes the name, colour and path from the icon.

| Field      | Rule                   | Used for                                                  |
| ---------- | ---------------------- | --------------------------------------------------------- |
| `id`       | Test-id name           | `data-testid` (`lnkNext_Home` and so on)                  |
| `name`     | Non-empty text         | Label under the mark; `knowsAbout` in the structured data |
| `url`      | Outside address        | Where the tile links                                      |
| `color`    | `#` and six hex digits | Mark colour; tile background on hover and focus           |
| `onColor`  | `light` or `dark`      | Text colour that stays readable on that background        |
| `iconPath` | Non-empty text         | The SVG path of the mark                                  |

One piece of behaviour is keyed on content: the tile whose `id` is `React` spins slowly (`src/app/_components/tech-stack.tsx`).

#### `src/content/tools.ts`

The tools row, `tools`, a list checked by `toolSchema`: `name` (non-empty text), `color` (`#` and six hex digits) and `iconPath` (non-empty text). Entries are built from Simple Icons by a `fromBrand` helper with an optional name override. Tools are not interactive, so they have no `id`.

#### `src/content/brands.ts`

The brand strip, `brands`, a list checked by `brandSchema`: `key`, one of eight fixed values (`amoda`, `nomadden`, `juragan-material`, `pintap-kupon`, `pintap-retail`, `pintap-mitra`, `xl-axiata`, `xl-axiata-business`), and `name` (non-empty text, read out by screen readers). Adding a brand takes three edits: the new key in the schema, an entry in `brands`, and a tile in the `tiles` table of `brand-strip.tsx`. That table is typed as one entry per key, so `pnpm typecheck` fails if the tile is missing.

#### `src/content/navigation.ts`

Two lists.

- `navItems` (Home `/`, About `/about`): `label` (non-empty text), `id` (test-id name) and `href`, which must be a path on this site: one leading slash, no spaces, and not `//` (`/^\/(?!\/)\S*$/`). It feeds the menu drawer and `src/app/sitemap.ts`.
- `profileLinks` (LinkedIn, GitHub): `label`, `id`, `href` (outside address) and `iconPath` (non-empty text). The addresses come from `siteConfig.links`. The menu, the hero, the About page, the footer and the structured data all read this list.

#### `src/content/site-history.ts`

- `siteStory`: at least one non-empty text; one item per paragraph of "About this website".
- `siteHistory`, checked by `siteVersionSchema`: `id` (test-id name), `version` (non-empty text, the label under the folder), `title` (non-empty text, the screen-reader name) and `url` (outside address). Oldest first.

#### `src/config/site.ts` and `src/config/metadata.ts`

These hold facts about the site, not about the owner, and are plain constants without a Zod schema.

- `siteConfig`: `name` ("William Suarez Lumbantobing"), `url` (`https://www.williamtobing.com`; the comment notes that the apex domain redirects to `www`), `locale` (`en`), `themeColor` (`#41228e`), `backgroundColor` (`#eaeeff`) and `links` (`linkedin`, `github`, `source`).
- `shareImage` (address, 1200, 630, alt text) and `baseOpenGraph` (type `website`, site name, locale `en_US`, the share image), which each page spreads into its own Open Graph values.

#### What is derived and what is typed by hand

Some statements follow the data automatically and some are sentences that must be kept in step by hand.

| Derived from the data                                               | Typed as text                                                                                 |
| ------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| `worksFor` in the structured data (from the current timeline entry) | `profile.bio`: "Since September 2023", the employer and product names, "6+ years"             |
| `knowsAbout` (tech stack), `sameAs` (profile links)                 | `profile.summary` and `profile.keywords`                                                      |
| `sitemap.xml` (from `navItems`)                                     | Each project's `period` ("2023 - now")                                                        |
| Share image words and alt text (from `firstName`, `headline`)       | The About page's own menu-like side list ("Home", "About"), typed in `src/app/about/page.tsx` |
| "Present", "In progress...", "Finished" (from `end`)                |                                                                                               |

#### What happens when a rule is broken

Every content file calls `parse` on its data at the top level, so importing the file with broken data throws a `ZodError` that lists each broken rule with its position and message. Running the timeline schema against a list in the wrong order, for example, raises "List the timeline newest first".

- `pnpm build` fails (from the repository root it runs `turbo run build`, which runs `next build` in the app). Both pages import these files and are prerendered during the build, so the error stops it before anything is deployed. The README states this as the contract: "a mistyped month, a missing field or a timeline out of order fails `pnpm build` instead of reaching the site". No failing build was run for this document; the throwing behaviour was confirmed by running the schemas against broken data outside the repository.
- `pnpm test` fails with the same error, because `src/content/content.test.ts` and `src/app/test-ids.test.tsx` import the same files. The CI workflow runs `pnpm test` and then `pnpm build` on every pull request and on every push to `main`.
- `pnpm typecheck` does not catch broken values, because `parse` accepts any input. The exceptions are the short-form tech stack entries and the brand tile table, which are typed.
- Two rules are checked only by tests, not by the build. `content.test.ts` requires unique ids within projects, tech stack, navigation, brands (by `key`), tools (by `name`) and site history. `test-ids.test.tsx` requires every link, button and input on each page to have a well-formed, unique `data-testid`, which is also what catches a duplicated timeline `id`.

#### Labels that stay in components

Short interface labels were deliberately left in the components, as the README says ("section headings, 'Hi there,', button names"). They are wording of the interface, not statements about the owner.

| File                                            | Text kept there                                                                                                                                                                                                             |
| ----------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `src/app/_components/hero.tsx`                  | "Hi there,", "I am", "a"; the "About" folder label; the group name "Shortcuts"                                                                                                                                              |
| `src/app/_components/roles.tsx`                 | The list name "What I do"                                                                                                                                                                                                   |
| `src/app/_components/tech-stack.tsx`            | "Tech stack"; the carousel label "tech stack"                                                                                                                                                                               |
| `src/app/_components/brand-strip.tsx`           | "Built for"; the marquee label "the list of brands"; the wordmarks "AMODA", "for Builders", "Nomadden", "KUPON", "business solution"                                                                                        |
| `src/app/_components/tools.tsx`                 | "Tools"                                                                                                                                                                                                                     |
| `src/app/_components/projects.tsx`              | "Recent projects"; the list name "Stack"                                                                                                                                                                                    |
| `src/app/_components/timeline.tsx`              | "Timeline", "Present", "In progress...", "Finished"                                                                                                                                                                         |
| `src/app/_components/spline-scene.tsx`          | `<Loading... />`                                                                                                                                                                                                            |
| `src/app/about/page.tsx`                        | "About", "Back to home", "Home", "About me", "About this website", the list name "Folders", and the sentence pattern of the About description                                                                               |
| `src/app/not-found.tsx`                         | The page title "Not found", "Error 404", "This folder is empty", "The page you are looking for does not exist, or it has moved.", "Back to home", "Close this window and go back to home"                                   |
| `src/app/opengraph-image.tsx`                   | "Hi there,", "I am", "a" (a second copy of the hero's literals)                                                                                                                                                             |
| `src/components/layout/site-footer.tsx`         | "Best regards,", "Built by", "The source code is available on", "GitHub", and the pattern "{first name} on {label}"                                                                                                         |
| `src/components/layout/site-menu.tsx`           | "Main menu", "Close menu", and the drawer's name "Main"                                                                                                                                                                     |
| `src/components/ui/external-link.tsx`           | "(opens in a new tab)"                                                                                                                                                                                                      |
| `src/components/ui/carousel.tsx`, `marquee.tsx` | The patterns "Scroll the {label} back", "Scroll the {label} forward" and "Pause {label}", which with the two labels above give "Scroll the tech stack back", "Scroll the tech stack forward" and "Pause the list of brands" |
| `src/components/ui/window-card.tsx`             | "Minimise {name}", "Restore {name}", "Open {name} in a larger window", "Close {name}", "Put {name} back in the page", "Close the {name} window", "Reopen"                                                                   |
| `src/components/ui/page-window.tsx`             | "Minimise the {title} window", "Restore the {title} window", "Let the {title} window fill the screen", "Put the {title} window back to its normal size", "Close the {title} window and go back to home"                     |

Two consequences are worth knowing. The greeting "Hi there," and "I am" exist in both `hero.tsx` and `opengraph-image.tsx`, so a change to one needs the same change in the other. The brand wordmarks are typed in `brand-strip.tsx`, so renaming a brand in `brands.ts` changes what screen readers hear but not what the tile shows.

### Decisions that are still the owner's

Nothing below was decided on the owner's behalf beyond what is already in the files; each item says where the text lives so it can be changed in one place. `docs/HANDOFF.md` keeps a shorter version of the first five items.

1. **Product names.** The site names "AMODA for Builders" and "Nomadden" and places both at AMODA. Whether these products may be named in public is the owner's call. They appear in `src/content/projects.ts` (the `name` of three cards), in `src/content/brands.ts` and the two text tiles in `src/app/_components/brand-strip.tsx`, and in the second paragraph of `profile.bio`. The employer name "AMODA" also appears in the timeline and, through it, in the structured data. `docs/HANDOFF.md` suggests "a hospitality booking platform" as a neutral wording if a name has to go.
2. **The hero title against LinkedIn.** The hero says "a Software Engineer", the owner's original wording, kept as `profile.headline`. LinkedIn says Frontend Engineer, which the site uses everywhere else: `profile.jobTitle` (structured data), the meta description and the About text. Changing `headline` changes the hero, the share image and its alt text together.
3. **The site's own story and version label.** "About this website" still says "the second version of version 4", and the history list still ends at "V4.1, The Latest V4 Refinement" pointing at the live address. Both were carried over unchanged in `src/content/site-history.ts`. Whether this rewrite is a new version, and what it is called, was left open.
4. **Lists that were inferred.** The four roles (Mobile Developer and Design Systems in place of UI Designer and Web Designer) and the six tools were inferred from the owner's recent work during the rewrite; he did not supply them. `docs/HANDOFF.md` records the tech stack list as inferred in the same way, and gives the reason VS Code was dropped from the tools: it is not installed on his machine. The comments in the files describe the tech stack as "What I work with day to day, most used first" and the tools as "What I reach for most days", which only the owner can confirm.
5. **The "College" entry.** The old entry "Start College", August 2017 to August 2020, was retitled "College" and its months were carried over from the old site without confirmation from LinkedIn. It has no organisation name (`organization: null`).
6. **"6+ years of professional experience."** The phrase is the owner's choice and is a fixed sentence in `profile.bio`. The site does not calculate it from the timeline, so it will not change as time passes.

One wording difference inside the new text is also left as it is: the About paragraph calls the XL Axiata position "a full-stack web developer", while the timeline card says "Web Developer at XL Axiata".

## 5. Accessibility, SEO and performance

"Before" in this section is the source on `main` (read with `git show main:<path>`) plus the measurements of the live site listed in the facts of this document. "After" is the production build in `apps/next-adaptive/.next` (the prerendered HTML in `.next/server/app`, the stylesheet and the script chunks) and the dev server at `http://localhost:3210`. Numbers are bytes unless a unit is given.

### 5.1 Accessibility

Before, the page structure existed only after JavaScript had run, several controls were `<div>` elements with click handlers, and nothing in the site's own code reacted to the "reduce motion" setting of the operating system. Now the structure is in the served HTML, every control is a real link, button or checkbox with a name, focus is moved wherever something opens or closes, and every CSS animation either has a reduced-motion rule or sits inside an element that is not displayed with reduced motion.

#### Landmarks and heading structure

A landmark is a region that assistive technology can list and jump to: `<main>`, `<nav>`, `<footer>`, or a `<section>` that has a name.

| Item                    | Before (`main`)                                                                                                                                            | After                                                                                                                                                                                                | Why                                                    |
| ----------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------ |
| Served HTML             | A spinner; 0 headings with JavaScript off                                                                                                                  | The whole structure below                                                                                                                                                                            | Nothing has to wait for scripts                        |
| `<main>` and `<footer>` | `<footer>` sat inside `<main>` on every page                                                                                                               | `<main>` and `<footer>` are siblings                                                                                                                                                                 | The footer becomes a landmark of its own               |
| `<nav>`                 | One unnamed `<nav>` (the drawer) on the home page; none on About                                                                                           | Home: `aria-label="Shortcuts"` (desktop folders) and `aria-label="Main"` (drawer). About: `aria-label="Folders"`                                                                                     | Several navigation regions need names to be told apart |
| `<section>`             | No names                                                                                                                                                   | Each named by its heading through `aria-labelledby` (`tech-stack-heading`, `brand-strip-heading`, `tools-heading`, `projects-heading`, `timeline-heading`, `about-me-heading`, `about-site-heading`) | Sections appear in the landmark list                   |
| Home headings           | Desktop tree: `h1` and four `h2` (Tech Stacks, Recent projects, Tools, Timeline). Mobile tree: `h1` and three `h2` (no Tools). Timeline entries were `<p>` | 19 headings: one `h1`, five `h2` (Tech stack, Built for, Tools, Recent projects, Timeline), thirteen `h3` (four projects, nine timeline entries)                                                     | Every card can be reached by heading navigation        |
| About headings          | `h1` "About" only                                                                                                                                          | `h1` "About", `h2` "About me", `h2` "About this website"                                                                                                                                             | Same                                                   |
| Lists                   | One `<ul>` (the drawer links); everything else rows of `<div>`                                                                                             | 16 `<ul>` and one `<ol>` (the timeline) on the home page; `aria-label="What I do"` on the roles, `aria-label="Stack"` on each project's chips                                                        | Item counts are announced                              |
| Dates                   | Plain text                                                                                                                                                 | 17 `<time dateTime="YYYY-MM">` elements                                                                                                                                                              | Machine-readable months                                |
| Current page            | Colour and a scribble only                                                                                                                                 | `aria-current="page"` on the drawer link and on the About sidebar link                                                                                                                               | Stated, not only shown                                 |
| 404 page                | Next.js default                                                                                                                                            | `src/app/not-found.tsx`: `<main>`, `h1` "This folder is empty", two links home                                                                                                                       | Same structure as the rest                             |

#### Navigation controls

| Control                                | Before                                                                                                                                   | After                                                                                                                                                | Why                                                                              |
| -------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| Menu button                            | `<div role="button" tabIndex={0} aria-label="Main Menu">`; `onKeyDown` handled Enter only                                                | `<button type="button">` with `aria-expanded` and `aria-controls`                                                                                    | A native button answers Enter and Space and reports its state                    |
| Drawer backdrop                        | `<div onClick>`                                                                                                                          | `<button type="button" tabIndex={-1} aria-hidden>`: a pointer convenience; the keyboard has Escape and a Close button                                | No click handler on a bare `<div>`                                               |
| Closing the drawer                     | Backdrop click, or Enter on the menu button (which the open drawer covered, so a pointer could not reach it); no close button, no Escape | Close button, Escape, backdrop, or choosing a link                                                                                                   | See Keyboard below                                                               |
| Home folders (About, LinkedIn, GitHub) | `<button>`: a click only highlighted it; double-click or Enter ran `router.push` or `window.open(url, '_blank')`                         | `<a href>` (`src/components/ui/folder-link.tsx`): one click or Enter                                                                                 | A link shows its address and can be copied or opened in a new tab by the visitor |
| About folders (V1 to V4.1)             | `<div role="button" tabIndex={0}>`; double-click in the desktop tree, single click in the mobile tree, then `window.open`                | `<a href target="_blank" rel="noreferrer">` (`src/app/about/_components/file-link.tsx`)                                                              | Same                                                                             |
| About sidebar entry "About"            | `<div>`                                                                                                                                  | `<a href="/about" aria-current="page">`                                                                                                              | It is navigation                                                                 |
| Title-bar boxes                        | Three `<div>` elements with an icon; they did nothing                                                                                    | `<button>` elements, or `<a>` where the action is navigation (close on About and on the 404 page); a box with no action is an `aria-hidden` `<span>` | Decision 10: the buttons work, so they are real controls                         |
| Tech tiles                             | Not links (the `link` field in the data was never rendered)                                                                              | Ten `<a>` elements to each technology's site                                                                                                         | The hover effect now leads somewhere                                             |
| `onDoubleClick`                        | Needed to open a folder with a mouse in the two desktop trees                                                                            | One place only: double-clicking the pop-up's title bar centres it again (optional)                                                                   | Nothing depends on a double-click                                                |
| `window.open`                          | Home folders and About folders                                                                                                           | Not used                                                                                                                                             | Links replace it                                                                 |

#### Accessible names

| Item                       | Before                                                                                                                        | After                                                                                                                                                                                                                                                                                                                       |
| -------------------------- | ----------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Icons                      | 23 icon components; none set `aria-hidden`, a role or a title                                                                 | `Icon` (`src/components/icons/icon.tsx`) sets `aria-hidden="true"` unless it is given a `title` (then `role="img"` and `aria-label`). The home page has 73 `<svg>` elements, all hidden from assistive technology (72 by their own `aria-hidden`, one inside an `aria-hidden` container); the About page has 24, all hidden |
| Icon-only controls         | `aria-label` on the menu ("Main Menu"), the back link ("Go back") and the footer links ("Take a look at my LinkedIn account") | Visually hidden text (`sr-only`) inside the control: "Main menu", "Close menu", "Back to home", "William on LinkedIn", "Scroll the tech stack back", "Pause the list of brands", "Minimise <name>", "Open <name> in a larger window", "Close <name>". The "Reopen" button shows its word and adds the hidden name           |
| Links that open a new tab  | `target="_blank"` or `window.open`, with no notice                                                                            | `ExternalLink` (`src/components/ui/external-link.tsx`) appends the hidden text " (opens in a new tab)": 17 links on the home page, 10 on About. Its props type omits `target` and `rel`, so a caller cannot drop either                                                                                                     |
| Logo tiles                 | Inline SVG without a title; two tiles carried a word of visible text ("KUPON", "business solution"), the others none          | Each tile holds the brand name as hidden text; the mark is `aria-hidden` and its `<img>` has `alt=""`; the second copy of the strip is `aria-hidden`                                                                                                                                                                        |
| Tool chips                 | Two icon-only tiles (VS Code, Spotify) with `role="img"` and `<title>`, in the desktop tree only                              | Six chips with the name written next to the mark; the mark is decoration                                                                                                                                                                                                                                                    |
| Tech tiles                 | `alt="Next.js Logo"`; in the desktop tree the name was `text-transparent` until hover                                         | The name is always visible text; the link reads, for example, "Next.js (opens in a new tab)"                                                                                                                                                                                                                                |
| Duplicate project headings | No project cards existed                                                                                                      | Two cards share the name "AMODA for Builders"; every project `<h3>` carries its kind as a hidden suffix (", Web app", ", Mobile app"), which tells the two apart                                                                                                                                                            |
| About folders              | `aria-label="Folder V1"`                                                                                                      | "The Version One (V1) (opens in a new tab)": the short label is `aria-hidden`, the description is hidden text                                                                                                                                                                                                               |
| Folded cards               | Not applicable                                                                                                                | The minimise button carries `aria-expanded`; the body gets the `hidden` attribute                                                                                                                                                                                                                                           |
| Pop-up                     | Not applicable                                                                                                                | `<dialog aria-label={name}>`                                                                                                                                                                                                                                                                                                |

#### Keyboard

`inert` is an HTML attribute that takes an element and everything inside it out of the tab order and out of the accessibility tree.

| Item                   | Before                                                                                                                                 | After                                                                                                                                                                                                                                                                                                              |
| ---------------------- | -------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Closed drawer          | Moved off screen with `-right-full`; its links stayed focusable and came first in the tab order, because the `<nav>` preceded `<main>` | `inert` while closed (`src/components/layout/site-menu.tsx`)                                                                                                                                                                                                                                                       |
| Opening the drawer     | Focus stayed on the button                                                                                                             | Focus moves to "Close menu"                                                                                                                                                                                                                                                                                        |
| Inside the open drawer | Tab left it for the covered page                                                                                                       | Tab and Shift+Tab wrap inside it                                                                                                                                                                                                                                                                                   |
| Closing the drawer     | No Escape                                                                                                                              | Escape, Close, backdrop or a chosen link; focus returns to the menu button                                                                                                                                                                                                                                         |
| Tech carousel          | Splide with `arrows: false`: no previous and next buttons, and the tiles were not links                                                | Two buttons move one slide at a time; the ten links are tab stops and the focused slide scrolls into view; dragging still works. The buttons use `aria-disabled`, not `disabled`, so a button that reaches the end keeps focus (in the served HTML both carry `aria-disabled="true"` until the script has started) |
| Brand marquee          | No control; it stopped only while the tab was hidden                                                                                   | A checkbox named "Pause the list of brands" keeps it paused; hovering pauses it for as long as the pointer stays                                                                                                                                                                                                   |
| Home folders           | Enter opened; Space only highlighted                                                                                                   | Links: Enter                                                                                                                                                                                                                                                                                                       |
| Window cards           | Not applicable                                                                                                                         | Three buttons per card in the tab order. Closing moves focus to "Reopen"; reopening moves it to the card's Close button                                                                                                                                                                                            |
| Pop-up dialog          | Not applicable                                                                                                                         | Opened with `showModal()`, so the browser keeps focus inside and closes it on Escape; first focus goes to "Put <name> back in the page". The backdrop button is `tabIndex={-1}` and `aria-hidden`. Dragging is pointer-only and nothing depends on where the window sits                                           |
| About window           | Not applicable                                                                                                                         | Minimise and maximise are buttons; close is a link to `/`                                                                                                                                                                                                                                                          |

These behaviours are covered by `site-menu.test.tsx`, `window-card.test.tsx` and `page-window.test.tsx` (section 6). ![The drawer open on a phone](images/site-rewrite/after-menu-mobile.jpg)

#### Focus visibility

| Item                   | Before                                                   | After                                                                                                                                                                                                                     |
| ---------------------- | -------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Ring                   | No focus style anywhere in the code: the browser default | `:focus-visible` in `src/app/styles.css`: 2px outline, 2px offset, daisy-bush                                                                                                                                             |
| Dark footer            | Browser default                                          | `footer :focus-visible { outline-color: var(--color-chalky) }`                                                                                                                                                            |
| Footer tiles           | Browser default                                          | `focus-visible:outline-offset-4`, so the ring clears the 4px offset shadow, which is chalky as well                                                                                                                       |
| Carousel               | Not applicable                                           | Each slide has 4px of padding on top and left (`pt-1 pl-1`, taken back by `-mt-1 -ml-1` on the viewport) and 6px on the right and bottom, so the ring, which reaches 4px beyond the tile, is not cut by `overflow-hidden` |
| Marquee pause          | Not applicable                                           | The checkbox is visually hidden, so its `<label>` draws the ring (`has-[:focus-visible]:outline-*`)                                                                                                                       |
| Tech tiles and folders | Effect on hover (tiles) or click (folders) only          | The same change on `focus-visible`; the tile animates `color, background-color` only, so the ring appears at once                                                                                                         |

#### Colour contrast

Ratios were computed from the hex values with the WCAG relative-luminance formula. The thresholds are 4.5:1 for normal text and 3:1 for large text (24px, or 18.66px bold) and for graphics and focus indicators.

| Pair                            | Before                                                                                                                                                    | After                                                                                                                                        | Threshold           |
| ------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- | ------------------- |
| Timeline entry title            | Mobile tree: my-white `#eaeeff` on portage `#879be8`, 2.30:1 (2.53:1 on dull-lavender `#a387e8` for the current job)                                      | bunker `#101820` on chalky `#e8d487`, 12.10:1, at every width                                                                                | 4.5:1               |
| Drawer links                    | my-white on portage, 2.30:1                                                                                                                               | bunker on portage, 6.72:1                                                                                                                    | 3:1 (30px semibold) |
| Drawer link of the current page | chalky on portage, 1.80:1                                                                                                                                 | daisy-bush `#41228e` on portage, 4.28:1                                                                                                      | 3:1                 |
| Footer profile icon             | chalky on portage, 1.80:1                                                                                                                                 | chalky on bunker, 12.10:1 (7.70:1 on daisy-bush while hovered)                                                                               | 3:1                 |
| Focus ring on the footer        | Browser default                                                                                                                                           | daisy-bush would give 1.34:1 on dark-gunmetal `#182730` and 1.57:1 on bunker; the chalky ring gives 10.35:1 and 12.10:1                      | 3:1                 |
| Focus ring elsewhere            | Browser default                                                                                                                                           | daisy-bush: 9.85:1 on my-white, 7.70:1 on chalky, 11.39:1 on white, 4.28:1 on portage                                                        | 3:1                 |
| Tech tile name on hover         | Desktop tree, white on the brand colour: 1.36:1 JavaScript, 1.61:1 React, 2.49:1 Vue, 2.80:1 Tailwind, 3.80:1 Laravel, 4.53:1 TypeScript, 20.88:1 Next.js | White or bunker chosen per brand (`onColor` in `src/content/tech-stack.ts`): lowest 4.53:1 (TypeScript) and 4.75:1 (Turborepo), highest 21:1 | 4.5:1               |

Unchanged pairs that already passed: bunker on my-white 15.48:1 (body text), my-white on dark-gunmetal 13.25:1 (footer text), portage on bunker 6.72:1 (the name in the footer bar).

#### Motion

Before, `main` contained no `motion-safe`, `motion-reduce` or `prefers-reduced-motion` rule: the loader (four icons on `spin 2s linear infinite` inside a pulsing row, on every page load), the logo ticker (`react-ticker`, `speed={5}`), the React logo (`spin 100s`), the tile hover (1 s, scale up to 1.75), the drawer (500 ms), a pulsing dot on the phone, the pulsing bar of the current job and the 3D scene all ran for everyone. (What the Splide carousel library did by itself with that setting was not checked.)

| Animation now                   | No preference                                                                                                                                                                                                                                                                                   | With "reduce motion"                                                                                                                                           |
| ------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Brand strip (`animate-marquee`) | Slides left, 40 s per loop; paused on hover and while the checkbox is ticked                                                                                                                                                                                                                    | `animation: none`; one copy, wrapped onto rows (`flex-wrap`); the second copy and the pause control are `display: none`                                        |
| React logo                      | One turn per 100 s (`motion-safe:animate-spin-slow`)                                                                                                                                                                                                                                            | Still                                                                                                                                                          |
| Bar of the current job          | Pulses (`motion-safe:animate-pulse`)                                                                                                                                                                                                                                                            | Still                                                                                                                                                          |
| Phone mock-up and 3D scene      | Shown from `lg` (64rem) up. A dot in the phone's notch pulses (`animate-pulse`, the one animation class without a motion variant of its own)                                                                                                                                                    | The phone is not displayed (`hidden motion-safe:lg:block`), so its dot does not run either; the scene is never requested, and the content takes the full width |
| Drawer                          | Slides in 500 ms; the backdrop fades in 500 ms                                                                                                                                                                                                                                                  | Instant (`motion-reduce:transition-none`)                                                                                                                      |
| Tech tile hover and focus       | Colours fade in 500 ms; the icon grows to 110%                                                                                                                                                                                                                                                  | Instant                                                                                                                                                        |
| Title-bar buttons               | Colour fades in 150 ms; a 1px shift while pressed, which is not animated                                                                                                                                                                                                                        | Colour changes at once (`motion-reduce:transition-none`); the 1px shift stays                                                                                  |
| Pop-up opening (`window-pop`)   | Grows from 96% and fades in, 150 ms                                                                                                                                                                                                                                                             | Appears at once (`motion-safe:` only)                                                                                                                          |
| About window maximise           | The width changes at once. The window carries `motion-safe:transition-[max-width] motion-safe:duration-300`, but only in its normal state, and the maximised state has no `max-width` at all (`none`), which a browser cannot interpolate: in Chromium no transition starts in either direction | The same: instant                                                                                                                                              |
| Carousel buttons                | Embla animates the scroll                                                                                                                                                                                                                                                                       | The same: see "Not changed" below                                                                                                                              |

The scene is guarded twice: in CSS, and in `src/app/_components/spline-scene.tsx` by the media query `(min-width: 64rem) and (prefers-reduced-motion: no-preference)`, which also reacts when the setting or the window width changes. Checked in headless Chromium against the dev server at 1280px wide: without a preference the running animations are `marquee` (two copies), `spin` (one) and `pulse` (two); with "reduce motion" none runs, the phone and the pause control are `display: none`, and no request leaves for another host.

#### Target sizes of the smallest controls

The served CSS sets `--spacing: 0.25rem`, so one Tailwind unit is 4px at the default font size. WCAG 2.5.8 asks for 24 by 24 CSS pixels. The sizes below follow from the classes and were measured the same in Chromium.

| Control                                              | Classes                          | Size                  |
| ---------------------------------------------------- | -------------------------------- | --------------------- |
| Title-bar buttons on cards                           | `size-6`, icon `size-4`, `gap-1` | 24 x 24 px, 4px apart |
| Title-bar buttons on the About window and the pop-up | `size-7`, icon `size-5`          | 28 x 28 px            |
| Carousel previous and next                           | `size-7`                         | 28 x 28 px            |
| Marquee pause                                        | `size-7` on the label            | 28 x 28 px            |
| Menu and "Close menu"                                | `p-1`, icon `size-5`, `border-2` | 32 x 32 px            |
| "Back to home" on About                              | 24px icon, `border-2`            | 28 x 28 px            |
| "Reopen"                                             | `py-0.5`, `text-sm`, `border-2`  | 28px high             |
| Footer profile links                                 | icon `size-8`, `border-2`        | 36 x 36 px            |

Before, the menu button was the same 32 x 32 px; the footer links were 28 x 28 px in the mobile tree and 36 x 36 px in the desktop tree; the title-bar boxes (20 x 20 px on the home page, 24 x 24 px on About) were not controls.

#### Text clipping

| Item            | Before                                                                                                                                                           | After                                                                                                             |
| --------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| Role chips      | Label with `whitespace-nowrap` inside `overflow-hidden`; two columns at every width in the mobile tree. A label wider than its chip was cut off with no ellipsis | The label wraps; one column below 400px and two from `min-[400px]` (`src/app/_components/roles.tsx`)              |
| Timeline titles | Desktop tree: `whitespace-nowrap` inside a box with `overflow-hidden`                                                                                            | An `<h3>` that wraps                                                                                              |
| Title-bar text  | No text                                                                                                                                                          | One line with an ellipsis (`truncate`, `min-w-0`); the full name is in the card's heading and in the button names |

#### Not changed, or still open

- There is no skip link and no banner landmark: the hero `<header>` sits inside `<main>`.
- The carousel's scroll animation has no reduced-motion variant; `embla-carousel` 8.6.0 contains no `prefers-reduced-motion` handling and the component passes none.
- The `max-width` transition written on the About window never runs (see the Motion table), so maximising is abrupt for everyone. Either the class can go or the maximised state needs a width a browser can interpolate.
- The pop-up window can be moved with a pointer only.
- The new-tab notice is hidden text; only the About folders also show an external-link icon.
- Brand marks keep their brand colours, which are low against white for some (React `#61DAFB` is 1.62:1, Vitest `#00FF74` is 1.35:1); each has its name as text beside or under it. The white "KUPON" wordmark on kupon-blue (2.32:1) is part of a logo and unchanged.
- The work was checked in Chromium only. No screen reader session and no automated audit (axe, Lighthouse) was run. `eslint-plugin-jsx-a11y` now runs in lint (section 6).

### 5.2 SEO and metadata

Before, a crawler that does not run JavaScript received a spinner, both pages shared one title and one description, and there was no canonical link, sitemap, robots file or structured data. Now the content is in the HTML and each page declares its own title, description, canonical address and share tags.

| Item                              | Before                                                                                                                                         | After                                                                                                                | Why                                                                                                                     |
| --------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| HTML without JavaScript, `/`      | 28,032 bytes; 0 headings, 0 links, 0 words                                                                                                     | 226,981 bytes; 19 headings, 20 links, 1,013 words                                                                    | Decision 1: the user-agent split forced a client-side mount gate, so the server could only send the spinner (section 1) |
| HTML without JavaScript, `/about` | Not measured (same loader)                                                                                                                     | 62,656 bytes; 3 headings, 14 links, 331 words                                                                        | Same                                                                                                                    |
| Title                             | "William Suarez Lumbantobing" on every page; `app/about/page.tsx` only re-exported a Client Component, which cannot export metadata            | Default "William Suarez Lumbantobing"; template `%s \| William Suarez Lumbantobing`                                  | Each page is told apart in results and tabs                                                                             |
| Description                       | One for both pages, 168 characters ("…a technology enthusiast…")                                                                               | Home: `profile.summary`, 157 characters (Zod limits it to 50–160). About: its own, 110 characters                    | Fits a result snippet; describes the page                                                                               |
| Keywords                          | 14 terms, among them Vue, Laravel, Fullstack                                                                                                   | 9 terms from `profile.keywords`                                                                                      | Matches the current content                                                                                             |
| Author                            | `https://williamtobing.com/`                                                                                                                   | `https://www.williamtobing.com`, plus `creator`                                                                      | `src/config/site.ts` records www as the canonical host                                                                  |
| Canonical                         | None                                                                                                                                           | `/` and `/about`, each set in its own page file; none on the 404 page                                                | A page that forgets must not claim to be the home page                                                                  |
| `metadataBase`                    | Not set                                                                                                                                        | `https://www.williamtobing.com`                                                                                      | Absolute addresses in share tags                                                                                        |
| Open Graph and Twitter            | No `openGraph` or `twitter` object; only the two image files. The live site served `twitter:card` `summary_large_image` with a 120 x 120 image | Full set per page (table below)                                                                                      | A large card needs a large image                                                                                        |
| Share image                       | `app/opengraph-image.png` and `app/twitter-image.png`: the same 120 x 120 PNG (3,743 bytes)                                                    | `src/app/opengraph-image.tsx` draws a 1200 x 630 PNG at build time (48,293 bytes); `twitter-image.tsx` re-exports it | Drawn in the site's own style                                                                                           |
| Share image alt                   | "william's web logo"                                                                                                                           | "William Suarez Lumbantobing, Software Engineer"                                                                     | Says what the picture shows                                                                                             |
| Icons                             | `app/favicon.ico` (72 x 72)                                                                                                                    | The same `favicon.ico`, `src/app/icon.svg`, and `src/app/apple-icon.tsx` (180 x 180 PNG)                             | Sharp tab icon; home-screen icon on iOS                                                                                 |
| `theme-color`                     | Set in `metadata`, which Next 14 drops: no tag served                                                                                          | `export const viewport` gives `<meta name="theme-color" content="#41228e">`                                          | The supported place for it                                                                                              |
| `robots.txt`                      | No file                                                                                                                                        | `src/app/robots.ts`                                                                                                  | Points crawlers at the sitemap                                                                                          |
| `sitemap.xml`                     | No file                                                                                                                                        | `src/app/sitemap.ts`, built from `navItems`                                                                          | A new page in the navigation is listed without a second edit                                                            |
| Structured data                   | None                                                                                                                                           | JSON-LD `Person` on the home page (built in `src/app/page.tsx`, written out by `src/components/layout/json-ld.tsx`)  | Machine-readable identity                                                                                               |
| 404 page                          | Next.js default                                                                                                                                | Own page; title "Not found \| William Suarez Lumbantobing"; `<meta name="robots" content="noindex">`                 | Consistent, and kept out of the index                                                                                   |
| Debug route                       | `/ngrok-test`, a public static page that printed `NEXT_PUBLIC_NGROK_TEST_URL`                                                                  | Removed; the address answers 404                                                                                     | Not part of the site                                                                                                    |
| `x-powered-by`                    | Not disabled in `next.config.js` (the Next.js default is to send it)                                                                           | `poweredByHeader: false` in `next.config.ts`; absent from the local responses for `/`, `/about` and a 404            | No reason to advertise the framework                                                                                    |

The word counts were taken from the built files by removing the scripts and replacing every tag with a space; a browser with JavaScript off gave about 1,010 for the home page.

![Before, with JavaScript off](images/site-rewrite/before-without-javascript.jpg) ![After, with JavaScript off](images/site-rewrite/after-without-javascript.jpg)

#### Tags the two pages serve now

Read from `.next/server/app/index.html` and `about.html`.

| Tag                                     | `/`                                                                                                                                                           | `/about`                                                                                                       |
| --------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| `<title>`                               | William Suarez Lumbantobing                                                                                                                                   | About \| William Suarez Lumbantobing                                                                           |
| `description`                           | Hi! This is William's website. William is a frontend engineer in Jakarta who builds web and mobile products with React, Next.js, TypeScript and React Native. | About William Suarez Lumbantobing, a frontend engineer in Jakarta, Indonesia, and the history of this website. |
| `canonical`                             | `https://www.williamtobing.com`                                                                                                                               | `https://www.williamtobing.com/about`                                                                          |
| `og:title`, `twitter:title`             | Same as the title                                                                                                                                             | Same as the title                                                                                              |
| `og:description`, `twitter:description` | Same as the description                                                                                                                                       | Same as the description                                                                                        |
| `og:url`                                | `https://www.williamtobing.com`                                                                                                                               | `https://www.williamtobing.com/about`                                                                          |
| `og:site_name`                          | William Suarez Lumbantobing                                                                                                                                   | Same                                                                                                           |
| `og:locale`, `og:type`                  | `en_US`, `website`                                                                                                                                            | Same                                                                                                           |
| `og:image`                              | `https://www.williamtobing.com/opengraph-image`                                                                                                               | Same                                                                                                           |
| `og:image:width`, `og:image:height`     | 1200, 630                                                                                                                                                     | Same                                                                                                           |
| `og:image:alt`, `twitter:image:alt`     | William Suarez Lumbantobing, Software Engineer                                                                                                                | Same                                                                                                           |
| `twitter:card`                          | `summary_large_image`                                                                                                                                         | Same                                                                                                           |
| `twitter:image`                         | `https://www.williamtobing.com/twitter-image?06a0430b95b842cc`                                                                                                | Same                                                                                                           |
| `twitter:image:type`, width, height     | `image/png`, 1200, 630                                                                                                                                        | Same                                                                                                           |

Both pages also serve `author` (a `<meta>` and a `<link rel="author">`), `creator`, `keywords`, `theme-color`, and three icon links (`/favicon.ico`, `/icon.svg`, `/apple-icon`). On the dev server `twitter:image` starts with `http://localhost:3210`; the production build writes the real host.

![Old share image](images/site-rewrite/before-share-image.png) ![New share image](images/site-rewrite/after-share-image.png)

#### `robots.txt`, `sitemap.xml` and the structured data

```
User-Agent: *
Allow: /

Sitemap: https://www.williamtobing.com/sitemap.xml
```

The sitemap lists `https://www.williamtobing.com` (priority 1) and `https://www.williamtobing.com/about` (priority 0.7), both with `changefreq` monthly and no `lastmod`.

The JSON-LD object is a schema.org `Person` with `name`, `url`, `jobTitle` ("Frontend Engineer"), `description`, `address` (Jakarta, ID), `sameAs` (LinkedIn and GitHub), `knowsAbout` (the ten tech stack names) and `worksFor` (the organisation of the timeline entry that has no end date). `<` is escaped so a value cannot close the script tag.

#### Still the owner's decision

- The share image text and its alt text come from `profile.headline` ("Software Engineer"), while `jobTitle` in the structured data says "Frontend Engineer". Changing the hero line changes the image and its alt with it.
- The product names AMODA for Builders and Nomadden appear on the brand tiles (as visible wordmarks and as the hidden tile names) and in the project headings, and `worksFor` names the current employer. If the names may not be used, these follow the content files.
- The About page has no structured data of its own, and the `keywords` tag is still served.

### 5.3 Performance

Before, both pages were rendered on every request and built entirely in the browser. Now every route is a static file made at build time, the heavy 3D runtime loads only where the phone is shown, and no image comes from another host.

#### Rendering and cache headers

| Item             | Before                                                                                                      | After                                                                                                                                                                                    |
| ---------------- | ----------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/` and `/about` | Dynamic (`ƒ`) in the Next 14.2.4 build output                                                               | Static (`○`); `initialRevalidateSeconds: false` in `.next/prerender-manifest.json`                                                                                                       |
| Other routes     | `/ngrok-test` static                                                                                        | `/_not-found`, `/apple-icon`, `/icon.svg`, `/opengraph-image`, `/robots.txt`, `/sitemap.xml`, `/twitter-image`, all static (the manifest also lists `/favicon.ico` and `/_global-error`) |
| Response headers | Live site: `cache-control: private, no-cache, no-store, max-age=0, must-revalidate`, `x-vercel-cache: MISS` | Local production server: `x-nextjs-prerender: 1`, `x-nextjs-cache: HIT`, `Cache-Control: s-maxage=31536000`                                                                              |

The dev server at `localhost:3210` always answers pages with `Cache-Control: no-store`; that is development mode. The headers Vercel will send for the new build have not been observed, because the branch is not deployed.

#### HTML

The RSC payload is a serialised copy of the server-rendered component tree, placed in inline `<script>` tags, which React reads to attach its event handlers without asking the server again.

| File in `.next/server/app` | Raw     | Gzip   | Brotli | Markup (everything except the payload scripts) | RSC payload scripts |
| -------------------------- | ------- | ------ | ------ | ---------------------------------------------- | ------------------- |
| `index.html`               | 226,981 | 48,322 | 26,369 | 120,723 (53.2%)                                | 106,258 (46.8%)     |
| `about.html`               | 62,656  | 8,447  | 6,778  | 25,066 (40.0%)                                 | 37,590 (60.0%)      |

Gzip and Brotli are Node's `zlib` at its default settings. The home document is about eight times the old 28,032 bytes because it now holds the content, once as markup and once as payload. Its markup carries 90 `<path>` elements with 41,183 bytes of path data (icons, brand marks, illustrations). Both pages link one stylesheet of 34,658 bytes (7,189 gzip).

Decision 7 belongs here: the five company logos (six files, 46,080 bytes together) are static SVG files, because the marquee shows every tile twice and the payload repeats the markup. That took the home HTML from 374 kB to about 232 kB when it was made; the current build measures 226,981 bytes.

#### JavaScript

The figures below are the sum of the script files each built HTML file references, without the `nomodule` polyfill (112,594 raw, 39,627 gzip), which current browsers skip.

| Page     | Files | Raw     | Gzip    |
| -------- | ----- | ------- | ------- |
| `/`      | 8     | 532,259 | 164,127 |
| `/about` | 7     | 476,570 | 143,266 |
| 404      | 7     | 466,345 | 139,018 |

Six files (135,714 gzip) are shared by every page: React, React DOM, the Next.js client runtime and router, and the Turbopack runtime. The home page adds 28,413 gzip in two files, About adds 7,552, the 404 page 3,304. The old build output reported "First Load JS" of 179 kB for `/` and 154 kB for `/about` (87.4 kB shared); Next 14 computed that column differently, so the two sets are not comparable number for number.

| Code                                                                            | In the scripts a page loads first?                                                | How it was checked                                                                                                                                                                                                                                                                             |
| ------------------------------------------------------------------------------- | --------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Zod                                                                             | No, and in no chunk at all                                                        | `ZodError` occurs in no file under `.next/static/chunks`                                                                                                                                                                                                                                       |
| `cn` merge tables                                                               | No, and in no chunk at all                                                        | The table string of `cn/dist/tables.js` occurs in no chunk                                                                                                                                                                                                                                     |
| `class-variance-authority` (`cx`, `cva`)                                        | Yes                                                                               | `defaultVariants` in the home and About chunks                                                                                                                                                                                                                                                 |
| Simple Icons data                                                               | No, and in no chunk at all                                                        | None of the 16 Simple Icons path strings (ten technologies, six tools) occurs in any chunk; "simpleicons" occurs in no chunk. Of the 30 distinct non-Remix path strings in the home markup, one is in a home chunk: the scribble under the current drawer link, which a Client Component draws |
| Remix icon paths                                                                | 10 of the 23 in `src/components/icons/paths.ts`: those a Client Component imports | The other 13 path strings occur only in the HTML                                                                                                                                                                                                                                               |
| `embla-carousel-react`                                                          | Yes, home page only                                                               | `containScroll` in the home chunk                                                                                                                                                                                                                                                              |
| `next/image` client component                                                   | Yes, home page only                                                               | It renders the brand logos                                                                                                                                                                                                                                                                     |
| Spline runtime                                                                  | No                                                                                | `WebGLRenderer` occurs only in chunks that no page's HTML references                                                                                                                                                                                                                           |
| `dayjs`, `react-device-detect`, `react-ticker`, `react-page-visibility`, Splide | Removed from `package.json` (decision 8)                                          | `dayjs` and `isMobile` occur in no chunk                                                                                                                                                                                                                                                       |

Decision 6 is the reason for the first two rows: `cn` is used in Server Components only, Client Components join classes with `cx`, which keeps the merge tables (about 25 kB gzip) out of the browser; content validated with Zod reaches Client Components as props, which keeps Zod out.

#### The 3D runtime

| Item          | Before                                                                                                                          | After                                                                                                                                                                                                                                                                                   |
| ------------- | ------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| How it loads  | `React.lazy(() => import('@splinetool/react-spline'))` in `modules/home/browser/Home.browser.tsx`                               | `next/dynamic` with `ssr: false` in `src/app/_components/spline-scene.tsx`                                                                                                                                                                                                              |
| When it loads | On every visit with a desktop user agent: the component was always rendered and only hidden with `hidden lg:block` below 1024px | Only when `(min-width: 64rem) and (prefers-reduced-motion: no-preference)` matches; otherwise the component returns `null` and nothing is requested                                                                                                                                     |
| Failure       | Not handled                                                                                                                     | `catchError` from `next/error` shows the site's mark, because the Spline component rethrows a failed download during render and would otherwise replace the page with the error screen (decision 8). Checked in Chromium with the scene address blocked: the page and its headings stay |
| Console       | 117 `console.error` calls                                                                                                       | 0 reach the console (`src/lib/unsupported-layer-reports.ts`; section 7)                                                                                                                                                                                                                 |

The dynamic import names nine chunk files: 1,033,627 bytes raw, 294,609 gzip. The runtime can fetch more by itself: 69 script files (4,267,938 bytes raw) under `.next/static/chunks` are referenced by no page's HTML, and four `.wasm` files (5,273,998 bytes) sit in `.next/static/media`. How many of those this scene downloads was not measured.

#### Images

| Item          | Before                                                                                                                                                                                                                                                                                                                                           | After                                                                                                                                            |
| ------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| Tech logos    | Seven raster files (five `.webp`, two `.png`) kept on `res.cloudinary.com`, through `next/image` at 100 x 100 with `priority` on each; the mobile tree rendered the carousel twice, so 14 priority images. No custom loader was set, so the browser asked the site's own `/_next/image` address and the server fetched each file from Cloudinary | Inline SVG paths in the HTML: no request                                                                                                         |
| Tool marks    | Inline SVG                                                                                                                                                                                                                                                                                                                                       | Inline SVG paths                                                                                                                                 |
| Company logos | Inline SVG components, repeated by the ticker                                                                                                                                                                                                                                                                                                    | Six static SVG files under `/_next/static/media`, as `<img loading="lazy">` with `width` and `height`; 12 `<img>` tags (two copies of the strip) |
| Remote images | Yes                                                                                                                                                                                                                                                                                                                                              | None, so `images.domains: ['res.cloudinary.com']` is gone and `next.config.ts` has no `images` key                                               |

#### Fonts

| Item        | Before                                                                                        | After                                                                                                                                                       |
| ----------- | --------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Declaration | `Plus_Jakarta_Sans` with `weight: ['200','300','400','500','600','700','800']` and two styles | The same family and styles with no `weight`: the variable font                                                                                              |
| Served CSS  | Not measured                                                                                  | Eight `@font-face` rules (four character ranges, normal and italic), each `font-weight: 200 800`, `font-display: swap`, plus a size-adjusted Arial fallback |
| Files       | Not measured                                                                                  | Eight `.woff2` files, 122,408 bytes; `/` and `/about` preload two (27,272 and 29,524 bytes, the Latin range in both styles)                                 |

Both versions use `next/font/google`, which serves the files from the site's own origin.

#### Third-party requests in a page view

| Request                              | Before                                                                                                                                                                                                      | After                                    |
| ------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------- |
| Scene file from `prod.spline.design` | Every visit with a desktop user agent                                                                                                                                                                       | Only from `lg` up without reduced motion |
| Cloudinary                           | Not from the browser: the seven logos came through the site's own `/_next/image`, and the server fetched them from `res.cloudinary.com` (the default `next/image` loader; not re-observed on the live site) | None                                     |
| Fonts, CSS, scripts, icons, logos    | Own origin                                                                                                                                                                                                  | Own origin                               |
| Analytics or tag scripts             | None in the code                                                                                                                                                                                            | None in the code                         |

With the phone hidden, the code makes no request to another host (observed in Chromium against the dev server at 390px, and at 1280px with reduced motion; at 1280px without it the only outside address requested was the scene file, which the test blocked). The only outside host named in the scripts a page loads first is `prod.spline.design`. The Spline runtime's own chunks mention further hosts (`cdn.spline.design`, `unpkg.com`, `www.gstatic.com`, `fonts.gstatic.com` and others); which of them this scene contacts was not measured.

#### What was measured, and what was not

Every "after" number in 5.3 was taken from the local production build in `apps/next-adaptive/.next`, by reading files; the "before" numbers come from the Next 14.2.4 build output and from the live site. The behaviour marked "in Chromium" was observed in headless Chromium against the dev server, with requests to other hosts blocked. No real-device, network-throttled or field measurement was made, no Lighthouse or Core Web Vitals run exists for either version, and the new build has not been served by Vercel.

## 6. Code standard and tests

The rewrite gave the code a written standard, a linter that enforces most of it with no warnings allowed, and its first tests: 76 tests in 13 files. On `main` the lint configuration was six rule settings, three of them warnings, and there were no tests, no type-check script and no CI workflow.

Paths that start with `src/` in this section are relative to `apps/next-adaptive/`. Old paths are relative to `apps/next-adaptive/` on `main`.

### 6.1 Where the standard lives and what enforces it

The standard is written down in `README.md` (section "Code style") and in `AGENTS.md` (section "Rules that are easy to break"). The README list has seven points: rules 1 to 6 and 8 below, plus the commit convention. `AGENTS.md` repeats rules 6 and 8. Rules 7, 9, 10, 11 and 12 are not in either list: rule 7 exists only as a lint rule, the README mentions tests next to the code only in its "Layout" section (for `src/lib`), and rules 9, 10 and 12 are practice that can be read from the code.

Five mechanisms enforce parts of the standard. Whatever they do not cover is convention only, and is marked as such below.

| Mechanism           | Files                                                                                                | What it covers                                                                      |
| ------------------- | ---------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| TypeScript compiler | `tooling/typescript/base.json`, extended by `apps/next-adaptive/tsconfig.json`                       | `strict`, `noUncheckedIndexedAccess`, `checkJs`                                     |
| ESLint              | `tooling/eslint/base.ts`, `react.ts`, `nextjs.ts`, combined in `apps/next-adaptive/eslint.config.ts` | Function style, type strictness, import style, React, hooks, accessibility, Next.js |
| Prettier            | `tooling/prettier/index.js`                                                                          | Single quotes, width 100, LF, import order, Tailwind class order                    |
| Zod schemas         | `src/content/*.ts`, `src/lib/date.ts`, `src/lib/test-id.ts`                                          | Shape of the content, checked when a module is imported                             |
| Tests               | `src/app/test-ids.test.tsx`, `src/content/content.test.ts`                                           | The `data-testid` convention; rules that span several content items                 |

#### Lint configuration, before and after

| Item                             | Before (`main`)                                                                                           | After                                                                                                                                                                                                                                               |
| -------------------------------- | --------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Config file                      | `.eslintrc.js` (legacy format)                                                                            | `eslint.config.ts` (flat config), built from `tooling/eslint/*`                                                                                                                                                                                     |
| Presets                          | `next`, `next/core-web-vitals`, `eslint:recommended`, `plugin:@typescript-eslint/recommended`, `prettier` | ESLint recommended; typescript-eslint `recommended`, `recommendedTypeChecked`, `stylisticTypeChecked`; React `recommended` and `jsx-runtime`, React Hooks `recommended-latest`, `jsx-a11y` recommended; Next.js `recommended` and `core-web-vitals` |
| Type-aware rules                 | None                                                                                                      | Yes (`parserOptions.projectService: true`)                                                                                                                                                                                                          |
| Rules set by the project         | 6: 2 errors, 3 warnings, 1 off                                                                            | 19 in `base.ts` and `react.ts`: 17 errors, 2 off; plus one override in the app's `eslint.config.ts` (rule 7)                                                                                                                                        |
| Warnings                         | Did not fail the run                                                                                      | Fail the run                                                                                                                                                                                                                                        |
| Lint script                      | `eslint "**/*.{js,jsx,ts,tsx}"`                                                                           | `eslint --max-warnings 0`                                                                                                                                                                                                                           |
| Unused `eslint-disable` comments | Not reported                                                                                              | Reported as a warning, which fails the run (`reportUnusedDisableDirectives: true`)                                                                                                                                                                  |

A type-aware rule is one that asks the TypeScript type checker a question, for example whether a condition can ever be false (`@typescript-eslint/no-unnecessary-condition`). The six settings on `main` were `arrow-body-style` and `react/no-unknown-property` as errors, `@typescript-eslint/no-unused-vars`, `no-console` and `no-alert` as warnings, and `no-unused-vars` off.

The effective configuration for a component file (printed with `eslint --print-config src/components/ui/window-card.tsx`) has 209 active rules: 193 errors and 16 warnings. Because of `--max-warnings 0` the 16 also fail the run. Run in `apps/next-adaptive` on 2 December 2026, the linter checked 66 files and reported no errors and no warnings.

ESLint covers everything in the app except `.next/**`, files that git ignores, and `**/*.config.*`. Tests, `scripts/generate-icons.ts` and `vitest.setup.ts` are linted. The `tooling/*` packages are not linted (they are the configuration); they are formatted, and `tooling/eslint` is type-checked. No tracked file contains an `eslint-disable`, `@ts-ignore`, `@ts-expect-error`, `@ts-nocheck` or `prettier-ignore` comment.

### 6.2 The rules, one by one

Each rule below states how it is enforced, shows one example from the new code, and says what `main` did.

| #   | Rule                                       | Enforced by                                         | On `main`                                                         |
| --- | ------------------------------------------ | --------------------------------------------------- | ----------------------------------------------------------------- |
| 1   | Arrow-function components, no classes      | ESLint                                              | `React.FC`, three function declarations                           |
| 2   | Strict TypeScript, no `any`, no `!`        | Compiler and ESLint                                 | `strict` only, no type-aware lint                                 |
| 3   | Types derived from Zod schemas             | Convention; data validated at import                | No schemas                                                        |
| 4   | Inline type imports                        | ESLint (Prettier's import order is set up to agree) | Three styles mixed                                                |
| 5   | Named exports                              | Convention                                          | 48 files with `export default`, and two more that re-exported one |
| 6   | Server Components by default               | Convention; checked in the build output             | Both pages were Client Components                                 |
| 7   | No `console`                               | ESLint                                              | Warning only                                                      |
| 8   | `data-testid` on every interactive element | A test and a Zod schema                             | No test ids                                                       |
| 9   | kebab-case file names                      | Convention                                          | PascalCase, ten files with a dotted suffix                        |
| 10  | `~/` import alias                          | `tsconfig.json` and Vitest alias; use is convention | `@/` pointing at the app root                                     |
| 11  | Tests next to the code                     | Vitest `include` pattern; placement is convention   | No tests                                                          |
| 12  | Comments give the reason                   | Convention                                          | Section labels and TODOs                                          |

#### Rule 1: arrow-function components and no classes

Enforced by ESLint. `tooling/eslint/react.ts` sets `react/function-component-definition` to `arrow-function` for named and unnamed components. `tooling/eslint/base.ts` sets `func-style: ['error', 'expression']`, `prefer-arrow-callback`, `arrow-body-style`, and `no-restricted-syntax` on `ClassDeclaration, ClassExpression` with the message "Use functions and plain objects instead of classes."

Example, `src/components/ui/external-link.tsx`:

```tsx
export const ExternalLink = ({ children, ...props }: ExternalLinkProps) => (
  <a target="_blank" rel="noreferrer" {...props}>
    {children}
    <span className="sr-only"> (opens in a new tab)</span>
  </a>
);
```

The code contains three `function` expressions, all in tests, where an arrow function cannot do the job: `ObserverStub` in `src/app/test-ids.test.tsx` (the code under test constructs it with `new`) and the stand-ins for `showModal` and `close` in `src/components/ui/window-card.test.tsx` (they need `this`). `func-style` bans function declarations, not function expressions, so these pass without a disable comment.

Before: components were typed as `React.FC` (46 annotations in 44 files). There were three function declarations: `RootLayout` in `app/layout.tsx`, `cn` in `utils/index.ts` and `useToggle` in `hooks/useToggle.tsx`. `main` had no classes either; the difference is that nothing would have stopped one.

#### Rule 2: strict TypeScript, no `any`, no non-null assertions

A non-null assertion is the `!` after an expression that tells the compiler "this is not `null` or `undefined`" without checking.

Enforced twice. The compiler options in `tooling/typescript/base.json` are `strict`, `noUncheckedIndexedAccess` (an array element or index lookup has type `T | undefined`) and `checkJs`. ESLint adds `@typescript-eslint/no-explicit-any`, `@typescript-eslint/no-non-null-assertion` and `@typescript-eslint/no-unnecessary-condition` as errors in `tooling/eslint/base.ts`, on top of the type-checked presets (which bring, among others, `no-unsafe-assignment`, `no-unsafe-member-access`, `no-floating-promises` and `ban-ts-comment` as errors).

Example, `src/lib/date.ts`. With `noUncheckedIndexedAccess`, `year` and `month` are `number | undefined`, and the code supplies defaults instead of writing `year!`:

```ts
const [year, month] = yearMonthSchema.parse(value).split('-').map(Number);
return monthFormatter.format(new Date(Date.UTC(year ?? 0, (month ?? 1) - 1, 1)));
```

Type assertions with `as` are not banned. The code has seven: six `as StaticImageData` in `src/assets/brands/index.ts` (Next.js types every `*.svg` import as `any`, so the type is given once, there) and one `as CSSProperties` in `src/app/_components/tech-stack.tsx` (to set the CSS custom property `--brand`). `as const` is used three times.

Before: `tsconfig.json` had `"strict": true` but not `noUncheckedIndexedAccess`; the linter used `plugin:@typescript-eslint/recommended` without type information; there was no `typecheck` script. The old code had no `any` and no `!` either, and three `event.target as Node` casts.

#### Rule 3: types derived from Zod schemas

Zod is a schema library: the shape of a piece of data is declared once, data is validated against it at run time, and the TypeScript type is derived from the same declaration.

Convention only; no lint rule requires it. What is enforced is the data itself: every content module calls `.parse()` when it is imported, so a wrong value throws during `pnpm test` and during `next build`, which imports the modules to prerender the pages.

Example, `src/content/experience.ts` (doc comments left out):

```ts
export const experienceSchema = z
  .object({
    id: testIdNameSchema,
    title: z.string().min(1),
    organization: z.string().min(1).nullable(),
    start: yearMonthSchema,
    end: yearMonthSchema.nullable(),
  })
  .refine((item) => item.end === null || item.end >= item.start, {
    message: 'An experience cannot end before it starts',
  });
export type Experience = z.infer<typeof experienceSchema>;
```

Ten types are derived this way, in nine files: `Brand`, `Experience`, `NavItem`, `ProfileLink`, `Profile`, `Project`, `SiteVersion`, `Tech`, `Tool` (all in `src/content/`) and `YearMonth` (`src/lib/date.ts`). Component props are ordinary `type` aliases, for example `type TimelineProps = { items: Experience[] }`, because nothing validates props at run time.

Before: the data was array literals inside the page components, with types inferred from the literals and no validation. Section 4 covers the content itself.

#### Rule 4: inline type imports

Enforced by ESLint in `tooling/eslint/base.ts`: `@typescript-eslint/consistent-type-imports` with `prefer: 'type-imports'` and `fixStyle: 'inline-type-imports'`, and `import/consistent-type-specifier-style` set to `prefer-inline`. The Prettier import sorter in `tooling/prettier/index.js` is configured without a separate group for types, so the two tools agree.

Example, `src/components/ui/window-card.tsx`:

```ts
import { useEffect, useRef, useState, type PointerEvent, type ReactNode } from 'react';
```

Before: three styles side by side. `app/layout.tsx` used `import type { Metadata } from 'next'`; `components/molecules/NeuBox.molecule.tsx` imported a type as a value (`import React, { ReactNode } from 'react'`); `utils/index.ts` used the inline form (`import { type ClassValue, clsx } from 'clsx'`).

#### Rule 5: named exports, default exports only where a tool requires them

Convention only. `import/no-default-export` is not configured, so nothing fails if a component is exported as default.

Example: `export const Hero = () => (...)` in `src/app/_components/hero.tsx`, imported as `import { Hero } from './_components/hero';`.

Nine files under `src/` have a default export, all of them Next.js file conventions:

| File                                                    | Why Next.js needs a default export              |
| ------------------------------------------------------- | ----------------------------------------------- |
| `src/app/layout.tsx`                                    | Root layout                                     |
| `src/app/page.tsx`, `src/app/about/page.tsx`            | Pages                                           |
| `src/app/not-found.tsx`                                 | 404 page                                        |
| `src/app/opengraph-image.tsx`, `src/app/apple-icon.tsx` | Generated images                                |
| `src/app/twitter-image.tsx`                             | Re-exports the default of `opengraph-image.tsx` |
| `src/app/robots.ts`, `src/app/sitemap.ts`               | Metadata routes                                 |

Configuration files also export a default because their tools load it: `apps/next-adaptive/eslint.config.ts`, `next.config.ts`, `vitest.config.ts` and `postcss.config.js`; `commitlint.config.mjs` and `lint-staged.config.mjs` at the root; `tooling/prettier/index.js` and `tooling/tailwind/postcss-config.js`.

Before: 48 files in the app contained `export default`: every icon, logo, illustration, molecule and organism, the two page wrappers, three of the files that collected them (see "barrels" in 6.3), `app/layout.tsx`, the debug route `app/ngrok-test/page.tsx` and `tailwind.config.ts`. Two more, `app/page.tsx` and `app/about/page.tsx`, re-exported a default (`export { default } from '@/modules/home/Home.page';`).

#### Rule 6: Server Components by default

A Server Component is rendered on the server (for this site, once, at build time) and sends no JavaScript of its own to the browser. A file that starts with `'use client'` is a Client Component: its code also runs in the browser.

Enforced by the Next.js default plus convention. Two import rules follow from it and are also convention only: a Client Component must not import `cn` from `~/lib/utils`, and must not import a value from `~/content/*`. The reason is decision 6 in the list of decisions: `cn` carries about 25 kB (gzip) of class-merge tables, and a content module pulls Zod into the browser bundle. Client Components join classes with `cx` from `class-variance-authority` and receive content as props.

Five of the 32 non-test `.tsx` files under `src` are Client Components: `src/app/_components/spline-scene.tsx`, `src/components/layout/site-menu.tsx`, `src/components/ui/carousel.tsx`, `src/components/ui/page-window.tsx` and `src/components/ui/window-card.tsx`. Seven files without a directive are imported by them and therefore also reach the browser; none of them imports `cn` or a content module. Three need a class helper and use `cx` or `cva`: `src/components/icons/icon.tsx`, `src/components/ui/window-controls.tsx` and `src/components/ui/neu-box-variants.ts`. The other four use none: `src/components/ui/external-link.tsx`, `src/components/icons/paths.ts`, `src/components/illustrations/scribble-underline.tsx` and `src/lib/unsupported-layer-reports.ts`.

Example: `src/app/_components/hero.tsx` (server) reads the content and hands it to the menu (client) as props, and `src/components/layout/site-menu.tsx` imports only the type:

```ts
import { type NavItem } from '~/content/navigation';
```

The result was checked in the production build: none of the 80 JavaScript files in `.next/static/chunks` contains Zod or the class-merge tables, and both are present in `.next/server/chunks`.

Before: `modules/home/Home.page.tsx` and `modules/about/About.page.tsx`, the entry of each route, started with `'use client'`, so every component of both pages was client code. Section 1 covers the consequences.

#### Rule 7: no `console`

Enforced by ESLint: `no-console` and `no-alert` are errors in `tooling/eslint/base.ts`.

There is one file-scoped exception, a single override block in `apps/next-adaptive/eslint.config.ts` that turns `no-console` off for `src/lib/unsupported-layer-reports.ts` and its test, `src/lib/unsupported-layer-reports.test.ts`. That module's job is to wrap `console.error` so that the 3D runtime's 117 reports about layers it cannot draw do not reach the console. These two are the only source files in which `console.` is used.

Example of working within the rule: `scripts/generate-icons.ts` reports its result with `process.stdout.write(...)`. Tests that need to silence React's own error log use `vi.spyOn(console, 'error')`, which the rule does not flag (`src/app/_components/spline-scene.test.tsx`).

Before: both rules were warnings and warnings did not fail the lint run. The old code contained no `console` call.

Still open: the exception should be deleted together with the filter once the 3D scene is exported again without its "Drawing" layers.

#### Rule 8: `data-testid` on every interactive element

Every link, button and input carries `data-testid="<prefix><Name>_<Page>"`. The prefix says what kind of element it is, `<Name>` is a PascalCase name, and `<Page>` is the page or shared region it sits on.

| Prefix | Element                   | Count on the home page | Examples                                                                                                                                                   |
| ------ | ------------------------- | ---------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `btn`  | `<button>`                | 44                     | `btnMenu_Home`, `btnMenuClose_Home`, `btnPrevTechStack_Home`, `btnMinimizeInternalTools_Home`, `btnMaximizeBuildersWeb_Home`, `btnCloseTimelineAmoda_Home` |
| `lnk`  | `<a>`                     | 20                     | `lnkAbout_Home`, `lnkAboutMenu_Home`, `lnkLinkedIn_Home`, `lnkNext_Home`, `lnkSource_Footer`                                                               |
| `chk`  | `<input type="checkbox">` | 1                      | `chkPauseBrands_Home`                                                                                                                                      |
| `dlg`  | `<dialog>`                | 13                     | `dlgNomadden_Home`, `dlgTimelineCollege_Home`                                                                                                              |

The `<Page>` parts in use are `Home`, `About`, `NotFound` and `Footer` (the footer is shared, so `lnkLinkedIn_Footer`, `lnkGitHub_Footer` and `lnkSource_Footer` are the same on the home page and the About page), plus `Test` inside component tests. Other real ids: `btnMinimize_About`, `btnMaximize_About`, `lnkClose_About`, `lnkBack_About`, `lnkV41_About`, `lnkClose_NotFound`, `lnkHome_NotFound`. Four kinds of id exist only after an interaction: `btnReopen<Name>_<Page>` (a closed card), and `btnRestore…`, `btnPopUpClose…` and `btnPopUpBackdrop…` (an open pop-up).

In the built HTML the home page has 78 ids (65 controls and 13 dialogs), the About page 16 (14 `lnk`, 2 `btn`) and the 404 page 2. Every `<a>`, `<button>` and `<input>` has one, every prefix matches its element, and no id repeats within a page.

Two things enforce the convention.

`src/app/test-ids.test.tsx` renders the home page, the About page and the 404 page (one test each), collects every element matching `a, button, input`, and asserts three things: there is at least one, every `data-testid` matches the pattern below, and no id occurs twice on the page. A control without an id fails the pattern check.

```ts
const TEST_ID_PATTERN = /^(btn|lnk|chk)[A-Z][A-Za-z0-9]*_[A-Z][A-Za-z0-9]*$/;
```

`src/lib/test-id.ts` exports `testIdNameSchema`, a Zod string that must match `/^[A-Z][A-Za-z0-9]*$/`. Five content schemas use it for their `id` field (`experience.ts`, `navigation.ts`, `projects.ts`, `site-history.ts`, `tech-stack.ts`), so the name part of an id never depends on display text and a value such as `'tech stack'` fails when the module is imported. Components build the id from it, for example ``data-testid={`lnk${tech.id}_Home`}`` in `src/app/_components/tech-stack.tsx`.

Limits of the test, as it stands: it sees the first render only, so the four kinds of id that appear after an interaction are not checked by it (they are used in `src/components/ui/window-card.test.tsx`); `<dialog>` is outside its selector and `dlg` outside its pattern; it does not check that the prefix matches the element type; and a new page is covered only when it is added to the list in the test.

Before: no element on `main` had a `data-testid`.

#### Rule 9: kebab-case file names

Convention only; there is no file-name lint rule. It holds today: no tracked file under `apps/` or `tooling/` has an upper-case letter in its name (among the files tracked today the only ones repository-wide are `README.md`, `AGENTS.md` and `docs/HANDOFF.md`). The exported names stay PascalCase: `window-card.tsx` exports `WindowCard`.

Before: 47 source files had PascalCase or camelCase names, ten of them with a dotted suffix for their role (`.molecule`, `.organism`, `.page`, `.browser`, `.mobile`).

| Before                                                                                                       | After                                                                 |
| ------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------- |
| `modules/home/browser/Home.browser.tsx`, `modules/home/mobile/Home.mobile.tsx`, `modules/home/Home.page.tsx` | `src/app/page.tsx` and `src/app/_components/*.tsx`                    |
| `components/molecules/NeuBox.molecule.tsx`                                                                   | `src/components/ui/neu-box-variants.ts`                               |
| `components/organisms/Footer.organism.tsx`                                                                   | `src/components/layout/site-footer.tsx`                               |
| `components/organisms/Sidebar.organism.tsx`                                                                  | `src/components/layout/site-menu.tsx`                                 |
| `components/atoms/Icon/IcoArrowLeft.tsx` (and 22 more)                                                       | `src/components/icons/icon.tsx`, `src/components/icons/paths.ts`      |
| `components/atoms/Illustration/Vector197.tsx`, `Vector218.tsx`                                               | `src/components/illustrations/scribble.tsx`, `scribble-underline.tsx` |
| `hooks/useToggle.tsx`                                                                                        | Removed; the menu keeps its state with `useState`                     |

The folders named after atomic design (`atoms`, `molecules`, `organisms`) became folders named after what they hold (`ui`, `icons`, `illustrations`, `layout`).

#### Rule 10: the `~/` alias

The alias is declared in `apps/next-adaptive/tsconfig.json` (`"~/*": ["./src/*"]`) and again in `vitest.config.ts` (`resolve.alias`), and the Prettier import order places `~/` imports after third-party and `@repo/*` imports and before relative ones. Using it is convention; no lint rule bans a deep relative path.

The pattern in the code: `~/` for anything outside the current folder, `./` for a sibling file or a route's own `_components`, and no `../` import anywhere in `src`. There are 115 imports `from '~/…'` in 36 files under `src`.

Example: `import { WindowCard } from '~/components/ui/window-card';` in `src/app/_components/timeline.tsx`.

Before: `"@/*": ["./*"]`, pointing at the app root because there was no `src/` folder; 63 imports in 42 files. 36 of them imported `@/theme.config` (every icon and several components took the palette from it), 18 went through barrels (such as `import { Icon } from '@/components/atoms'`), 6 imported `@/utils` and 3 named a file directly.

#### Rule 11: tests next to the code

`vitest.config.ts` collects only `src/**/*.test.{ts,tsx}`; placing a test beside its subject is convention. Examples: `src/lib/date.ts` and `src/lib/date.test.ts`; `src/components/ui/window-card.tsx` and `src/components/ui/window-card.test.tsx`. Two tests cover more than one module and sit at the level they cover: `src/app/test-ids.test.tsx` (three pages) and `src/content/content.test.ts` (seven of the eight content modules; `profile.ts` is not among them).

Before: no test file, no test runner, no `test` script.

#### Rule 12: comments give the reason

Convention only. A comment says why the code is the way it is, not what the next line does. Examples:

- `src/app/_components/brand-strip.tsx`: `// Not bunker: the tile would swallow its own border and shadow`
- `src/components/ui/carousel.tsx`: `` `aria-disabled` instead of `disabled`: a button that reaches the end keeps keyboard focus ``
- `src/app/_components/tech-stack.tsx`: ``// Only the two colours animate: `transition-colors` would also fade the focus ring in``
- `vitest.setup.ts`: `` // Testing Library only unmounts by itself when the test runner exposes a global `afterEach` ``

Props carry a short doc comment where the name is not enough, for example `/** Newest first */` on `items` in `src/app/_components/timeline.tsx`.

Before: comments were section labels (`{/* Roles */}`, `{/* Tech Stacks */}`, and `/* SELECTION */` in `app/globals.css`) and four TODO notes, two of them `// TODO: add global wrapper to handle user agent`. The new code has no TODO or FIXME comment.

### 6.3 Other habits of `main` that are gone

These are not rules of the standard, but patterns the old code repeated and the new code does not.

| Habit                              | On `main`                                                                                                                     | Now                                                                                                                                  |
| ---------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| Colours passed as props            | `theme.config.ts` exported a `palette` object of 27 hex colours; 13 call sites passed one, such as `palette={palette.chalky}` | Colours are Tailwind theme variables in `src/app/styles.css` (14 colours); icons use `fill="currentColor"` and take a `text-*` class |
| Custom props leaking into the DOM  | 25 SVG components (23 icons, `Vector197`, `Vector218`) declared `palette?: string` and spread all props onto `<svg>`          | `Icon` takes `path` and `title` out before spreading                                                                                 |
| `cn(...)` around one static string | 66 calls, such as `bgColor: cn('bg-pureWhite')` and `className={cn('relative')}`                                              | None; constants are plain strings, variants use `cva`                                                                                |
| Logic keyed on a class string      | `item.progress === 'w-[100%]' ? 'Finished' : 'In progress...'`                                                                | `const isCurrent = item.end === null;`                                                                                               |
| Barrels                            | 7 `index.ts` files re-exporting a folder                                                                                      | None                                                                                                                                 |
| Array index as React key           | `key={i}` 12 times                                                                                                            | Keys taken from the data (an id, a name or the text itself); one index key remains                                                   |

Colours as props. Because the old components spread every prop, `palette` (and, on icons, `variant`) reached the element: going by the code, the footer icon came out as `<svg … variant="fill" palette="#E8D487">`. Neither is an SVG attribute. `react/no-unknown-property` was already an error on `main`, but that rule only sees attributes written out in JSX, not what a spread carries. In the new build the home page has 73 `<svg>` elements and none has a `palette` or `variant` attribute. Five colours are still written as plain hex values outside the stylesheet: `themeColor` and `backgroundColor` in `src/config/site.ts`, and `bunker`, `portage` and `chalky` in the `colors` object of `src/app/opengraph-image.tsx` (which takes its other two from `siteConfig`), because CSS variables do not reach the browser's theme colour or a generated image. A comment in `site.ts` asks to keep its two equal to the stylesheet by hand; nothing checks any of the five. Besides these, `src/app/icon.svg` carries the brand purple as its fill, and the colours of the technology and tool marks come from the Simple Icons package.

`cn` around one string. `cn` merges several class lists and resolves conflicts between them. Called with one constant string it returns that string after doing the merge work. Every `cn` call now has at least two arguments. Most join two sources of classes, for example `cn(neuBoxVariants({ size: 'sm' }), 'flex md:rounded-md md:border-[3.5px] md:shadow-neu-6')` in `src/app/_components/roles.tsx`; two calls in `src/components/ui/marquee.tsx` pass several constant strings to split a long class list over lines.

Class strings as data. In `modules/home/browser/Home.browser.tsx` (lines 504 and 509) whether a job had ended was decided by comparing a Tailwind width class. The data now says it directly (`end: null` for the current position), `timelineSchema` requires exactly one such entry and requires it to be first, and `src/app/_components/timeline.tsx` derives the label and the bar width from it.

Barrels. A barrel is an `index.ts` that re-exports the modules of its folder. `main` had seven (`components/atoms/index.ts`, `components/atoms/Icon/index.ts`, `components/atoms/Illustration/index.ts`, `components/atoms/Logo/index.ts`, `components/molecules/index.ts`, `components/organisms/index.ts`, `hooks/index.ts`), and three of them built one object holding every component, used as `Icon.IcoGithub`, `Logo.XLAxiata` and `Illustration.Folder`. (`utils/index.ts` was an eighth `index.ts`, but it defined `cn` and `DateFormat` itself.) Every import now names the file that defines the thing. One `index.ts` remains, `src/assets/brands/index.ts`; it is not a re-export but the one place where the six SVG imports are given their type.

Index keys. The remaining one is in `src/components/ui/carousel.tsx`, where slides arrive as an array of children without ids.

### 6.4 Tests

There were no tests on `main`. The branch has 76 tests in 13 files (796 lines), run by Vitest 5.1.0 in jsdom 31.0.0 with Testing Library. All 74 pass; a full run takes between one and one and a half seconds on the owner's machine.

jsdom is a JavaScript implementation of the browser's DOM that runs inside Node. It has no layout and no rendering, which shapes both what the tests stub and what they cannot cover. A stub (or stand-in) is a replacement for something the test environment lacks or the test must control.

#### The test files

| File                                        | Tests | What it covers                                                                                                                                                                                                                                                                                              | What it stubs, and why                                                                                                                                                                                      |
| ------------------------------------------- | ----- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `src/lib/date.test.ts`                      | 16    | `formatYearMonth` for four months; the same result with the machine in America/Los_Angeles, UTC, Asia/Jakarta and Pacific/Kiritimati; `yearMonthSchema` rejects eight malformed or out-of-range values                                                                                                      | The `TZ` environment variable, with a module reset and re-import, because the formatter is built at import. Each case first asserts that the time zone really changed                                       |
| `src/lib/utils.test.ts`                     | 3     | `cn` joins truthy classes, lets a later class win, and treats `shadow-neu-*` as sizes that keep a shadow colour                                                                                                                                                                                             | Nothing                                                                                                                                                                                                     |
| `src/lib/unsupported-layer-reports.test.ts` | 8     | The filter drops a one-argument report whose `type` is `Drawing`; lets five other shapes through; restores `console.error`; leaves a later wrapper alone                                                                                                                                                    | `console.error`, so nothing is printed and calls can be counted                                                                                                                                             |
| `src/content/content.test.ts`               | 11    | No duplicate ids in six content lists; `timelineSchema` accepts a valid timeline and rejects four invalid ones                                                                                                                                                                                              | Nothing. Id checks read the real content; schema checks use made-up entries                                                                                                                                 |
| `src/app/sitemap.test.ts`                   | 2     | One unique absolute URL per navigation item on the canonical host; the home page without a trailing slash                                                                                                                                                                                                   | Nothing                                                                                                                                                                                                     |
| `src/app/test-ids.test.tsx`                 | 3     | The `data-testid` convention on the home, About and 404 pages (rule 8)                                                                                                                                                                                                                                      | `usePathname` (no router in tests); `IntersectionObserver` and `ResizeObserver` (the carousel needs them to exist); `matchMedia` (the 3D scene asks it)                                                     |
| `src/app/_components/spline-scene.test.tsx` | 3     | Renders nothing when the media query does not match; shows the loading note until the scene reports `onLoad`; shows the site mark instead of crashing when the scene throws                                                                                                                                 | `next/dynamic`, replaced by a fake component, because the real one needs WebGL and the network; `matchMedia`; `console.error` in the failure case                                                           |
| `src/app/_components/timeline.test.tsx`     | 3     | One card per item in the given order; "In progress..." and "Finished" with the formatted range; `<time datetime>` values                                                                                                                                                                                    | Nothing. It uses made-up items so that editing the real timeline cannot break it                                                                                                                            |
| `src/components/icons/icon.test.tsx`        | 3     | Hidden from assistive technology without a title; `role="img"` and a name with one; keeps the 24-pixel attributes beside a size class                                                                                                                                                                       | Nothing                                                                                                                                                                                                     |
| `src/components/layout/json-ld.test.tsx`    | 2     | Writes the data as JSON in an `application/ld+json` script; escapes `<` so a value cannot close the script tag                                                                                                                                                                                              | Nothing                                                                                                                                                                                                     |
| `src/components/layout/site-menu.test.tsx`  | 8     | Starts closed and inert; opens and moves focus in; closes on Escape, the close button, the backdrop and a chosen link (focus back on the menu button is asserted for Escape and for a chosen link); keeps Tab inside in both directions; marks the current page; outside links open in a new tab and say so | `usePathname`, returning `/about`                                                                                                                                                                           |
| `src/components/ui/page-window.test.tsx`    | 4     | Title as `<h1>` with toolbar and content; minimise and restore; maximise and back; close is a link to the page it came from                                                                                                                                                                                 | Nothing                                                                                                                                                                                                     |
| `src/components/ui/window-card.test.tsx`    | 10    | Starts open; minimises and restores; closes into a "Reopen" placeholder and moves focus; pops out into a dialog and back; pop-up closes from its button and its backdrop; drags by the title bar and centres on double-click; keeps a 64-pixel strip on screen; does not drag from a title-bar button       | `showModal` and `close` of `<dialog>`, pointer capture, and `getBoundingClientRect` (see below); a second pointer is ignored while one drags; the second click of a double-click on the backdrop is ignored |

The interaction tests drive the components mostly with `@testing-library/user-event` (real click and key sequences) and query by role, accessible name and test id. Pointer drags, double-clicks and a few clicks inside the pop-up are sent with Testing Library's `fireEvent`.

#### Setup

`apps/next-adaptive/vitest.config.ts`:

| Setting            | Value                              | Why                                            |
| ------------------ | ---------------------------------- | ---------------------------------------------- |
| `plugins`          | `svgAsStaticImage`, then `react()` | See below; `@vitejs/plugin-react` compiles JSX |
| `resolve.alias`    | `~` to `./src`                     | The same alias as in `tsconfig.json`           |
| `test.environment` | `jsdom`                            | Components need a DOM                          |
| `test.setupFiles`  | `./vitest.setup.ts`                | Matchers and cleanup                           |
| `test.include`     | `src/**/*.test.{ts,tsx}`           | Tests live next to the code                    |

The `svg-as-static-image` plugin is defined in the config file itself. Next.js turns an imported image into an object `{ src, width, height }`, while Vite would return a URL string. The plugin makes every `*.svg` import resolve to `{ src: <path>, width: 24, height: 24 }`, so a component that hands an SVG to `next/image` (the brand strip, rendered by `test-ids.test.tsx`) can render in a test.

`apps/next-adaptive/vitest.setup.ts` does two things. It imports `@testing-library/jest-dom/vitest`, which adds matchers such as `toBeVisible` and `toHaveFocus`. And it calls Testing Library's `cleanup()` in an `afterEach`. The cleanup is explicit because Testing Library unmounts by itself only when the test runner exposes a global `afterEach`, and this configuration does not turn Vitest's globals on: every test file imports what it uses (`describe`, `it`, `expect`, and `vi` where needed) from `vitest`. Without the explicit call, what one test rendered would still be in the document for the next test in the same file.

#### What jsdom lacks, and the stand-ins

Each gap was confirmed against the installed jsdom 31.0.0.

| Missing in jsdom                                                                    | Stand-in                                                                                    | Used in                                      |
| ----------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- | -------------------------------------------- |
| `showModal()` and `close()` on `<dialog>`                                           | Functions that set and remove the `open` attribute; `close` also dispatches a `close` event | `window-card.test.tsx`                       |
| Pointer capture (`setPointerCapture`, `hasPointerCapture`, `releasePointerCapture`) | `vi.fn()`; `hasPointerCapture` returns `true`                                               | `window-card.test.tsx`                       |
| Layout: `getBoundingClientRect()` returns zeros                                     | A fixed rectangle, 400 by 300 at (200, 100); the jsdom window is 1024 by 768                | `window-card.test.tsx`                       |
| `window.matchMedia`                                                                 | An object with `matches` and no-op listeners                                                | `spline-scene.test.tsx`, `test-ids.test.tsx` |
| `IntersectionObserver`, `ResizeObserver`                                            | A constructor returning no-op `observe`, `unobserve`, `disconnect` and `takeRecords`        | `test-ids.test.tsx`                          |

Because layout is faked with one fixed rectangle, the drag tests can assert exact numbers: a window 400 wide at x 200, dragged far to the top left, stops at `translate(-536px, -100px)`, which leaves 64 pixels of it on screen.

Not a jsdom gap but replaced for the same reason, control: `usePathname` from `next/navigation`, `next/dynamic`, the `TZ` variable, and `console.error`. One line of noise remains in the output: `site-menu.test.tsx` clicks a link, and jsdom prints "Not implemented: navigation to another Document". It is not a failure.

#### How to run them

| Command                                     | Run from             | What it does                                         |
| ------------------------------------------- | -------------------- | ---------------------------------------------------- |
| `pnpm test`                                 | Repository root      | `turbo run test`, which runs `vitest run` in the app |
| `pnpm --filter next-adaptive test`          | Repository root      | `vitest run`, once                                   |
| `pnpm --filter next-adaptive test:watch`    | Repository root      | `vitest` in watch mode                               |
| `pnpm exec vitest run src/lib/date.test.ts` | `apps/next-adaptive` | One file                                             |

Use Node 26 (`nvm use` reads `.nvmrc`).

#### What is not tested

- There are no browser tests. Neither Playwright nor Cypress is installed, and everything runs in jsdom. The stylesheet is not loaded in tests, so nothing that depends on CSS is covered: breakpoints, hover and focus styles, reduced-motion behaviour, the CSS-only marquee and its pause checkbox, and how a dragged pop-up looks and feels with a real pointer.
- There are no visual regression tests.
- There has been no screen-reader testing. `docs/HANDOFF.md` records that the result was checked by hand in Chromium only.
- The 3D scene's success path is not tested. The real `@splinetool/react-spline` component is never loaded in a test; a fake stands in for it. The filter for its console reports is tested on its own, but not the fact that `spline-scene.tsx` switches it on.
- `src/components/ui/carousel.tsx` and `src/components/ui/marquee.tsx` have no test of their own. They are rendered once by `test-ids.test.tsx`; scrolling and the enabled state of the carousel buttons are not exercised.
- `src/app/layout.tsx`, `src/config/metadata.ts`, `src/app/robots.ts`, `src/app/opengraph-image.tsx`, `src/app/apple-icon.tsx` and `scripts/generate-icons.ts` have no tests of their own.
- Coverage is not measured; no coverage tool is configured.

### 6.5 The checks at each stage

Before the rewrite the only check that actually ran by itself was the one inside `next build`. Now the same five checks (format, lint, types, tests, build) are available by hand and run in CI, and a subset runs on every commit.

| Stage                   | What runs now                                                 | Exact command                                                                                                                         | On `main`                                                                                             |
| ----------------------- | ------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| On save (VS Code)       | Prettier formats the file; ESLint applies its automatic fixes | `.vscode/settings.json`: `editor.formatOnSave`, `editor.defaultFormatter: esbenp.prettier-vscode`, `source.fixAll.eslint: "explicit"` | Format on save with no formatter named; fix-all for ESLint and for Stylelint, which was not installed |
| On commit, staged files | ESLint with fixes, then Prettier                              | `.husky/pre-commit`: `pnpm exec lint-staged`                                                                                          | Hook file not executable, so nothing ran                                                              |
| On commit, message      | Conventional Commits check                                    | `.husky/commit-msg`: `pnpm exec commitlint --edit "$1"`                                                                               | Hook file not executable, so nothing ran                                                              |
| In CI                   | Format, lint, types, tests, build                             | `.github/workflows/ci.yml` (steps below)                                                                                              | No workflow                                                                                           |
| On build                | Compile, type check, prerender every route                    | `next build`                                                                                                                          | `next build`, which on Next.js 14 also linted                                                         |
| By hand                 | Any of the five                                               | `pnpm exec prettier --check .`, `pnpm lint`, `pnpm typecheck`, `pnpm test`, `pnpm build`                                              | `pnpm lint`, `pnpm format` (which wrote files), `pnpm build`                                          |

On save. The settings apply to VS Code and need its Prettier and ESLint extensions; the repository has no `.vscode/extensions.json` to recommend them. `"explicit"` means the ESLint fixes run on a deliberate save, not on an automatic one. The same file points the editor at the workspace's TypeScript (`typescript.tsdk`) and tells Tailwind's extension where the theme is and that `cn`, `cva` and `cx` hold classes.

On commit. Husky is the tool that installs git hooks; `pnpm install` runs the `prepare` script (`husky`), which points git at `.husky/_`. Both hook files are committed as executable (mode 100755; on `main` they were 100644). lint-staged runs commands on the staged files only. `lint-staged.config.mjs` has three entries:

| Staged files                          | Commands                                                                                                                      |
| ------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| `apps/**/*.{ts,tsx}`                  | `eslint --flag v10_config_lookup_from_file --fix --max-warnings 0 --no-warn-ignored <files>`, then `prettier --write <files>` |
| `tooling/**/*.ts`                     | `prettier --write`                                                                                                            |
| `*.{js,mjs,cjs,json,css,md,yaml,yml}` | `prettier --write --ignore-unknown`                                                                                           |

The ESLint flag makes ESLint look for the configuration next to each file, which is needed because lint-staged runs from the repository root and the only ESLint configuration is the app's; `apps/next-adaptive/eslint.config.ts` sets `settings.next.rootDir` for the same reason. `--no-warn-ignored` keeps a staged file that ESLint ignores, such as `next.config.ts`, from counting as a warning.

commitlint checks the commit message against `commitlint.config.mjs`: the conventional-commits preset with eleven allowed types (`build`, `chore`, `ci`, `docs`, `feat`, `fix`, `perf`, `refactor`, `temp`, `test`, `vercel`) and no limit on body line length. `ci` is new; `main` allowed the other ten.

The commit hooks do not run the type check, the tests or the build. There is no pre-push hook.

In CI. The workflow runs on every pull request and on every push to `main`, in one job named "Lint, typecheck, test and build" on `ubuntu-latest` with a 15-minute limit, read-only repository permission, and a concurrency group that cancels an older run of the same branch.

| Step | Command or action                | What it does                                                                                                                                          |
| ---- | -------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1    | `actions/checkout@v7`            | Checks the code out                                                                                                                                   |
| 2    | `pnpm/action-setup@v6`           | Installs the pnpm version named in `packageManager`                                                                                                   |
| 3    | `actions/setup-node@v7`          | Installs Node from `.nvmrc` (26.13.0) and caches the pnpm store                                                                                       |
| 4    | `pnpm install --frozen-lockfile` | Installs; fails if the lockfile is out of date                                                                                                        |
| 5    | `pnpm exec prettier --check .`   | Checks formatting of the whole repository from the root                                                                                               |
| 6    | `pnpm lint`                      | `turbo run lint --continue -- --cache --cache-location .cache/.eslintcache`, which runs `eslint --max-warnings 0` with those cache options in the app |
| 7    | `pnpm typecheck`                 | `turbo run typecheck`: `next typegen && tsc --noEmit` in the app; `tsc --noEmit` in `tooling/eslint`                                                  |
| 8    | `pnpm test`                      | `turbo run test`: `vitest run` in the app                                                                                                             |
| 9    | `pnpm build`                     | `turbo run build`: `next build` in the app                                                                                                            |

Step 5 uses Prettier from the root instead of `pnpm format` because the workspace `format` scripts each see only their own folder, and root files such as `README.md` and the workflow itself would go unchecked. `pnpm-lock.yaml` is excluded by `.prettierignore`.

The workflow has not run yet: the branch has not been pushed, so there is no pull request for it to run on.

On build. The build log of the current build shows the steps of `next build` on Next.js 16.4.6: compile with Turbopack, "Running TypeScript", then generate the static pages. A type error fails the build. Prerendering imports the content modules, so a value that breaks a Zod schema (a mistyped month, a missing field, a timeline out of order) also fails the build. What `next build` no longer does is lint: Next.js 16 removed the `next lint` command and its upgrade guide states that "`next build` no longer runs linting". Linting is therefore a separate step, by hand, on commit and in CI. Nothing checks automatically that every route stays static; that is read from the build output.

All five checks were run or confirmed on 2 December 2026 on the branch: Prettier, ESLint, `tsc` for the app and for `tooling/eslint`, and the 76 tests pass, and the last build log lists every route as static (no source file has changed since that build).

### 6.6 Dead code and duplication removed

The old code kept two copies of each page, three footers and 23 hand-pasted icon files, and carried components, data fields and configuration that nothing used. The application source went from 60 `.ts` and `.tsx` files with 3,540 lines (everything in the app on `main` except `tailwind.config.ts`) to 51 files with 2,780 lines under `src/`, not counting the 13 test files (768 lines), while gaining the content schemas, the 404 page, the generated share image and the working windows.

#### The browser and mobile copies

| Pair on `main`                                                                        | Lines (browser / mobile) | Unchanged in order (`diff -w`)           | Found anywhere in the browser file   |
| ------------------------------------------------------------------------------------- | ------------------------ | ---------------------------------------- | ------------------------------------ |
| `modules/home/browser/Home.browser.tsx` and `modules/home/mobile/Home.mobile.tsx`     | 595 / 374                | 188 of the mobile file's 374 lines (50%) | 296 of its 354 non-blank lines (84%) |
| `modules/about/browser/About.browser.tsx` and `modules/about/mobile/About.mobile.tsx` | 215 / 152                | 133 of 152 lines (88%)                   | 125 of 142 non-blank lines (88%)     |

The two columns measure different things. `diff -w` compares the files in order and ignores indentation; it reports 186 lines that exist only in the mobile home file and 19 only in the mobile About file. The last column asks of each non-blank line of the mobile file, indentation aside, whether the same line occurs anywhere in the browser file. For the home page the two differ widely because the mobile file declares the same data and renders the same sections in a different order, which an in-order comparison counts as different.

The two wrappers that chose between the copies, `modules/home/Home.page.tsx` and `modules/about/About.page.tsx`, were 27 lines each and differed in 6 lines (the names).

The copies had drifted. Examples:

- One entry of the mobile `techStackData` had `hover:textWhite` where the browser copy had `hover:text-pureWhite`; `textWhite` is not a class.
- `timelineData` had different shapes: `startDate`, `endDate` and `progress: cn('w-[95%]')` in the browser file; a single `date` and `progress: 0.75` in the mobile file, where `progress` was never read. The mobile timeline showed a start month only.
- The mobile pages used the `Footer` component; the browser home page carried its own copy with other text sizes; the browser About page had a third.
- The folder on the About page opened on double-click in the browser file and on a single click in the mobile file.
- `useToggle` was imported from `@/hooks` in one file and from `@/hooks/useToggle` in the other.

Section 1 explains why the split existed and what replaced it. The replacement in terms of files: `src/app/page.tsx` (74 lines) with nine section components in `src/app/_components/`, and `src/app/about/page.tsx` (128 lines) with `src/app/about/_components/file-link.tsx`.

#### Other duplication

| What                       | Copies on `main`                                                                                                                                            | Now                                                                                                      |
| -------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| Footer                     | 3: `components/organisms/Footer.organism.tsx` (65 lines); inline in `Home.browser.tsx` (lines 520 to 591); inline in `About.browser.tsx` (lines 192 to 209) | `src/components/layout/site-footer.tsx` (58 lines), used by both pages                                   |
| Folder button              | 3 local `Folder` components (`Home.browser.tsx`, `About.browser.tsx`, `About.mobile.tsx`)                                                                   | `src/components/ui/folder-link.tsx` and `src/app/about/_components/file-link.tsx`                        |
| Title-bar boxes            | 3 copies of three bordered `<div>`s (identical in the two About files, slightly different classes in `Home.browser.tsx`)                                    | `src/components/ui/window-controls.tsx`                                                                  |
| Tech stack carousel        | 3 `<Splide>` blocks: one in the browser file, two in the mobile file that differ in 3 lines                                                                 | `src/components/ui/carousel.tsx`                                                                         |
| Brand marquee              | 2 copies of the `PageVisibility` and `Ticker` block                                                                                                         | `src/components/ui/marquee.tsx`                                                                          |
| Box with border and shadow | `components/molecules/NeuBox.molecule.tsx`: 4 near-identical `<div>` blocks, one per size (71 lines)                                                        | `src/components/ui/neu-box-variants.ts`: one `cva` definition (25 lines)                                 |
| Page data                  | `roleData`, `projectData`, `techStackData`, `timelineData` declared in both home files                                                                      | One module each in `src/content/`                                                                        |
| Profile links              | LinkedIn and GitHub URLs written out in `Footer.organism.tsx` and twice in `Home.browser.tsx` (its inline footer and its folder shortcuts)                  | `profileLinks` in `src/content/navigation.ts`, read by the menu, the hero, the About page and the footer |

The three footers became one. `SiteFooter` reads its note from `profile.footerNote`, its links from `profileLinks` and the source link from `siteConfig.links.source`, and is rendered by `src/app/page.tsx` and `src/app/about/page.tsx`. The 404 page has no footer.

#### Icons, logos and illustrations

| Item                       | Before                                                                                                        | After                                                                                                                 |
| -------------------------- | ------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| Interface icons            | 23 components in `components/atoms/Icon/`, 40 lines each (920 lines, 43,900 bytes), plus a 51-line `index.ts` | `src/components/icons/icon.tsx` (31 lines) and the generated `src/components/icons/paths.ts` (72 lines, 11,390 bytes) |
| Drawings                   | 46: each component held a `line` and a `fill` variant                                                         | 23 paths, one per export                                                                                              |
| Drawings the site rendered | 18 of 46                                                                                                      | 23 of 23                                                                                                              |
| Where they come from       | Pasted by hand                                                                                                | Remix Icon 3.5.0, written by `scripts/generate-icons.ts` (`pnpm --filter next-adaptive icons`)                        |
| Company logos              | 5 components in `components/atoms/Logo/`                                                                      | 6 static files in `src/assets/brands/`                                                                                |
| Illustrations              | `Folder`, `IPhone14Pro`, `Vector197`, `Vector218`                                                             | `folder.tsx`, `iphone-14-pro.tsx`, `scribble.tsx`, `scribble-underline.tsx`                                           |

Seventeen of the 23 generated paths are byte-for-byte the path data that was pasted into the old components, which confirms the icons are the same glyphs. Six are new: `arrowLeftSLine`, `checkboxMultipleBlankLine`, `dragMove2Line`, `pauseFill`, `playFill` and `smartphoneLine`. Every export of `paths.ts` is used.

Five logos became six files because the XL Axiata logo exists in two colourings; the old component switched between them with a `reverse` prop, and `xl-axiata.svg` and `xl-axiata-white.svg` differ only in that fill colour. The reason for static files is decision 7. The two tool logo components (`VSCode`, `Spotify`) are gone: the tools list is now six marks taken from Simple Icons, Spotify among them, and VS Code is no longer on it.

Seven SVG components on `main` were never used anywhere (317 lines):

| Component        | File                                       |
| ---------------- | ------------------------------------------ |
| `IcoMenuFold`    | `components/atoms/Icon/IcoMenuFold.tsx`    |
| `IcoPages`       | `components/atoms/Icon/IcoPages.tsx`       |
| `IcoSoundModule` | `components/atoms/Icon/IcoSoundModule.tsx` |
| `IcoSpotify`     | `components/atoms/Icon/IcoSpotify.tsx`     |
| `IcoTerminalBox` | `components/atoms/Icon/IcoTerminalBox.tsx` |
| `TheLogoOne`     | `components/atoms/Logo/TheLogoOne.tsx`     |
| `TheLogoTwo`     | `components/atoms/Logo/TheLogoTwo.tsx`     |

#### Unused code, configuration and dependencies

| Item on `main`                                       | What was unused                                                                                                                 | Now                                                                      |
| ---------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| `DateFormat` in `utils/index.ts`                     | 12 formatters built on `dayjs`; only `toShortMonth` was called                                                                  | `formatYearMonth` in `src/lib/date.ts`                                   |
| Data fields                                          | `link` and `company` were never read; in the mobile file neither were `neuStyle`, `textStyle`, `contentBoxStyle` and `progress` | Every schema field is rendered or used                                   |
| `tailwind.config.ts` shadows                         | 36 `neu-<colour>-<size>` shadows declared; 4 used                                                                               | 3 sizes in `src/app/styles.css`; the colour comes from `shadow-<colour>` |
| `theme.config.ts`                                    | 27 colours; `mirage` never used                                                                                                 | 14 colours, all used                                                     |
| `public/next.svg`, `public/vercel.svg`               | Starter files, referenced nowhere                                                                                               | Removed                                                                  |
| `app/ngrok-test/page.tsx`                            | A debug route                                                                                                                   | Removed                                                                  |
| `apps/next-adaptive/README.md`                       | The starter README from `create-next-app`                                                                                       | Removed                                                                  |
| `apps/next-adaptive/pnpm-lock.yaml`                  | A second lockfile inside the app, pinning Next.js 13.4.13                                                                       | Removed                                                                  |
| `@turbo/gen`                                         | Root dev dependency with no generator in the repository                                                                         | Removed                                                                  |
| `husky`, `lint-staged`, `@commitlint/*`              | Installed, but the hook files were not executable, so on macOS and Linux they never ran                                         | Upgraded; the hooks run                                                  |
| `packages/*` in `pnpm-workspace.yaml`                | A folder that did not exist                                                                                                     | `tooling/*`                                                              |
| `source.fixAll.stylelint` in `.vscode/settings.json` | Stylelint was not a dependency                                                                                                  | Removed                                                                  |

The other dependencies that left (`react-device-detect`, `dayjs`, `react-ticker`, `react-page-visibility`, the `react-splide` fork, `clsx`, `tailwind-merge`) were in use and were replaced; Section 2 lists them. Every dependency the app declares now is imported somewhere, run as a tool by a script or a configuration file, or is a peer of one that is.

### 6.7 What was not done, and what is still open

- The rules marked "convention" in 6.2 have no automatic check: types derived from Zod schemas (3), named exports (5), the two import bans for Client Components (6), kebab-case file names (9), use of the `~/` alias (10), where a test file sits (11) and comments (12). They hold today, and the import bans were confirmed in the build output, but a future change could break them without a failing check.
- Five of the twelve rules (7, 9, 10, 11 and 12) are not written in the "Code style" list of `README.md` or in `AGENTS.md`; see 6.1.
- `README.md` was last changed before the window feature (commit `9feff30`) and is out of date on two details. Its "Code style" list names three Client Components (menu drawer, carousel, 3D scene) and three prefixes; the window feature added two Client Components (`window-card.tsx`, `page-window.tsx`) and the `dlg` prefix. `AGENTS.md` lists all four prefixes.
- `src/app/test-ids.test.tsx` does not cover ids that appear after an interaction, does not check `dlg` ids, and does not check that a prefix matches its element.
- The `no-console` exception and the module it protects are a workaround; both should go when the 3D scene is exported again.
- There are no browser, visual regression or screen-reader tests, and coverage is not measured (see 6.4).
- The CI workflow has never run. Section 7 covers pushing the branch and what to watch on the first run.

## 7. Defects fixed, what is left, and how to check and ship it

This section lists each concrete defect of `main` that the branch removes, with its old cause and its new code. It then says what is still limited or not done, how to check the branch on a local machine, and the steps from the local branch to production. Anything that could not be verified from this machine is marked.

### 7.1 Defects fixed

The branch fixes 38 defects of `main`. Every cause below was read on `main` with `git show main:<path>`; every fix was read in the working tree or in the production build in `apps/next-adaptive/.next`.

Paths: unless a cell says "root", a path is relative to `apps/next-adaptive/` (on `main` for the cause, on the branch for the fix). `Home.browser.tsx` is short for `modules/home/browser/Home.browser.tsx`, `Home.mobile.tsx` for `modules/home/mobile/Home.mobile.tsx`, and the two `About.*.tsx` files sit under `modules/about/` in the same way. A number after a colon is a line number.

#### Rendering and delivery

| #   | What was seen                                                                                                                                                          | Cause on `main`                                                                                                                                                                                           | Fix on the branch                                                                                                                                                                                          |
| --- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| D1  | The server sent only a four-icon spinner. With JavaScript off the live page had 0 headings, 0 links and 0 words                                                        | `modules/home/Home.page.tsx:11-15` and `modules/about/About.page.tsx:11-15`: `isWindowLoading` starts `true` and only an effect clears it, so the server render returns `<PageLoader />`                  | `src/app/page.tsx` and `src/app/about/page.tsx` are Server Components. The built home HTML holds 19 headings, 20 links and about 1,010 words                                                               |
| D2  | Every request was rendered on demand and answered with `cache-control: private, no-cache, no-store, max-age=0, must-revalidate` and `x-vercel-cache: MISS` (live site) | `app/page.tsx:1` and `app/about/page.tsx:1` re-export a Client Component from a file that is not itself marked `'use client'`. The Next 14.2.4 build marked both routes dynamic (`ƒ`)                     | Every route is prerendered (`○`: built once into a file at build time). The local production server answers `/` with `x-nextjs-prerender: 1`, `x-nextjs-cache: HIT` and `Cache-Control: s-maxage=31536000` |
| D3  | "Device not detected" in place of the page                                                                                                                             | `Home.page.tsx:17-24` and `About.page.tsx:17-24` render a page only when `isBrowser` or `isMobile` is true. Some user agents are neither                                                                  | No user-agent detection. `react-device-detect` is removed and every device gets the same tree                                                                                                              |
| D4  | Tablets got the phone layout in a 512px column                                                                                                                         | `isMobile` is also true for tablets, which selects `Home.mobile.tsx`; its `<main>` is `max-w-lg` (line 191)                                                                                               | One layout that changes at CSS breakpoints: two-column card grids from 768px, phone and folder shortcuts from 1024px                                                                                       |
| D5  | Phones and tablets never saw the Tools section, and their timeline showed only a start month                                                                           | The mobile copy had drifted. Tools exists only in `Home.browser.tsx:450-463`; `Home.mobile.tsx:282` prints one date                                                                                       | `src/app/_components/tools.tsx` and `src/app/_components/timeline.tsx` render at every width                                                                                                               |
| D6  | The 3D runtime was downloaded even where the phone was hidden (a desktop browser window narrower than 1024px)                                                          | `Home.browser.tsx:304` hides the phone below `lg` with CSS only; `<Spline>` (line 315, lazy import on line 15) is still rendered                                                                          | `src/app/_components/spline-scene.tsx:18` and `:41-47`: the scene is rendered only while `(min-width: 64rem) and (prefers-reduced-motion: no-preference)` matches                                          |
| D7  | A failed scene download could replace the whole page with the error screen                                                                                             | `@splinetool/react-spline` 4.0.0 keeps a load error in state and throws it while rendering. `Home.browser.tsx:308-319` wraps it in `<Suspense>` only, and `main` has no error boundary and no `error.tsx` | `spline-scene.tsx:33-37` wraps the scene in a boundary made with `catchError` from `next/error`, which shows the site's mark on the phone instead. A test covers the failure                               |
| D8  | The 3D scene filled the console: 117 `console.error` calls while loading, shown by the Next.js dev overlay as "6 Issues"                                               | The scene file (same URL on both branches: `Home.browser.tsx:317`, `spline-scene.tsx:15`) holds layers of type "Drawing" that the runtime cannot draw and reports one by one                              | `src/lib/unsupported-layer-reports.ts` drops exactly those reports while the scene is mounted (`spline-scene.tsx:45`). 0 reach the console                                                                 |
| D9  | The debug page `/ngrok-test` was public                                                                                                                                | `app/ngrok-test/page.tsx` printed `NEXT_PUBLIC_NGROK_TEST_URL` as a link                                                                                                                                  | Deleted. `/ngrok-test` returns 404 on the local server                                                                                                                                                     |

Notes on this table:

- D1: compare [before](images/site-rewrite/before-without-javascript.jpg) and [after](images/site-rewrite/after-without-javascript.jpg) with JavaScript off. The "before" numbers are from the live site.
- D2: the most likely mechanism was read in the source of Next 14.2.4, not confirmed by experiment. In `dist/server/app-render/create-component-tree.js`, a page file that is not itself a Client Component receives a tracked `searchParams` object, and a comment in that file says that serialising it for a Client Component "will trigger a dynamic API usage". Both route files were in that position. `/ngrok-test`, a Server Component, was built static.
- D3 and D4: in `react-device-detect` 2.2.3 (the version in the lockfile of `main`), `isMobile` is true for the device types `mobile` and `tablet`, and `isBrowser` is true only when the parser reports no device type. The types `smarttv`, `console`, `wearable` and `embedded` match neither flag. This is the reason for decision 1: choosing the tree from the user agent in the browser forced the mount gate of D1 and produced D3, D4 and D5.
- D7: the throw was read in the 4.0.0 package that `main` locks and in the 4.2.0 package installed now. This is why the scene is wrapped with `catchError`.
- D8: the 117 reports were measured on this branch (runtime 2.0.225) before the filter was added. They were not measured again with the runtime of `main` (1.9.82). The filter hides the reports; the layers are still in the scene (see 7.2).

#### Content and data

| #   | What was seen                                                                                             | Cause on `main`                                                                                                                                                                   | Fix on the branch                                                                                                                                                             |
| --- | --------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| D10 | Timeline months were one month early west of UTC: "Jan 2023" for February 2023 in New York or Los Angeles | `Home.browser.tsx:142-185` and `Home.mobile.tsx:75-112` build months with `new Date('2023-02')`, which is midnight UTC. `utils/index.ts:30` formats them in local time with dayjs | Months are `YYYY-MM` strings in `src/content/experience.ts`, formatted in UTC by `Intl.DateTimeFormat` in `src/lib/date.ts:9-23`. A test repeats the check in four time zones |
| D11 | "Feb 2023 - Present" and "In progress..." on a job that ended in August 2023                              | `Home.browser.tsx:139-145`: the Juragan Material entry has no `endDate`. Lines 494-496 and 509-511 then print "Present" and "In progress..."                                      | `src/content/experience.ts:52-58` ends it at `2023-08`. The schema (lines 33-38) accepts exactly one open entry, and only as the first                                        |
| D12 | Technology tiles led nowhere although each entry had a `link`                                             | `link` is defined seven times in each copy (`Home.browser.tsx:45-95`, `Home.mobile.tsx:126-176`) and read nowhere                                                                 | `src/app/_components/tech-stack.tsx:18-20`: each of the 10 tiles is a link to the technology's own site                                                                       |
| D13 | Class typo `hover:textWhite`                                                                              | `Home.mobile.tsx:163`. It had no visible effect: the mobile copy never applied `textStyle` (lines 309-325), so the whole field was dead copied data                               | One data module, `src/content/tech-stack.ts`, with an `onColor` field (`light` or `dark`). The hover classes are written once, in `tech-stack.tsx:27-30`                      |

D10 was reproduced with Node 26: formatting `new Date('2023-02')` in local time gives "Jan 2023" with `TZ=America/New_York` and `TZ=America/Los_Angeles`, and "Feb 2023" with `TZ=UTC` and `TZ=Asia/Jakarta`.

#### Layout and assets

| #   | What was seen                                                                           | Cause on `main`                                                                                            | Fix on the branch                                                                                                               |
| --- | --------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| D14 | In a desktop browser narrower than 425px the "Tech Stacks" heading had nothing under it | `Home.browser.tsx:367`: the only carousel in that tree is `hidden min-[425px]:block`                       | `src/components/ui/carousel.tsx`: one carousel at every width                                                                   |
| D15 | Phones mounted two carousels, one of them always hidden                                 | `Home.mobile.tsx:297-330` and `:332-366`: two `<Splide>` instances of seven slides each, switched with CSS | One `<Carousel>` in `tech-stack.tsx:16`                                                                                         |
| D16 | Every logo image was marked `priority`                                                  | `Home.browser.tsx:399`, `Home.mobile.tsx:320` and `:356` (14 images on a phone)                            | Technology marks are inline SVG paths. The 12 brand `<img>` tags are all `loading="lazy"`, and the built HTML preloads no image |
| D17 | The seven technology logos depended on an external image host at run time               | `Home.browser.tsx:36` and `Home.mobile.tsx:117` (`res.cloudinary.com`), allowed by `next.config.js:4`      | The marks come from the `simple-icons` package at build time. `next.config.ts` allows no remote image host                      |

#### Markup and metadata

| #   | What was seen                                                           | Cause on `main`                                                                                                                                                                                                                       | Fix on the branch                                                                                                                                                                   |
| --- | ----------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| D18 | `<svg>` elements carried the invalid attributes `palette` and `variant` | All 23 `Ico*.tsx` files in `components/atoms/Icon/` spread their whole props object onto `<svg>` (for example `IcoReact.tsx:14` and `:29`). `Illustration/Vector197.tsx:14` and `Vector218.tsx:14` do the same with `palette`         | `src/components/icons/icon.tsx:16` takes its own props out before spreading the rest; colour comes from `currentColor`. No `<svg>` in the built home HTML has either attribute      |
| D19 | Duplicate SVG ids in one document                                       | `components/atoms/Illustration/Folder.tsx:15` and `:31`: three folders on the page, so three `Vector` and three `normal_linear`. `Logo/XLAxiata.tsx:71-109` is drawn twice (`Home.browser.tsx:123` and `:129`) with the same four ids | `src/components/illustrations/folder.tsx:10` builds its ids with `useId`. Brand logos are separate SVG files in `src/assets/brands/`. The built home HTML has 12 ids, none repeated |
| D20 | The phone illustration referenced an image that was never defined       | `components/atoms/Illustration/IPhone14Pro.tsx:107` points at `#image0_146_200`. No element has that id, so the pattern used on line 44 paints nothing                                                                                | `src/components/illustrations/iphone-14-pro.tsx` has no pattern and no mask                                                                                                         |
| D21 | No `theme-color` tag was served                                         | `app/layout.tsx:21` sets `themeColor` inside `metadata`, where Next 14 drops it                                                                                                                                                       | `src/app/layout.tsx:36-38` exports it from `viewport`. The built HTML has `<meta name="theme-color" content="#41228e"/>`                                                            |
| D22 | Link previews declared a large card, but the image was 120x120          | `app/opengraph-image.png` and `app/twitter-image.png` are both 120x120, while the page served `twitter:card` as `summary_large_image`                                                                                                 | `src/app/opengraph-image.tsx` draws a 1200x630 image; `src/app/twitter-image.tsx` re-exports it                                                                                     |
| D23 | No canonical link, and both pages shared one title and description      | `app/layout.tsx:13-22` is the only metadata. The page modules (`Home.page.tsx`, `About.page.tsx`) are Client Components, which cannot export `metadata`, and the one-line route files that re-export them export none                 | `src/app/page.tsx:21-24` and `src/app/about/page.tsx:22-27` set the canonical URL and `og:url`; `/about` also sets its own title and description. The 404 page is `noindex`         |
| D24 | No `robots.txt` and no sitemap                                          | Neither exists on `main`                                                                                                                                                                                                              | `src/app/robots.ts` and `src/app/sitemap.ts`                                                                                                                                        |

D22: compare [before](images/site-rewrite/before-share-image.png) and [after](images/site-rewrite/after-share-image.png).

#### Navigation and interaction

| #   | What was seen                                                                               | Cause on `main`                                                                                                                                                                                                                        | Fix on the branch                                                                                                                                                                                                |
| --- | ------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| D25 | The About, LinkedIn and GitHub folders needed a double click and were not links             | `Home.browser.tsx:190-234`: a `<button>` with `onDoubleClick`. Lines 267-284 call `router.push` or `open(url, '_blank')`. `About.browser.tsx:57-67` and `:186` do the same for the version folders, there with a `<div role="button">` | `src/components/ui/folder-link.tsx` and `src/app/about/_components/file-link.tsx` render real `<a>` elements. Outside links get `target="_blank" rel="noreferrer"` from `src/components/ui/external-link.tsx:10` |
| D26 | Links in the closed menu drawer could still be reached with Tab                             | `components/organisms/Sidebar.organism.tsx:32-37`: the closed drawer is only moved off screen (`-right-full`)                                                                                                                          | `src/components/layout/site-menu.tsx:115`: the closed drawer is `inert` (out of the tab order and hidden from assistive technology)                                                                              |
| D27 | The menu did not close on Escape, did not move focus, and its trigger ignored the Space key | The trigger is a `<div role="button">` with an Enter-only key handler (`Home.browser.tsx:288-298`, `Home.mobile.tsx:195-205`). `Sidebar.organism.tsx` has no key or focus handling                                                     | `site-menu.tsx:86-97` is a `<button>` with `aria-expanded`. Lines 52-82 handle Escape, keep Tab inside the open drawer and return focus                                                                          |
| D28 | The logo strip moved with no way to pause it                                                | `<Ticker mode="chain" speed={5}>` at `Home.browser.tsx:426` and `Home.mobile.tsx:246`, with no control. It stopped only while the browser tab was hidden                                                                               | `src/components/ui/marquee.tsx`: a pause checkbox (line 43), a pause on hover, and no motion under "reduce motion"                                                                                               |

#### Repository and tooling

| #   | What was seen                                                               | Cause on `main`                                                                                                                                                    | Fix on the branch                                                                                                    |
| --- | --------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------- |
| D29 | The pre-commit and commit-msg hooks never ran on macOS or Linux             | Root `.husky/pre-commit` and `.husky/commit-msg` are committed with mode `100644`, which is not executable                                                         | Mode `100755`, Husky 9 one-line hooks. Root `package.json:9`: `prepare` runs `husky`                                 |
| D30 | Prettier was set to CRLF line endings while every tracked file is LF        | Root `prettier.config.cjs:8`: `endOfLine: 'crlf'`                                                                                                                  | Root `tooling/prettier/index.js:16`: `endOfLine: 'lf'`                                                               |
| D31 | Had the hook run, each commit would have linted and rewritten the whole app | Root `package.json:20-31`: lint-staged ran `turbo run lint --` and `turbo run format -- -w`, whose scripts carry a whole-app glob (app `package.json:9` and `:11`) | Root `lint-staged.config.mjs` passes only the staged files to `eslint --fix --max-warnings 0` and `prettier --write` |
| D32 | Formatting could only be rewritten, never checked                           | App `package.json:11`: `format` is `prettier -w`                                                                                                                   | `format` checks and `format:fix` writes. CI runs `prettier --check .`                                                |
| D33 | Lint rules written for Next 13 were applied to Next 14                      | App `package.json:35` (`eslint-config-next` `^13.4.13`, locked at 13.4.13) against line 19 (`next` 14.2.4)                                                         | `@next/eslint-plugin-next` and `next` are both 16.4.6 in the catalog of root `pnpm-workspace.yaml`                   |
| D34 | A second, stale lockfile sat in the app folder                              | `apps/next-adaptive/pnpm-lock.yaml`: 2,728 lines that still list `next` 13.4.13, beside the root `pnpm-lock.yaml`                                                  | Deleted. One root lockfile, `lockfileVersion: '9.0'`                                                                 |
| D35 | The carousel library was installed from a personal GitHub fork              | App `package.json:14`: `"@splidejs/react-splide": "github:williamtobing/react-splide"`, locked to a tarball of one commit                                          | `embla-carousel-react` 8.6.0 from the npm registry. The lockfile has no Git dependency                               |
| D36 | The site ran on an unsupported Next.js line                                 | App `package.json:19`: `next` 14.2.4, a line Next.js lists as unsupported and npm flags as deprecated for a security vulnerability                                 | `next` 16.4.6                                                                                                        |
| D37 | No tests, no CI and no type-check script                                    | None exists on `main`                                                                                                                                              | 76 tests in 13 files, root `.github/workflows/ci.yml`, and `typecheck` scripts (section 6)                           |
| D38 | Starter leftovers were still in the repository                              | `README.md` in the app folder (the `create-next-app` text), `public/next.svg` and `public/vercel.svg`, which nothing referenced                                    | Removed                                                                                                              |

Notes on this table:

- D29: Git skips a hook file that is not executable, so neither lint-staged nor commitlint ran. On the branch `git config core.hooksPath` answers `.husky/_`.
- D31: the scripts put their own glob first on the command line (`eslint "**/*.{js,jsx,ts,tsx}"` and `prettier -w "**/*.{js,jsx,ts,tsx,json,css}"`), so the staged file names that lint-staged appended changed nothing. Together with D30, a working hook would have rewritten the files with CRLF endings.

Design changes and new features are not defects and are not in these tables: the working window buttons (section 3), the content update (section 4), and the wider accessibility and performance work (section 5).

### 7.2 Known limits and things not done

The branch is checked on one machine and in one browser engine, and several things were left out on purpose or are still open. Each is stated here once. Paths follow the rule of 7.1: relative to `apps/next-adaptive/` unless they start at the repository root (`.github/`, `docs/`).

#### Not verified yet

| Limit                                     | Detail                                                                                                                                                                                                                                                                                                                                                         |
| ----------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Chromium only                             | The site was opened and checked in Chromium. Safari and Firefox have not been tried                                                                                                                                                                                                                                                                            |
| Nothing has run outside this machine      | The branch has no upstream (`git rev-parse @{u}` fails), there is no pull request, the workflow in `.github/workflows/ci.yml` has never run, and Vercel has never built this code                                                                                                                                                                              |
| No browser, visual or screen-reader tests | The 76 tests run in jsdom (`vitest.config.ts:24`), which has no layout, no modal dialogs, no pointer capture, no `matchMedia` and no observers; the tests replace these with stubs (`src/components/ui/window-card.test.tsx:7-23`, `src/app/test-ids.test.tsx:12-28`). There are no end-to-end tests, no screenshot comparisons, and no screen reader was used |
| Tailwind 4 browser floor                  | Tailwind 4 needs Safari 16.4, Chrome 111 or Firefox 128 and newer. Older browsers were not considered                                                                                                                                                                                                                                                          |

#### Limits of what was built

| Limit                                                          | Detail                                                                                                                                                                                                                                                                                                                     |
| -------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| The 3D scene still contains the layers the runtime cannot draw | `src/lib/unsupported-layer-reports.ts` hides the reports; it does not remove their cause. While the scene is mounted `console.error` is wrapped, and a call with one argument that is an object with `type: 'Drawing'` is dropped. The real fix is to export the scene again without those layers and delete the filter    |
| The phone shows the site's mark if the scene fails             | The fallback of the boundary in `spline-scene.tsx:33-37` is the React icon, not a picture of the scene                                                                                                                                                                                                                     |
| No phone at all under "reduce motion" or below 1024px          | `src/app/_components/phone-mockup.tsx:10` shows the phone only with `motion-safe:lg:block`. There is no static picture in its place                                                                                                                                                                                        |
| Dragging the pop-up has no keyboard equivalent                 | `src/components/ui/window-card.tsx:154-157` handles pointer events only (line 158 adds the double click that centres the window). Dragging is decoration: nothing can only be reached by it, the window keeps 64px on screen, and closing the pop-up centres it again                                                      |
| Window states are not remembered                               | Minimised and closed cards live in `useState` only. A reload opens every card again                                                                                                                                                                                                                                        |
| With JavaScript off, controls that need script do nothing      | The content is all in the HTML, and the pause checkbox still works because the marquee is CSS only. The menu drawer does not open, so below 1024px the home page has no link to `/about`; the carousel's buttons and dragging do nothing, so tiles past the right edge can stay out of view; the window buttons do nothing |
| No security headers                                            | `next.config.ts` sets only `poweredByHeader: false`. No Content-Security-Policy is configured                                                                                                                                                                                                                              |

#### Content and pages

| Limit                                                   | Detail                                                                                                                                                         |
| ------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| The AMODA and Nomadden tiles are text, not logos        | `src/app/_components/brand-strip.tsx:17-30` draws plain wordmarks. The other six tiles use logo files                                                          |
| The share image uses one font weight                    | `src/app/opengraph-image.tsx` passes no font to the renderer, so the text is set in its built-in font at regular weight. Bold and italic would need font files |
| No Projects, Blog or Contact pages                      | The routes are `/` and `/about`, plus the 404 page                                                                                                             |
| Three content questions are still the owner's to decide | See step 1 of 7.4                                                                                                                                              |

#### Repository

| Limit                           | Detail                                                                                  |
| ------------------------------- | --------------------------------------------------------------------------------------- |
| No `LICENSE` file               | The footer says the source is available on GitHub, but the repository states no licence |
| No dependency update automation | There is no Dependabot or Renovate configuration                                        |

`docs/HANDOFF.md` section 7 lists what could come next for most of these.

### 7.3 How to check it locally

Six commands check the branch, and a short manual pass covers what the tests cannot see. Until the branch is pushed it exists only in the local clone at `~/Code/_dash/turbo-project`; the clone step below works after step 3 of 7.4.

```bash
git clone git@github.com:williamtobing/turbo-project.git
cd turbo-project
git switch hot-main/FE-030
nvm use
pnpm install
pnpm dev
```

Then, in a second terminal:

```bash
pnpm format
pnpm exec prettier --check .
pnpm lint
pnpm typecheck
pnpm test
pnpm build
```

| Command                        | What to expect                                                                                                                                                                                                                                  |
| ------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `nvm use`                      | Node 26.13.0, read from `.nvmrc`. Run `nvm install` first if that version is missing                                                                                                                                                            |
| `pnpm install`                 | pnpm switches itself to 10.34.9, the version pinned in `packageManager` (seen on this machine, where the global pnpm is 12.18.0), and installs the app and the four `tooling/*` packages. `prepare` runs `husky`, which points Git at the hooks |
| `pnpm dev`                     | The Next.js 16.4.6 dev server on http://localhost:3000, inside Turborepo's terminal interface. The Next.js dev indicator should report no issues                                                                                                |
| `pnpm format`                  | Four workspaces each print "All matched files use Prettier code style!"                                                                                                                                                                         |
| `pnpm exec prettier --check .` | The same message once, for the whole repository including the root files and `docs/`. This is the form CI runs                                                                                                                                  |
| `pnpm lint`                    | ESLint prints nothing. Any warning fails the run (`--max-warnings 0`)                                                                                                                                                                           |
| `pnpm typecheck`               | The app prints "Types generated successfully" (`next typegen`) and then `tsc --noEmit` prints nothing. `@repo/eslint-config` is type-checked too                                                                                                |
| `pnpm test`                    | `Test Files 13 passed (13)` and `Tests 74 passed (74)`. jsdom prints one line, "Not implemented: navigation to another Document"; it is not a failure                                                                                           |
| `pnpm build`                   | "Next.js 16.4.6 (Turbopack)", static pages generated `(11/11)`, and the route table below with every route marked `○`                                                                                                                           |

```text
Route (app)
┌ ○ /
├ ○ /_not-found
├ ○ /about
├ ○ /apple-icon
├ ○ /icon.svg
├ ○ /opengraph-image
├ ○ /robots.txt
├ ○ /sitemap.xml
└ ○ /twitter-image

○  (Static)  prerendered as static content
```

These expectations come from the last full run on this machine (the logs Turborepo keeps in each workspace's `.turbo` folder), and `prettier --check .` was run again from the root for this section. Turborepo caches `format`, `lint`, `typecheck`, `test` and `build` (not `dev`): a repeated run with no changes says "cache hit" and replays the saved output, except for `format`, which prints its output only when it really runs (`"outputLogs": "new-only"` in root `turbo.json`). Add `--force` to run it again, for example `pnpm build --force`. If port 3000 is taken, `pnpm --filter next-adaptive exec next dev -p 3210` starts the dev server on another port; this is how the server used during the work was started.

Caching cannot be judged on the dev server, which always answers `Cache-Control: no-store`. To see the production behaviour, build, stop the dev server if it holds port 3000, and then start the production server:

```bash
pnpm --filter next-adaptive start
```

```bash
curl -sI http://localhost:3000/ | grep -i -E "cache-control|x-nextjs"
curl -s http://localhost:3000/ | grep -o "<h[1-6][ >]" | sort | uniq -c
curl -s -o /dev/null -w "%{http_code}\n" http://localhost:3000/ngrok-test
```

Expect `x-nextjs-prerender: 1`, `x-nextjs-cache: HIT` and `Cache-Control: s-maxage=31536000` (measured during the work), then one `<h1>`, five `<h2>` and thirteen `<h3>`, then `404`.

#### Manual walk-through

| Try this                                                                        | What should happen                                                                                                                                                                                                                                                                |
| ------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Resize the home page across 1024px                                              | Above it: three folder shortcuts in the hero and the phone with the 3D scene. Below it: a menu button instead, no phone, and no 3D download                                                                                                                                       |
| Resize across 768px                                                             | Project and timeline cards go from two columns to one. On `/about` the side panel disappears                                                                                                                                                                                      |
| The menu with the keyboard, below 1024px                                        | Tab reaches "Main menu" and never a link of the closed drawer. Enter or Space opens it and focus moves to "Close menu". Tab and Shift+Tab stay inside the drawer. Escape closes it and focus returns to the menu button ([screenshot](images/site-rewrite/after-menu-mobile.jpg)) |
| The two buttons above the tech stack                                            | Each press moves the row by one tile. At either end the button dims and stays focusable. Dragging and swiping also work, and tabbing through the tiles scrolls them into view                                                                                                     |
| A technology tile                                                               | On hover or focus it fills with the brand colour. It opens the technology's site in a new tab                                                                                                                                                                                     |
| The pause control above the logo strip, to the right of the "Built for" heading | The strip stops and the icon turns into a play icon; a second press starts it again. Hovering the strip pauses it for as long as the pointer stays                                                                                                                                |
| Hover the three boxes of a card's title bar                                     | The box changes colour (the close box turns purple) and shifts by one pixel while pressed                                                                                                                                                                                         |
| Minimise a project or timeline card                                             | The card folds down to its title bar, which now shows its name. The same button unfolds it                                                                                                                                                                                        |
| Close a card                                                                    | A dashed placeholder with the card's name and a "Reopen" button takes its place, and focus moves to that button. "Reopen" brings the card back ([screenshot](images/site-rewrite/after-window-states-desktop.jpg))                                                                |
| Maximise a card                                                                 | The content opens in a pop-up window over a dimmed page, with focus on its first button. Escape, either button of the pop-up, or a click on the dimmed page closes it                                                                                                             |
| Drag the pop-up by its title bar                                                | It follows the pointer and cannot leave the screen entirely. A double click on the bar centres it again ([screenshot](images/site-rewrite/after-window-popup-desktop.jpg))                                                                                                        |
| The About window                                                                | Minimise folds it to its title bar. Maximise lets it fill the screen edge to edge and the icon changes to two squares ([screenshot](images/site-rewrite/after-about-maximized-desktop.jpg)). Close leads to the home page                                                         |
| A wrong URL such as `/nope`                                                     | A small "Error 404" window that says "This folder is empty", with a "Back to home" link ([screenshot](images/site-rewrite/after-not-found-desktop.jpg))                                                                                                                           |
| "Reduce motion" in the operating system                                         | The logo strip stops and wraps onto rows, and its pause control disappears. The phone and the 3D scene are gone and the content takes the full width. The React mark stops spinning. The drawer and the pop-up appear without animation                                           |
| JavaScript off                                                                  | The whole page is still there. The limits are listed in 7.2                                                                                                                                                                                                                       |
| The browser console at 1024px or wider                                          | No errors once the scene has loaded                                                                                                                                                                                                                                               |

### 7.4 How to ship it

Nothing has been pushed. The steps below go from the local branch to production in order. Steps 4 to 8 describe services that have never seen this branch, so what they say to expect is not yet observed.

- [ ] **1. Decide the open content questions.** These are the owner's decisions; the content follows his LinkedIn profile and a fact-checked reading of his recent work.
  - Whether the product names "AMODA for Builders" and "Nomadden" may be named. They appear in `src/content/projects.ts`, `src/content/profile.ts` and `src/content/brands.ts`.
  - The hero line "a Software Engineer" (`src/content/profile.ts:31`); LinkedIn says Frontend Engineer, which is what `jobTitle` on line 32 already gives to search engines.
  - The About text that still calls the site "the second version of version 4" (`src/content/site-history.ts:19`).
  - `docs/HANDOFF.md` section 5 adds two smaller ones: the roles, tech stack and tools lists were inferred, and "College, Aug 2017 - Aug 2020" was carried over from the old site.
- [ ] **2. Commit this document and run the checks.** `AGENTS.md` and `docs/HANDOFF.md` already link to `docs/SITE-REWRITE-2026-12.md`, so it has to be in the branch. The pre-commit hook formats staged Markdown with Prettier; CI checks Markdown too, so a commit made without the hook needs `pnpm exec prettier --write docs` first. The commit message must be a Conventional Commit (for example `docs: ...`). Then run the six commands of 7.3 and make sure `git status` is clean.
- [ ] **3. Push the branch and open a pull request into `main`.**

  ```bash
  git push -u origin hot-main/FE-030
  ```

  `git log --oneline main..HEAD` lists what the pull request will contain. When this section was written it listed seven commits: the six commits of the work and `0f7e997`, which adds `AGENTS.md`, `docs/HANDOFF.md` and the screenshots. The commit of step 2 adds one more.

- [ ] **4. Watch the CI run.** The workflow runs on every pull request and on every push to `main`: one job on `ubuntu-latest` with a 15-minute limit and a read-only token, and a newer run for the same pull request or branch cancels the older one. Its steps are: check out; install pnpm at the version in `packageManager`; install Node from `.nvmrc` with the pnpm cache; `pnpm install --frozen-lockfile`; `pnpm exec prettier --check .`; `pnpm lint`; `pnpm typecheck`; `pnpm test`; `pnpm build`. Expect the same results as in 7.3. **Not verified:** the workflow has never run, and the action versions it names (`actions/checkout@v7`, `pnpm/action-setup@v6`, `actions/setup-node@v7`) were not checked against GitHub.
- [ ] **5. Read the Vercel preview build log and check the project settings.** **Not verified:** no Vercel build of this branch exists.

  | Setting or log line                                          | What it must be                                              | Why                                                                                                                                                                                                                                                                                                      |
  | ------------------------------------------------------------ | ------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
  | Root Directory                                               | `apps/next-adaptive`                                         | Unchanged. The workspace layout and the folder name were kept because the Vercel project points at this folder                                                                                                                                                                                           |
  | "Include files outside the root directory in the Build Step" | On                                                           | The lockfile, `pnpm-workspace.yaml` with its version catalog, and `tooling/*` now sit above the app. The app's `postcss.config.js` and `tsconfig.json` load packages from `tooling/*`                                                                                                                    |
  | Node.js version in the log                                   | 26.x                                                         | It comes from `"engines": { "node": "26.x" }` in `apps/next-adaptive/package.json`, because Vercel reads `engines` from the project's Root Directory and has retired Node 18 and 20                                                                                                                      |
  | Package manager in the log                                   | pnpm 10                                                      | Selected from the lockfile (`lockfileVersion: '9.0'`) and the pin `pnpm@10.34.9`. pnpm 10 and not 12, because Vercel's build image always carries pnpm 6 to 10, has 11 and 12 only where present and only by an explicit pin, and pnpm 12 writes a two-document lockfile that older versions cannot read |
  | Install and build commands                                   | No override that bypasses pnpm                               | The app's dependencies are `catalog:` and `workspace:*` references, which only pnpm resolves from the workspace root                                                                                                                                                                                     |
  | End of the build log                                         | "Next.js 16.4.6" and the route table of 7.3, every route `○` | A route marked `ƒ` would mean per-request rendering is back (D2)                                                                                                                                                                                                                                         |

- [ ] **6. Check the preview deployment.**
  - View the page source, or run the second `curl` line of 7.3 against the preview URL: the headings and the text must be in the HTML.
  - Check that the response is cached: `curl -sI <preview-url>/` twice. `cache-control` must no longer contain `no-store`, and `x-vercel-cache` must not stay at `MISS`; the old site answers `private, no-cache, no-store, max-age=0, must-revalidate` and `MISS`. **Not verified:** the exact values Vercel sends.
  - Check the link preview image by opening `<preview-url>/opengraph-image`: a 1200x630 picture. A link-preview checker pointed at the preview may show no picture before the merge, because `og:image` is built from `metadataBase` and stays on `https://www.williamtobing.com/opengraph-image`. The old site should not serve that path: in Next 14.2.4 a static image file keeps its extension in the route, so its image is at `/opengraph-image.png`. Next 16.4.6 moves only file-based images such as `twitter:image` to the preview host (`next/dist/lib/metadata/resolvers/resolve-opengraph.js`). **Not verified:** all of this was read from the source of the two Next.js versions, not observed.
  - Open `/about` and a wrong URL, and repeat the walk-through of 7.3 in Safari and Firefox if possible, since only Chromium was used so far.
- [ ] **7. Merge the pull request.** Vercel then builds `main` for production, and the CI workflow runs once more on the push to `main`.
- [ ] **8. Check production.** Repeat step 6 on `https://www.williamtobing.com`, and also open `/robots.txt`, `/sitemap.xml` and `/opengraph-image`. `/ngrok-test` must now return 404. A link-preview checker should now show the 1200x630 image.
- [ ] **9. Know how to roll back.** Either promote the previous production deployment in Vercel, which needs no build, or revert on `main` and let Vercel build the old code again: `git revert -m 1 <merge-commit>` for a merge commit, `git revert <commit>` for a squash merge.

#### What could not be verified from this machine

| Item                                              | State                                                                                     |
| ------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| GitHub Actions                                    | Never run. Action versions unchecked                                                      |
| Vercel build                                      | Never run. Node 26 and pnpm 10 selection, and the project settings, are unconfirmed       |
| Response headers on Vercel                        | Expected, not observed                                                                    |
| `og:image` and `twitter:image` hosts on a preview | Read from the source of Next 16.4.6, not observed                                         |
| Safari, Firefox, screen readers                   | Not tried                                                                                 |
| The "before" figures of the live site             | Taken during the work and not measured again for this section, which made no web requests |
| The cause given for D2                            | Read in the source of Next 14.2.4, not confirmed by experiment                            |
| D8 on the runtime of `main`                       | The 117 reports were measured with runtime 2.0.225 only                                   |

## 8. Review of the interactive windows

The window buttons were added after sections 1 to 7 were drafted, then reviewed by two independent
reviewers (correctness and accessibility), each finding checked by a second agent. Eighteen
findings were kept, none blocking. The fixes are in the commit "fix: tighten the pop-up window
after review".

Where sections 3 and 6 describe the windows, these later changes apply on top of what they say:
the control names are shorter, the left drag limit is 160px rather than 64px, a pop-up scrolls as
a whole under a sticky title bar, the page behind it does not scroll, and there are 76 tests
rather than 74.

| #   | Severity | Finding                                                                                                                          | Status               | Note                                                                                                                                                                                             |
| --- | -------- | -------------------------------------------------------------------------------------------------------------------------------- | -------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 1   | medium   | The page behind the modal pop-up still scrolls, and closing leaves the user somewhere else                                       | Fixed                | `html:has(dialog:modal) { overflow: hidden }` in `styles.css`.                                                                                                                                   |
| 2   | medium   | Dragging the pop-up past the right or bottom edge makes the dialog itself scrollable                                             | Fixed                | `overflow-clip` on the dialog.                                                                                                                                                                   |
| 3   | medium   | The page scrolls behind the open pop-up, and focus then returns to a button that is off screen                                   | Fixed                | Same fix as the row above.                                                                                                                                                                       |
| 4   | medium   | Dragging the pop-up past the right or bottom edge makes the dialog itself scrollable                                             | Fixed                | Same fix as the row above.                                                                                                                                                                       |
| 5   | low      | At the left clamp the only part of the window left on screen is its two buttons, so it cannot be grabbed again                   | Fixed                | The left limit keeps 160px of the window on screen (`KEEP_VISIBLE_LEFT`).                                                                                                                        |
| 6   | low      | A second pointer on the title bar hijacks the drag and the window jumps                                                          | Fixed                | The drag remembers its pointer id; a pop-up closed mid-drag clears the drag.                                                                                                                     |
| 7   | low      | A viewport resize or rotation while the pop-up is dragged can leave the window completely off-screen                             | Fixed                | The window re-centres on `resize` while it is open.                                                                                                                                              |
| 8   | low      | A double-click on a card's maximise button opens the pop-up and closes it again                                                  | Fixed                | The backdrop ignores a click whose `detail` is above 1.                                                                                                                                          |
| 9   | low      | The About window's max-width transition never runs                                                                               | Fixed                | The transition classes are removed.                                                                                                                                                              |
| 10  | low      | The console filter stays installed for the scene's whole lifetime and takes the blame for every console.error in the dev overlay | Left as is           | The filter stays installed while the scene is on the page. It only drops objects whose `type` is `Drawing`, so nothing else is hidden.                                                           |
| 11  | low      | Text inside the pop-up is pure black instead of the site's text colour                                                           | Fixed                | `text-bunker` on the dialog.                                                                                                                                                                     |
| 12  | low      | Test gaps: the filter's wiring is untested and the pop-up's native behaviour is only exercised through stubs                     | Partly               | Tests were added for a second pointer and for the double-click guard. The native dialog behaviour (focus trap, Escape, top layer) is still only checked by hand in Chromium.                     |
| 13  | low      | Home page keyboard load tripled: 39 new tab stops in a row, three long-named buttons before every card heading                   | Left: owner's choice | Each card adds three buttons to the tab order: 39 on the home page. Options if this should be reduced: a toolbar with arrow-key movement inside each title bar, or a skip link before each list. |
| 14  | low      | Pop-up content cannot be scrolled from the keyboard unless the browser makes scroll containers focusable                         | Fixed                | The window scrolls as a whole and its title bar is sticky.                                                                                                                                       |
| 15  | low      | Boxes that work and boxes that do nothing look identical, and the close link ignores Space                                       | Partly               | Boxes that do nothing are faded to 40%. The close link on the About and 404 windows still does not react to the Space key (it is a link).                                                        |
| 16  | low      | Moving the pop-up is pointer-drag only, and the double-click that recentres it is undiscoverable                                 | Left as is           | Moving the pop-up is pointer-only decoration: nothing depends on it, and closing and reopening centres it again.                                                                                 |
| 17  | low      | Control names: "larger window" is not larger on phones, and two pop-up buttons do the same thing under different names           | Fixed                | The names are now "Open … in a pop-up window", "Put back in the page" and "Close pop-up".                                                                                                        |
| 18  | low      | The About window's max-width transition never runs                                                                               | Fixed                | Same fix as above.                                                                                                                                                                               |

## 9. How this document was made

Sections 1 to 7 were each written by a separate AI agent working from `main` and from the branch,
and then checked statement by statement against the repository by a second agent, which made
127 corrections and removed what it could not confirm. The summary, the pictures
and section 8 were assembled afterwards; the sizes in the summary are read from the production
build at the time of assembly.

What no section could establish, because the branch has not been pushed or deployed:

- how the new build behaves on Vercel (build log, cache headers, the preview deployment);
- whether the CI workflow passes on GitHub's runners;
- anything in Safari, Firefox, on a real phone, or with a screen reader;
- field or throttled performance figures for either version.

## 10. Changes since this record was first written

Each later change gets an entry here: what changed, the before and after, and which earlier
statements it replaces. Newest first.

### 2 December 2026: pushed, with a pull request; the first CI run and the first Vercel build

No change to the site's code. The owner checked the result locally and asked for the push and the
pull request: https://github.com/williamtobing/turbo-project/pull/30. It is not merged, so the live site is still the old version.

| Item                             | Before                                      | After                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| -------------------------------- | ------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| The branch                       | Local only: no upstream and no pull request | `origin/hot-main/FE-030`, 19 commits ahead of `main` when the pull request was opened, with `main` unchanged since the branch was cut. GitHub reports it mergeable without conflicts                                                                                                                                                                                                                                                                           |
| The CI workflow                  | Had never run                               | Its first run passed: the job "Lint, typecheck, test and build" took 52 seconds                                                                                                                                                                                                                                                                                                                                                                                |
| Vercel                           | Had never built this code                   | The preview build passed on the first try. Its log was not read; that the install and the build went through says the project's settings fit the new layout (the lockfile and `tooling/*` above the app folder, pnpm 10, Node 26)                                                                                                                                                                                                                              |
| The preview deployment           | n/a                                         | `/`, `/about`, `/projects` and `/timeline` answer 200 from Vercel's prerender cache (`x-vercel-cache: PRERENDER`). The source of `/` is 251 kB and holds the page: 19 headings, 22 links, the five theme radio buttons and the start-up script. An unknown address answers 404 with the 404 page. `/sitemap.xml` is served, and `/opengraph-image` is a PNG of 48,293 bytes, the size of the local one. Its address is in Vercel's comment on the pull request |
| Other checks on the pull request | n/a                                         | A secret scan (GitGuardian) passed                                                                                                                                                                                                                                                                                                                                                                                                                             |
| The live site                    | The old version                             | The same: nothing changes there until the pull request is merged                                                                                                                                                                                                                                                                                                                                                                                               |

#### Earlier statements this replaces

- Section 2 ("Not changed, and still open") and section 6.7: "the CI workflow has never run" and "no Vercel deployment has been
  built with the new toolchain". Both have happened once, and passed.
- Section 7.2: the row "Nothing has run outside this machine".
- Section 7.4, the checklist: step 2 (commit this document) and step 3 (push and open a pull
  request) are done, step 4 (the CI run) passed, and steps 5 and 6 are done in part, as the table
  says. Step 1 (the open content questions) was not settled before the push and still stands
  before a merge. Steps 7 to 9 (merge, check production, roll back) are untouched.

#### Still open

- On the preview, nothing was looked at in a browser: no click-through, no other browser, no real
  phone, and no link-preview checker for the share image. Only the responses were read.
- The Vercel build log was not read.

### 2 December 2026: five colour themes from the one palette

Commit `a4d2ff7`, "feat: let visitors pick a colour theme made from the palette". The owner asked for
a more refreshing view that keeps the current colour palette, made by mixing and varying the colours
he already uses, with a selector in the bottom bar so a look can be chosen. He looked at the five
themes the same day and said they look good.

The page in the four new themes (the fifth, Classic, is the look in every other "after" picture of this document, apart from the two window pages below):

| Lavender                                                  | Sky                                                  |
| --------------------------------------------------------- | ---------------------------------------------------- |
| ![](images/site-rewrite/after-theme-lavender-desktop.jpg) | ![](images/site-rewrite/after-theme-sky-desktop.jpg) |

| Sand                                                  | Sunny                                                  |
| ----------------------------------------------------- | ------------------------------------------------------ |
| ![](images/site-rewrite/after-theme-sand-desktop.jpg) | ![](images/site-rewrite/after-theme-sunny-desktop.jpg) |

The window pages follow the theme too. Recent projects in Lavender, the timeline in Sunny:

|                                                                    |                                                                 |
| ------------------------------------------------------------------ | --------------------------------------------------------------- |
| ![](images/site-rewrite/after-theme-lavender-projects-desktop.jpg) | ![](images/site-rewrite/after-theme-sunny-timeline-desktop.jpg) |

The selector, in the bar at the bottom of the footer, enlarged. Classic is chosen:

![The theme selector in the footer's bottom bar](images/site-rewrite/after-theme-picker.png)

Six earlier pictures that show the footer were taken again with the new bottom bar:
`after-home-desktop.jpg`, `after-home-mobile.jpg`, `after-about-desktop.jpg`,
`after-about-mobile.jpg`, `after-about-maximized-desktop.jpg` and `after-timeline-desktop.jpg`. The
other pictures do not show the bar and are unchanged.

#### The themes

A theme does not bring a colour. It decides which colour of the palette plays each of three roles:

| Role      | Class        | What it colours                                                                                                                                                                                                          |
| --------- | ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `surface` | `bg-surface` | The page behind everything: the home page, the area around the window on `/about`, `/projects` and `/timeline`, the 404 page                                                                                             |
| `chrome`  | `bg-chrome`  | Every box that does not name a fill: window title bars, the toolbar and status bar of the explorer window, the role chips, the menu button, the code window on the phone. Also the title-bar buttons and the menu drawer |
| `paper`   | `bg-paper`   | The inside of a window: the cards, the pop-up, the explorer window's list and pane, the 404 window. Also the icon cell of a role chip, the drawer's close button, and a minimise or maximise button under the pointer    |

| Theme    | Surface                | Chrome                    | Paper                  |
| -------- | ---------------------- | ------------------------- | ---------------------- |
| Classic  | `my-white` `#eaeeff`   | `portage` `#879be8`       | `chalky` `#e8d487`     |
| Lavender | `my-white` `#eaeeff`   | `dull-lavender` `#a387e8` | `pure-white` `#ffffff` |
| Sky      | `pure-white` `#ffffff` | `sky-blue` `#87cbe8`      | `my-white` `#eaeeff`   |
| Sand     | `chalky` `#e8d487`     | `portage` `#879be8`       | `my-white` `#eaeeff`   |
| Sunny    | `pure-white` `#ffffff` | `chalky` `#e8d487`        | `my-white` `#eaeeff`   |

Classic is the default and uses the colours the site had before this change.

Two limits shaped the list, and a test holds both:

- **The page stays light.** Text in `bunker`, the accent `daisy-bush` and the muted `bright-gray` sit
  directly on the surface and on the paper. On `portage` or `dull-lavender` the last two fall below
  the 4.5:1 that [WCAG 2.2, 1.4.3](https://www.w3.org/TR/WCAG22/#contrast-minimum) asks of body
  text (`bright-gray` on `portage` is 3.5:1). So `portage` and `dull-lavender` can only be chrome. The five themes use `my-white`, `pure-white` and `chalky` for surface and paper; `sky-blue` would pass too (`bright-gray` on it is 5.2:1) but is used as chrome only.
- **The three roles differ within a theme.** A title bar has to show against the page and against
  the window's body, and a minimise or maximise button turns from chrome to paper under the
  pointer.

#### Before and after

| Item                                        | Before                                                                                                                                                                                                   | After                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| ------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Looks                                       | One                                                                                                                                                                                                      | Five, chosen by the visitor                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| Colours in the palette                      | 14                                                                                                                                                                                                       | 15. `sky-blue` `#87cbe8` is back: it was `skyBlue` in the 2023 palette and the rewrite dropped it as unused. No colour is new                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| How a component names these colours         | By palette colour: `bg-my-white`, `bg-portage`, `bg-chalky`                                                                                                                                              | By role: `bg-surface`, `bg-chrome`, `bg-paper`. The roles are three more variables in `@theme`, each pointing at a palette colour                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| The box's `tone` option                     | `portage` (default), `chalky`, `white`                                                                                                                                                                   | `chrome` (default), `paper`, `white`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| Where a theme is defined                    | n/a                                                                                                                                                                                                      | One rule per theme in `src/app/styles.css`, `[data-theme='<id>']`, that sets the three role variables; the id and the name in `src/config/themes.ts`                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| Where the theme is chosen                   | n/a                                                                                                                                                                                                      | Five swatches in the footer's bottom bar, labelled "Theme": at the right from `md` (768px) up, centred under the credit line below it. A swatch is a tiny window drawn in its own theme: its page colour around a title bar and a body                                                                                                                                                                                                                                                                                                                                                     |
| What the selector is                        | n/a                                                                                                                                                                                                      | A radio group named "Theme" with one native radio button per theme, named Classic, Lavender, Sky, Sand, Sunny. Tab reaches the chosen one; the arrow keys move to and choose the next                                                                                                                                                                                                                                                                                                                                                                                                      |
| How a swatch is built                       | n/a                                                                                                                                                                                                      | A `<label>` around the radio button. The radio button is visually hidden (`sr-only`) and the drawn window is `aria-hidden`, so a screen reader gets the name from hidden text in the label. The label also has `title`, so the pointer shows the theme's name as a tooltip: the only visible name a swatch has. The swatch has a 2px `gray-chateau` border that turns white under the pointer, and the pointer becomes a hand. The five radio buttons share `name="theme"`; the group takes its name from the visible word "Theme" through `aria-labelledby`                               |
| How the chosen swatch is marked             | n/a                                                                                                                                                                                                      | A `chalky` ring with a dark gap around it, so it shows whatever colours the swatch has. With keyboard focus the gap turns white. Both fit in the 4px the bar leaves around a swatch, so nothing is cut off at the end of the page. The two gap colours are two classes for one property; that is safe here because the focus class names both states (`peer-checked:peer-focus-visible:…`), which makes it the more specific one whatever the order of the stylesheet                                                                                                                      |
| Size of a swatch                            | n/a                                                                                                                                                                                                      | 32 by 24px, 10px apart: above the 24 by 24px of [WCAG 2.2, 2.5.8](https://www.w3.org/TR/WCAG22/#target-size-minimum)                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| How the choice is kept                      | n/a                                                                                                                                                                                                      | The theme's id under the key `theme` in `localStorage`. It is the first thing the site stores in the browser. Nothing is sent anywhere, and there is still no cookie                                                                                                                                                                                                                                                                                                                                                                                                                       |
| How the theme reaches the page              | n/a                                                                                                                                                                                                      | `data-theme` on `<html>`. The server always renders `classic`; a one-line script, the first thing the root layout puts in `<body>` (in the built HTML only an empty hidden `<div>` of Next.js's own comes before it, and no content does), swaps in the stored id before anything is painted, so a returning visitor sees no flash. The script's text is built from the list of themes and the storage key, so a new theme reaches it without an edit                                                                                                                                      |
| What the script accepts                     | n/a                                                                                                                                                                                                      | Only one of the five ids. Anything else in storage is ignored, and so is storage that throws                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| React and the attribute                     | n/a                                                                                                                                                                                                      | `<html>` has `suppressHydrationWarning`, because the attribute may differ from what the server rendered. React does not touch it afterwards: it survives moving between pages. Should a failed hydration make React render `<html>` again with the default, the store puts the remembered theme back as soon as the selector mounts                                                                                                                                                                                                                                                        |
| A second tab                                | n/a                                                                                                                                                                                                      | Follows the choice made in the first one, through the `storage` event: the page and the selector both change. If the storage is cleared, the key removed or an unknown value written, the other tabs go back to Classic; a change to any other key is ignored. The store listens only while a selector is mounted, so the 404 page, which has none, does not follow another tab: it shows the new theme the next time it is loaded                                                                                                                                                         |
| Coming back to a page                       | n/a                                                                                                                                                                                                      | The selector and the page agree. The radio buttons have `autocomplete="off"`, so the browser does not restore a choice of its own; a page that returns from the back/forward cache reads the remembered theme again (`pageshow`)                                                                                                                                                                                                                                                                                                                                                           |
| With storage blocked                        | n/a                                                                                                                                                                                                      | The theme still changes; it lasts until the page is loaded afresh                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| With JavaScript off                         | n/a                                                                                                                                                                                                      | The page is in Classic and the selector is not shown (`noscript:hidden`, the media query `scripting: none`). Its radio buttons would still move, and change nothing. Without the selector the bottom bar is only the credit line in its new padding: 24px tall from `md` up (32px before) and 56px at 390px wide (48px before)                                                                                                                                                                                                                                                             |
| With forced colours (Windows High Contrast) | n/a                                                                                                                                                                                                      | The selector is not shown (`forced-colors:hidden`), and the bar is as tall as with JavaScript off. The system sets every background there, so a theme has nothing to show, and the ring that marks the chosen swatch is a box shadow, which that mode does not draw                                                                                                                                                                                                                                                                                                                        |
| The 404 page                                | n/a                                                                                                                                                                                                      | Follows the chosen theme. It has no footer, so it has no selector                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| What does not follow the theme              | n/a                                                                                                                                                                                                      | The footer (so that the swatches read the same in every theme), the brand tiles, the phone's body and the background and text of its screen, the white tiles and chips, all text colours, the focus ring, the selection colour, the share image and the browser's `theme-color`. Also the hover fills of the white buttons: `chalky` on "Reopen" and on the phone's pause button, `my-white` on the 404 page's "Back to home". In some themes that fill is the colour behind the button ("Reopen" in Sand; "Back to home" in Sky, Sand and Sunny); the border and the shadow still mark it |
| Classic compared with before                | n/a                                                                                                                                                                                                      | The same colours everywhere, at rest and on hover, except one hover that changed in every theme: a row of the timeline's table now darkens (`bunker` at 10%) where it used to lighten (white at 50%), because on white paper white would not show                                                                                                                                                                                                                                                                                                                                          |
| Hover on a title-bar button                 | Minimise and maximise turn `chalky`; close turns `daisy-bush` with a white icon. The close box carried both hover fills, and which one showed depended on the order of the two classes in the stylesheet | Minimise and maximise turn the paper colour; close still turns `daisy-bush` with a white icon, in every theme. Each box carries exactly one hover fill, and a test holds that                                                                                                                                                                                                                                                                                                                                                                                                              |
| The footer's bottom bar, from `md` up       | One centred line: "Built by … The source code is available on GitHub."                                                                                                                                   | The line at the left, the selector at the right. Still 32px tall while the selector is shown, so the page heights measured in section 3 hold: the footer is 168px at 1440 by 900                                                                                                                                                                                                                                                                                                                                                                                                           |
| The bottom bar below `md` (768px)           | The line, centred, on two rows: 48px at 390px wide                                                                                                                                                       | The line, and the selector centred under it: 92px at 390px wide. A phone page is 44px taller: the home page 5,128px and About 1,356px at 390px wide                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| The bar's alignment                         | n/a (centred)                                                                                                                                                                                            | Its content lines up with the footer's content above it                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| The bar's padding                           | `px-4` on the bar itself and `py-2` on the line: 8px above and below at every width                                                                                                                      | `px-4` moved to the box inside the bar, which is `max-w-7xl` like the footer's box above it; that is what lines the two up. Below `md`: `py-3` and a 12px gap (`gap-y-3`) between the line and the selector, 12 + 32 + 12 + 24 + 12 = 92px at 390px wide. From `md` up: `md:py-1`, 4px above and below the 24px swatches, and at least 24px (`gap-x-6`) between the line and the selector. The line is centred below `md` and `md:text-left` from there                                                                                                                                    |
| `data-testid` prefixes                      | `btn`, `lnk`, `chk`, `dlg`                                                                                                                                                                               | Also `rbtn`, a radio button: `rbtnThemeClassic_Footer` to `rbtnThemeSunny_Footer`. The name part is made from the theme's id (`sky` gives `ThemeSky`), never from its display name, so renaming a theme does not change its test id. The test that checks every page accepts the new prefix                                                                                                                                                                                                                                                                                                |
| Client Components                           | Five: menu drawer, carousel, window card, page window, the phone's greeting                                                                                                                              | Six: also the theme selector, `src/components/layout/theme-picker.tsx`. It imports the theme list from `src/config`, which has no Zod in it                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| What the server sends for `/`               | 246.5 kB (50.4 kB gzip), measured on `e23d608`                                                                                                                                                           | 250.8 kB (52.1 kB gzip). Every page grew by 4.3 to 4.7 kB (0.8 to 1.7 kB gzip): the selector and the script. `/about` is 70.8 kB (10.4 kB gzip), `/projects` 84.1 kB (13.0 kB), `/timeline` 62.6 kB (9.4 kB)                                                                                                                                                                                                                                                                                                                                                                               |
| First-load JavaScript (gzip)                | 159.7 kB for `/`; 141.7 kB for `/about`, `/projects` and `/timeline`, measured on `e23d608`                                                                                                              | 160.6 kB for `/`; 142.4 kB for the other three: 0.8 kB more                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| Routes                                      | All static                                                                                                                                                                                               | All static. The theme is never read on the server                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| Requests to other hosts                     | None                                                                                                                                                                                                     | None                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| `src/app/styles.css`                        | 79 lines                                                                                                                                                                                                 | 130 lines                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| Tests                                       | 98 in 15 files                                                                                                                                                                                           | 135 in 19 files                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |

#### How it is put together

The roles sit beside the palette, and a theme is a rule that points them elsewhere:

```css
@theme {
  --color-surface: var(--color-my-white);
  --color-chrome: var(--color-portage);
  --color-paper: var(--color-chalky);
}

@layer base {
  [data-theme='sky'] {
    --color-surface: var(--color-pure-white);
    --color-chrome: var(--color-sky-blue);
    --color-paper: var(--color-my-white);
  }
}
```

- A value in a plain `@theme` block becomes a variable on `:root` and a utility that refers to it
  ([Tailwind CSS: theme variables](https://tailwindcss.com/docs/theme)), so `bg-surface` compiles
  to `background-color: var(--color-surface)` and picks up whatever the nearest `data-theme`
  says. That is also how a swatch shows its own theme: each swatch carries `data-theme` itself.
- The five rules are in `@layer base`. Tailwind puts the `@theme` variables on `:root` in its
  `theme` layer, which comes first; `:root` and `[data-theme='sky']` are equally specific, so the
  later layer is what lets the rule win on `<html>`. Classic has a rule of its own although it
  repeats the `@theme` values: its swatch must show Classic inside a page that is in another theme.
- The selector reads and writes the theme through `src/lib/theme-store.ts`, a small store for
  React's [`useSyncExternalStore`](https://react.dev/reference/react/useSyncExternalStore). The
  attribute on `<html>` is the one source of truth; `localStorage` only remembers it. On the server
  and during hydration the store answers "classic", so the markup matches, and the selector moves
  to the stored theme right after.
- `suppressHydrationWarning` covers the attributes of the one element it is on
  ([React: suppressing unavoidable hydration mismatch errors](https://react.dev/reference/react-dom/client/hydrateRoot#suppressing-unavoidable-hydration-mismatch-errors)).
- No theme library. The store is about 100 lines, adds no dependency, and the start-up script is
  rendered by the root layout, a Server Component, so React never renders a `<script>` in the
  browser.

#### New files

| File                                     | What it is                                                                                                     |
| ---------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| `src/config/themes.ts`                   | The list of themes (id and name), the default, the storage key, the check `isThemeId`, and the start-up script |
| `src/lib/theme-store.ts`                 | Reads, sets and remembers the theme, and tells the selector when it changes                                    |
| `src/components/layout/theme-picker.tsx` | The selector: a Client Component, placed in the footer's bottom bar by `site-footer.tsx`                       |

Changed: `src/app/styles.css` (the colour, the roles, the five rules), `src/app/layout.tsx` (the
attribute and the script), `src/components/layout/site-footer.tsx` (the bar), and the components
that named the three colours: `neu-box-variants.ts`, `window-controls.tsx`, `window-card.tsx`,
`page-window.tsx`, `site-menu.tsx`, `roles.tsx`, `not-found.tsx`, `page.tsx`; and `timeline-list.tsx` (the row hover).

#### Tests

37 new tests in four new files; the count went from 98 in 15 files to 135 in 19.

- `src/config/themes.test.ts` (19 tests) reads `styles.css` and holds the theme list and the
  stylesheet together: ids and names are unique, an id is lowercase letters only, and the default is one of the ids; there is exactly one rule per theme and none for a theme that is not listed; a rule points the three role variables, and no other colour variable, at palette colours, each a different one (a declaration of another kind inside a rule would not be noticed); no two themes look the same; the roles in `@theme` are those of
  the default theme. For every theme it computes the WCAG contrast of `bunker`, `daisy-bush`
  and `bright-gray` on the surface and on the paper (at least 4.5:1), of `bunker` on the chrome
  (4.5:1) and of `daisy-bush` on the chrome (3:1, the large current-page link in the menu
  drawer). `isThemeId` accepts `sky` and rejects `Sky`, `null` and `undefined`. It also runs the start-up script: a remembered theme is applied, an unknown one and an empty storage are ignored, blocked storage raises no error, and the script's text contains no `<`, so it cannot close its own `<script>` tag.
- `src/lib/theme-store.test.ts` (8 tests): reading the theme with the default as fallback; the
  server's answer; applying, remembering and notifying; blocked storage; following another tab,
  ignoring other keys, and a cleared storage; putting the remembered theme back when the
  attribute was reset; leaving it alone when nothing valid is remembered; catching up on return
  from the back/forward cache, and only then.
- `src/components/layout/theme-picker.test.tsx` (7 tests): a radio group named "Theme" with a
  named radio button per theme and the default chosen; starting on the theme the page already
  has; a click applies and remembers the theme; each swatch is drawn with the role classes inside
  its own `data-theme`; the two classes that hide it; `autocomplete="off"`; the focus mark's
  class names both states.
- `src/components/ui/window-controls.test.tsx` (3 tests): the hover fill of each box; never two
  hover fills on one box; a box with nothing to do is decoration.
- `src/app/test-ids.test.tsx` accepts the `rbtn` prefix (still 5 tests).

While writing them, three were broken on purpose to see the tests fail: a second rule for a theme, a stray colour variable inside a rule, and the start-up script without its `try`.

#### Earlier statements this replaces

- Sections 1.7, 2 ("Tailwind CSS 3 to 4") and 6: "14 colours" in `styles.css`, and `skyBlue` listed
  as dropped. There are 15, and `sky-blue` is in use again; `mirage` is still gone.
- The sizes this document gave until now (241 kB of HTML for `/`, 156 kB and 139 kB of first-load
  JavaScript, 77 kB and 55 kB for `/projects` and `/timeline`) had been measured a few commits
  before `e23d608` and were about 3 to 6 kB low by then. The "before" figures in the table above were
  measured on a fresh build of `e23d608`, the "after" figures on `a4d2ff7`, both the same way: the
  built HTML file, and the scripts it references without the `nomodule` polyfill, gzip level 9.
  The line under the summary about the size of the whole diff was out of date in the same way.
- Section 2: `@theme` in `styles.css` has 18 `--color-*` variables, not 14: the 15 colours and the
  three roles. Fifteen colours are kept and twelve dropped, not fourteen and thirteen. The "Base
  styles" table lacks the five theme rules, which are in `@layer base`. The file's line count in
  section 1.9 (74) is older still.
- Sections 1.1, 1.5 and 6: five files with `'use client'`, four Client Components on the home page
  and one on `/about`. There are six files now, of 38 non-test `.tsx` files. `theme-picker.tsx`
  sits in `SiteFooter`, so it is one more Client Component on `/`, `/about`, `/projects` and
  `/timeline`, and brings `src/config/themes.ts` and `src/lib/theme-store.ts` into the browser's
  bundle; the 404 page still has none. `site-footer.tsx` is 67 lines, not 58.
- Section 1.5: "The old root layout set `suppressHydrationWarning` on `<body>`; the new one does
  not." `<body>` still has none, but `<html>` now carries it, for the `data-theme` attribute.
- Section 3: the box's `tone` option is `chrome`, `paper`, `white`, not `portage`, `chalky`, `white`;
  "the palette … unchanged" still holds, but a window's bar and body are no longer always `portage`
  and `chalky`; the About page on a 390 by 844 phone is 1,356px tall.
- Sections 3 and 5.1: a title-bar button is the chrome colour at rest and the paper colour on
  hover, not always `portage` and `chalky`; the menu drawer is the chrome colour and its close box
  the paper colour, not always purple and yellow. The contrast figures given there are those of
  Classic. On the drawer and on a title bar, `bunker` is 6.72:1 in Classic and Sand, 6.13:1 in
  Lavender, 10.00:1 in Sky and 12.10:1 in Sunny; the drawer's current page in `daisy-bush`, which
  is large text, is 4.28:1, 3.90:1, 6.36:1 and 7.70:1. Text in `bunker` inside a window is 12.10:1
  in Classic, 17.89:1 in Lavender and 15.48:1 in the other three.
- Section 6: the table of `data-testid` prefixes has a fifth row, `rbtn`, with 5 on every page that
  has the footer; the counts of tests and test files.
- Section 7: "No security headers" still holds. A Content-Security-Policy would now have to allow
  one more inline script, the one that applies the theme.

#### Still open

- No dark theme, and no theme with a strongly coloured page: both need roles for text, the accent
  and the hard shadows first.
- The 404 page has no selector, and one that is open in another tab keeps its theme until it is
  loaded again.
- For a returning visitor with another theme the page is right from the first paint, but the ring
  in the selector sits on Classic until the scripts have run, because the server's HTML always
  marks Classic as chosen.
- A click on a swatch before the scripts have run moves the ring and changes nothing.
- Checked in Chromium only: the themes, the selector with mouse and keyboard, a second tab, moving
  between pages and back, JavaScript off, forced colours, and widths of 320, 390, 768 and 1440px.

### 2 December 2026: recent projects and the timeline as pages in the window

Three commits. The owner asked for two more entries in the window's side list, beside Home and About,
each showing in the right-hand pane the same content as the home page shows in that section.

- `503354d`, "feat: give recent projects and the timeline their own pages in the window": the two
  routes and the shared window layout. This first version put the home page's window cards in the
  pane.
- `a7d5030`, "feat: show projects and the timeline as folder contents, not windows": the owner
  rejected windows inside a window: the content is the same, he said, but that does not mean the
  home page's window style comes with it, and a window nested inside a window is weird. The pane
  now shows the content the way a folder would.
- `364c42b`, "fix: small defects found in review of the window pages": what a review of the two
  commits found (the last four rows of the table).

The table describes the result after all three commits.

![Recent projects as folders in the window](images/site-rewrite/after-projects-desktop.jpg)
![The timeline as a details list in the window](images/site-rewrite/after-timeline-desktop.jpg)

| Item                                         | Before (as sections 1 to 9 describe)                                              | After                                                                                                                                                                                                                                           |
| -------------------------------------------- | --------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Entries in the window's list                 | Home, About                                                                       | Home, About, Recent projects, Timeline                                                                                                                                                                                                          |
| What an entry is                             | A link to a page                                                                  | The same: each entry is a page with its own address, in the server-rendered HTML, working without JavaScript                                                                                                                                    |
| Routes                                       | `/`, `/about`                                                                     | `/`, `/about`, `/projects`, `/timeline`; all static                                                                                                                                                                                             |
| `/projects`                                  | Did not exist                                                                     | The four projects as folders. A folder row shows an arrow, a folder icon, the name, and the kind and period on the right. Opened, it shows what the product is, what I did on it as one line per point with a file icon, and the stack as chips |
| How a folder opens                           | n/a                                                                               | It is a native `<details>` element: a click or the keyboard opens and closes it without JavaScript; the arrow turns and the icon changes to an open folder. All four start open, so the page reads like the home section                        |
| `/timeline`                                  | Did not exist                                                                     | The nine entries as an explorer's details view: a table with the columns Name, Period and Status. Jobs have a briefcase icon; the entry without an organisation (the years of study) a graduation cap                                           |
| Timeline status                              | n/a                                                                               | "In progress..." in bold for the entry with no end month, "Finished" for the others. The column is left out below the `sm` breakpoint (640px), where the period already says it                                                                 |
| What is not there                            | n/a                                                                               | No cards, no title-bar buttons and no pop-ups inside the pane. A test asserts for the folder list that it has no minimise button and no `<dialog>`                                                                                              |
| Status bar                                   | The window had none                                                               | A bar along the bottom of the window: "4 folders", "9 items". The About window has none                                                                                                                                                         |
| Where the content comes from                 | n/a                                                                               | The same content files as the home page (`src/content/projects.ts`, `src/content/experience.ts`), so the two cannot disagree; only the presentation differs                                                                                     |
| The home page                                | Projects and Timeline as window cards                                             | Unchanged                                                                                                                                                                                                                                       |
| The window layout                            | Written out inside `src/app/about/page.tsx`                                       | One shared Server Component, `src/components/layout/explorer-window.tsx`, used by all three window pages                                                                                                                                        |
| Where the list of pages lives                | Two links written out in the About page                                           | `navItems` in `src/content/navigation.ts`, each with an icon; the phone menu and the sitemap read the same list                                                                                                                                 |
| The list on screens below `md` (768px)       | Hidden                                                                            | Shown across the top of the window, wrapping onto a second row                                                                                                                                                                                  |
| The list from `md` up                        | A column on the left, at least 128px wide                                         | The same column, at least 176px wide to fit "Recent projects"                                                                                                                                                                                   |
| Phone menu (home page)                       | Home, About, LinkedIn, GitHub                                                     | Home, About, Recent projects, Timeline, LinkedIn, GitHub                                                                                                                                                                                        |
| Sitemap                                      | 2 URLs                                                                            | 4 URLs                                                                                                                                                                                                                                          |
| Page title, description, canonical           | n/a                                                                               | Each new page has its own: "Recent projects" and "Timeline", with `/projects` and `/timeline` as canonical URLs                                                                                                                                 |
| Headings on the new pages                    | n/a                                                                               | The window title is the `h1`. On `/projects` each folder name is an `h2`. `/timeline` has no further headings: it is one table with a caption                                                                                                   |
| Client-side JavaScript for the pane          | n/a                                                                               | None: both panes are Server Components                                                                                                                                                                                                          |
| `data-testid`s                               | n/a                                                                               | Folder rows: `btnFolder<Id>_Projects`. The test that checks every page now also covers `summary` elements                                                                                                                                       |
| Icons                                        | 23                                                                                | 28: `briefcase-line`, `history-line`, `folder-open-line`, `file-text-line`, `graduation-cap-line`                                                                                                                                               |
| Tests                                        | 79 in 12 files                                                                    | 98 in 15 files                                                                                                                                                                                                                                  |
| Sizes                                        | n/a                                                                               | `/projects`: 77 kB of HTML (11 kB gzip); `/timeline`: 55 kB (8 kB gzip); 139 kB of first-load JavaScript (gzip) each, the same as `/about`                                                                                                      |
| The timeline's period on very narrow screens | n/a                                                                               | Below 400px the period may break after the dash, so it stays inside the window down to 320px; a date itself never breaks. The pane scrolls sideways as a last resort for very large text                                                        |
| A project's period for screen readers        | n/a                                                                               | Read out. Only the kind is hidden on the row, because it is already read with the folder's name                                                                                                                                                 |
| The list of pages for assistive technology   | `aria-label="Folders"` on the About page                                          | `aria-label="Pages"` on all three window pages                                                                                                                                                                                                  |
| A maximised window's border                  | Kept its border, because the class removing it lost to the box's own border class | No border                                                                                                                                                                                                                                       |

#### New files

| File                                                     | What it is                                                                           |
| -------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| `src/components/layout/explorer-window.tsx`              | The window with its toolbar, the list of pages, the pane and the optional status bar |
| `src/app/projects/page.tsx`, `src/app/timeline/page.tsx` | The two routes: metadata and the pane's content                                      |
| `src/app/projects/_components/project-folders.tsx`       | The folder tree                                                                      |
| `src/app/timeline/_components/timeline-list.tsx`         | The details list                                                                     |

`src/components/ui/page-window.tsx` gained a `statusBar` prop, and its body stacks below `md` so the
list of pages can lie above the pane.

#### Tests

- `src/components/layout/explorer-window.test.tsx` (8 tests): the title as heading and in the
  address bar; every page listed as a link, in order; the current page marked, once, for each of
  the four; the status bar only when a status is given; the test ids of the links.
- `src/app/projects/_components/project-folders.test.tsx` (5 tests): one open folder per project
  with its contents; two folders with the same product name told apart by their kind; the kind and
  period on the row; the period readable by a screen reader; nothing that looks like a window
  inside the window.
- `src/components/ui/page-window.test.tsx` gained a test for the status bar: shown when given,
  folded away with the window (5 tests in all).
- `src/app/timeline/_components/timeline-list.test.tsx` (3 tests): a table with a row per entry and
  a header per column; periods with machine-readable months and "Present"; the status text.
- `src/app/test-ids.test.tsx` renders the two new pages as well (5 tests in all).

#### Earlier statements this replaces

- Sections 1 and 5: the list of routes and of sitemap URLs.
- Section 3: "the About page" as the only page drawn as a window; the side list having two
  entries, being named "Folders" and being hidden below `md`; the phone menu's links; the note
  that a maximised About window keeps its border.
- Section 4: `navigation.ts` listing two pages.
- Section 5: `aria-label="Folders"` on the About page's list. It is `aria-label="Pages"` now, on
  all three window pages.
- Section 6: the row counts of the test table; `src/app/about/page.tsx` as the home of the window
  markup; the number of icons.

#### Still open

- The home page still shows both sections as well, as window cards. Whether they should stay
  there, be shortened, or link to the new pages is the owner's call.
- The folders start open. Starting them closed would look more like a folder but hide the content
  until clicked.
- Checked in Chromium only.

### 2 December 2026: the phone says hello

Commit `f2e42b1`, "feat: greet visitors on the phone with a rotating hello". The owner asked for
the phone's screen to greet the visitor the way a new phone's first screen does: "hello" in many
languages, one after another, without end, with hello in TypeScript, JavaScript, CSS and HTML mixed
in. It replaces the 3D scene that sections 1 to 9 describe.

![The phone on a spoken greeting](images/site-rewrite/after-phone-greeting.jpg)
![The phone on a code greeting](images/site-rewrite/after-phone-code-greeting.jpg)

| Item                         | Before (as sections 1 to 9 describe)                                                | After                                                                                                                                                                                                                                                  |
| ---------------------------- | ----------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| On the phone's screen        | A 3D character drawn by the Spline runtime (`src/app/_components/spline-scene.tsx`) | One greeting at a time (`src/app/_components/hello-screen.tsx`)                                                                                                                                                                                        |
| What it says                 | Nothing                                                                             | 22 greetings: 18 spoken languages (English, Indonesian, Japanese, Batak, Spanish, Korean, French, Chinese, German, Hindi, Italian, Arabic, Portuguese, Russian, Thai, Vietnamese, Turkish, Filipino) and 4 in code (TypeScript, JavaScript, CSS, HTML) |
| Where the text lives         | A scene URL in the component                                                        | `src/content/greetings.ts`, validated by Zod                                                                                                                                                                                                           |
| How a greeting looks         | n/a                                                                                 | Spoken: the word at 60px, alternately purple and near-black, with the language's English name under it. Code: a few lines in a small editor window titled `hello.ts`, `hello.js`, `hello.css` or `hello.html`                                          |
| Timing                       | The scene animated continuously                                                     | A word stays 2.2 s, code 4.2 s; a 700 ms fade between them                                                                                                                                                                                             |
| Pause                        | None                                                                                | A pause/play button on the screen (`btnPauseGreetings_Home`), as WCAG 2.2.2 asks of content that keeps changing                                                                                                                                        |
| Reduced motion               | The phone was hidden altogether                                                     | The phone is shown; the rotation starts paused and, if played, changes without a fade                                                                                                                                                                  |
| Without JavaScript           | An empty screen                                                                     | "Hello", "English"                                                                                                                                                                                                                                     |
| Screens below `lg` (1024px)  | No phone                                                                            | No phone (unchanged)                                                                                                                                                                                                                                   |
| Assistive technology         | The whole phone was `aria-hidden`                                                   | The frame and the rotation are hidden; one sentence says "Hello, in 22 languages."; the button has a name that follows its state. Spoken greetings carry `lang` and `dir`                                                                              |
| JavaScript for it            | The Spline runtime, about 2 MB, fetched on demand from another host                 | Part of the page's own script; the build has 11 script files in total                                                                                                                                                                                  |
| Requests to other hosts      | The scene file and the runtime's WebAssembly, from Spline's hosts                   | None. A desktop visit to the built site requested nothing outside its own origin                                                                                                                                                                       |
| If it fails to load          | An error boundary showed the site's mark instead                                    | Nothing to fail                                                                                                                                                                                                                                        |
| Console                      | 117 reports from the runtime, hidden by a filter                                    | Nothing to report                                                                                                                                                                                                                                      |
| Dependencies                 | `@splinetool/react-spline` 4.2.0, `@splinetool/runtime` 2.0.225                     | Removed                                                                                                                                                                                                                                                |
| ESLint                       | A file-scoped exception to `no-console` for the filter                              | Removed; `no-console` has no exception                                                                                                                                                                                                                 |
| Client Components            | `site-menu`, `carousel`, `window-card`, `page-window`, `spline-scene`               | `site-menu`, `carousel`, `window-card`, `page-window`, `hello-screen`                                                                                                                                                                                  |
| Tests                        | 76 in 13 files                                                                      | 79 in 12 files                                                                                                                                                                                                                                         |
| Home page HTML               | 222 kB                                                                              | 240 kB (49 kB gzip): all 22 greetings are in the markup                                                                                                                                                                                                |
| First-load JavaScript (gzip) | 160 kB for `/`, 140 kB for `/about`                                                 | 156 kB for `/`, 139 kB for `/about`                                                                                                                                                                                                                    |

#### The rules the content must keep

`src/content/greetings.ts` fails `pnpm build` if:

- the first greeting is not the English one (it is what shows before or without JavaScript);
- there are fewer than two greetings;
- a code greeting is in a language other than TypeScript, JavaScript, CSS or HTML, or its file is
  not named `hello.<extension>`;
- a line of a code greeting is longer than 36 characters, which is what fits the screen;
- a spoken greeting has no language tag.

#### Tests

`src/app/_components/hello-screen.test.tsx` (7 tests, with fake timers): starts on the first
greeting; moves on by itself and wraps round, with code staying longer; `lang` and `dir` on spoken
greetings; code as a file in an editor window; pause and play; starting paused with reduced motion;
hidden from the accessibility tree with one spoken summary. `src/content/content.test.ts` gained 7
cases for the rules above. `spline-scene.test.tsx` (3 tests) and
`unsupported-layer-reports.test.ts` (8 tests) were removed with the code they covered.

#### Earlier statements this replaces

- Section 1: the 3D scene as the one part not in the HTML; `spline-scene.tsx` in the list of Client
  Components.
- Section 2: the two `@splinetool` packages in the dependency tables; the `no-console` exception.
- Section 3: "the phone mock-up and 3D scene", including the loading note, the error boundary and
  its fallback mark, and the console filter.
- Section 5: the Spline runtime under performance; the phone being hidden with reduced motion;
  third-party requests.
- Section 6: the one file allowed to use `console`; the rows for the two removed test files.
- Section 7: the defects and limits about the 3D scene (its console errors, loading while hidden,
  crashing the page on a failed download, the layers the runtime cannot draw) no longer apply,
  because the scene is gone.
- Section 8: finding 10, about the console filter, no longer applies.

#### Still open

- The list of languages was chosen by the agent, not by the owner. It includes "Horas" (Batak) as
  a guess at a personal touch.
- Only Latin text uses the site's font; other scripts use whatever font the visitor's system has.
- The greeting is on the desktop layout only, because the phone is.
- Checked in Chromium only.
