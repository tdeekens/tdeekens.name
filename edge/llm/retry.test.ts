// @vitest-environment node
import { describe, expect, it, vi } from 'vitest';

import { fetchWithRetry, isRetryableStatus, retryDelayMs } from './retry';
import { ProviderError } from './types';

const reply = (status: number, headers: Record<string, string> = {}) =>
  new Response(status === 200 ? 'ok' : `error ${status}`, { status, headers });

const run = (...responses: (Response | Error)[]) => {
  const queue = [...responses];
  const send = vi.fn(async () => {
    const next = queue.shift();
    if (!next) {
      throw new Error('unexpected extra request');
    }
    if (next instanceof Error) {
      throw next;
    }
    return next;
  });
  const sleeps: number[] = [];
  const result = fetchWithRetry(send, {
    label: 'Test',
    sleep: async (ms) => {
      sleeps.push(ms);
    },
  });
  return { send, sleeps, result };
};

describe('isRetryableStatus', () => {
  it.each([408, 409, 429, 500, 502, 529])('retries %i', (status) => {
    expect(isRetryableStatus(status)).toBe(true);
  });

  it.each([400, 401, 403, 404, 422])('does not retry %i', (status) => {
    expect(isRetryableStatus(status)).toBe(false);
  });
});

describe('retryDelayMs', () => {
  const headers = (init: Record<string, string>) => new Headers(init);

  it('prefers retry-after-ms', () => {
    expect(
      retryDelayMs(
        headers({ 'retry-after-ms': '1500', 'retry-after': '9' }),
        2000,
      ),
    ).toBe(1500);
  });

  it('reads retry-after in seconds', () => {
    expect(retryDelayMs(headers({ 'retry-after': '1' }), 2000)).toBe(1000);
  });

  it('reads retry-after as an HTTP date', () => {
    const now = Date.parse('2026-12-12T20:00:00Z');
    expect(
      retryDelayMs(
        headers({ 'retry-after': 'Sat, 12 Dec 2026 20:00:05 GMT' }),
        2000,
        now,
      ),
    ).toBe(5000);
  });

  it('ignores delays of a minute or more and falls back to backoff', () => {
    expect(retryDelayMs(headers({ 'retry-after': '120' }), 2000)).toBe(2000);
  });

  it('ignores negative and unparseable values', () => {
    expect(retryDelayMs(headers({ 'retry-after-ms': '-5' }), 4000)).toBe(4000);
    expect(retryDelayMs(headers({ 'retry-after': 'soon' }), 4000)).toBe(4000);
  });

  it('uses backoff without headers', () => {
    expect(retryDelayMs(headers({}), 2000)).toBe(2000);
  });
});

describe('fetchWithRetry', () => {
  it('returns the first OK response', async () => {
    const { send, sleeps, result } = run(reply(200));
    expect((await result).status).toBe(200);
    expect(send).toHaveBeenCalledTimes(1);
    expect(sleeps).toEqual([]);
  });

  // Same schedule the AI SDK used: 3 attempts, waiting 2 s then 4 s.
  it('retries twice with exponential backoff, then gives up', async () => {
    const { send, sleeps, result } = run(reply(529), reply(529), reply(529));
    await expect(result).rejects.toThrow('Test API 529 after 3 attempts');
    expect(send).toHaveBeenCalledTimes(3);
    expect(sleeps).toEqual([2000, 4000]);
  });

  it('waits as long as retry-after asks', async () => {
    const { sleeps, result } = run(
      reply(429, { 'retry-after': '1' }),
      reply(200),
    );
    expect((await result).status).toBe(200);
    expect(sleeps).toEqual([1000]);
  });

  it('fails at once on a non-retryable status, with the status set', async () => {
    const { send, result } = run(reply(400));
    const error = await result.catch((caught: unknown) => caught);
    expect(error).toBeInstanceOf(ProviderError);
    expect((error as ProviderError).status).toBe(400);
    expect((error as Error).message).toBe('Test API 400: error 400');
    expect(send).toHaveBeenCalledTimes(1);
  });

  it('retries network errors', async () => {
    const { send, result } = run(new TypeError('fetch failed'), reply(200));
    expect((await result).status).toBe(200);
    expect(send).toHaveBeenCalledTimes(2);
  });

  it('does not retry an abort', async () => {
    const abort = new DOMException('aborted', 'AbortError');
    const { send, result } = run(abort);
    await expect(result).rejects.toBe(abort);
    expect(send).toHaveBeenCalledTimes(1);
  });

  it('stops waiting when aborted during the backoff', async () => {
    const controller = new AbortController();
    const send = vi.fn(async () => reply(529));
    const result = fetchWithRetry(send, {
      label: 'Test',
      signal: controller.signal,
    });
    await vi.waitFor(() => expect(send).toHaveBeenCalledTimes(1));
    controller.abort();
    await expect(result).rejects.toBeDefined();
    expect(send).toHaveBeenCalledTimes(1);
  });
});
