// @vitest-environment node
import { describe, expect, it } from 'vitest';

import {
  ProviderError,
  createAnthropicModel,
  mapStopReason,
  retryAfterDelayMs,
  type CompletionRequest,
} from './anthropic';
import {
  ANTHROPIC_ANSWER,
  ANTHROPIC_MID_STREAM_ERROR,
  ANTHROPIC_NO_MESSAGE_STOP,
  ANTHROPIC_NO_TEXT,
  collect,
  errorReply,
  streamReply,
  stubFetch,
  type Reply,
} from './test-fixtures';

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
};

const setup = (
  replies: Reply[],
  auth: 'x-api-key' | 'bearer' = 'x-api-key',
  baseURL = 'https://api.anthropic.com/v1',
) => {
  const stub = stubFetch(...replies);
  const sleeps: number[] = [];
  const model = createAnthropicModel({
    apiKey: 'secret',
    model: 'claude-x',
    baseURL,
    auth,
    fetch: stub.fetch,
    sleep: async (ms) => {
      sleeps.push(ms);
    },
  });
  return { ...stub, sleeps, model };
};

describe('createAnthropicModel', () => {
  // Captured from @ai-sdk/anthropic 4.0.108 for the same input.
  it('sends the Messages API request the AI SDK sent', async () => {
    const { model, requests } = setup([streamReply(ANTHROPIC_ANSWER)]);
    await collect(model.stream(request));

    expect(requests).toHaveLength(1);
    const [sent] = requests;
    expect(sent?.url).toBe('https://api.anthropic.com/v1/messages');
    expect(sent?.method).toBe('POST');
    expect(sent?.headers.get('x-api-key')).toBe('secret');
    expect(sent?.headers.get('authorization')).toBeNull();
    expect(sent?.headers.get('anthropic-version')).toBe('2023-06-01');
    expect(sent?.headers.get('content-type')).toBe('application/json');
    expect(sent?.body).toEqual({
      model: 'claude-x',
      max_tokens: 1000,
      thinking: { type: 'disabled' },
      system: [
        { type: 'text', text: 'Rules' },
        { type: 'text', text: 'CONTEXT', cache_control: { type: 'ephemeral' } },
        { type: 'text', text: 'Nudge' },
      ],
      messages: [
        {
          role: 'user',
          content: [{ type: 'text', text: 'Where does he work?' }],
        },
        {
          role: 'assistant',
          content: [{ type: 'text', text: 'At commercetools.' }],
        },
        { role: 'user', content: [{ type: 'text', text: 'Since when?' }] },
      ],
      stream: true,
    });
  });

  it('never sends temperature, like the AI SDK for current models', async () => {
    const { model, requests } = setup([streamReply(ANTHROPIC_ANSWER)]);
    await collect(model.stream(request));
    expect(requests[0]?.body).not.toHaveProperty('temperature');
  });

  it('sends a bearer token to gateways such as Eden', async () => {
    const { model, requests } = setup(
      [streamReply(ANTHROPIC_ANSWER)],
      'bearer',
      'https://api.eu.edenai.run/v3/v1/',
    );
    await collect(model.stream(request));
    expect(requests[0]?.url).toBe('https://api.eu.edenai.run/v3/v1/messages');
    expect(requests[0]?.headers.get('authorization')).toBe('Bearer secret');
    expect(requests[0]?.headers.get('x-api-key')).toBeNull();
  });

  it('streams text and finishes with usage as the AI SDK reported it', async () => {
    const { model } = setup([streamReply(ANTHROPIC_ANSWER)]);
    const { events, error } = await collect(model.stream(request));
    expect(error).toBeUndefined();
    expect(events).toEqual([
      { type: 'start' },
      { type: 'text', delta: 'He works' },
      { type: 'text', delta: ' at commercetools.' },
      {
        type: 'finish',
        finishReason: 'stop',
        // input = input_tokens + cache writes + cache reads (12 + 30 + 900).
        usage: { inputTokens: 942, cachedInputTokens: 900, outputTokens: 6 },
      },
    ]);
  });

  it('finishes an answer without text', async () => {
    const { model } = setup([streamReply(ANTHROPIC_NO_TEXT)]);
    const { events } = await collect(model.stream(request));
    expect(events).toEqual([
      { type: 'start' },
      {
        type: 'finish',
        finishReason: 'length',
        usage: { inputTokens: 10, cachedInputTokens: 0, outputTokens: 1000 },
      },
    ]);
  });

  it('finishes when a gateway ends the stream after the stop reason', async () => {
    const { model } = setup([streamReply(ANTHROPIC_NO_MESSAGE_STOP)]);
    const { events, error } = await collect(model.stream(request));
    expect(error).toBeUndefined();
    expect(events.at(-1)).toMatchObject({
      type: 'finish',
      finishReason: 'stop',
    });
  });

  it('keeps streamed text and throws on a mid-stream error event', async () => {
    const { model } = setup([streamReply(ANTHROPIC_MID_STREAM_ERROR)]);
    const { events, error } = await collect(model.stream(request));
    expect(events).toEqual([
      { type: 'start' },
      { type: 'text', delta: 'He wor' },
    ]);
    expect(error).toBeInstanceOf(ProviderError);
    expect((error as Error).message).toBe('Overloaded');
  });

  it('throws when the stream ends before the answer finished', async () => {
    const { model } = setup([
      streamReply('event: ping\ndata: {"type":"ping"}\n\n'),
    ]);
    const { error } = await collect(model.stream(request));
    expect(error).toBeInstanceOf(ProviderError);
  });

  it('does not retry a 400', async () => {
    const { model, requests } = setup([
      errorReply(400, 'invalid_request_error'),
    ]);
    const { events, error } = await collect(model.stream(request));
    expect(events).toEqual([]);
    expect((error as ProviderError).status).toBe(400);
    expect(requests).toHaveLength(1);
  });

  it('retries an overloaded API once after 1 s, then streams', async () => {
    const { model, requests, sleeps } = setup([
      errorReply(529, 'overloaded_error'),
      streamReply(ANTHROPIC_ANSWER),
    ]);
    const { events } = await collect(model.stream(request));
    expect(requests).toHaveLength(2);
    expect(sleeps).toEqual([1000]);
    expect(events.at(-1)).toMatchObject({ type: 'finish' });
  });

  it('gives up after one retry', async () => {
    const { model, requests, sleeps } = setup([
      errorReply(529, 'overloaded_error'),
      errorReply(529, 'overloaded_error'),
    ]);
    const { events, error } = await collect(model.stream(request));
    expect(events).toEqual([]);
    expect((error as ProviderError).status).toBe(529);
    expect(requests).toHaveLength(2);
    expect(sleeps).toEqual([1000]);
  });

  it('waits as long as retry-after asks before retrying a rate limit', async () => {
    const { model, sleeps } = setup([
      errorReply(429, 'rate_limit_error', { 'retry-after': '2' }),
      streamReply(ANTHROPIC_ANSWER),
    ]);
    await collect(model.stream(request));
    expect(sleeps).toEqual([2000]);
  });

  it('retries a network failure once', async () => {
    const stub = stubFetch(streamReply(ANTHROPIC_ANSWER));
    let calls = 0;
    const model = createAnthropicModel({
      apiKey: 'secret',
      model: 'claude-x',
      baseURL: 'https://api.anthropic.com/v1',
      auth: 'x-api-key',
      fetch: async (input, init) => {
        calls++;
        if (calls === 1) {
          throw new TypeError('fetch failed');
        }
        return stub.fetch(input, init);
      },
      sleep: async () => {},
    });
    const { events, error } = await collect(model.stream(request));
    expect(error).toBeUndefined();
    expect(calls).toBe(2);
    expect(events.at(-1)).toMatchObject({ type: 'finish' });
  });

  it('does not retry once the visitor has left', async () => {
    const controller = new AbortController();
    const abort = new DOMException('aborted', 'AbortError');
    let calls = 0;
    const model = createAnthropicModel({
      apiKey: 'secret',
      model: 'claude-x',
      baseURL: 'https://api.anthropic.com/v1',
      auth: 'x-api-key',
      fetch: async () => {
        calls++;
        controller.abort();
        throw abort;
      },
      sleep: async () => {},
    });
    const { error } = await collect(
      model.stream({ ...request, signal: controller.signal }),
    );
    expect(error).toBe(abort);
    expect(calls).toBe(1);
  });
});

describe('retryAfterDelayMs', () => {
  it.each([
    ['1', 1000],
    ['0', 0],
    ['2.5', 2500],
    // Capped so a visitor never waits long for an answer.
    ['120', 5000],
    // Missing, empty, negative or HTTP-date values fall back to 1 s.
    [null, 1000],
    ['', 1000],
    ['-3', 1000],
    ['Sat, 12 Dec 2026 20:00:05 GMT', 1000],
  ])('retry-after %s waits %i ms', (header, expected) => {
    expect(retryAfterDelayMs(header)).toBe(expected);
  });
});

describe('mapStopReason', () => {
  it.each([
    ['end_turn', 'stop'],
    ['stop_sequence', 'stop'],
    ['pause_turn', 'stop'],
    ['max_tokens', 'length'],
    ['model_context_window_exceeded', 'length'],
    ['refusal', 'content-filter'],
    ['tool_use', 'tool-calls'],
    ['compaction', 'other'],
    [null, 'other'],
  ])('%s → %s', (reason, expected) => {
    expect(mapStopReason(reason)).toBe(expected);
  });
});
