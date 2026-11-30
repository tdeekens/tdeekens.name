import { blogroll } from '@lib/blogroll';
import { buildBlogrollRss } from '@lib/blogroll-rss';
import { SITE_URL } from '@lib/site';
import type { APIRoute } from 'astro';

export const GET: APIRoute = () =>
  new Response(buildBlogrollRss(blogroll, SITE_URL), {
    headers: { 'Content-Type': 'application/rss+xml' },
  });
