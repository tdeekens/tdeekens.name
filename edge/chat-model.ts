import type { SystemPromptBlock } from '@lib/ask-about-me/system-prompt';

/**
 * The provider-neutral contract between a model adapter (`anthropic.ts`) and
 * its consumers (the handler and the UI message stream encoder).
 */

export type ChatMessage = { role: 'user' | 'assistant'; text: string };

export type CompletionRequest = {
  system: SystemPromptBlock[];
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
