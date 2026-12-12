import { readEnv } from './env';

/**
 * Normalizes `ASSETS_URL` into Astro's `build.assetsPrefix`: an https origin
 * without a trailing slash, or `undefined` to keep `/_astro/*` same-origin.
 * Anything else throws, so a typo fails the build instead of shipping pages
 * with broken CSS and JS.
 */
export function assetsPrefixFrom(
  value: string | undefined,
): string | undefined {
  if (!value) {
    return undefined;
  }
  let url: URL;
  try {
    url = new URL(value);
  } catch {
    throw new Error(`ASSETS_URL must be an absolute URL, got "${value}"`);
  }
  if (url.protocol !== 'https:') {
    throw new Error(`ASSETS_URL must use https, got "${value}"`);
  }
  if (url.pathname !== '/' || url.search || url.hash) {
    throw new Error(
      `ASSETS_URL must be an origin without a path, got "${value}"`,
    );
  }
  return url.origin;
}

/**
 * Origin of the static pull zone that serves the hashed `/_astro/*` files
 * (CSS, JS, fonts) directly, so they skip the edge script. Unset locally.
 */
export const ASSETS_PREFIX = assetsPrefixFrom(readEnv('ASSETS_URL'));
