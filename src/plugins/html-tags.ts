/*
 * The opening tags of written HTML, read by HTML's own rules for attributes: a value is double-quoted, single-quoted
 * or bare. Every build check here reads tags through this file. The faster toolchain's minifier writes bare values
 * (`rel=canonical`), and on 22 December 2026 that made the 404 step fail and would have hidden every external link
 * from the link-law gate, whose patterns only knew `href="…"`.
 */

export interface Tag {
  /** The opening tag exactly as written. */
  readonly raw: string;
  /** Its attributes: names in lower case, values with entities decoded ('' for an attribute written without one). */
  readonly attrs: Readonly<Record<string, string>>;
}

const ATTRIBUTE = /([^\s"'<>/=]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g;
const ENTITY: Readonly<Record<string, string>> = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", '#39': "'" };

const decode = (value: string): string => value.replace(/&(amp|lt|gt|quot|apos|#39);/g, (_, name: string) => ENTITY[name] ?? '');

/** The attributes written after a tag's name, the first of each name winning (as a browser keeps it). */
export function attributesOf(inner: string): Record<string, string> {
  const out: Record<string, string> = {};
  for (const m of inner.matchAll(ATTRIBUTE)) {
    const name = (m[1] ?? '').toLowerCase();
    if (name && !(name in out)) out[name] = decode(m[2] ?? m[3] ?? m[4] ?? '');
  }
  return out;
}

const pattern = (name: string): RegExp => new RegExp(`<${name}\\b((?:"[^"]*"|'[^']*'|[^'">])*)>`, 'gi');

/** Every opening `<name …>` tag in the HTML, in order. */
export function tagsOf(html: string, name: string): Tag[] {
  return [...html.matchAll(pattern(name))].map((m) => ({ raw: m[0], attrs: attributesOf(m[1] ?? '') }));
}

/** The HTML without every opening `<name …>` tag whose attributes `drop` accepts. */
export function withoutTags(html: string, name: string, drop: (attrs: Record<string, string>) => boolean): string {
  return html.replace(pattern(name), (raw: string, inner: string) => (drop(attributesOf(inner)) ? '' : raw));
}

/** The space-separated tokens of an attribute such as `rel`, in lower case. */
export const tokens = (value: string | undefined): string[] => (value ?? '').toLowerCase().split(/\s+/).filter(Boolean);
