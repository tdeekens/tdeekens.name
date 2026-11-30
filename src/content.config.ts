import { defineCollection } from 'astro/content/config';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

import { slugOf } from '../lib/posts';

/**
 * Blog posts live in `_posts/NNNN-slug.mdx`. The URL slug comes from the
 * `slug` frontmatter, falling back to the file name without its number.
 */
const posts = defineCollection({
  loader: glob({
    base: './_posts',
    pattern: '*.{md,mdx}',
    generateId: ({ entry, data }) => slugOf(entry, data.slug),
  }),
  schema: z.object({
    title: z.string(),
    slug: z.string().optional(),
    description: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { posts };
