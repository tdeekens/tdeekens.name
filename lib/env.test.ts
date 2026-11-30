// @vitest-environment node
import { afterEach, describe, expect, it, vi } from 'vitest';

import { readEnv, requireEnv } from './env';

afterEach(() => {
  vi.unstubAllEnvs();
});

describe('readEnv', () => {
  it('treats an empty value as unset', () => {
    vi.stubEnv('TEST_HOST', '');
    expect(readEnv('TEST_HOST', 'fallback')).toBe('fallback');
  });

  it('returns a set value, trimmed', () => {
    vi.stubEnv('TEST_HOST', ' example.com ');
    expect(readEnv('TEST_HOST', 'fallback')).toBe('example.com');
  });
});

describe('requireEnv', () => {
  it('names every missing variable', () => {
    vi.stubEnv('TEST_A', 'a');
    vi.stubEnv('TEST_B', '');
    expect(() => requireEnv('TEST_A', 'TEST_B', 'TEST_C')).toThrow(
      'Missing required env: TEST_B, TEST_C',
    );
  });

  it('returns the values by name', () => {
    vi.stubEnv('TEST_A', 'a');
    expect(requireEnv('TEST_A')).toEqual({ TEST_A: 'a' });
  });
});
