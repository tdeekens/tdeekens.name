import { pageFor } from '@lib/pages';
import { truncate } from '@lib/truncate';

import { ASK_ABOUT_ME_CONFIG, type SourcePath } from './config';

export type CvContext = {
  combinedMarkdown: string;
  approxTokens: number;
};

export type ContextSource = {
  path: SourcePath;
  title: string;
  markdown: string;
};

export const titleFromPath = (path: SourcePath): string =>
  pageFor(path)?.label ?? path.replace('/posts/', 'Post: ');

/**
 * Post excerpts from the rendered pages' markdown, keyed by route: the title
 * is the first `# ` heading and the excerpt starts below it, so breadcrumbs
 * and MDX syntax never reach the context.
 */
export const postSources = (
  markdownByRoute: Map<string, string>,
): ContextSource[] =>
  [...markdownByRoute]
    .filter(([route]) => route.startsWith('/posts/'))
    .map(([route, markdown]) => {
      const heading = /^# (.+)$/m.exec(markdown);
      const body = heading
        ? markdown.slice(heading.index + heading[0].length)
        : markdown;
      return {
        path: route as `/posts/${string}`,
        title: heading?.[1].trim() ?? route,
        markdown: truncate(
          body.trim(),
          ASK_ABOUT_ME_CONFIG.postExcerptChars,
          '\n\n',
        ),
      };
    });

const combineSources = (sources: ContextSource[]): string =>
  sources
    .map(
      (source) =>
        `## ${source.title}\nSource: ${source.path}\n\n${source.markdown.trim()}`,
    )
    .join('\n\n---\n\n');

export type BlogrollSource = {
  title: string;
  href: string;
  author: string;
  teaser: string;
  tags?: readonly string[];
};

/**
 * The blogroll-only context for the blogroll page's ask box. Uses each entry's
 * summary (`teaser`), not the rendered page, so nothing else leaks in. Built at
 * build time (see `scripts/postbuild.ts`).
 */
export const buildBlogrollContext = (
  entries: readonly BlogrollSource[],
): CvContext => {
  const tagCounts = new Map<string, number>();
  for (const entry of entries) {
    for (const tag of entry.tags ?? []) {
      tagCounts.set(tag, (tagCounts.get(tag) ?? 0) + 1);
    }
  }
  const tagLine = [...tagCounts]
    .toSorted((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .map(([tag, count]) => `${tag} (${count})`)
    .join(', ');

  const header = [
    '# Blogroll',
    `Total entries: ${entries.length}`,
    `Tags with entry counts: ${tagLine}`,
  ].join('\n');
  const body = entries.map((entry) =>
    [
      `## ${entry.title}`,
      `Source: ${entry.href}`,
      `Author: ${entry.author}`,
      `Tags: ${(entry.tags ?? []).join(', ') || 'none'}`,
      `Summary: ${entry.teaser}`,
    ].join('\n'),
  );
  const combinedMarkdown = [header, ...body].join('\n\n---\n\n');

  return {
    combinedMarkdown,
    approxTokens: Math.ceil(combinedMarkdown.length / 4),
  };
};

/**
 * Built once at build time (see `scripts/postbuild.ts`) from the rendered
 * pages' markdown and post excerpts, then bundled into the edge script.
 */
export const buildCvContext = (
  pageSources: ContextSource[],
  posts: ContextSource[],
): CvContext => {
  const sources = ASK_ABOUT_ME_CONFIG.includePosts
    ? [...pageSources, ...posts]
    : pageSources;
  const combinedMarkdown = combineSources(sources);

  return {
    combinedMarkdown,
    approxTokens: Math.ceil(combinedMarkdown.length / 4),
  };
};
