import { readEnv } from './env';

/** Public origin without a trailing slash, for canonical URLs and feeds. */
export const SITE_URL = readEnv(
  'SITE_URL',
  'https://www.tdeekens.name',
)!.replace(/\/$/, '');
