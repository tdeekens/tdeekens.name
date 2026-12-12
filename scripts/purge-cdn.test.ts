// @vitest-environment node
import { describe, expect, it, vi } from 'vitest';

import { createBunnyApi, purgePlan, retryDelayMs } from './purge-cdn';

const rateLimited = (
  body = '{"reason":"rate_limited","retry_after_seconds":1}',
) => new Response(body, { status: 429 });

/** A fetch that answers with the given responses in order. */
const fetchSequence = (...responses: Response[]) => {
  const queue = [...responses];
  return vi.fn<typeof fetch>(async () => {
    const next = queue.shift();
    if (!next) {
      throw new Error('unexpected extra request');
    }
    return next;
  });
};

const setup = (...responses: Response[]) => {
  const fetch = fetchSequence(...responses);
  const sleep = vi.fn(async (_ms: number) => {});
  return { fetch, sleep, api: createBunnyApi({ apiKey: 'key', fetch, sleep }) };
};

describe('retryDelayMs', () => {
  it("uses Bunny's retry_after_seconds", () => {
    expect(retryDelayMs('{"retry_after_seconds":1}', null, 1)).toBe(1000);
  });

  it('falls back to the Retry-After header', () => {
    expect(retryDelayMs('not json', '3', 1)).toBe(3000);
  });

  it('falls back to exponential backoff', () => {
    expect(retryDelayMs('', null, 1)).toBe(2000);
    expect(retryDelayMs('', null, 3)).toBe(8000);
  });

  it('caps the delay at 30 seconds', () => {
    expect(retryDelayMs('{"retry_after_seconds":3600}', null, 1)).toBe(30_000);
  });

  it('ignores a negative retry_after_seconds', () => {
    expect(retryDelayMs('{"retry_after_seconds":-5}', null, 2)).toBe(4000);
  });
});

describe('createBunnyApi', () => {
  it('sends the purge with the access key', async () => {
    const { fetch, api } = setup(new Response(null, { status: 204 }));
    await api.purgeUrl('https://www.example.com/sitemap.xml');
    expect(fetch).toHaveBeenCalledWith(
      'https://api.bunny.net/purge?url=https%3A%2F%2Fwww.example.com%2Fsitemap.xml&async=false',
      { method: 'POST', headers: { AccessKey: 'key' } },
    );
  });

  it('retries a 429 after the delay Bunny asks for, then succeeds', async () => {
    const { fetch, sleep, api } = setup(
      rateLimited(),
      rateLimited(),
      new Response(null, { status: 204 }),
    );
    await api.purgeZone('7088003');
    expect(fetch).toHaveBeenCalledTimes(3);
    expect(sleep.mock.calls).toEqual([[1000], [1000]]);
  });

  it('gives up after 5 attempts', async () => {
    const { fetch, sleep, api } = setup(
      ...Array.from({ length: 5 }, () => rateLimited()),
    );
    await expect(api.purgeZone('7088003')).rejects.toThrow(
      '/pullzone/7088003/purgeCache: 429',
    );
    expect(fetch).toHaveBeenCalledTimes(5);
    expect(sleep).toHaveBeenCalledTimes(4);
  });

  it('does not retry other errors', async () => {
    const { fetch, sleep, api } = setup(
      new Response('forbidden', { status: 401 }),
    );
    await expect(api.purgeZone('7088003')).rejects.toThrow('401 forbidden');
    expect(fetch).toHaveBeenCalledTimes(1);
    expect(sleep).not.toHaveBeenCalled();
  });

  it('purges every URL, at most 4 at a time', async () => {
    let inFlight = 0;
    let peak = 0;
    const slowFetch = vi.fn<typeof fetch>(async () => {
      inFlight++;
      peak = Math.max(peak, inFlight);
      await new Promise((resolve) => setTimeout(resolve, 1));
      inFlight--;
      return new Response(null, { status: 204 });
    });
    const api = createBunnyApi({
      apiKey: 'key',
      fetch: slowFetch,
      sleep: async () => {},
    });
    const urls = Array.from(
      { length: 10 },
      (_, i) => `https://www.example.com/p${i}`,
    );
    await api.purgeUrls(urls);
    expect(slowFetch).toHaveBeenCalledTimes(10);
    expect(peak).toBe(4);
  });
});

describe('purgePlan', () => {
  const plan = purgePlan({
    modified: ['bookshelf.html', 'bookshelf.md', 'me.jpg'],
    added: ['_astro/app.abc123.js', 'posts/new.html', 'posts/new.jpg'],
    routes: ['/', '/bookshelf', '/posts/new'],
    staticHost: 'static.b-cdn.net',
    siteHosts: ['www.example.com', 'site.b-cdn.net'],
  });

  it('purges changed stored files, skipping new hashed assets', () => {
    expect(plan.staticUrls).toEqual([
      'https://static.b-cdn.net/bookshelf.html',
      'https://static.b-cdn.net/bookshelf.md',
      'https://static.b-cdn.net/me.jpg',
      'https://static.b-cdn.net/posts/new.html',
      'https://static.b-cdn.net/posts/new.jpg',
    ]);
  });

  it('purges every route and changed public file on each site host', () => {
    const paths = [
      '/',
      '/bookshelf',
      '/posts/new',
      '/sitemap.xml',
      '/robots.txt',
      '/blogroll.xml',
      '/me.jpg',
      '/posts/new.jpg',
    ];
    expect(plan.siteUrls).toEqual([
      ...paths.map((path) => `https://www.example.com${path}`),
      ...paths.map((path) => `https://site.b-cdn.net${path}`),
    ]);
    expect(plan.siteUrls.some((url) => url.includes('/_astro/'))).toBe(false);
  });
});
