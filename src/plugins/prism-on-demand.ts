import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import type { LoadContext, Plugin } from '@docusaurus/types';
import { tagsOf, tokens } from './html-tags';

/*
 * The classic theme registers Prism's extra languages through a client module (lib/prism-include-languages), and every
 * client module is part of every page's start-up script. On the docs home that put the whole highlighter, 91 KB, in
 * main.js, where evaluating it took about half of the start-up task (trace of 22 December 2026: 39 of 83 ms), on a page
 * that shows no code. No theme option reaches that module, so this plugin swaps it, through the bundler's own module
 * replacement, for src/clientModules/prism-on-demand.ts, which loads nothing; src/theme/CodeBlock registers the
 * languages where code is highlighted. After the build it reads what the home page loads at start-up and fails if the
 * highlighter is there again, for example because the theme renamed the module swapped here.
 */

const THEME_MODULE = /[\\/]@docusaurus[\\/]theme-classic[\\/]lib[\\/]prism-include-languages(\.js)?$/;

/** Names that only Prism's core (its util.objId) and its bash grammar carry. */
const PRISM_MARKERS = [/\bobjId\b/, /\bBASH_ALIASES\b/];

/**
 * The site's own scripts a page loads at start-up: its script tags and the scripts it preloads.
 * @param html The written page.
 */
export function startupScripts(html: string): string[] {
  const scripts = tagsOf(html, 'script').map((t) => t.attrs.src ?? '');
  const preloads = tagsOf(html, 'link')
    .filter((t) => tokens(t.attrs.rel).some((r) => r === 'preload' || r === 'modulepreload'))
    .filter((t) => t.attrs.as === undefined || t.attrs.as === 'script')
    .map((t) => t.attrs.href ?? '');
  return [...new Set([...scripts, ...preloads])].filter((src) => src.startsWith('/') && src.endsWith('.js'));
}

/**
 * Whether a script carries the code highlighter.
 * @param source The script's text.
 */
export const carriesPrism = (source: string): boolean => PRISM_MARKERS.some((marker) => marker.test(source));

export default function prismOnDemand(context: LoadContext): Plugin {
  const standIn = join(context.siteDir, 'src', 'clientModules', 'prism-on-demand.ts');
  return {
    name: 'prism-on-demand',
    configureWebpack(_config, _isServer, { currentBundler }) {
      return { plugins: [new currentBundler.instance.NormalModuleReplacementPlugin(THEME_MODULE, standIn)] };
    },
    async postBuild({ outDir, baseUrl }) {
      // A locale's scripts sit under its base URL (/zh-Hans/assets/...), which is already its output folder.
      const scripts = startupScripts(readFileSync(join(outDir, 'index.html'), 'utf8')).filter((src) => src.startsWith(baseUrl));
      if (!scripts.length) throw new Error('prism-on-demand: index.html loads no script of its own, so there is nothing to check.');
      const carrying = scripts.filter((src) => carriesPrism(readFileSync(join(outDir, src.slice(baseUrl.length)), 'utf8')));
      if (carrying.length) {
        throw new Error(
          `prism-on-demand: the home page loads the code highlighter at start-up again (${carrying.join(', ')}). ` +
            'Check that the classic theme still has lib/prism-include-languages, the module this plugin replaces.',
        );
      }
    },
  };
}
