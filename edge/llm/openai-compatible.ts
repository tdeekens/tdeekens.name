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

export type OpenAICompatibleConfig = {
  apiKey: string;
  model: string;
  /** e.g. `https://openrouter.ai/api/v1`; `/chat/completions` is appended. */
  baseURL: string;
  fetch?: FetchFn;
  sleep?: RetryOptions['sleep'];
};

/** Mirrors the AI SDK's mapping, so logged finish reasons stay comparable. */
export function mapFinishReason(
  reason: string | null | undefined,
): FinishReason {
  switch (reason) {
    case 'stop':
      return 'stop';
    case 'length':
      return 'length';
    case 'content_filter':
      return 'content-filter';
    case 'function_call':
    case 'tool_calls':
      return 'tool-calls';
    default:
      return 'other';
  }
}

/** Chat Completions request, as the AI SDK sent it (no `stream_options`). */
export const openAICompatibleBody = (
  model: string,
  request: CompletionRequest,
) => ({
  model,
  max_tokens: request.maxOutputTokens,
  temperature: request.temperature,
  messages: [
    ...request.system.map((block) => ({ role: 'system', content: block.text })),
    ...request.messages.map((message) => ({
      role: message.role,
      content: message.text,
    })),
  ],
  stream: true,
});

type Chunk = {
  choices?: {
    delta?: { content?: string | null };
    finish_reason?: string | null;
  }[];
  usage?: {
    prompt_tokens?: number;
    completion_tokens?: number;
    prompt_tokens_details?: { cached_tokens?: number } | null;
  } | null;
  error?: { message?: string };
};

export function createOpenAICompatibleModel(
  config: OpenAICompatibleConfig,
): ChatModel {
  const fetchImpl = config.fetch ?? fetch;
  const url = `${config.baseURL.replace(/\/+$/, '')}/chat/completions`;
  const headers = {
    authorization: `Bearer ${config.apiKey}`,
    'content-type': 'application/json',
  };

  return {
    async *stream(request): AsyncGenerator<CompletionEvent> {
      const body = JSON.stringify(openAICompatibleBody(config.model, request));
      const response = await fetchWithRetry(
        () =>
          fetchImpl(url, {
            method: 'POST',
            headers,
            body,
            signal: request.signal,
          }),
        {
          label: 'OpenAI-compatible',
          signal: request.signal,
          sleep: config.sleep,
        },
      );
      if (!response.body) {
        throw new ProviderError('OpenAI-compatible response had no body');
      }
      yield { type: 'start' };

      let finishReason: FinishReason = 'other';
      const usage: Usage = {};
      for await (const { data } of readSse(response.body)) {
        if (data === '[DONE]') {
          break;
        }
        const chunk = JSON.parse(data) as Chunk;
        if (chunk.error) {
          throw new ProviderError(
            chunk.error.message ?? 'OpenAI-compatible stream error',
          );
        }
        const choice = chunk.choices?.[0];
        if (choice?.delta?.content) {
          yield { type: 'text', delta: choice.delta.content };
        }
        if (choice?.finish_reason) {
          finishReason = mapFinishReason(choice.finish_reason);
        }
        if (chunk.usage) {
          usage.inputTokens = chunk.usage.prompt_tokens;
          usage.outputTokens = chunk.usage.completion_tokens;
          usage.cachedInputTokens =
            chunk.usage.prompt_tokens_details?.cached_tokens;
        }
      }
      // Like the AI SDK, the answer finishes when the stream does; usage only
      // arrives if the gateway sends it unasked.
      yield { type: 'finish', finishReason, usage };
    },
  };
}
