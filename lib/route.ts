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

/**
 * Every page the build produced, keyed by clean URL. Written by postbuild and
 * bundled into the edge, so unknown paths never reach storage and markdown
 * responses can stream with a precomputed token count.
 */
export type TRouteManifest = Record<
  string,
  {
    markdownTokens?: number;
    /** Draft post: served for previews, but with `X-Robots-Tag: noindex`. */
    draft?: boolean;
  }
>;
