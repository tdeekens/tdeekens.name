#!/usr/bin/env tsx
/**
 * Purges only what a deploy changed, so immutable `_astro/*` assets stay
 * cached on both pull zones.
 *
 * - Static zone (mirrors storage): the stored files whose content changed.
 *   New hashed assets were never cached and are skipped.
 * - Site zone (edge responses): every page route, plus the feed, sitemap,
 *   robots and changed non-`_astro` files, on each site host.
 *
 * Falls back to purging a whole zone when its hostname is not configured, or
 * when FULL_PURGE=true (e.g. after changing cache headers in the edge script).
 *
 * Env: BUNNY_API_KEY, BUNNY_SITE_PULL_ZONE_ID, BUNNY_STATIC_PULL_ZONE_ID,
 *      SITE_URL, BUNNY_STATIC_HOST (static pull zone hostname, optional),
 *      BUNNY_SITE_EXTRA_HOSTS (comma separated, e.g. the b-cdn.net host),
 *      FULL_PURGE (optional)
 * Reads: dist-edge/storage-changes.json, edge/generated/routes.json
 */
import { readFileSync } from 'node:fs';

import { readEnv, requireEnv } from '../lib/env';
import type { TRouteManifest } from '../lib/route';
import { SITE_URL } from '../lib/site';

const API = 'https://api.bunny.net';
// The purge API rate limits bursts (429 `rate_limited`); stay well below it.
const CONCURRENCY = 4;
const SITE_FILES = ['/sitemap.xml', '/robots.txt', '/blogroll.xml'];

const MAX_ATTEMPTS = 5;
const MAX_RETRY_DELAY_MS = 30_000;

/**
 * How long to wait after a 429: Bunny's `retry_after_seconds` body field,
 * else a `Retry-After` header in seconds, else exponential backoff. Capped,
 * so a bad value cannot stall the deploy.
 */
export function retryDelayMs(
  body: string,
  retryAfterHeader: string | null,
  attempt: number,
): number {
  let seconds: number | undefined;
  try {
    const parsed = JSON.parse(body) as { retry_after_seconds?: unknown };
    if (typeof parsed.retry_after_seconds === 'number') {
      seconds = parsed.retry_after_seconds;
    }
  } catch {
    // Not JSON; fall through to the header.
  }
  if (seconds === undefined && retryAfterHeader !== null) {
    const header = Number(retryAfterHeader);
    seconds = Number.isFinite(header) ? header : undefined;
  }
  const ms =
    seconds !== undefined && seconds >= 0
      ? seconds * 1000
      : 2 ** attempt * 1000;
  return Math.min(ms, MAX_RETRY_DELAY_MS);
}

type BunnyApiDeps = {
  apiKey: string;
  fetch?: typeof fetch;
  sleep?: (ms: number) => Promise<void>;
};

/** Bunny API calls that retry 429s, so a burst of purges cannot fail a deploy. */
export function createBunnyApi({
  apiKey,
  fetch: fetchImpl = fetch,
  sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms)),
}: BunnyApiDeps) {
  async function call(path: string) {
    for (let attempt = 1; ; attempt++) {
      const response = await fetchImpl(`${API}${path}`, {
        method: 'POST',
        headers: { AccessKey: apiKey },
      });
      if (response.ok) {
        return;
      }
      const body = await response.text();
      if (response.status !== 429 || attempt >= MAX_ATTEMPTS) {
        throw new Error(`${path}: ${response.status} ${body}`);
      }
      await sleep(
        retryDelayMs(body, response.headers.get('retry-after'), attempt),
      );
    }
  }

  const purgeUrl = (url: string) =>
    call(`/purge?url=${encodeURIComponent(url)}&async=false`);

  return {
    purgeZone: (id: string) => call(`/pullzone/${id}/purgeCache`),
    purgeUrl,
    async purgeUrls(urls: string[]) {
      const queue = [...urls];
      await Promise.all(
        Array.from({ length: CONCURRENCY }, async () => {
          for (let url = queue.shift(); url; url = queue.shift()) {
            await purgeUrl(url);
          }
        }),
      );
    },
  };
}

const isAsset = (key: string) => key.startsWith('_astro/');
const isPage = (key: string) => /\.(html|md)$/.test(key);

/** Pure, for tests: which URLs each zone needs purged. */
export function purgePlan(input: {
  modified: string[];
  added: string[];
  routes: string[];
  staticHost?: string;
  siteHosts: string[];
}) {
  const staticUrls = [
    ...input.modified,
    ...input.added.filter((key) => !isAsset(key)),
  ].map((key) => `https://${input.staticHost}/${key}`);
  const sitePaths = [
    ...new Set([
      ...input.routes,
      ...SITE_FILES,
      ...[...input.modified, ...input.added]
        .filter((key) => !isAsset(key) && !isPage(key))
        .map((key) => `/${key}`),
    ]),
  ];
  const siteUrls = input.siteHosts.flatMap((host) =>
    sitePaths.map((path) => `https://${host}${path}`),
  );
  return { staticUrls, siteUrls };
}

async function main() {
  const env = requireEnv(
    'BUNNY_API_KEY',
    'BUNNY_SITE_PULL_ZONE_ID',
    'BUNNY_STATIC_PULL_ZONE_ID',
  );
  const { purgeZone, purgeUrls } = createBunnyApi({
    apiKey: env.BUNNY_API_KEY,
  });
  const staticHost = readEnv('BUNNY_STATIC_HOST');
  const siteHosts = [
    new URL(SITE_URL).hostname,
    ...(readEnv('BUNNY_SITE_EXTRA_HOSTS') ?? '')
      .split(',')
      .map((host) => host.trim())
      .filter(Boolean),
  ];
  const fullPurge = readEnv('FULL_PURGE') === 'true';
  const { modified, added } = JSON.parse(
    readFileSync('dist-edge/storage-changes.json', 'utf8'),
  ) as { modified: string[]; added: string[] };
  const routes = Object.keys(
    JSON.parse(
      readFileSync('edge/generated/routes.json', 'utf8'),
    ) as TRouteManifest,
  );
  const plan = purgePlan({ modified, added, routes, staticHost, siteHosts });
  const storageChanged = modified.length + added.length > 0;
  // The static zone mirrors storage: nothing to purge if nothing changed.
  const purgeStatic = async () => {
    if (!storageChanged) {
      return;
    }
    await (fullPurge || !staticHost
      ? purgeZone(env.BUNNY_STATIC_PULL_ZONE_ID)
      : purgeUrls(plan.staticUrls));
  };

  await Promise.all([
    // The site zone always needs fresh pages: the edge script was redeployed.
    fullPurge
      ? purgeZone(env.BUNNY_SITE_PULL_ZONE_ID)
      : purgeUrls(plan.siteUrls),
    purgeStatic(),
  ]);
  console.error(
    fullPurge
      ? 'purge-cdn: full purge of both zones'
      : `purge-cdn: ${plan.siteUrls.length} site URLs, ${
          staticHost
            ? `${plan.staticUrls.length} static URLs`
            : 'whole static zone'
        }${storageChanged ? '' : ' (storage unchanged, static zone kept)'}`,
  );
}

// Only when run as a script, so tests can import `purgePlan`.
if (process.argv[1]?.endsWith('purge-cdn.ts')) {
  main().catch((error: unknown) => {
    console.error(error);
    process.exitCode = 1;
  });
}
