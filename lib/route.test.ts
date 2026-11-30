import { describe, expect, it } from 'vitest';

import { fileBaseFromRoute, routeFromFile } from './route';

describe('routeFromFile', () => {
  it('strips .html and index', () => {
    expect(routeFromFile('/index.html')).toBe('/');
    expect(routeFromFile('/posts/foo.html')).toBe('/posts/foo');
    expect(routeFromFile('/bookshelf')).toBe('/bookshelf');
  });
});

describe('fileBaseFromRoute', () => {
  it('is the inverse for the root', () => {
    expect(fileBaseFromRoute('/')).toBe('/index');
    expect(fileBaseFromRoute('/bookshelf')).toBe('/bookshelf');
  });
});
