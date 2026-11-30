import { statSync } from 'node:fs';

import { routeFromFile } from '@lib/route';
import { SITE_URL } from '@lib/site';
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

type TEntry = { route: string; lastmod: string; changefreq: string };

const XMLNS = [
  'xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"',
  'xmlns:news="http://www.google.com/schemas/sitemap-news/0.9"',
  'xmlns:xhtml="http://www.w3.org/1999/xhtml"',
  'xmlns:mobile="http://www.google.com/schemas/sitemap-mobile/1.0"',
  'xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"',
  'xmlns:video="http://www.google.com/schemas/sitemap-video/1.1"',
].join(' ');

/** Top-level pages from `src/pages/*.astro`, published posts, no 404. */
export const GET: APIRoute = async () => {
  const now = new Date().toISOString();
  const pages: TEntry[] = Object.keys(import.meta.glob('./*.astro'))
    .map((file) => routeFromFile(file.slice(1).replace(/\.astro$/, '.html')))
    .filter((route) => route !== '/404')
    .map((route) => ({ route, lastmod: now, changefreq: 'weekly' }));
  const posts: TEntry[] = (
    await getCollection('posts', (post) => !post.data.draft)
  ).map((post) => ({
    route: `/posts/${post.id}`,
    lastmod: statSync(post.filePath!).mtime.toISOString(),
    changefreq: 'monthly',
  }));

  const urls = [...pages, ...posts]
    .toSorted((a, b) => a.route.localeCompare(b.route))
    .map(({ route, lastmod, changefreq }) => {
      const loc = route === '/' ? SITE_URL : `${SITE_URL}${route}`;
      return `<url><loc>${loc}</loc><lastmod>${lastmod}</lastmod><changefreq>${changefreq}</changefreq><priority>${route === '/' ? 1 : 0.7}</priority></url>`;
    });

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>
<urlset ${XMLNS}>
${urls.join('\n')}
</urlset>
`,
    { headers: { 'Content-Type': 'application/xml' } },
  );
};
