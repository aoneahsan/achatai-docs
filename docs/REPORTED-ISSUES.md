# Reported issues

### ISSUE-001 — Docs ecosystem detail routes are absent

**Status:** OPEN · **Reported:** 2026-11-30 from the AChat completion run · **Severity:** Medium · **Affects:** `achatai-docs` `adb6f68`, `/ecosystem/<id>` in all eleven locales

**Symptom:** All 22 English docs detail URLs, including `https://achat-docs.aoneahsan.com/ecosystem/callvault/`, return HTTP 404. The docs `/ecosystem/` list renders, but each Details action opens the app host.

**Repro:** Open the docs `/ecosystem/` page, follow a Details action, and check its host. Request the matching URL on the docs host; it returns 404. Repeat for each ID in `src/data/ecosystem.json` and a non-English locale.

**Root cause:** `src/pages/ecosystem.tsx:11` explicitly delegates details to the app. `src/components/Ecosystem/data.ts:49` builds app-host URLs; there is no docs `src/pages/ecosystem/<id>` route.

**Workaround:** The app-host detail pages are live and linked from the docs list.

**Expected fix:** Add docs-specific, translated detail pages for every eligible product, each with a distinct documented angle, self-canonical prerendered HTML, structured data and sitemap entries. Route docs Details actions to those pages. The Story content-map row, 22-page English source draft and staged click dummy were approved on 2026-11-30. All 22 routes and eleven language catalogues are implemented locally; controlled-browser render, deployment and live proof remain before closure.
