import { readSse } from './sse';

/**
 * Streams answers from the Anthropic Messages API, directly or through a
 * gateway that speaks it (Eden AI). Replaces the AI SDK on the edge, sending
 * the same request and reporting the same finish reasons and usage.
 */

export type SystemBlock = {
  text: string;
  /** Prompt-cache breakpoint after this block. */
  cache?: boolean;
};

export type ChatMessage = { role: 'user' | 'assistant'; text: string };

export type CompletionRequest = {
  system: SystemBlock[];
  messages: ChatMessage[];
  maxOutputTokens: number;
  signal?: AbortSignal;
};

/** Same values the AI SDK logged, so log queries keep working. */
export type FinishReason =
  | 'stop'
  | 'length'
  | 'content-filter'
  | 'tool-calls'
  | 'error'
  | 'other';

export type Usage = {
  /** All input tokens, cache reads and writes included. */
  inputTokens?: number;
  cachedInputTokens?: number;
  outputTokens?: number;
};

export type CompletionEvent =
  /** The API accepted the request and started streaming. */
  | { type: 'start' }
  | { type: 'text'; delta: string }
  | { type: 'finish'; finishReason: FinishReason; usage: Usage };

export type ChatModel = {
  /** Throws `ProviderError` if the request or the stream fails. */
  stream: (request: CompletionRequest) => AsyncGenerator<CompletionEvent>;
};

/** A failed API call; `status` is unset for network and stream errors. */
export class ProviderError extends Error {
  readonly status?: number;
  constructor(
    message: string,
    options: { status?: number; cause?: unknown } = {},
  ) {
    super(message, { cause: options.cause });
    this.name = 'ProviderError';
    this.status = options.status;
  }
}

export type AnthropicConfig = {
  apiKey: string;
  model: string;
  /** e.g. `https://api.anthropic.com/v1`; `/messages` is appended. */
  baseURL: string;
  /** `bearer` for gateways such as Eden AI; Anthropic itself uses `x-api-key`. */
  auth: 'x-api-key' | 'bearer';
  fetch?: typeof fetch;
  sleep?: (ms: number) => Promise<void>;
};

/** Mirrors the AI SDK's mapping, so logged finish reasons stay comparable. */
export function mapStopReason(reason: string | null | undefined): FinishReason {
  switch (reason) {
    case 'pause_turn':
    case 'end_turn':
    case 'stop_sequence':
      return 'stop';
    case 'refusal':
      return 'content-filter';
    case 'tool_use':
      return 'tool-calls';
    case 'max_tokens':
    case 'model_context_window_exceeded':
      return 'length';
    default:
      return 'other';
  }
}

/**
 * The request the AI SDK sent. No `temperature`: the SDK dropped it for
 * current models (claude-haiku-5-5 rejects sampling parameters). Thinking
 * stays off so the short answer budget goes to text.
 */
export const anthropicBody = (model: string, request: CompletionRequest) => ({
  model,
  max_tokens: request.maxOutputTokens,
  thinking: { type: 'disabled' },
  system: request.system.map((block) => ({
    type: 'text',
    text: block.text,
    ...(block.cache && { cache_control: { type: 'ephemeral' } }),
  })),
  messages: request.messages.map((message) => ({
    role: message.role,
    content: [{ type: 'text', text: message.text }],
  })),
  stream: true,
});

const isRetryable = (status: number) =>
  status === 408 || status === 409 || status === 429 || status >= 500;

const MAX_RETRY_DELAY_MS = 5000;

/** `retry-after` in seconds, capped so a visitor never waits long; else 1 s. */
export function retryAfterDelayMs(retryAfter: string | null): number {
  const seconds = Number(retryAfter);
  return retryAfter !== null &&
    retryAfter !== '' &&
    Number.isFinite(seconds) &&
    seconds >= 0
    ? Math.min(seconds * 1000, MAX_RETRY_DELAY_MS)
    : 1000;
}

type AnthropicUsage = {
  input_tokens?: number;
  cache_creation_input_tokens?: number | null;
  cache_read_input_tokens?: number | null;
  output_tokens?: number;
};

type AnthropicEvent =
  | { type: 'message_start'; message: { usage?: AnthropicUsage } }
  | { type: 'content_block_delta'; delta: { type: string; text?: string } }
  | {
      type: 'message_delta';
      delta: { stop_reason?: string | null };
      usage?: AnthropicUsage;
    }
  | { type: 'message_stop' }
  | { type: 'error'; error?: { message?: string } }
  | { type: 'ping' | 'content_block_start' | 'content_block_stop' };

export function createAnthropicModel(config: AnthropicConfig): ChatModel {
  const fetchImpl = config.fetch ?? fetch;
  const sleep =
    config.sleep ??
    ((ms) => new Promise<void>((resolve) => setTimeout(resolve, ms)));
  const url = `${config.baseURL.replace(/\/+$/, '')}/messages`;
  const headers: Record<string, string> = {
    'anthropic-version': '2023-06-01',
    'content-type': 'application/json',
    ...(config.auth === 'bearer'
      ? { authorization: `Bearer ${config.apiKey}` }
      : { 'x-api-key': config.apiKey }),
  };

  /** Sends the request, retrying once on overload, rate limits and network errors. */
  async function send(request: CompletionRequest): Promise<Response> {
    const init = {
      method: 'POST',
      headers,
      body: JSON.stringify(anthropicBody(config.model, request)),
      signal: request.signal,
    };
    for (let attempt = 1; ; attempt++) {
      let response: Response;
      try {
        response = await fetchImpl(url, init);
      } catch (error) {
        if (request.signal?.aborted) {
          throw error;
        }
        if (attempt > 1) {
          throw new ProviderError('Anthropic request failed', { cause: error });
        }
        await sleep(1000);
        continue;
      }
      if (response.ok) {
        return response;
      }
      const body = await response.text().catch(() => '');
      if (attempt > 1 || !isRetryable(response.status)) {
        throw new ProviderError(
          `Anthropic API ${response.status}: ${body.slice(0, 500)}`,
          {
            status: response.status,
          },
        );
      }
      await sleep(retryAfterDelayMs(response.headers.get('retry-after')));
    }
  }

  return {
    async *stream(request) {
      const response = await send(request);
      if (!response.body) {
        throw new ProviderError('Anthropic response had no body');
      }
      yield { type: 'start' };

      // Totals as the AI SDK reported them: input includes cache reads and
      // writes; output comes from the final message_delta.
      let input: AnthropicUsage = {};
      let outputTokens: number | undefined;
      let finishReason: FinishReason | undefined;
      const finish = (): CompletionEvent => {
        const cacheRead = input.cache_read_input_tokens ?? 0;
        const inputTokens =
          input.input_tokens === undefined
            ? undefined
            : input.input_tokens +
              (input.cache_creation_input_tokens ?? 0) +
              cacheRead;
        return {
          type: 'finish',
          finishReason: finishReason ?? 'other',
          usage: { inputTokens, cachedInputTokens: cacheRead, outputTokens },
        };
      };

      for await (const { data } of readSse(response.body)) {
        const event = JSON.parse(data) as AnthropicEvent;
        if (event.type === 'message_start') {
          input = event.message.usage ?? {};
          outputTokens = input.output_tokens;
        } else if (event.type === 'content_block_delta') {
          if (event.delta.type === 'text_delta' && event.delta.text) {
            yield { type: 'text', delta: event.delta.text };
          }
        } else if (event.type === 'message_delta') {
          finishReason = mapStopReason(event.delta.stop_reason);
          outputTokens = event.usage?.output_tokens ?? outputTokens;
        } else if (event.type === 'error') {
          throw new ProviderError(
            event.error?.message ?? 'Anthropic stream error',
          );
        } else if (event.type === 'message_stop') {
          yield finish();
          return;
        }
      }
      // Some gateways close the stream after the stop reason without a
      // message_stop; that answer is complete.
      if (finishReason === undefined) {
        throw new ProviderError(
          'Anthropic stream ended before the answer finished',
        );
      }
      yield finish();
    },
  };
}
