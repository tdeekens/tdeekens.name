/**
 * Clean URLs over `build.format: 'file'` output: `/bookshelf` is served from
 * `bookshelf.html` (or `.md`), `/` from `index.html`.
 */

/** `/posts/foo.html` → `/posts/foo`, `/index.html` → `/`. */
export const routeFromFile = (path: string): string =>
  path.replace(/\.html$/, '').replace(/\/index$/, '') || '/';

/** `/` → `/index`, `/bookshelf` → `/bookshelf`; append `.html` or `.md`. */
export const fileBaseFromRoute = (route: string): string =>
  route === '/' ? '/index' : route;
