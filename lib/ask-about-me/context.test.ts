import { describe, expect, it } from 'vitest';

import { buildBlogrollContext, postSources } from './context';

describe('buildBlogrollContext', () => {
  const entries = [
    {
      title: 'First',
      href: 'https://example.com/first',
      author: 'A',
      teaser: 'Summary of the first post.',
      tags: ['ai', 'frontend'],
    },
    {
      title: 'Second',
      href: 'https://example.com/second',
      author: 'B',
      teaser: 'Summary of the second post.',
      tags: ['ai'],
    },
  ];

  it('lists the total and tag counts, then each entry with its summary', () => {
    const { combinedMarkdown } = buildBlogrollContext(entries);

    expect(combinedMarkdown).toContain('Total entries: 2');
    expect(combinedMarkdown).toContain('ai (2), frontend (1)');
    expect(combinedMarkdown).toContain(
      'Source: https://example.com/first\nAuthor: A\nTags: ai, frontend\nSummary: Summary of the first post.',
    );
  });

  it('uses only the summary and never any page or post text', () => {
    const { combinedMarkdown } = buildBlogrollContext(entries);

    expect(combinedMarkdown).not.toContain('Blogroll\n\n');
    expect(combinedMarkdown).not.toMatch(/Curriculum|bookshelf|posts\//i);
  });

  it('sets approxTokens from the markdown length', () => {
    const context = buildBlogrollContext(entries);

    expect(context.approxTokens).toBe(
      Math.ceil(context.combinedMarkdown.length / 4),
    );
  });
});

describe('postSources', () => {
  it('takes title and excerpt from rendered post markdown only', () => {
    const markdown = [
      '---',
      'title: "Site - A post"',
      '---',
      '',
      '[tdeekens](/) [/ posts](/posts)',
      '',
      '# A post',
      '',
      'First paragraph.',
    ].join('\n');
    const sources = postSources(
      new Map([
        ['/bookshelf', '# Bookshelf'],
        ['/posts/a-post', markdown],
      ]),
    );
    expect(sources).toEqual([
      { path: '/posts/a-post', title: 'A post', markdown: 'First paragraph.' },
    ]);
  });
});
