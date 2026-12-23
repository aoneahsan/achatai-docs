import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import ecosystem from '../data/ecosystem.json';
import { COMPARISONS, HOME_CHANGED } from '../data/home';
import { isOwnedUrl } from '../data/link-policy';
import { tagsOf, tokens } from './html-tags';
import { localPathIn, writtenForms } from './no-local-paths';
import planOffers from '../data/plan-offers.json';

/*
 * The search contract of the built docs (search-issue remediation, 2026-11-27; achatai-docs#1). It reads build/ as
 * GitHub Pages serves it, so `yarn gates` (build, then test) checks what ships: every sitemap URL carries the trailing
 * slash and has a built page that is indexable, with one title, one description and one canonical naming that same
 * URL, and only JSON-LD that parses. Every locale's FAQ page carries its FAQPage block, and no tag pages are built.
 * Since 2026-12-20 it also holds the publisher's data and links on every page, and the docs home as a hub of its own.
 */

const ROOT = process.cwd();
const BUILD = join(ROOT, 'build');
const SITE = 'https://achat-docs.aoneahsan.com';
const LOCALES = ['zh-Hans', 'hi', 'es', 'ar', 'fr', 'pt-BR', 'ru', 'ja', 'ur', 'de'];

/** The file GitHub Pages serves for a slashed path. */
export const fileFor = (path: string): string => join(decodeURIComponent(path), 'index.html');

/** Every <loc> in a sitemap. */
export const sitemapUrls = (xml: string): string[] =>
  [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1] ?? '');

/** The <loc> of every sitemap entry with no <lastmod>. */
export const undatedUrls = (xml: string): string[] =>
  [...xml.matchAll(/<url>([\s\S]*?)<\/url>/g)]
    .map((m) => m[1] ?? '')
    .filter((entry) => !/<lastmod>[^<]+<\/lastmod>/.test(entry))
    .map((entry) => /<loc>([^<]+)<\/loc>/.exec(entry)?.[1] ?? '(no loc)');

/** The problems one built page has against the contract (empty when it passes). */
export function pageProblems(url: string, html: string): string[] {
  const out: string[] = [];
  const metas = tagsOf(html, 'meta');
  const named = (name: string) => metas.filter((t) => (t.attrs.name ?? '').toLowerCase() === name);
  if (named('robots').some((t) => /\bnoindex\b/i.test(t.attrs.content ?? ''))) out.push('noindex');
  if ((html.match(/<title[ >]/g) ?? []).length !== 1) out.push('title count');
  if (named('description').length !== 1) out.push('description count');
  const canonicals = tagsOf(html, 'link')
    .filter((t) => tokens(t.attrs.rel).includes('canonical'))
    .map((t) => t.attrs.href ?? '');
  if (canonicals.length !== 1 || canonicals[0] !== url) out.push(`canonical ${canonicals.join(',') || 'missing'}`);
  for (const m of html.matchAll(/<script\b[^>]*type="?application\/ld\+json"?[^>]*>([\s\S]*?)<\/script>/g)) {
    try {
      JSON.parse(m[1] ?? '');
    } catch {
      out.push('ld+json does not parse');
    }
  }
  return out;
}

/** The owner's main products in his order (the band), and every product with those first, the rest by id (/ecosystem). */
const rows: readonly { id: string; mainOrder?: number }[] = ecosystem.products;
const MAIN_IDS = rows
  .filter((p) => p.mainOrder && p.id !== 'achat')
  .sort((a, b) => (a.mainOrder ?? 0) - (b.mainOrder ?? 0))
  .map((p) => p.id);
const ALL_IDS = [...MAIN_IDS, ...rows.map((p) => p.id).filter((id) => id !== 'achat' && !MAIN_IDS.includes(id)).sort()];

/** Text as a person reads it: scripts, styles and noscript dropped, tags out, entities decoded, spaces collapsed. */
const textOf = (html: string): string =>
  html
    .replace(/<(script|style|noscript)\b[\s\S]*?<\/\1>/gi, ' ')
    .replace(/<!-- -->/g, '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ')
    .trim();

/** Letters and digits only, so inline markup around a word never hides a match. */
const bare = (text: string): string => text.replace(/[^\p{L}\p{N}]+/gu, '');

interface LdNode {
  '@type'?: unknown;
  '@id'?: unknown;
  '@graph'?: unknown;
  name?: unknown;
  url?: unknown;
  sameAs?: unknown;
  offers?: { name?: unknown; price?: unknown; priceCurrency?: unknown }[];
  mainEntity?: { name?: unknown; acceptedAnswer?: { text?: unknown } }[];
  itemListElement?: { item?: LdNode }[];
}

/** Every JSON-LD node of a page (a block that does not parse is pageProblems' finding). */
function ldNodes(html: string): LdNode[] {
  return [...html.matchAll(/<script\b[^>]*type="?application\/ld\+json"?[^>]*>([\s\S]*?)<\/script>/g)].flatMap((m) => {
    try {
      const value = JSON.parse(m[1] ?? '') as LdNode;
      return Array.isArray(value['@graph']) ? (value['@graph'] as LdNode[]) : [value];
    } catch {
      return [];
    }
  });
}

/** Questions in a page's FAQPage data that its visible text does not show. */
export function hiddenQuestions(html: string): string[] {
  const shown = bare(textOf(html.replace(/<head[\s\S]*?<\/head>/, '')));
  return ldNodes(html)
    .filter((n) => n['@type'] === 'FAQPage')
    .flatMap((n) => n.mainEntity ?? [])
    .filter((q) => !shown.includes(bare(String(q.name))) || !shown.includes(bare(String(q.acceptedAnswer?.text))))
    .map((q) => String(q.name));
}

const TITLE_LIMIT = 70;
const titleOf = (html: string): string => textOf(/<title[^>]*>([^<]*)<\/title>/.exec(html)?.[1] ?? '');
const PROJECT_PAGE = 'https://aoneahsan.com/projects/com.aoneahsan.achat';
/** The plans on sale as the data must state them: "Free 0.00 USD|…". */
const PLANS = planOffers.plans.map((p) => `${p.name} ${(p.priceMonthMinor / 100).toFixed(2)} ${p.currency}`).join('|');

/** The problems one built page has against the publisher half of the contract (empty when it passes). */
export function publisherProblems(path: string, html: string): string[] {
  const out: string[] = [];
  const body = html.replace(/<noscript\b[\s\S]*?<\/noscript>/gi, '');
  const h1 = (body.match(/<h1\b/g) ?? []).length;
  if (h1 !== 1) out.push(`${h1} h1`);
  const title = titleOf(html);
  if (title.length > TITLE_LIMIT) out.push(`title ${title.length} characters: ${title}`);

  const nodes = ldNodes(html);
  const person = nodes.find((n) => n['@type'] === 'Person' && n['@id'] === 'https://aoneahsan.com/#person');
  if (!person || !Array.isArray(person.sameAs) || !person.sameAs.length) out.push('no Person with sameAs');
  if (!nodes.some((n) => n['@type'] === 'Organization' && n['@id'] === 'https://zaions.com/#organization'))
    out.push('no Zaions Organization');
  const apps = nodes.filter((n) => n['@id'] === 'https://achat.aoneahsan.com/#app');
  const offered = (apps[0]?.offers ?? []).map((o) => [o.name, o.price, o.priceCurrency].map(String).join(' ')).join('|');
  if (apps.length !== 1) out.push(`${apps.length} AChat SoftwareApplication`);
  else if (offered !== PLANS) out.push(`offers "${offered}", the plans are "${PLANS}"`);
  const listed = nodes.flatMap((n) => (n.itemListElement ?? []).map((entry) => entry.item));
  if ([...nodes, ...listed].some((n) => n?.['@type'] === 'SoftwareApplication' && n.url === 'https://aoneahsan.com'))
    out.push("the owner's own site is marked as an app");
  for (const q of hiddenQuestions(html)) out.push(`question not on the page: ${q}`);

  const links = tagsOf(body, 'a')
    .map((t) => ({ href: t.attrs.href ?? '', rel: tokens(t.attrs.rel) }))
    .filter((l) => /^https?:/i.test(l.href));
  for (const { href, rel } of links)
    if (isOwnedUrl(href) && rel.some((r) => r === 'nofollow' || r === 'ugc' || r === 'sponsored'))
      out.push(`our link is not followed: ${href}`);
  if (!links.some((l) => l.href === PROJECT_PAGE)) out.push('no project page link');

  // /ecosystem is the list itself; every other page ends with the band.
  const list = path === '/ecosystem/';
  const ids = [...body.matchAll(/<img[^>]*\bsrc="?\/img\/ecosystem\/([a-z0-9-]+)\.svg/g)].map((m) => m[1]);
  const want = list ? ALL_IDS : MAIN_IDS;
  if (ids.slice(-want.length).join() !== want.join()) out.push(`${list ? 'list' : 'band'} shows ${ids.join(' ') || 'nothing'}`);
  return out;
}

/** The locale of a path and the path without it. */
const split = (path: string): [string, string] => {
  const found = LOCALES.find((l) => path.startsWith(`/${l}/`));
  return found ? [found, path.slice(found.length + 1)] : ['en', path];
};

describe('docs config', () => {
  const config = readFileSync(join(ROOT, 'docusaurus.config.ts'), 'utf8');
  it('uses the slashed URL form and fails on broken links', () => {
    expect(config).toMatch(/^\s*trailingSlash: true,/m);
    expect(config).toMatch(/^\s*onBrokenLinks: 'throw',/m);
  });

  // A width estimate on a content-visibility section set the home's grid column to 640 px, so the page overflowed a
  // phone and the Arabic home slid 244 px sideways (22 December 2026). Estimates hold the block size only.
  it('estimates content-visibility sizes on the block axis only', () => {
    const sheets = readdirSync(join(ROOT, 'src'), { recursive: true, encoding: 'utf8' }).filter((f) => f.endsWith('.css'));
    const wide = sheets.filter((f) =>
      /contain-intrinsic-(size|width|inline-size)\s*:/.test(readFileSync(join(ROOT, 'src', f), 'utf8')),
    );
    expect(sheets.length).toBeGreaterThan(0);
    expect(wide).toEqual([]);
  });

  // Both gates are quiet when they are off: Docusaurus checks front-matter tags only against a tags file, and a plugin
  // that nobody lists never runs.
  it('fails the build on a tag and on a path from this machine', () => {
    expect(config.match(/^\s*tags: 'tags\.yml',\n\s*onInlineTags: 'throw',$/gm) ?? []).toHaveLength(2);
    expect(config).toMatch(/^\s*noLocalPaths,$/m);
  });

  // Every page's band is checked against this file, so a row lost from the file would lose its card with that check still
  // green. The owner numbers his main products 1 to 20, and AChat is number 9.
  it('takes the other 19 main products from one named commit of the roster, without its facts', () => {
    expect(ecosystem.sourceCommit).toMatch(/^[0-9a-f]{40}$/);
    expect(rows.flatMap((p) => p.mainOrder ?? [])).toEqual([1, 2, 3, 4, 5, 6, 7, 8, ...Array.from({ length: 11 }, (_, i) => i + 10)]);
    expect(rows.filter((p) => 'facts' in p).map((p) => p.id)).toEqual([]);
  });

  // Band.tsx scrolls to a card's offsetLeft, which counts from the nearest positioned box. While that wasn't the row, a
  // wide screen showed one product under another's number (23 December 2026).
  it("makes the band's row the box its cards are measured from", () => {
    const css = readFileSync(join(ROOT, 'src/components/Ecosystem/styles.module.css'), 'utf8');
    expect(/^\.track \{[^}]*\}/m.exec(css)?.[0]).toMatch(/^\s*position: relative;$/m);
  });
});

describe('built docs search contract', () => {
  it('has a build to check', () => {
    expect(existsSync(join(BUILD, 'sitemap.xml'))).toBe(true);
  });

  // Docusaurus writes one sitemap per locale: build/sitemap.xml and build/<locale>/sitemap.xml. The root one also lists
  // every page in every language (src/plugins/sitemap-locales.ts), so each URL is checked once.
  const sitemaps = ['', ...LOCALES].map((l) => join(BUILD, l, 'sitemap.xml')).filter((f) => existsSync(f));
  const urls = [...new Set(sitemaps.flatMap((f) => sitemapUrls(readFileSync(f, 'utf8'))))];

  it('lists only slashed URLs on this host', () => {
    expect(sitemaps.length).toBe(LOCALES.length + 1);
    expect(urls.length).toBeGreaterThan(500);
    expect(urls.filter((u) => !u.startsWith(`${SITE}/`) || !u.endsWith('/'))).toEqual([]);
  });

  // A search engine reads <lastmod> as the page's last real change. When the faster flags arrived on 22 December 2026,
  // Docusaurus 3.10.2's eager git reader dropped it from every React page (the home, /apps, /ecosystem: 330 URLs).
  it('dates every sitemap URL', () => {
    expect(sitemaps.flatMap((f) => undatedUrls(readFileSync(f, 'utf8')))).toEqual([]);
  });

  it('gives every sitemap URL an indexable page with one self-canonical', () => {
    const problems: string[] = [];
    for (const url of urls) {
      const file = join(BUILD, fileFor(url.slice(SITE.length)));
      if (!existsSync(file)) {
        problems.push(`${url}: not built`);
        continue;
      }
      for (const p of pageProblems(url, readFileSync(file, 'utf8'))) problems.push(`${url}: ${p}`);
    }
    expect(problems).toEqual([]);
  });

  it('marks up every FAQ page and builds no tag pages', () => {
    const faqs = urls.filter((u) => u.endsWith('/faq/') && !u.includes('/white-label/'));
    expect(faqs.length).toBeGreaterThanOrEqual(11);
    for (const url of faqs) {
      const html = readFileSync(join(BUILD, fileFor(url.slice(SITE.length))), 'utf8');
      expect(html, url).toContain('"@type":"FAQPage"');
    }
    expect(['', ...LOCALES].filter((l) => existsSync(join(BUILD, l, 'tags')))).toEqual([]);
  });

  it('opens the band on 1 of 19', () => {
    expect(textOf(readFileSync(join(BUILD, 'index.html'), 'utf8'))).toMatch(/\b1 of 19\b/);
  });

  // The tab icon and the navbar logo were the old app's keyhole for two months after the two bubbles took over.
  it('draws one mark: the tab icon, the navbar logo and the social card', () => {
    const bubble = '<ellipse cx="37" cy="31" rx="10.5" ry="14"/>';
    const other = ['favicon.svg', 'logo.svg', 'social-card.svg'].filter(
      (f) => !readFileSync(join(BUILD, 'img', f), 'utf8').includes(bubble),
    );
    expect(other).toEqual([]);
  });

  // A new export or an optimizer drops what an image says about itself, and the picture looks the same.
  it("names the maker and the app inside each of the site's own images", () => {
    const own = ['social-card.png', 'social-card.svg', 'apple-touch-icon.png', 'favicon.svg', 'logo.svg'];
    const stamp = ['Ahsan Mahmood (aoneahsan)', 'Zaions', 'https://achat.aoneahsan.com'];
    const unstamped = own.filter((f) => {
      const bytes = readFileSync(join(BUILD, 'img', f), 'latin1');
      return !stamp.every((words) => bytes.includes(words));
    });
    expect(unstamped).toEqual([]);
  });

  it('gives every page its publisher data, one h1, a fitting title of its own, the band and the project link', () => {
    const problems: string[] = [];
    const titles = new Map<string, string>();
    for (const url of urls) {
      const file = join(BUILD, fileFor(url.slice(SITE.length)));
      if (!existsSync(file)) continue;
      const html = readFileSync(file, 'utf8');
      const [locale, path] = split(url.slice(SITE.length));
      for (const p of publisherProblems(path, html)) problems.push(`${url}: ${p}`);
      const key = `${locale} ${titleOf(html)}`;
      if (titles.has(key)) problems.push(`${url}: same title as ${titles.get(key)}`);
      titles.set(key, url);
    }
    expect(problems).toEqual([]);
  }, 60_000);

  it('opens on a docs home of its own: introduction, first steps, guides, questions and the day it changed', () => {
    for (const l of ['', ...LOCALES]) {
      const html = readFileSync(join(BUILD, l, 'index.html'), 'utf8');
      const main = /<main[\s\S]*?<\/main>/.exec(html)?.[0] ?? '';
      const part = (id: string) =>
        new RegExp(`<section[^>]*aria-labelledby="?${id}"?[\\s\\S]*?</section>`).exec(main)?.[0] ?? '';
      const at = l || 'en';
      const words = textOf(part('about'));
      expect(/^(zh-Hans|ja)$/.test(l) ? words.length / 2 : words.split(' ').length, `${at} intro`).toBeGreaterThan(120);
      expect((part('start').match(/<li/g) ?? []).length, `${at} steps`).toBe(5);
      expect((part('guides').match(/<li/g) ?? []).length, `${at} guides`).toBe(12);
      expect((part('questions').match(/<h3/g) ?? []).length, `${at} questions`).toBe(5);
      expect(main, `${at} date`).toMatch(new RegExp(`<time datetime="?${HOME_CHANGED}`, 'i'));
      expect(textOf(main), `${at} placeholders`).not.toMatch(/\{\w+\}/);
      const faq = ldNodes(html).filter((n) => n['@type'] === 'FAQPage');
      expect(faq.map((n) => n.mainEntity?.length), `${at} FAQPage`).toEqual([5]);
    }
    const compared = readdirSync(join(ROOT, 'docs/compare')).filter((f) => f.endsWith('.md') && f !== 'index.md');
    expect(compared.length).toBe(COMPARISONS);
  });

  // The plugin gate reads the scripts. This reads every text file, for the folders of whichever machine runs it.
  it('ships no path from a developer machine', () => {
    const here = [ROOT, homedir()].flatMap((dir) => [dir, ...writtenForms(dir)]);
    const bad = readdirSync(BUILD, { recursive: true, encoding: 'utf8' })
      .filter((f) => /\.(html|js|json|xml|txt|md|css|svg|webmanifest)$/.test(f))
      .filter((f) => {
        const text = readFileSync(join(BUILD, f), 'utf8');
        return /\/home\/[a-z]+\/|~\/\.claude/.test(text) || localPathIn(text, here);
      });
    expect(bad).toEqual([]);
  }, 60_000);

  // Search audit 2026-12-02 (SA-ACHAT-011, -012, -013, -016).
  it('names every locale sitemap in robots.txt and blocks no search engine', () => {
    const robots = readFileSync(join(BUILD, 'robots.txt'), 'utf8');
    const lines = [...robots.matchAll(/^Sitemap: (\S+)$/gm)].map((m) => m[1] ?? '');
    expect(lines).toEqual(['', ...LOCALES].map((l) => `${SITE}/${l ? `${l}/` : ''}sitemap.xml`));
    for (const line of lines) expect(existsSync(join(BUILD, line.slice(SITE.length))), line).toBe(true);
    expect(robots).not.toMatch(/User-agent: PetalBot\s+Disallow: \//);
  });

  it('serves 404 pages that name no other page', () => {
    for (const l of ['', ...LOCALES]) {
      const html = readFileSync(join(BUILD, l, '404.html'), 'utf8');
      expect(html.match(/hreflang=/g) ?? [], `${l || 'en'} 404`).toEqual([]);
    }
  });

  // The highlighter now arrives with the pages that show code (src/plugins/prism-on-demand.ts keeps it out of the
  // start-up script); src/theme/CodeBlock registers the bash grammar, without which a block renders as plain text.
  it('highlights every bash block', () => {
    const blocks = readdirSync(BUILD, { recursive: true, encoding: 'utf8' })
      .filter((f) => f.endsWith('.html'))
      .flatMap((f) =>
        [...readFileSync(join(BUILD, f), 'utf8').matchAll(/<pre\b[^>]*\blanguage-bash\b[\s\S]*?<\/pre>/g)].map((m) => ({
          f,
          html: m[0],
        })),
      );
    expect(blocks.length).toBeGreaterThan(0);
    expect(blocks.filter((b) => !/class="?token (?!plain)/.test(b.html)).map((b) => b.f)).toEqual([]);
  }, 60_000);

  it('ends llms.txt with an Optional section and links only built pages', () => {
    const llms = readFileSync(join(BUILD, 'llms.txt'), 'utf8');
    expect([...llms.matchAll(/^## (.+)$/gm)].map((m) => m[1]?.trim()).at(-1)).toBe('Optional');
    const own = [...llms.matchAll(/\]\((https:\/\/achat-docs\.aoneahsan\.com\/[^)]*)\)/g)].map((m) => m[1] ?? '');
    expect(own.length).toBeGreaterThan(40);
    expect(own.filter((u) => !existsSync(join(BUILD, fileFor(u.slice(SITE.length)))))).toEqual([]);
  });
});

describe('pageProblems', () => {
  const ok = `<title>A</title><meta name="description" content="d"><link rel="canonical" href="${SITE}/a/">`;
  it('passes a clean page and names each defect', () => {
    expect(pageProblems(`${SITE}/a/`, ok)).toEqual([]);
    expect(pageProblems(`${SITE}/a/`, `${ok}<meta name="robots" content="noindex">`)).toEqual(['noindex']);
    expect(pageProblems(`${SITE}/a`, ok)).toEqual([`canonical ${SITE}/a/`]);
  });
});

describe('localPathIn', () => {
  it('finds a folder whichever slash a script writes it with', () => {
    const forms = writtenForms('D:\\work\\site');
    expect(localPathIn('{"path":"d:/work/site/src"}', forms)).toBe('D:/work/site');
    expect(localPathIn(String.raw`{"path":"D:\\work\\site\\src"}`, forms)).toBe(String.raw`D:\\work\\site`);
    expect(localPathIn('{"path":"@site/src"}', forms)).toBeUndefined();
  });
});
