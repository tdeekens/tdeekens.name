import { describe, expect, it } from 'vitest';

import { truncate } from './truncate';

describe('truncate', () => {
  it('returns text within the limit unchanged', () => {
    expect(truncate('short', 10, ' ')).toBe('short');
  });

  it('cuts at the last separator and fits the ellipsis in the limit', () => {
    const result = truncate('one two three four', 12, ' ');
    expect(result).toBe('one two…');
    expect(result.length).toBeLessThanOrEqual(12);
  });

  it('cuts mid-text when there is no separator', () => {
    expect(truncate('abcdefghij', 5, '\n\n')).toBe('abcd…');
  });
});
