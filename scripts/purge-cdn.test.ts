// @vitest-environment node
import { describe, expect, it } from 'vitest';

import { purgePlan } from './purge-cdn';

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
