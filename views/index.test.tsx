import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import Home, { mergeArticles } from './index';

const posts = [
  {
    title: 'Newest post',
    slug: 'newest-post',
    description: 'What the newest post is about.',
    readingMinutes: 4,
  },
  { title: 'Older post', slug: 'older-post', readingMinutes: 1 },
];

/** The muted line under an article's link. */
const details = (title: string | RegExp) =>
  screen.getByRole('link', { name: title }).nextElementSibling?.textContent;

describe('Home articles', () => {
  it('lists the external article first, then posts newest first', () => {
    expect(mergeArticles(posts).map((article) => article.href)).toEqual([
      'https://commercetools.com/blog/ai-first-engineering-at-commercetools',
      '/posts/newest-post',
      '/posts/older-post',
    ]);
  });

  it('shows the description and reading time under each post', () => {
    render(<Home posts={posts} />);
    expect(details('Newest post')).toBe(
      'What the newest post is about. · 4 min read',
    );
    // Without a description only the reading time is shown.
    expect(details('Older post')).toBe('1 min read');
  });

  it('shows the host instead of a reading time for external articles', () => {
    render(<Home posts={posts} />);
    expect(details(/AI-first engineering journey/)).toMatch(
      /adoption\. · commercetools\.com ↗$/,
    );
  });
});
