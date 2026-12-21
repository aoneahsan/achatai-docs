import { configDefaults, defineConfig } from 'vitest/config';

/**
 * Vitest collects this site's own tests, wherever they live, and nothing from the local tool folders.
 * `.claude/` and `.agents/` are git-excluded working folders on the author's machine; their scripts carry
 * `node --test` files, which are not Vitest suites and would fail the run as "no test suite found".
 */
export default defineConfig({
  test: {
    exclude: [...configDefaults.exclude, '.claude/**', '.agents/**'],
  },
});
