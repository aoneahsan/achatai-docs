# Documentation dependencies

**Last Updated:** 2027-01-01

Pass of 2026-12-22 (`/complete-project` run `2026-12-22-complete`): TypeScript 7.1.2, `oxlint` 1.99.0 with
`oxlint-tsgolint` 7.1.2000 (its TypeScript 7.1 backend), Vite 8.4.5 and `@types/react` 19.3.4. Typecheck, the typed lint
gate and the build (1,133 pages, no warnings) pass on them; no source change was needed.

Speed pass of the same day: `@docusaurus/faster` 3.10.2 added, and `future: { v4: true, faster: true }` set. The build
runs on Rspack with the SWC and Lightning CSS minifiers (11 s for one locale, 61-83 s for all 11), and the site takes
Docusaurus 4's defaults now: MDX 1 heading ids moved to the `{/* #id */}` comment form in 141 headings, and theme CSS sits
in cascade layers. The HTML minifier writes unquoted attribute values, so every build check reads tags through
`src/plugins/html-tags.ts` (a quoted-only reader had made the 404 check fail and could have hidden third-party links
from the link-law gate). Each extra Prism language is now registered by the code block (`src/theme/CodeBlock`), and
`src/plugins/prism-on-demand.ts` keeps the highlighter out of every page's start-up script: main.js went from 757 KB to
460 KB with the per-language ecosystem lines (`src/plugins/ecosystem-words.ts`), and the docs home's blocking time
from 490 ms to a median of 101 ms on a loaded machine (Lighthouse mobile, three runs).

**One faster flag off: `gitEagerVcs`** (22 December 2026). With it on, Docusaurus 3.10.2 reads the whole git history
once and keys it by absolute path, but the sitemap plugin looks up a React page by its site-relative `sourceFilePath`
(`src/pages/apps.tsx`), finds nothing and drops the page's `<lastmod>`: 330 of 1,133 URLs (the home, `/apps`,
`/about-developer`, `/feed`, `/sitemap` and the 25 `/ecosystem` pages, in all eleven locales) went out undated in the
first deploy with the flags. Markdown pages were unaffected because their plugins pass the date in the route. The fix
exists upstream: the eager reader in `@docusaurus/utils` 4.0.0-canary-7275 resolves the path against `siteDir` before
the lookup; 3.10.2, the latest stable, does not. So `future.faster.gitEagerVcs: false` keeps the per-file git reader,
which resolves the path from the build's folder, and every other faster flag stays on.
- **Check again** when a Docusaurus release after 3.10.2 lands: remove `faster: { gitEagerVcs: false }` (leaving
  `future: { v4: true }`), run `yarn gates`, and keep it removed only if the contract test "dates every sitemap URL"
  passes. It failed with the flag on (630 undated entries across the eleven sitemaps) and passes with it off.

## 2027-01-01: every package at its latest

- **`package.json`:** 3 updated; no majors.
- Node 26.15.1; indirect packages refreshed inside their ranges.
- This section replaces older notes below that say otherwise.

## December 2026 pass

The public AChat docs site now uses Docusaurus 3.10.2, React 19.3.1, TypeScript 7.0.2, Vite 8.4.1, Vitest 5.1.2, `@types/react` 19.3.3, Oxlint 1.96.0, `oxlint-tsgolint` 7.0.2009 and Yarn 4.19.0. `.nvmrc` selects Node 26.14.0 LTS; the engine range matches the supported Node lines of Vite and Vitest. This repository has no `typescript-eslint` or Capacitor CLI, so TypeScript 7 works here without inheriting a blocker from another project. A fresh `npm-check-updates` run found no newer direct packages.

**Implementation plan:** Update `package.json`, `yarn.lock`, `.nvmrc` and the Yarn pin together. Add a typed Oxlint gate with `oxlint` and its TypeScript 7 backend, including deprecation detection, then put `lint` into `gates`. Fix any findings in the affected `src/` files, `docusaurus.config.ts` or `sidebars.ts` using supported APIs. Keep this inventory and any dependency fallout in this file; exclude it from Docusaurus's published docs in `docusaurus.config.ts`. The existing post-build plugin will also reject a machine path in the client bundle. Correct the stack/version line in the `AGENTS.md` and `CLAUDE.md` pair and the outdated deployment description in `README.md`. No database, user data, secrets or schema changes are involved.

**Verification:** `yarn install --immutable`, strict `yarn typecheck`, typed `yarn lint`, all 11 locales of `yarn build`, and `yarn test` (6/6) passed on Node 26.14.0. Temporary probes confirmed that the type gate rejects TS2322 and lint rejects a deprecated call; both probes were removed and the gates passed again. The build emitted no warnings after the browserslist database refresh. Its client bundles contain no local machine prefixes, and internal records including this file are absent from the build. Yarn still reports transitive Docusaurus and Algolia peer metadata warnings; the same dependency families were present before this pass, and the build and tests exercise their installed paths. The main session owns phone/desktop rendering, source and Pages pushes, and live byte comparison. A bad deployed build is rolled back by republishing the previous verified Pages output.
