import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import type { LoadContext, Plugin } from '@docusaurus/types';

/*
 * The build gate for paths: no script a visitor downloads may name the folder this site was built in. A plugin or an
 * option that is given an absolute path puts it there, for everyone to read, and makes each machine's build differ.
 * Docusaurus runs postBuild once per language with that language's own output folder, so every assets/js is read. The
 * build fails and names each script with the path it carries.
 */

/**
 * A folder the two ways a script can hold it: with forward slashes, and with a Windows path's backslashes escaped.
 * @param dir An absolute path, with either slash.
 */
export function writtenForms(dir: string): string[] {
  const parts = dir.split(/[\\/]/);
  return [parts.join('/'), parts.join('\\\\')];
}

/**
 * The first of the forms a script carries, in any letter case (Windows writes a drive as D: or d:), or undefined.
 * @param source The script's text.
 * @param forms What `writtenForms` gave.
 */
export function localPathIn(source: string, forms: readonly string[]): string | undefined {
  const text = source.toLowerCase();
  return forms.find((form) => text.includes(form.toLowerCase()));
}

export default function noLocalPaths({ siteDir }: LoadContext): Plugin {
  const forms = writtenForms(siteDir);
  return {
    name: 'no-local-paths',
    async postBuild({ outDir }) {
      const folder = join(outDir, 'assets', 'js');
      const scripts = readdirSync(folder).filter((name) => name.endsWith('.js'));
      if (!scripts.length) throw new Error(`no-local-paths: ${folder} holds no script, so there is nothing to check.`);
      const carrying = scripts.flatMap((name) => {
        const found = localPathIn(readFileSync(join(folder, name), 'utf8'), forms);
        return found ? [`${name} carries the local path ${found}`] : [];
      });
      if (carrying.length) throw new Error(`no-local-paths: ${carrying.join('; ')}`);
    },
  };
}
