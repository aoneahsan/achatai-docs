import roster from '../../data/ecosystem.json';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import copy from '../../data/ecosystem-copy.json';
import owner from '../../data/owner-profile.json';

/*
 * The Zaions roster for the docs site: the vendored showcase rows (AChat
 * already left out), filtered again here, with the docs' own line about each product.
 */

export interface Product {
  id: string;
  name: string;
  /** What "Visit …" says: the name, or the site's own address where the row names a person. */
  visitName: string;
  url: string;
  /** The place among the owner's main products; null for a product only /ecosystem lists. */
  mainOrder: number | null;
  /** `developer` is the owner's own site: a person, never an app. */
  kind: string | null;
}

interface RosterRow {
  id: string;
  name: string;
  visitName?: string;
  mainOrder?: number;
  kind?: string;
  liveUrl: string;
}

const CURRENT = 'achat';

/** Every other product: the main ones first in the owner's order, then the rest by id (what /ecosystem lists). */
export const PRODUCTS: readonly Product[] = (roster.products as readonly RosterRow[])
  .filter((p) => p.id !== CURRENT)
  .map((p) => ({
    id: p.id,
    name: p.name,
    visitName: p.visitName ?? p.name,
    url: p.liveUrl,
    mainOrder: p.mainOrder ?? null,
    kind: p.kind ?? null,
  }))
  .sort((a, b) => (a.mainOrder ?? 1e6) - (b.mainOrder ?? 1e6) || (a.id < b.id ? -1 : 1));

/** The band's list: the owner's main products, in his order. */
export const MAIN_PRODUCTS: readonly Product[] = PRODUCTS.filter((p) => p.mainOrder !== null);

const PERSON_ID = `${owner.person.url}/#person`;
const ZAIONS_ID = `${owner.organization.url}/#organization`;

/** One product as structured data. The owner's own site is a WebSite about him, never an app. */
export const productLd = (p: Product): object =>
  p.kind === 'developer'
    ? { '@type': 'WebSite', name: p.visitName, url: p.url, about: { '@id': PERSON_ID } }
    : {
        '@type': 'SoftwareApplication',
        name: p.name,
        url: p.url,
        creator: { '@id': PERSON_ID },
        publisher: { '@id': ZAIONS_ID },
      };

const words = copy.words as Record<string, Record<string, string>>;

export type Words = (key: string, vars?: Record<string, string | number>) => string;

/**
 * The approved lines in one language, with `{name}`-style slots filled.
 * @param locale the site language (each build renders one)
 */
export function wordsFor(locale: string): Words {
  const table = words[locale] ?? words.en!;
  return (key, vars = {}) => {
    const text = table[key] ?? words.en![key];
    if (text === undefined) throw new Error(`ecosystem copy: missing ${key}`);
    return text.replace(/\{(\w+)\}/g, (_, name: string) => String(vars[name] ?? `{${name}}`));
  };
}

/** The approved lines in the page's language. */
export function useW(): Words {
  const { i18n } = useDocusaurusContext();
  return wordsFor(i18n.currentLocale);
}

/** The app host for product links outside these docs. */
export const APP = 'https://achat.aoneahsan.com';
