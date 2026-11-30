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
