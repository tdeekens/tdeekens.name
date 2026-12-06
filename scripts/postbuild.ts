#!/usr/bin/env tsx
/**
 * Runs after `astro build` and writes what needs the rendered HTML (sitemap,
 * robots.txt and the blogroll feed are Astro endpoints in `src/pages/`):
 *
 * - `dist/<page>.md` for every page (served for `Accept: text/markdown`)
 * - `edge/generated/context.json` (the ask-about-me context)
 * - `edge/generated/context-blogroll.json` (the blogroll ask box's context)
 * - `edge/generated/routes.json` (pages and markdown token counts)
 */
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';

import { htmlToMarkdown } from 'accept-md-runtime';

import { ASK_ABOUT_ME_CONFIG } from '../lib/ask-about-me/config';
import {
  buildBlogrollContext,
  buildCvContext,
  postSources,
  titleFromPath,
} from '../lib/ask-about-me/context';
import { blogroll } from '../lib/blogroll';
import { routeFromFile, type TRouteManifest } from '../lib/route';

const DIST = 'dist';
// Same rules the site used with accept-md on Vercel.
const CLEAN_SELECTORS = [
  'nav',
  'footer',
  '.no-markdown',
  '[data-no-markdown]',
  'astro-island > template',
  // Shortcuts help and page controls are interactive chrome, not content.
  'dialog',
  '[data-page-controls]',
];

const listHtml = (dir: string): string[] =>
  readdirSync(dir, { recursive: true, encoding: 'utf8' })
    .filter((file) => file.endsWith('.html') && !file.startsWith('_astro/'))
    .map((file) => join(dir, file));

const routeOf = (file: string): string =>
  routeFromFile(`/${relative(DIST, file)}`);

/** Set by `src/pages/posts/[slug].astro` for posts marked `draft`. */
const DRAFT_META = /<meta\s[^>]*name="draft"/;

function writeMarkdown(pages: string[]) {
  const markdownByRoute = new Map<string, string>();
  const drafts = new Set<string>();
  for (const file of pages) {
    const html = readFileSync(file, 'utf8');
    const markdown = htmlToMarkdown(html, { cleanSelectors: CLEAN_SELECTORS });
    writeFileSync(file.replace(/\.html$/, '.md'), markdown);
    markdownByRoute.set(routeOf(file), markdown);
    if (DRAFT_META.test(html)) {
      drafts.add(routeOf(file));
    }
  }
  return { markdownByRoute, drafts };
}

function writeContext(
  markdownByRoute: Map<string, string>,
  drafts: Set<string>,
) {
  const pageSources = ASK_ABOUT_ME_CONFIG.pageSourcePaths.map((path) => {
    const markdown = markdownByRoute.get(path);
    if (!markdown) {
      throw new Error(`No markdown for context page ${path}`);
    }
    return { path, title: titleFromPath(path), markdown };
  });
  // Drafts are reachable by URL but must not surface through the chat.
  const published = new Map(
    [...markdownByRoute].filter(([route]) => !drafts.has(route)),
  );
  const context = buildCvContext(pageSources, postSources(published));
  const out = 'edge/generated/context.json';
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, JSON.stringify(context) + '\n');
  return context;
}

function writeBlogrollContext() {
  const context = buildBlogrollContext(blogroll);
  const out = 'edge/generated/context-blogroll.json';
  writeFileSync(out, JSON.stringify(context) + '\n');
  return context;
}

/** Rough token estimate sent as `X-Markdown-Tokens`. */
const countWords = (text: string) => text.split(/\s+/).filter(Boolean).length;

function writeRoutes(
  markdownByRoute: Map<string, string>,
  drafts: Set<string>,
) {
  const routes: TRouteManifest = Object.fromEntries(
    [...markdownByRoute].map(([route, markdown]) => [
      route,
      {
        markdownTokens: countWords(markdown),
        ...(drafts.has(route) && { draft: true }),
      },
    ]),
  );
  writeFileSync('edge/generated/routes.json', JSON.stringify(routes) + '\n');
}

function main() {
  const pages = listHtml(DIST).filter((file) => routeOf(file) !== '/404');
  const { markdownByRoute, drafts } = writeMarkdown(pages);
  const context = writeContext(markdownByRoute, drafts);
  const blogrollContext = writeBlogrollContext();
  writeRoutes(markdownByRoute, drafts);

  console.error(
    `postbuild: ${markdownByRoute.size} markdown pages, context ~${context.approxTokens} tokens, blogroll context ~${blogrollContext.approxTokens} tokens`,
  );
}

main();
