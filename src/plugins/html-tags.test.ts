import { describe, expect, it } from 'vitest';
import { tagsOf } from './html-tags';
import { linkLawViolations } from './link-law-gate';
import { notFoundProblems, stripNotFoundHead } from './not-found-head';

/*
 * The build gates read tags through html-tags.ts. These cases are written the way the faster toolchain's minifier
 * writes HTML (bare attribute values, a space before `/>`), beside the quoted forms, so a gate can't go blind to either.
 */
describe('reading written HTML', () => {
  it('reads double-quoted, single-quoted and bare values', () => {
    const [link] = tagsOf(`<link data-rh=true rel=canonical href=https://x.test/a/ />`, 'link');
    expect(link?.attrs).toEqual({ 'data-rh': 'true', rel: 'canonical', href: 'https://x.test/a/' });
    const [meta] = tagsOf(`<meta name='robots' content="noindex, follow">`, 'meta');
    expect(meta?.attrs).toEqual({ name: 'robots', content: 'noindex, follow' });
    expect(tagsOf('<a href="https://x.test/?a=1&amp;b=2" download>', 'a')[0]?.attrs).toEqual({
      href: 'https://x.test/?a=1&b=2',
      download: '',
    });
  });

  it('holds the link law over bare attributes', () => {
    expect(linkLawViolations('<a href=https://example.org/ rel=noopener>x</a>')).toEqual([
      'third-party followed: https://example.org/',
    ]);
    expect(linkLawViolations('<a href=https://example.org/ rel="nofollow noopener">x</a>')).toEqual([]);
    expect(linkLawViolations('<a href=https://achat.aoneahsan.com/ rel="nofollow">x</a>')).toEqual([
      'ours marked nofollow: https://achat.aoneahsan.com/',
    ]);
  });

  it('keeps the 404 page from naming itself, however its head is written', () => {
    const head = [
      '<meta data-rh=true property=og:url content=https://x.test/404.html/ />',
      '<meta data-rh=true name=robots content="noindex, follow"/>',
      '<link data-rh=true rel=canonical href=https://x.test/404.html/ />',
      '<link data-rh=true rel=alternate href=https://x.test/404.html/ hreflang=en />',
      '<link rel=stylesheet href=/assets/css/a.css>',
    ].join('');
    expect(notFoundProblems(head)).toEqual(['a canonical or hreflang link', 'og:url']);
    const stripped = stripNotFoundHead(head);
    expect(notFoundProblems(stripped)).toEqual([]);
    expect(stripped).toContain('rel=stylesheet');
  });
});
