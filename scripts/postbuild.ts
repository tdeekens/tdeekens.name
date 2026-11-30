#!/usr/bin/env tsx
/**
 * Runs after `astro build` and writes what needs the rendered HTML (sitemap,
 * robots.txt and the blogroll feed are Astro endpoints in `src/pages/`):
 *
 * - `dist/<page>.md` for every page (served for `Accept: text/markdown`)
 * - `edge/generated/context.json` (the ask-about-me context)
 * - `edge/generated/routes.json` (pages and markdown token counts)
 */
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';

import { htmlToMarkdown } from 'accept-md-runtime';

import { ASK_ABOUT_ME_CONFIG } from '../lib/ask-about-me/config';
import {
  buildCvContext,
  postSources,
  titleFromPath,
} from '../lib/ask-about-me/context';
import { getAllPosts, type TPost } from '../lib/posts';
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

function writeMarkdown(pages: string[]): Map<string, string> {
  const markdownByRoute = new Map<string, string>();
  for (const file of pages) {
    const markdown = htmlToMarkdown(readFileSync(file, 'utf8'), {
      cleanSelectors: CLEAN_SELECTORS,
    });
    writeFileSync(file.replace(/\.html$/, '.md'), markdown);
    markdownByRoute.set(routeOf(file), markdown);
  }
  return markdownByRoute;
}

function writeContext(markdownByRoute: Map<string, string>, posts: TPost[]) {
  const pageSources = ASK_ABOUT_ME_CONFIG.pageSourcePaths.map((path) => {
    const markdown = markdownByRoute.get(path);
    if (!markdown) {
      throw new Error(`No markdown for context page ${path}`);
    }
    return { path, title: titleFromPath(path), markdown };
  });
  const published = posts.filter((post) => !post.draft);
  const context = buildCvContext(pageSources, postSources(published));
  const out = 'edge/generated/context.json';
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, JSON.stringify(context) + '\n');
  return context;
}

/** Rough token estimate sent as `X-Markdown-Tokens`. */
const countWords = (text: string) => text.split(/\s+/).filter(Boolean).length;

function writeRoutes(markdownByRoute: Map<string, string>) {
  const routes: TRouteManifest = Object.fromEntries(
    [...markdownByRoute].map(([route, markdown]) => [
      route,
      { markdownTokens: countWords(markdown) },
    ]),
  );
  writeFileSync('edge/generated/routes.json', JSON.stringify(routes) + '\n');
}

function main() {
  const pages = listHtml(DIST).filter((file) => routeOf(file) !== '/404');
  const posts = getAllPosts();
  const markdownByRoute = writeMarkdown(pages);
  const context = writeContext(markdownByRoute, posts);
  writeRoutes(markdownByRoute);

  console.error(
    `postbuild: ${markdownByRoute.size} markdown pages, context ~${context.approxTokens} tokens`,
  );
}

main();
