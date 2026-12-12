export type SourcePath =
  | '/curriculum-vitae'
  | '/bookshelf'
  | '/blogroll'
  | `/posts/${string}`;

export const ASK_ABOUT_ME_CONFIG = {
  pageSourcePaths: ['/curriculum-vitae', '/bookshelf', '/blogroll'] as const,
  includePosts: true,
  postExcerptChars: 400,
  rateLimit: {
    windowMs: 1000 * 60 * 60,
    maxRequests: 20,
  },
  request: {
    maxMessages: 20,
    maxCharsPerMessage: 2000,
  },
  // The model id comes from `AI_MODEL` (Eden naming, e.g. `anthropic/claude-haiku-5-5`). No
  // temperature: current Claude models reject sampling parameters.
  model: {
    maxOutputTokens: 1000,
  },
} as const;
