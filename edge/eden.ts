import {
  ProviderError,
  type ChatModel,
  type CompletionEvent,
  type CompletionRequest,
  type FinishReason,
} from './chat-model';
import { readSse } from './sse';

/**
 * Streams answers through Eden AI's Anthropic-compatible Messages endpoint.
 * Replaces the AI SDK on the edge, sending the same request and reporting
 * the same finish reasons and usage.
 */

/** Eden's EU host keeps requests on providers cleared for EU data residency. */
export const EDEN_MESSAGES_URL = 'https://api.eu.edenai.run/v3/v1/messages';

export type EdenConfig = {
  apiKey: string;
  /** Eden model id, e.g. `anthropic/claude-haiku-5-5`. */
  model: string;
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
const anthropicBody = (model: string, request: CompletionRequest) => ({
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
  return retryAfter && Number.isFinite(seconds) && seconds >= 0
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

export function createEdenModel(config: EdenConfig): ChatModel {
  const fetchImpl = config.fetch ?? fetch;
  const sleep =
    config.sleep ??
    ((ms) => new Promise<void>((resolve) => setTimeout(resolve, ms)));
  const headers = {
    authorization: `Bearer ${config.apiKey}`,
    'anthropic-version': '2023-06-01',
    'content-type': 'application/json',
  };

  /**
   * Sends the request, retrying once on overload, rate limits and network
   * errors. Eden never retries a `provider/model` target on its own.
   */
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
        response = await fetchImpl(EDEN_MESSAGES_URL, init);
      } catch (error) {
        if (request.signal?.aborted) {
          throw error;
        }
        if (attempt > 1) {
          throw new ProviderError('Eden request failed', { cause: error });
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
          `Eden API ${response.status}: ${body.slice(0, 500)}`,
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
        throw new ProviderError('Eden response had no body');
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

      for await (const data of readSse(response.body)) {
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
          throw new ProviderError(event.error?.message ?? 'Eden stream error');
        } else if (event.type === 'message_stop') {
          yield finish();
          return;
        }
      }
      // Eden can close the stream after the stop reason without a
      // message_stop; that answer is complete.
      if (finishReason === undefined) {
        throw new ProviderError('Eden stream ended before the answer finished');
      }
      yield finish();
    },
  };
}
