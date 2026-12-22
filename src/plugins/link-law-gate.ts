import { readFileSync, readdirSync } from 'node:fs';
import { join, sep } from 'node:path';
import type { LoadContext, Plugin } from '@docusaurus/types';
import { isOwnedUrl } from '../data/link-policy';
import { tagsOf, tokens } from './html-tags';

/*
 * The build gate for the link law: after the site is written, every absolute link in every page is read back. A link to
 * one of our hosts may not carry nofollow, ugc or sponsored; any other link must carry nofollow. The build fails and
 * names each offending page and link. Script bodies are skipped: they hold no links a crawler follows.
 */

const SCRIPT = /<script\b[\s\S]*?<\/script>/gi;

function htmlFiles(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) return htmlFiles(path);
    return entry.name.endsWith('.html') ? [path] : [];
  });
}

/**
 * Lists every link-law violation in one page's HTML.
 * @param html The written page.
 */
export function linkLawViolations(html: string): string[] {
  const found: string[] = [];
  for (const { attrs } of tagsOf(html.replace(SCRIPT, ''), 'a')) {
    const href = attrs.href ?? '';
    if (!/^https?:\/\//i.test(href)) continue;
    const rel = tokens(attrs.rel);
    if (isOwnedUrl(href)) {
      const marked = rel.filter((token) => token === 'nofollow' || token === 'ugc' || token === 'sponsored');
      if (marked.length) found.push(`ours marked ${marked.join(' ')}: ${href}`);
    } else if (!rel.includes('nofollow')) {
      found.push(`third-party followed: ${href}`);
    }
  }
  return found;
}

function assertNoLocalPaths(outDir: string, siteDir: string): void {
  const jsDir = join(outDir, 'assets', 'js');
  const forms = [siteDir.split(sep).join('/'), siteDir.split(sep).join('\\\\')];
  for (const name of readdirSync(jsDir).filter((file) => file.endsWith('.js'))) {
    const source = readFileSync(join(jsDir, name), 'utf8');
    if (forms.some((form) => source.includes(form))) {
      throw new Error(`${name} carries a local build path`);
    }
  }
}

export default function linkLawGate(context: LoadContext): Plugin {
  return {
    name: 'link-law-gate',
    async postBuild({ outDir }) {
      assertNoLocalPaths(outDir, context.siteDir);
      const failures = htmlFiles(outDir).flatMap((file) =>
        linkLawViolations(readFileSync(file, 'utf8')).map((problem) => `${file.slice(outDir.length)}: ${problem}`),
      );
      if (failures.length) {
        throw new Error(`link-law-gate: ${failures.length} link(s) break the link law:\n${failures.join('\n')}`);
      }
    },
  };
}
