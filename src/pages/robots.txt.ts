import { SITE_URL } from '@lib/site';
import type { APIRoute } from 'astro';

export const GET: APIRoute = () =>
  new Response(`# *
User-agent: *
Content-Signal: ai-train=no, search=yes, ai-input=no
Allow: /

# Host
Host: ${SITE_URL}

# Sitemaps
Sitemap: ${SITE_URL}/sitemap.xml
`);
