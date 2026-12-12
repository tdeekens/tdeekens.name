import { fetchWithRetry, type RetryOptions } from './retry';
import { readSse } from './sse';
import {
  ProviderError,
  type ChatModel,
  type CompletionEvent,
  type CompletionRequest,
  type FetchFn,
  type FinishReason,
  type Usage,
} from './types';

export type AnthropicConfig = {
  apiKey: string;
  model: string;
  /** e.g. `https://api.anthropic.com/v1`; `/messages` is appended. */
  baseURL: string;
  /** `bearer` for gateways such as Eden AI; Anthropic itself uses `x-api-key`. */
  auth: 'x-api-key' | 'bearer';
  fetch?: FetchFn;
  sleep?: RetryOptions['sleep'];
};

const ANTHROPIC_VERSION = '2023-06-01';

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
 * The Messages API request. `temperature` is left out on purpose: the AI SDK
 * dropped it for current models (e.g. claude-haiku-5-5 rejects sampling
 * parameters), so production never sent it. Thinking stays off so the short
 * answer budget goes to text.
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
  | { type: 'error'; error?: { type?: string; message?: string } }
  | { type: 'ping' | 'content_block_start' | 'content_block_stop' };

export function createAnthropicModel(config: AnthropicConfig): ChatModel {
  const fetchImpl = config.fetch ?? fetch;
  const url = `${config.baseURL.replace(/\/+$/, '')}/messages`;
  const headers: Record<string, string> = {
    'anthropic-version': ANTHROPIC_VERSION,
    'content-type': 'application/json',
    ...(config.auth === 'bearer'
      ? { authorization: `Bearer ${config.apiKey}` }
      : { 'x-api-key': config.apiKey }),
  };

  return {
    async *stream(request): AsyncGenerator<CompletionEvent> {
      const body = JSON.stringify(anthropicBody(config.model, request));
      const response = await fetchWithRetry(
        () =>
          fetchImpl(url, {
            method: 'POST',
            headers,
            body,
            signal: request.signal,
          }),
        { label: 'Anthropic', signal: request.signal, sleep: config.sleep },
      );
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
        const usage: Usage = {
          inputTokens:
            input.input_tokens === undefined
              ? undefined
              : input.input_tokens +
                (input.cache_creation_input_tokens ?? 0) +
                cacheRead,
          cachedInputTokens: cacheRead,
          outputTokens,
        };
        return { type: 'finish', finishReason: finishReason ?? 'other', usage };
      };

      for await (const { data } of readSse(response.body)) {
        const event = JSON.parse(data) as AnthropicEvent;
        switch (event.type) {
          case 'message_start':
            input = event.message.usage ?? {};
            outputTokens = input.output_tokens;
            break;
          case 'content_block_delta':
            if (event.delta.type === 'text_delta' && event.delta.text) {
              yield { type: 'text', delta: event.delta.text };
            }
            break;
          case 'message_delta':
            finishReason = mapStopReason(event.delta.stop_reason);
            outputTokens = event.usage?.output_tokens ?? outputTokens;
            break;
          case 'error':
            throw new ProviderError(
              event.error?.message ?? 'Anthropic stream error',
            );
          case 'message_stop':
            yield finish();
            return;
          default:
            break;
        }
      }
      // Some gateways close the stream after the stop reason without a
      // message_stop; that answer is complete.
      if (finishReason !== undefined) {
        yield finish();
        return;
      }
      throw new ProviderError(
        'Anthropic stream ended before the answer finished',
      );
    },
  };
}
