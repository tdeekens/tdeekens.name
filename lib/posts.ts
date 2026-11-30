/** Prose reading speed; code is read at half of it. */
const WORDS_PER_MINUTE = 230;

const FENCED_CODE = /^(`{3,}|~{3,})[^\n]*\n[\s\S]*?^\1\s*$/gm;

const countWords = (text: string): number =>
  text.split(/\s+/).filter((word) => /[\p{L}\p{N}]/u.test(word)).length;

/** Markdown/MDX without the syntax that is not read: imports, tags, URLs. */
const proseOf = (markdown: string): string =>
  markdown
    .replace(/^(import|export)\s.*$/gm, '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/!?\[([^\]]*)\]\([^)]*\)/g, '$1');

/**
 * Minutes to read a post body, rounded up, at least 1. Fenced code counts
 * double as it is read at half the speed of prose.
 */
export function readingMinutes(markdown: string): number {
  const code = markdown.match(FENCED_CODE) ?? [];
  // Count the code only, not the fence lines with their language tag.
  const codeWords = code.reduce(
    (sum, block) => sum + countWords(block.split('\n').slice(1, -1).join('\n')),
    0,
  );
  const proseWords = countWords(proseOf(markdown.replace(FENCED_CODE, ' ')));
  const minutes = (proseWords + codeWords * 2) / WORDS_PER_MINUTE;
  return Math.max(1, Math.ceil(minutes));
}

type TSortablePost = { id: string; filePath?: string };

/** Newest first: `_posts/NNNN-slug.mdx` sorted by file name, descending. */
export const newestFirst = <Post extends TSortablePost>(
  posts: Post[],
): Post[] =>
  posts.toSorted((a, b) =>
    (b.filePath ?? b.id).localeCompare(a.filePath ?? a.id),
  );

/**
 * The posts before and after `id` in a newest-first list: `newer` is the one
 * above it, `older` the one below. Both are undefined for unlisted posts,
 * e.g. drafts.
 */
export function neighboursOf<Post extends { id: string }>(
  posts: Post[],
  id: string,
): { newer?: Post; older?: Post } {
  const index = posts.findIndex((post) => post.id === id);
  if (index === -1) {
    return {};
  }
  return { newer: posts[index - 1], older: posts[index + 1] };
}
