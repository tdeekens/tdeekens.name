import { describe, expect, it } from 'vitest';

import {
  excerptForMetaDescription,
  META_DESCRIPTION_MAX_CHARS,
} from './meta-description';

describe('excerptForMetaDescription', () => {
  it('returns short text unchanged', () => {
    expect(excerptForMetaDescription('A short post.')).toBe('A short post.');
  });

  it('strips markdown syntax', () => {
    expect(
      excerptForMetaDescription(
        '> Getting **things** done.\n\nWatch [Once Upon a Time](https://imdb.com) and `code`.',
      ),
    ).toBe('Getting things done. Watch Once Upon a Time and code.');
  });

  it('drops MDX imports and JSX tags', () => {
    expect(
      excerptForMetaDescription(
        'import Image from \'@components/image\';\n\n<Image src="/a.png" />\n\nHello there.',
      ),
    ).toBe('Hello there.');
  });

  it('cuts long text at a word boundary with an ellipsis', () => {
    const excerpt = excerptForMetaDescription('word '.repeat(100));
    expect(excerpt.length).toBeLessThanOrEqual(META_DESCRIPTION_MAX_CHARS);
    expect(excerpt).toMatch(/word…$/);
  });
});
