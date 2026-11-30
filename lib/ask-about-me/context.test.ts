import { describe, expect, it } from 'vitest';

import { postSources } from './context';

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
