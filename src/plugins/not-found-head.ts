import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import type { Plugin } from '@docusaurus/types';

/*
 * build/404.html is the page GitHub Pages serves, with status 404, for every unknown path. It carries noindex, follow
 * (src/theme/NotFound/Content) and, per the sitemap standard, no canonical, no og:url and no hreflang alternates: the
 * theme's SiteMetadata names the rendered path (/404.html, and /<locale>/404.html/ per language) in all three on every
 * page, and a wrapper cannot remove a tag the theme adds, so this step takes them out of the written file. It fails the
 * build when any of them is still there, or noindex is not (SA-ACHAT-012, search audit 2026-12-02).
 */

const CANONICAL = /<link\b[^>]*\brel="canonical"[^>]*>/g;
const OG_URL = /<meta\b[^>]*\bproperty="og:url"[^>]*>/g;
const HREFLANG = /<link\b(?=[^>]*\brel="alternate")(?=[^>]*\bhreflang=)[^>]*>/g;

/** The 404 page's head without the tags that would name /404.html as a page: canonical, og:url, hreflang. */
export function stripNotFoundHead(html: string): string {
  return html.replace(CANONICAL, '').replace(OG_URL, '').replace(HREFLANG, '');
}

export default function notFoundHead(): Plugin {
  return {
    name: 'not-found-head',
    async postBuild({ outDir }) {
      const file = join(outDir, '404.html');
      const html = stripNotFoundHead(readFileSync(file, 'utf8'));
      if (
        html.match(CANONICAL) ||
        html.match(OG_URL) ||
        html.match(HREFLANG) ||
        !/name="robots" content="noindex, follow"/.test(html)
      ) {
        throw new Error('not-found-head: build/404.html must carry noindex, follow and no canonical, og:url or hreflang.');
      }
      writeFileSync(file, html);
    },
  };
}
