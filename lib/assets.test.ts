// @vitest-environment node
import { describe, expect, it } from 'vitest';

import { assetsPrefixFrom } from './assets';

describe('assetsPrefixFrom', () => {
  it('keeps assets same-origin when unset', () => {
    expect(assetsPrefixFrom(undefined)).toBeUndefined();
    expect(assetsPrefixFrom('')).toBeUndefined();
  });

  it('returns the origin without a trailing slash', () => {
    expect(assetsPrefixFrom('https://tdeekens.b-cdn.net')).toBe(
      'https://tdeekens.b-cdn.net',
    );
    expect(assetsPrefixFrom('https://tdeekens.b-cdn.net/')).toBe(
      'https://tdeekens.b-cdn.net',
    );
  });

  it.each([
    ['tdeekens.b-cdn.net', 'absolute URL'],
    ['http://tdeekens.b-cdn.net', 'https'],
    ['https://tdeekens.b-cdn.net/assets', 'without a path'],
    ['https://tdeekens.b-cdn.net/?v=1', 'without a path'],
  ])('rejects %s', (value, message) => {
    expect(() => assetsPrefixFrom(value)).toThrow(message);
  });
});
