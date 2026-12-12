// @vitest-environment node
import { describe, expect, it } from 'vitest';

import {
  ANTHROPIC_ANSWER,
  OPENAI_ANSWER,
  collect,
  streamReply,
  stubFetch,
} from './llm/test-fixtures';
import type { CompletionRequest } from './llm/types';
import { AiConfigError, createModel, type AiEnv } from './model';

const request: CompletionRequest = {
  system: [{ text: 'Rules' }],
  messages: [{ role: 'user', text: 'hi' }],
  maxOutputTokens: 100,
  temperature: 0.2,
};

/** The request one answer sends, for the given settings. */
async function captureRequest(
  env: AiEnv,
  reply = streamReply(ANTHROPIC_ANSWER),
) {
  const { fetch, requests } = stubFetch(reply);
  await collect(
    createModel(env, { fetch, sleep: async () => {} }).stream(request),
  );
  const [sent] = requests;
  if (!sent) {
    throw new Error('no request sent');
  }
  return sent;
}

describe('createModel', () => {
  it('requires a key and a model', () => {
    expect(() => createModel({})).toThrow(AiConfigError);
    expect(() => createModel({ AI_API_KEY: 'secret' })).toThrow(AiConfigError);
  });

  it('requires a base URL for openai-compatible', () => {
    expect(() =>
      createModel({
        AI_PROVIDER: 'openai-compatible',
        AI_API_KEY: 'secret',
        AI_MODEL: 'm',
      }),
    ).toThrow('AI_BASE_URL is required for openai-compatible');
  });

  it('talks to Eden with a bearer token on the EU endpoint', async () => {
    const { url, headers, body } = await captureRequest({
      AI_BASE_URL: 'https://api.eu.edenai.run/v3/v1',
      AI_API_KEY: 'secret',
      AI_MODEL: 'anthropic/claude-haiku-5-5',
      AI_AUTH: 'bearer',
    });
    expect(url).toBe('https://api.eu.edenai.run/v3/v1/messages');
    expect(headers.get('authorization')).toBe('Bearer secret');
    expect(headers.get('x-api-key')).toBeNull();
    expect(body).toMatchObject({ model: 'anthropic/claude-haiku-5-5' });
  });

  it('uses x-api-key for Anthropic directly', async () => {
    const { url, headers } = await captureRequest({
      AI_API_KEY: 'secret',
      AI_MODEL: 'claude-haiku-5-5',
    });
    expect(url).toBe('https://api.anthropic.com/v1/messages');
    expect(headers.get('x-api-key')).toBe('secret');
  });

  it('talks Chat Completions to openai-compatible gateways', async () => {
    const { url, headers, body } = await captureRequest(
      {
        AI_PROVIDER: 'openai-compatible',
        AI_BASE_URL: 'https://openrouter.ai/api/v1',
        AI_API_KEY: 'secret',
        AI_MODEL: 'anthropic/claude-haiku-5-5',
      },
      streamReply(OPENAI_ANSWER),
    );
    expect(url).toBe('https://openrouter.ai/api/v1/chat/completions');
    expect(headers.get('authorization')).toBe('Bearer secret');
    expect(body).toMatchObject({
      model: 'anthropic/claude-haiku-5-5',
      temperature: 0.2,
    });
  });
});
