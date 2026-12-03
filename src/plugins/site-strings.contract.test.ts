import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

/*
 * The key gate for the site's own strings (ten-locale standard: every locale has every key, 2026-12-03). Each id the
 * source passes to translate() or <Translate> must be in every locale's i18n/<locale>/code.json, with the same
 * {placeholders} as the English message. A missing key or a renamed placeholder then fails `yarn gates` instead of
 * showing a reader English, or a raw "{chat}", on a translated page. Ids built at run time (`apps.${…}`) are out of its
 * reach; their entries come from the data files they are built from.
 */

const ROOT = process.cwd();
const LOCALES = ['zh-Hans', 'hi', 'es', 'ar', 'fr', 'pt-BR', 'ru', 'ja', 'ur', 'de'];
const CALL = /translate\(\s*\{\s*id:\s*(['"])([^'"]+)\1\s*,\s*message:\s*(?:'((?:\\.|[^'\\])*)'|"((?:\\.|[^"\\])*)")?/g;
const ELEMENT = /<Translate\b[\s\S]*?\bid=(['"])([^'"]+)\1[\s\S]*?<\/Translate>/g;
const CHILD = /\{\s*(?:'((?:\\.|[^'\\])*)'|"((?:\\.|[^"\\])*)")\s*\}\s*<\/Translate>$/;

/** Every source file under a folder, tests excluded. */
function sourceFiles(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) return sourceFiles(path);
    return /\.tsx?$/.test(entry.name) && !entry.name.includes('.test.') ? [path] : [];
  });
}

/** id → English message for every static id in one file; null when the message is not a literal. */
export function sourceStrings(code: string): Map<string, string | null> {
  const found = new Map<string, string | null>();
  for (const m of code.matchAll(CALL)) found.set(m[2] ?? '', m[3] ?? m[4] ?? null);
  for (const m of code.matchAll(ELEMENT)) {
    const child = CHILD.exec(m[0]);
    found.set(m[2] ?? '', child ? (child[1] ?? child[2] ?? null) : null);
  }
  return found;
}

/** The distinct {placeholder} names in a message, sorted. */
export const placeholders = (message: string): string =>
  [...new Set([...message.matchAll(/\{(\w+)\}/g)].map((m) => m[1] ?? ''))].sort().join(',');

describe('site strings in every locale', () => {
  const strings = new Map<string, string | null>();
  for (const file of sourceFiles(join(ROOT, 'src'))) {
    for (const [id, message] of sourceStrings(readFileSync(file, 'utf8'))) strings.set(id, message);
  }

  it('finds the strings it checks', () => {
    expect(strings.size).toBeGreaterThan(40);
    expect(placeholders(strings.get('home.lead') ?? '')).toBe('chat,devices,encrypted,plans,room');
  });

  it.each(LOCALES)('%s has every key, with the English placeholders', (locale) => {
    const catalogue = JSON.parse(readFileSync(join(ROOT, 'i18n', locale, 'code.json'), 'utf8')) as Record<
      string,
      { message: string } | undefined
    >;
    const problems: string[] = [];
    for (const [id, english] of strings) {
      const entry = catalogue[id];
      if (!entry) problems.push(`${id}: missing`);
      else if (english !== null && placeholders(entry.message) !== placeholders(english)) {
        problems.push(`${id}: {${placeholders(entry.message)}} where English has {${placeholders(english)}}`);
      }
    }
    expect(problems).toEqual([]);
  });
});
