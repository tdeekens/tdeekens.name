import { createAnthropicModel, type AnthropicConfig } from './anthropic';
import type { ChatModel } from './chat-model';

export type AiEnv = {
  /**
   * Only `anthropic` (the default) is supported: the Anthropic Messages API,
   * directly or through a gateway that speaks it, such as Eden AI.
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

/** Injected by tests; the edge uses the runtime's `fetch`. */
export type ModelDeps = Pick<AnthropicConfig, 'fetch'>;

const ANTHROPIC_BASE_URL = 'https://api.anthropic.com/v1';

export class AiConfigError extends Error {}

/** Resolves the model from env so switching gateways is config, not code. */
export function createModel(env: AiEnv, deps: ModelDeps = {}): ChatModel {
  if (!env.AI_API_KEY || !env.AI_MODEL) {
    throw new AiConfigError('AI_API_KEY and AI_MODEL must be set');
  }
  // Fail loudly rather than send Anthropic requests to an API that speaks
  // something else, e.g. a leftover AI_PROVIDER=openai-compatible.
  if (env.AI_PROVIDER && env.AI_PROVIDER !== 'anthropic') {
    throw new AiConfigError(
      `Unsupported AI_PROVIDER "${env.AI_PROVIDER}"; only anthropic is supported`,
    );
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
