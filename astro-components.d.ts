/**
 * Plain `tsc` cannot read `.astro` files (Astro's own tooling types them), so
 * imports of them, e.g. in container-rendered tests, need this declaration.
 */
declare module '*.astro' {
  import type { AstroComponentFactory } from 'astro/runtime/server/index.js';

  const component: AstroComponentFactory;
  export default component;
}
