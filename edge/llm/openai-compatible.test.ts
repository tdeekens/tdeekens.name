// @vitest-environment node
import { describe, expect, it } from 'vitest';

import {
  createOpenAICompatibleModel,
  mapFinishReason,
} from './openai-compatible';
import {
  OPENAI_ANSWER,
  collect,
  errorReply,
  sse,
  streamReply,
  stubFetch,
  type Reply,
} from './test-fixtures';
import { ProviderError, type CompletionRequest } from './types';

const request: CompletionRequest = {
  system: [
    { text: 'Rules' },
    { text: 'CONTEXT', cache: true },
    { text: 'Nudge' },
  ],
  messages: [
    { role: 'user', text: 'Where does he work?' },
    { role: 'assistant', text: 'At commercetools.' },
    { role: 'user', text: 'Since when?' },
  ],
  maxOutputTokens: 1000,
  temperature: 0.2,
};

const setup = (...replies: Reply[]) => {
  const stub = stubFetch(...replies);
  const model = createOpenAICompatibleModel({
    apiKey: 'secret',
    model: 'm',
    baseURL: 'https://gw.example.com/v1',
    fetch: stub.fetch,
    sleep: async () => {},
  });
  return { ...stub, model };
};

describe('createOpenAICompatibleModel', () => {
  // Captured from @ai-sdk/openai-compatible 3.0.94 for the same input.
  it('sends the Chat Completions request the AI SDK sent', async () => {
    const { model, requests } = setup(streamReply(OPENAI_ANSWER));
    await collect(model.stream(request));

    const [sent] = requests;
    expect(sent?.url).toBe('https://gw.example.com/v1/chat/completions');
    expect(sent?.headers.get('authorization')).toBe('Bearer secret');
    expect(sent?.body).toEqual({
      model: 'm',
      max_tokens: 1000,
      temperature: 0.2,
      messages: [
        { role: 'system', content: 'Rules' },
        { role: 'system', content: 'CONTEXT' },
        { role: 'system', content: 'Nudge' },
        { role: 'user', content: 'Where does he work?' },
        { role: 'assistant', content: 'At commercetools.' },
        { role: 'user', content: 'Since when?' },
      ],
      stream: true,
    });
  });

  it('streams text and finishes with the usage the gateway sent', async () => {
    const { model } = setup(streamReply(OPENAI_ANSWER));
    const { events, error } = await collect(model.stream(request));
    expect(error).toBeUndefined();
    expect(events).toEqual([
      { type: 'start' },
      { type: 'text', delta: 'He works' },
      { type: 'text', delta: ' at commercetools.' },
      {
        type: 'finish',
        finishReason: 'stop',
        usage: { inputTokens: 20, cachedInputTokens: 5, outputTokens: 6 },
      },
    ]);
  });

  it('finishes without usage when the gateway sends none', async () => {
    const { model } = setup(
      streamReply(
        sse([
          [
            null,
            {
              choices: [{ delta: { content: 'Hi' }, finish_reason: 'length' }],
            },
          ],
          [null, '[DONE]'],
        ]),
      ),
    );
    const { events } = await collect(model.stream(request));
    expect(events.at(-1)).toEqual({
      type: 'finish',
      finishReason: 'length',
      usage: {},
    });
  });

  it('throws on an error chunk', async () => {
    const { model } = setup(
      streamReply(sse([[null, { error: { message: 'boom' } }]])),
    );
    const { error } = await collect(model.stream(request));
    expect(error).toBeInstanceOf(ProviderError);
    expect((error as Error).message).toBe('boom');
  });

  it('does not retry a 401', async () => {
    const { model, requests } = setup(errorReply(401, 'unauthorized'));
    const { error } = await collect(model.stream(request));
    expect((error as ProviderError).status).toBe(401);
    expect(requests).toHaveLength(1);
  });
});

describe('mapFinishReason', () => {
  it.each([
    ['stop', 'stop'],
    ['length', 'length'],
    ['content_filter', 'content-filter'],
    ['tool_calls', 'tool-calls'],
    ['function_call', 'tool-calls'],
    ['weird', 'other'],
    [null, 'other'],
  ])('%s → %s', (reason, expected) => {
    expect(mapFinishReason(reason)).toBe(expected);
  });
});
