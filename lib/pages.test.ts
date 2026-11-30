// @vitest-environment node
import { readdirSync } from 'node:fs';

import { describe, expect, it } from 'vitest';

import { PAGES } from './pages';
import { routeFromFile } from './route';

describe('PAGES', () => {
  it('lists every top-level page in src/pages', () => {
    const files = readdirSync('src/pages')
      .filter((file) => file.endsWith('.astro') && file !== '404.astro')
      .map((file) => routeFromFile(`/${file.replace(/\.astro$/, '.html')}`));
    expect(PAGES.map((page) => page.path).toSorted()).toEqual(files.toSorted());
  });

  it('gives every page a unique shortcut', () => {
    const keys = PAGES.map((page) => page.shortcut);
    expect(new Set(keys).size).toBe(keys.length);
  });
});
