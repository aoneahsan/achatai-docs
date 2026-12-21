/**
 * Every language in the root sitemap. Docusaurus writes one sitemap per locale, and `robots.txt` names only
 * `/sitemap.xml`, the English one, so the language pages were indexable but listed nowhere a crawler is sent
 * (SEO-06, 21 December 2026). The English build now lists each page in all eleven languages, each entry with its
 * alternates; the locale builds keep their own sitemaps and gain the same alternates.
 *
 * A language copy shows the English page's text with its interface translated, so it takes the English page's
 * lastmod: the date its words last changed.
 */

/** One language form of a page, as the sitemap plugin writes it into `xhtml:link`. */
export interface LocaleLink {
  readonly lang: string;
  readonly url: string;
}

/**
 * The same route in another language: the default locale has no prefix, the others `/<locale>`.
 *
 * @param address - a sitemap URL from any locale's build
 * @param locale - the language wanted
 * @param locales - every locale, the default first
 * @returns the absolute URL of that route in that language
 */
export function localeUrl(address: string, locale: string, locales: readonly string[]): string {
  const url = new URL(address);
  const first = url.pathname.split('/')[1];
  const current = locales.slice(1).find((l) => l === first);
  const route = current ? url.pathname.slice(current.length + 1) || '/' : url.pathname;
  url.pathname = locale === locales[0] ? route : `/${locale}${route}`;
  return url.href;
}

/**
 * Adds the language alternates to each sitemap entry and, in the default locale's build, an entry per language.
 *
 * @param items - the sitemap plugin's entries, already dated
 * @param locales - every locale, the default first (`i18n.locales` with `defaultLocale` at the head)
 * @returns the entries with `links`, and in the default build one entry per page per language
 */
export function withLocaleAlternates<Item extends { readonly url: string }>(
  items: readonly Item[],
  locales: readonly string[],
): (Item & { readonly links: readonly LocaleLink[] })[] {
  return items.flatMap((item) => {
    const links: LocaleLink[] = [
      ...locales.map((lang) => ({ lang, url: localeUrl(item.url, lang, locales) })),
      { lang: 'x-default', url: localeUrl(item.url, locales[0], locales) },
    ];
    const first = new URL(item.url).pathname.split('/')[1];
    if (locales.slice(1).includes(first)) return [{ ...item, links }];
    return locales.map((lang) => ({ ...item, url: localeUrl(item.url, lang, locales), links }));
  });
}
