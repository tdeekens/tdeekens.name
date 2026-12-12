import { ProviderError } from './types';

/**
 * Same policy the AI SDK applied (`maxRetries: 2`): retry 408, 409, 429, 5xx
 * and network failures, waiting 2 s then 4 s unless the response asks for a
 * delay under 60 s via `retry-after-ms` or `retry-after`. Only the request is
 * retried; once a stream has started, errors surface to the caller.
 */
export const RETRY = {
  maxRetries: 2,
  initialDelayMs: 2000,
  factor: 2,
  maxHeaderDelayMs: 60_000,
} as const;

export const isRetryableStatus = (status: number) =>
  status === 408 || status === 409 || status === 429 || status >= 500;

/** Delay a failed response asks for, else the exponential backoff delay. */
export function retryDelayMs(
  headers: Headers,
  backoffMs: number,
  now = Date.now(),
): number {
  let ms: number | undefined;
  const retryAfterMs = headers.get('retry-after-ms');
  if (retryAfterMs) {
    const parsed = Number.parseFloat(retryAfterMs);
    if (!Number.isNaN(parsed)) {
      ms = parsed;
    }
  }
  const retryAfter = headers.get('retry-after');
  if (retryAfter && ms === undefined) {
    const seconds = Number.parseFloat(retryAfter);
    ms = Number.isNaN(seconds) ? Date.parse(retryAfter) - now : seconds * 1000;
  }
  if (
    ms !== undefined &&
    !Number.isNaN(ms) &&
    ms >= 0 &&
    (ms < RETRY.maxHeaderDelayMs || ms < backoffMs)
  ) {
    return ms;
  }
  return backoffMs;
}

const isAbort = (error: unknown, signal?: AbortSignal) =>
  signal?.aborted === true ||
  (error instanceof Error && error.name === 'AbortError');

export const defaultSleep = (ms: number, signal?: AbortSignal) =>
  new Promise<void>((resolve, reject) => {
    if (signal?.aborted) {
      reject(signal.reason);
      return;
    }
    const timer = setTimeout(() => {
      signal?.removeEventListener('abort', onAbort);
      resolve();
    }, ms);
    const onAbort = () => {
      clearTimeout(timer);
      reject(signal?.reason);
    };
    signal?.addEventListener('abort', onAbort, { once: true });
  });

export type RetryOptions = {
  /** Provider name for error messages, e.g. `Anthropic`. */
  label: string;
  signal?: AbortSignal;
  sleep?: (ms: number, signal?: AbortSignal) => Promise<void>;
};

/**
 * Runs `send` until it returns an OK response. Throws `ProviderError` for
 * non-retryable statuses and once retries are used up; rethrows aborts.
 */
export async function fetchWithRetry(
  send: () => Promise<Response>,
  { label, signal, sleep = defaultSleep }: RetryOptions,
): Promise<Response> {
  const attempts = RETRY.maxRetries + 1;
  for (let attempt = 1; ; attempt++) {
    const backoffMs = RETRY.initialDelayMs * RETRY.factor ** (attempt - 1);
    let response: Response;
    try {
      response = await send();
    } catch (error) {
      if (isAbort(error, signal)) {
        throw error;
      }
      if (attempt >= attempts) {
        throw new ProviderError(
          `${label} request failed after ${attempt} attempts`,
          { cause: error },
        );
      }
      await sleep(backoffMs, signal);
      continue;
    }
    if (response.ok) {
      return response;
    }
    const body = await response.text().catch(() => '');
    const retryable = isRetryableStatus(response.status);
    if (!retryable || attempt >= attempts) {
      const tries = attempt > 1 ? ` after ${attempt} attempts` : '';
      throw new ProviderError(
        `${label} API ${response.status}${tries}: ${body.slice(0, 500)}`,
        {
          status: response.status,
        },
      );
    }
    await sleep(retryDelayMs(response.headers, backoffMs), signal);
  }
}
