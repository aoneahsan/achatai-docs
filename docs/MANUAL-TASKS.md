# Manual / User-Only Tasks — AChat Docs

> The ONE place for everything only you (the human) can do. Fixed path: `docs/MANUAL-TASKS.md`.
> Global spec: `~/.claude/rules/manual-tasks.md`. Excluded from the published site (see
> `docusaurus.config.ts` → `docs.exclude`) because this repo is public.
> Last updated: 2026-12-03

## ⏳ Pending manual tasks

| # | Task | Why only you | Status |
|---|------|--------------|--------|
| 1 | **Add DNS for the new docs domain.** In Hostinger, add a `CNAME` record `achat-docs` → `aoneahsan.github.io` on `aoneahsan.com`. | Only you control the `aoneahsan.com` DNS zone. | Proven 2026-12-03, waiting for your confirmation: `achat-docs.aoneahsan.com` is a CNAME to `aoneahsan.github.io` and serves the site. |
| 2 | **Delete the orphaned old record.** The docs domain was renamed from `achatai-docs.aoneahsan.com` → `achat-docs.aoneahsan.com` (it must derive from the app's deployed subdomain `achat.aoneahsan.com`, not the repo folder name). Remove the stale `achatai-docs` record. | Same DNS zone. | Proven 2026-12-03, waiting for your confirmation: `achatai-docs.aoneahsan.com` answers NXDOMAIN. |
| 3 | **Configure GitHub Pages.** Repo **Settings → Pages**: source = **Deploy from a branch**, branch `gh-pages`, folder `/`; custom domain = `achat-docs.aoneahsan.com`, then **Enforce HTTPS** once the certificate provisions. | Repo settings are owner-only. | Proven 2026-12-03, waiting for your confirmation: Pages serves `gh-pages` `/` on `achat-docs.aoneahsan.com` with HTTPS enforced. |

`static/CNAME` ships the domain inside `build/`. There is no GitHub Actions workflow (owner rule): a build verified
locally is published to the `gh-pages` branch by hand.

## ✅ Completed manual tasks

| # | Task | Resolution | Date |
|---|------|-----------|------|
| — | — | — | — |
