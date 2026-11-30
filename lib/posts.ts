import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

import matter from 'gray-matter';

const POSTS_DIRECTORY = join(process.cwd(), '_posts');

export type TPost = {
  content: string;
  draft: boolean;
  slug: string;
  title?: string;
  updatedAt: string;
};

/** `0007-pull-requests.mdx` → `pull-requests`; a `slug` frontmatter wins. */
export const slugOf = (fileName: string, frontmatterSlug?: unknown): string =>
  typeof frontmatterSlug === 'string'
    ? frontmatterSlug
    : fileName
        .replace(/\.mdx?$/, '')
        .split('-')
        .slice(1)
        .join('-');

const readPost = (fileName: string): TPost => {
  const file = join(POSTS_DIRECTORY, fileName);
  const { content, data } = matter(readFileSync(file, 'utf8'));
  return {
    content,
    draft: Boolean(data.draft),
    slug: slugOf(fileName, data.slug),
    title: data.title,
    updatedAt: statSync(file).mtime.toISOString(),
  };
};

/** All posts including drafts, newest first (file names are numbered). */
export const getAllPosts = (): TPost[] =>
  readdirSync(POSTS_DIRECTORY).toReversed().map(readPost);
