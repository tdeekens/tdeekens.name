// @vitest-environment node
import { describe, expect, it } from 'vitest';

import type { CompletionRequest } from './chat-model';
import { EDEN_MESSAGES_URL } from './eden';
import { AiConfigError, createModel, type AiEnv } from './model';
import {
  ANTHROPIC_ANSWER,
  collect,
  streamReply,
  stubFetch,
} from './test-fixtures';

const request: CompletionRequest = {
  system: [{ text: 'Rules' }],
  messages: [{ role: 'user', text: 'hi' }],
  maxOutputTokens: 100,
};

/** The request one answer sends, for the given settings. */
async function captureRequest(env: AiEnv) {
  const { fetch, requests } = stubFetch(streamReply(ANTHROPIC_ANSWER));
  await collect(createModel(env, { fetch }).stream(request));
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

  it('sends the model and key from env to Eden', async () => {
    const { url, headers, body } = await captureRequest({
      AI_API_KEY: 'secret',
      AI_MODEL: 'anthropic/claude-haiku-5-5',
    });
    expect(url).toBe(EDEN_MESSAGES_URL);
    expect(headers.get('authorization')).toBe('Bearer secret');
    expect(body).toMatchObject({ model: 'anthropic/claude-haiku-5-5' });
  });
});
