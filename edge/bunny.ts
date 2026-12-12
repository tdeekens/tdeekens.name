import process from 'node:process';

/**
 * Bunny Edge Scripting entry (standalone script, "Run script before cache"
 * enabled). Static files come from a Bunny Storage zone exposed through its
 * own pull zone (`STATIC_ORIGIN`). Bundled by `scripts/build-edge.ts`.
 *
 * Env: STATIC_ORIGIN, AI_BASE_URL, AI_API_KEY, AI_MODEL, AI_AUTH,
 * BUNNY_DATABASE_URL, BUNNY_DATABASE_AUTH_TOKEN.
 */
import { connect } from '@bunny.net/database-client';
import * as BunnySDK from '@bunny.net/edgescript-sdk';
import { ASK_ABOUT_ME_CONFIG } from '@lib/ask-about-me/config';
import type { CvContext } from '@lib/ask-about-me/context';

import type { ChatModel } from './chat-model';
import blogrollContext from './generated/context-blogroll.json';
import context from './generated/context.json';
import routes from './generated/routes.json';
import { createHandler } from './handler';
import { createLog } from './log';
import { createModel } from './model';
import {
  type AsyncRateLimiter,
  inMemoryRateLimiter,
  sqlRateLimiter,
  withFallback,
} from './rate-limit';
import {
  createStaticFetch,
  isSelfOrigin,
  normalizeOrigin,
} from './static-origin';

declare const Bunny: { v1: { waitUntil: (promise: Promise<unknown>) => void } };

const env = process.env;
const log = createLog({ host: 'bunny' });

const staticOrigin = normalizeOrigin(env.STATIC_ORIGIN);
// Baked in by scripts/build-edge.ts from SITE_URL. Only the canonical host is
// indexable; the *.b-cdn.net host and any other alias get noindex.
declare const BUILD_SITE_URL: string;
const siteHost = new URL(BUILD_SITE_URL).hostname;

function createLimiter(): AsyncRateLimiter {
  const memory = inMemoryRateLimiter(ASK_ABOUT_ME_CONFIG.rateLimit);
  if (!env.BUNNY_DATABASE_URL || !env.BUNNY_DATABASE_AUTH_TOKEN) {
    log.warn({}, 'no BUNNY_DATABASE_URL, using in-memory rate limits');
    return memory;
  }
  const db = connect({
    url: env.BUNNY_DATABASE_URL,
    authToken: env.BUNNY_DATABASE_AUTH_TOKEN,
    timeout: 2000,
  });
  const shared = sqlRateLimiter(
    (sql, args) =>
      db
        .prepare(sql)
        .bind(...args)
        .first<Record<string, unknown>>(),
    ASK_ABOUT_ME_CONFIG.rateLimit,
  );
  return withFallback(shared, memory, (error) =>
    log.error({ err: error }, 'rate limit store failed, using memory'),
  );
}

// Built once per isolate; a config error leaves it unset and is retried.
let model: ChatModel | undefined;

const handle = createHandler({
  fetchAsset: createStaticFetch(staticOrigin, log),
  routes,
  isNoIndex: (url) => url.hostname !== siteHost,
  waitUntil: (promise) => Bunny.v1.waitUntil(promise),
  ask: {
    contexts: {
      cv: context as CvContext,
      general: context as CvContext,
      blogroll: blogrollContext as CvContext,
    },
    limiter: createLimiter(),
    getModel: () => (model ??= createModel(env)),
    log,
  },
});

BunnySDK.net.http.serve(async (request: Request) => {
  if (isSelfOrigin(staticOrigin, new URL(request.url))) {
    log.error({ staticOrigin }, 'STATIC_ORIGIN points at this script (loop)');
    return new Response('Static origin misconfigured', { status: 508 });
  }
  try {
    return await handle(request);
  } catch (error) {
    log.error({ err: error, url: request.url }, 'unhandled error');
    return new Response('Internal Server Error', { status: 500 });
  }
});
