import { describe, expect, it } from 'vitest';

import { neighboursOf, newestFirst, readingMinutes } from './posts';

const words = (count: number) => Array(count).fill('word').join(' ');

describe('readingMinutes', () => {
  it('is at least one minute', () => {
    expect(readingMinutes('')).toBe(1);
    expect(readingMinutes('A short note.')).toBe(1);
  });

  it('reads prose at 230 words per minute, rounded up', () => {
    expect(readingMinutes(words(230))).toBe(1);
    expect(readingMinutes(words(231))).toBe(2);
    expect(readingMinutes(words(1840))).toBe(8);
  });

  it('reads fenced code at half speed', () => {
    const code = '```js\n' + words(230) + '\n```';
    expect(readingMinutes(code)).toBe(2);
    expect(readingMinutes(`${words(230)}\n\n${code}`)).toBe(3);
  });

  it('ignores imports, tags, link URLs and punctuation', () => {
    const mdx = [
      "import Foo from '@components/foo';",
      '<PostImage src="/posts/a/01.png" alt="An image" align="left" />',
      '[a link](https://example.com/a/very/long/url) — done',
    ].join('\n');
    expect(readingMinutes(mdx)).toBe(1);
  });
});

describe('newestFirst', () => {
  it('sorts by file name, descending', () => {
    const posts = [
      { id: 'b', filePath: '_posts/0001-b.mdx' },
      { id: 'c', filePath: '_posts/0002-c.mdx' },
      { id: 'a', filePath: '_posts/0000-2017-a.mdx' },
    ];
    expect(newestFirst(posts).map((post) => post.id)).toEqual(['c', 'b', 'a']);
  });
});

describe('neighboursOf', () => {
  const posts = [{ id: 'new' }, { id: 'mid' }, { id: 'old' }];

  it('returns the newer and older post', () => {
    expect(neighboursOf(posts, 'mid')).toEqual({
      newer: { id: 'new' },
      older: { id: 'old' },
    });
  });

  it('has no newer post for the newest and no older for the oldest', () => {
    expect(neighboursOf(posts, 'new')).toEqual({
      newer: undefined,
      older: { id: 'mid' },
    });
    expect(neighboursOf(posts, 'old')).toEqual({
      newer: { id: 'mid' },
      older: undefined,
    });
  });

  it('returns nothing for unlisted posts such as drafts', () => {
    expect(neighboursOf(posts, 'draft')).toEqual({});
  });
});
