import { createAnthropicModel } from './llm/anthropic';
import { createOpenAICompatibleModel } from './llm/openai-compatible';
import type { RetryOptions } from './llm/retry';
import type { ChatModel, FetchFn } from './llm/types';

export type AiEnv = {
  /**
   * `anthropic` (default) speaks the Anthropic Messages API, which keeps
   * prompt caching; `openai-compatible` covers gateways like OpenRouter.
   */
  AI_PROVIDER?: string;
  /** Gateway endpoint, e.g. Eden AI's EU Anthropic-compatible base URL. */
  AI_BASE_URL?: string;
  AI_API_KEY?: string;
  /** Gateway-specific model id, e.g. `anthropic/claude-haiku-5-5` on Eden. */
  AI_MODEL?: string;
  /**
   * `bearer` sends the key as `Authorization: Bearer` (gateways such as Eden
   * AI); otherwise the Anthropic default `x-api-key` header is used.
   */
  AI_AUTH?: string;
};

/** Injected by tests; the edge uses the runtime's `fetch` and timers. */
export type ModelDeps = { fetch?: FetchFn; sleep?: RetryOptions['sleep'] };

const ANTHROPIC_BASE_URL = 'https://api.anthropic.com/v1';

export class AiConfigError extends Error {}

/** Resolves the model from env so switching gateways is config, not code. */
export function createModel(env: AiEnv, deps: ModelDeps = {}): ChatModel {
  if (!env.AI_API_KEY || !env.AI_MODEL) {
    throw new AiConfigError('AI_API_KEY and AI_MODEL must be set');
  }

  if (env.AI_PROVIDER === 'openai-compatible') {
    if (!env.AI_BASE_URL) {
      throw new AiConfigError('AI_BASE_URL is required for openai-compatible');
    }
    return createOpenAICompatibleModel({
      apiKey: env.AI_API_KEY,
      model: env.AI_MODEL,
      baseURL: env.AI_BASE_URL,
      ...deps,
    });
  }

  return createAnthropicModel({
    apiKey: env.AI_API_KEY,
    model: env.AI_MODEL,
    // Explicit, so the model depends only on the AI_* settings.
    baseURL: env.AI_BASE_URL ?? ANTHROPIC_BASE_URL,
    auth: env.AI_AUTH === 'bearer' ? 'bearer' : 'x-api-key',
    ...deps,
  });
}
