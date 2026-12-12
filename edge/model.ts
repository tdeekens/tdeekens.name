import type { ChatModel } from './chat-model';
import { createEdenModel, type EdenConfig } from './eden';

export type AiEnv = {
  /** Eden AI API key. */
  AI_API_KEY?: string;
  /** Eden model id, e.g. `anthropic/claude-haiku-5-5`. */
  AI_MODEL?: string;
};

/** Injected by tests; the edge uses the runtime's `fetch`. */
export type ModelDeps = Pick<EdenConfig, 'fetch'>;

export class AiConfigError extends Error {}

/** Resolves the model from env, so switching models is config, not code. */
export function createModel(env: AiEnv, deps: ModelDeps = {}): ChatModel {
  if (!env.AI_API_KEY || !env.AI_MODEL) {
    throw new AiConfigError('AI_API_KEY and AI_MODEL must be set');
  }
  return createEdenModel({
    apiKey: env.AI_API_KEY,
    model: env.AI_MODEL,
    ...deps,
  });
}
