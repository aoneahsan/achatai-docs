import type { LoadContext, Plugin } from '@docusaurus/types';
import copy from '../data/ecosystem-copy.json';

/*
 * The ecosystem lines ("More from Zaions", /ecosystem, /about-developer) in the language this build renders, and only
 * that one. The band sits above the footer on every page, so its words ship in the first script of every page: importing
 * the vendored file there put all eleven languages (214 KB) into each language's bundle (Lighthouse, 22 December 2026).
 * Global data is written per language build, so each build now carries its own table.
 */

export type EcosystemWords = Readonly<Record<string, string>>;

/** One language's lines, English filling any line that language doesn't have yet (as the band always fell back). */
export function wordsTable(locale: string): EcosystemWords {
  const words = copy.words as Record<string, Record<string, string>>;
  const english = words.en;
  if (!english) throw new Error('ecosystem-words: the vendored copy has no English lines.');
  return { ...english, ...words[locale] };
}

/** Docusaurus plugin: publishes `wordsTable(currentLocale)` as this plugin's global data, read by `useW()`. Typed as
 * Plugin<unknown>, what the config's plugin list accepts. */
export default function ecosystemWords(context: LoadContext): Plugin {
  const table = wordsTable(context.i18n.currentLocale);
  return {
    name: 'ecosystem-words',
    async contentLoaded({ actions }) {
      actions.setGlobalData(table);
    },
  };
}
