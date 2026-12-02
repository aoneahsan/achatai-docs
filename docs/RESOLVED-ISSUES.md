# Resolved issues

### ISSUE-001 — Docs ecosystem detail routes are absent

**Status:** RESOLVED 2026-12-02 · **Reported:** 2026-11-30 from the AChat completion run · **Severity:** Medium · **Affects:** `achatai-docs` `adb6f68`, `/ecosystem/<id>` in all eleven locales

**Symptom:** All 22 English docs detail URLs, including `https://achat-docs.aoneahsan.com/ecosystem/callvault/`, returned HTTP 404, and each Details action on the docs `/ecosystem/` list opened the app host.

**Resolution:** The 22 translated detail pages (8dce737) went live on 2026-12-02 with `390b249` (gh-pages `da063ca`): all 242 routes are in the build and the eleven sitemaps, the live pages answer 200 in every locale checked, and the live `/ecosystem/callvault/` is byte-identical to the local build. The render check before publishing found the one-column layout 1320 px wide on phones (an item of the theme's flex-column wrapper with auto margins shrinks to its max-content width); `width: 100%` fixed it, and the pages measure 320, 390 and 768 px wide at those viewports with no overflow. IndexNow received the new URLs (200).
