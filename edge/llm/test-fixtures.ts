/**
 * Test-only: provider streams in the wire format of each API, and a fetch
 * stub that records requests. The same streams were replayed through the AI
 * SDK to capture the behavior these modules reproduce.
 */
import { vi } from 'vitest';

export const sse = (events: [string | null, unknown][]) =>
  events
    .map(
      ([event, data]) =>
        `${event ? `event: ${event}\n` : ''}data: ${typeof data === 'string' ? data : JSON.stringify(data)}\n\n`,
    )
    .join('');

const messageStart = (usage: Record<string, number>) =>
  [
    'message_start',
    {
      type: 'message_start',
      message: {
        id: 'msg_1',
        type: 'message',
        role: 'assistant',
        model: 'claude-x',
        content: [],
        stop_reason: null,
        stop_sequence: null,
        usage,
      },
    },
  ] as [string, unknown];

const textDelta = (text: string) =>
  [
    'content_block_delta',
    {
      type: 'content_block_delta',
      index: 0,
      delta: { type: 'text_delta', text },
    },
  ] as [string, unknown];

const blockStart: [string, unknown] = [
  'content_block_start',
  {
    type: 'content_block_start',
    index: 0,
    content_block: { type: 'text', text: '' },
  },
];

const messageDelta = (
  stopReason: string,
  outputTokens: number,
): [string, unknown] => [
  'message_delta',
  {
    type: 'message_delta',
    delta: { stop_reason: stopReason, stop_sequence: null },
    usage: { output_tokens: outputTokens },
  },
];

export const ANTHROPIC_ANSWER = sse([
  messageStart({
    input_tokens: 12,
    cache_creation_input_tokens: 30,
    cache_read_input_tokens: 900,
    output_tokens: 1,
  }),
  blockStart,
  ['ping', { type: 'ping' }],
  textDelta('He works'),
  textDelta(' at commercetools.'),
  ['content_block_stop', { type: 'content_block_stop', index: 0 }],
  messageDelta('end_turn', 6),
  ['message_stop', { type: 'message_stop' }],
]);

export const ANTHROPIC_MID_STREAM_ERROR = sse([
  messageStart({
    input_tokens: 12,
    cache_creation_input_tokens: 0,
    cache_read_input_tokens: 0,
    output_tokens: 1,
  }),
  blockStart,
  textDelta('He wor'),
  [
    'error',
    {
      type: 'error',
      error: { type: 'overloaded_error', message: 'Overloaded' },
    },
  ],
]);

/** Thinking-only answer cut off by max_tokens: no text at all. */
export const ANTHROPIC_NO_TEXT = sse([
  messageStart({
    input_tokens: 10,
    cache_creation_input_tokens: 0,
    cache_read_input_tokens: 0,
    output_tokens: 1,
  }),
  messageDelta('max_tokens', 1000),
  ['message_stop', { type: 'message_stop' }],
]);

/** Ends after the stop reason, without message_stop. */
export const ANTHROPIC_NO_MESSAGE_STOP = sse([
  messageStart({
    input_tokens: 12,
    cache_creation_input_tokens: 0,
    cache_read_input_tokens: 0,
    output_tokens: 1,
  }),
  blockStart,
  textDelta('Done.'),
  messageDelta('end_turn', 2),
]);

const completionChunk = (
  choice: Record<string, unknown> | null,
  extra: Record<string, unknown> = {},
) =>
  [
    null,
    {
      id: 'c1',
      object: 'chat.completion.chunk',
      created: 1,
      model: 'm',
      choices: choice ? [{ index: 0, ...choice }] : [],
      ...extra,
    },
  ] as [null, unknown];

export const OPENAI_ANSWER = sse([
  completionChunk({
    delta: { role: 'assistant', content: '' },
    finish_reason: null,
  }),
  completionChunk({ delta: { content: 'He works' }, finish_reason: null }),
  completionChunk({
    delta: { content: ' at commercetools.' },
    finish_reason: null,
  }),
  completionChunk({ delta: {}, finish_reason: 'stop' }),
  completionChunk(null, {
    usage: {
      prompt_tokens: 20,
      completion_tokens: 6,
      total_tokens: 26,
      prompt_tokens_details: { cached_tokens: 5 },
    },
  }),
  [null, '[DONE]'],
]);

export type Reply = {
  status?: number;
  body: string;
  headers?: Record<string, string>;
};

export const streamReply = (body: string): Reply => ({
  body,
  headers: { 'content-type': 'text/event-stream' },
});

export const errorReply = (
  status: number,
  type: string,
  headers: Record<string, string> = {},
): Reply => ({
  status,
  body: JSON.stringify({ type: 'error', error: { type, message: type } }),
  headers: { 'content-type': 'application/json', ...headers },
});

export type RecordedRequest = {
  url: string;
  method?: string;
  headers: Headers;
  body: unknown;
};

/** Answers requests with `replies` in order and records each request. */
export function stubFetch(...replies: Reply[]) {
  const queue = [...replies];
  const requests: RecordedRequest[] = [];
  const fetch = vi.fn<typeof globalThis.fetch>(async (input, init) => {
    requests.push({
      url: String(input),
      method: init?.method,
      headers: new Headers(init?.headers),
      body: typeof init?.body === 'string' ? JSON.parse(init.body) : undefined,
    });
    const reply = queue.shift();
    if (!reply) {
      throw new Error('unexpected extra request');
    }
    return new Response(reply.body, {
      status: reply.status ?? 200,
      headers: reply.headers,
    });
  });
  return { fetch, requests };
}

/** Collects every event of a model stream, or the error it ends with. */
export async function collect<T>(events: AsyncIterable<T>) {
  const seen: T[] = [];
  try {
    for await (const event of events) {
      seen.push(event);
    }
    return { events: seen, error: undefined };
  } catch (error) {
    return { events: seen, error };
  }
}

/** Body of a UI message stream as its `data:` payloads. */
export const frames = (body: string) =>
  body
    .trim()
    .split('\n\n')
    .map((line) => line.replace(/^data: /, ''));
