/**
 * The small slice of a chat model the site needs: stream a text answer to a
 * conversation. Providers (`anthropic.ts`, `openai-compatible.ts`) translate
 * this to their HTTP APIs, so the route never sees provider formats.
 */

export type SystemBlock = {
  text: string;
  /** Anthropic prompt-cache breakpoint after this block. */
  cache?: boolean;
};

export type ChatMessage = { role: 'user' | 'assistant'; text: string };

export type CompletionRequest = {
  system: SystemBlock[];
  messages: ChatMessage[];
  maxOutputTokens: number;
  /** Sent where the provider accepts it; see each provider. */
  temperature: number;
  signal?: AbortSignal;
};

/** Same values the AI SDK reported, so log queries keep working. */
export type FinishReason =
  | 'stop'
  | 'length'
  | 'content-filter'
  | 'tool-calls'
  | 'error'
  | 'other';

export type Usage = {
  /** All input tokens, cached ones included. */
  inputTokens?: number;
  cachedInputTokens?: number;
  outputTokens?: number;
};

export type CompletionEvent =
  /** The provider accepted the request and started streaming. */
  | { type: 'start' }
  | { type: 'text'; delta: string }
  | { type: 'finish'; finishReason: FinishReason; usage: Usage };

export type ChatModel = {
  /**
   * Throws `ProviderError` when the request fails (after retries) or the
   * stream breaks. Text already yielded stays valid.
   */
  stream: (request: CompletionRequest) => AsyncGenerator<CompletionEvent>;
};

export type FetchFn = typeof fetch;

/** A failed provider call; `status` is unset for network and stream errors. */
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
