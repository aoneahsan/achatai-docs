import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import type { Plugin } from '@docusaurus/types';
import { tagsOf, tokens, withoutTags } from './html-tags';

/*
 * build/404.html is the page GitHub Pages serves, with status 404, for every unknown path. It carries noindex, follow
 * (src/theme/NotFound/Content) and, per the sitemap standard, no canonical, no og:url and no hreflang alternates: the
 * theme's SiteMetadata names the rendered path (/404.html, and /<locale>/404.html/ per language) in all three on every
 * page, and a wrapper cannot remove a tag the theme adds, so this step takes them out of the written file. It fails the
 * build when any of them is still there, or noindex is not (SA-ACHAT-012, search audit 2026-12-02).
 */

/** The tags that would name /404.html as a page: its canonical, its og:url and its hreflang alternates. */
const namesThePage = {
  link: (a: Record<string, string>) =>
    tokens(a.rel).includes('canonical') || (tokens(a.rel).includes('alternate') && 'hreflang' in a),
  meta: (a: Record<string, string>) => (a.property ?? '').toLowerCase() === 'og:url',
};

/** The 404 page's head without the tags that would name /404.html as a page: canonical, og:url, hreflang. */
export function stripNotFoundHead(html: string): string {
  return withoutTags(withoutTags(html, 'link', namesThePage.link), 'meta', namesThePage.meta);
}

/** What still breaks the 404 contract in the written page (empty when it holds). */
export function notFoundProblems(html: string): string[] {
  const out: string[] = [];
  if (tagsOf(html, 'link').some((t) => namesThePage.link(t.attrs))) out.push('a canonical or hreflang link');
  if (tagsOf(html, 'meta').some((t) => namesThePage.meta(t.attrs))) out.push('og:url');
  const robots = tagsOf(html, 'meta').filter((t) => (t.attrs.name ?? '').toLowerCase() === 'robots');
  const said = robots.map((t) => (t.attrs.content ?? '').toLowerCase().replace(/\s+/g, ''));
  if (said.length !== 1 || said[0] !== 'noindex,follow') out.push(`robots ${said.join(' | ') || 'missing'}`);
  return out;
}

export default function notFoundHead(): Plugin {
  return {
    name: 'not-found-head',
    async postBuild({ outDir }) {
      const file = join(outDir, '404.html');
      const html = stripNotFoundHead(readFileSync(file, 'utf8'));
      const problems = notFoundProblems(html);
      if (problems.length) {
        throw new Error(
          `not-found-head: build/404.html must carry noindex, follow and no canonical, og:url or hreflang (${problems.join('; ')}).`,
        );
      }
      writeFileSync(file, html);
    },
  };
}
