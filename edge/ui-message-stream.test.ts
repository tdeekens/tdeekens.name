// @vitest-environment node
import { DefaultChatTransport, readUIMessageStream, type UIMessage } from 'ai';
import { describe, expect, it, vi } from 'vitest';

import { ProviderError, type CompletionEvent } from './chat-model';
import { frames } from './test-fixtures';
import {
  toUIMessageStreamResponse,
  type UIMessageStreamOptions,
} from './ui-message-stream';

const ANSWER: CompletionEvent[] = [
  { type: 'start' },
  { type: 'text', delta: 'He works' },
  { type: 'text', delta: ' at commercetools.' },
  {
    type: 'finish',
    finishReason: 'stop',
    usage: { inputTokens: 942, cachedInputTokens: 900, outputTokens: 6 },
  },
];

/** Yields `events`, then throws `error` if given. */
async function* source(
  events: CompletionEvent[],
  error?: unknown,
): AsyncGenerator<CompletionEvent> {
  for (const event of events) {
    yield event;
  }
  if (error) {
    throw error;
  }
}

const respond = (
  events: AsyncIterable<CompletionEvent>,
  options: Partial<UIMessageStreamOptions> = {},
) => {
  const onFinish = vi.fn();
  const onError = vi.fn();
  const response = toUIMessageStreamResponse(events, {
    errorText: 'Something went wrong. Please try again.',
    onFinish,
    onError,
    ...options,
  });
  return { response, onFinish, onError };
};

describe('toUIMessageStreamResponse', () => {
  // Frame sequences captured from `streamText(...).toUIMessageStreamResponse()`
  // in ai 7.0.177, minus the provider's `custom` usage chunk (see below).
  it('streams an answer chunk for chunk like the AI SDK', async () => {
    const { response, onFinish, onError } = respond(source(ANSWER));
    expect(frames(await response.text())).toEqual([
      '{"type":"start"}',
      '{"type":"start-step"}',
      '{"type":"text-start","id":"0"}',
      '{"type":"text-delta","id":"0","delta":"He works"}',
      '{"type":"text-delta","id":"0","delta":" at commercetools."}',
      '{"type":"text-end","id":"0"}',
      '{"type":"finish-step"}',
      '{"type":"finish","finishReason":"stop"}',
      '[DONE]',
    ]);
    expect(onFinish).toHaveBeenCalledWith({
      finishReason: 'stop',
      usage: { inputTokens: 942, cachedInputTokens: 900, outputTokens: 6 },
      text: 'He works at commercetools.',
    });
    expect(onError).not.toHaveBeenCalled();
  });

  it('never sends provider usage or ids to the browser', async () => {
    const { response } = respond(source(ANSWER));
    const body = await response.text();
    expect(body).not.toContain('custom');
    expect(body).not.toContain('Tokens');
  });

  it('reports a failure before the provider streams like the AI SDK', async () => {
    const error = new ProviderError('Anthropic API 400: bad', { status: 400 });
    const { response, onFinish, onError } = respond(source([], error));
    expect(frames(await response.text())).toEqual([
      '{"type":"start"}',
      '{"type":"error","errorText":"Something went wrong. Please try again."}',
      '[DONE]',
    ]);
    expect(onError).toHaveBeenCalledWith(error);
    expect(onFinish).not.toHaveBeenCalled();
  });

  it('reports a failure mid-answer like the AI SDK', async () => {
    const error = new ProviderError('Overloaded');
    const { response, onFinish, onError } = respond(
      source([{ type: 'start' }, { type: 'text', delta: 'He wor' }], error),
    );
    expect(frames(await response.text())).toEqual([
      '{"type":"start"}',
      '{"type":"start-step"}',
      '{"type":"text-start","id":"0"}',
      '{"type":"text-delta","id":"0","delta":"He wor"}',
      '{"type":"error","errorText":"Something went wrong. Please try again."}',
      '{"type":"finish-step"}',
      '{"type":"finish","finishReason":"error"}',
      '[DONE]',
    ]);
    expect(onError).toHaveBeenCalledWith(error);
    expect(onFinish).toHaveBeenCalledWith({
      finishReason: 'error',
      text: 'He wor',
    });
  });

  it('finishes an answer without text without opening a text part', async () => {
    const { response, onFinish } = respond(
      source([
        { type: 'start' },
        { type: 'finish', finishReason: 'length', usage: {} },
      ]),
    );
    expect(frames(await response.text())).toEqual([
      '{"type":"start"}',
      '{"type":"start-step"}',
      '{"type":"finish-step"}',
      '{"type":"finish","finishReason":"length"}',
      '[DONE]',
    ]);
    expect(onFinish).toHaveBeenCalledWith({
      finishReason: 'length',
      usage: {},
      text: '',
    });
  });

  it('closes quietly when the visitor aborts', async () => {
    const controller = new AbortController();
    controller.abort();
    const { response, onFinish, onError } = respond(
      source([{ type: 'start' }], new DOMException('aborted', 'AbortError')),
      { signal: controller.signal },
    );
    expect(frames(await response.text())).toEqual([
      '{"type":"start"}',
      '{"type":"start-step"}',
    ]);
    expect(onError).not.toHaveBeenCalled();
    expect(onFinish).not.toHaveBeenCalled();
  });

  it('sets the UI message stream headers, letting callers replace them', () => {
    const { response } = respond(source(ANSWER), {
      headers: {
        'Cache-Control': 'no-cache, no-transform',
        'X-Context-Tokens': '8',
      },
    });
    expect(response.headers.get('content-type')).toBe('text/event-stream');
    expect(response.headers.get('cache-control')).toBe(
      'no-cache, no-transform',
    );
    expect(response.headers.get('x-vercel-ai-ui-message-stream')).toBe('v1');
    expect(response.headers.get('x-accel-buffering')).toBe('no');
    expect(response.headers.get('x-context-tokens')).toBe('8');
    expect(response.headers.get('connection')).toBeNull();
  });

  it('stops the provider stream when the visitor disconnects', async () => {
    let closed = false;
    async function* endless(): AsyncGenerator<CompletionEvent> {
      try {
        yield { type: 'start' };
        for (;;) {
          yield { type: 'text', delta: 'more' };
        }
      } finally {
        closed = true;
      }
    }
    const { response, onError } = respond(endless());
    const reader = response.body!.getReader();
    await reader.read();
    await reader.read();
    await reader.cancel();
    expect(closed).toBe(true);
    expect(onError).not.toHaveBeenCalled();
  });
});

/**
 * Contract test: the browser keeps using the AI SDK's `useChat`, so our
 * stream must parse with the SDK's own client code. If an `ai` upgrade
 * changes the protocol, this fails in CI instead of in the live chat.
 */
describe('UI message stream contract with the AI SDK client', () => {
  const readThroughClient = async (response: Response) => {
    const transport = new DefaultChatTransport<UIMessage>({
      api: '/api/ask-about-me',
      fetch: async () => response,
    });
    const chunks = await transport.sendMessages({
      trigger: 'submit-message',
      chatId: 'chat1',
      messageId: undefined,
      messages: [
        {
          id: 'u1',
          role: 'user',
          parts: [{ type: 'text', text: 'Where does he work?' }],
        },
      ],
      abortSignal: undefined,
    });
    const errors: unknown[] = [];
    let last: UIMessage | undefined;
    for await (const message of readUIMessageStream<UIMessage>({
      stream: chunks,
      onError: (error) => errors.push(error),
    })) {
      last = message;
    }
    const text = (last?.parts ?? [])
      .map((part) => (part.type === 'text' ? part.text : ''))
      .join('');
    return { last, text, errors };
  };

  it('assembles the streamed answer into one assistant message', async () => {
    const { last, text, errors } = await readThroughClient(
      respond(source(ANSWER)).response,
    );
    expect(errors).toEqual([]);
    expect(last?.role).toBe('assistant');
    expect(text).toBe('He works at commercetools.');
  });

  it('surfaces a mid-answer failure with the visitor-facing message', async () => {
    const { text, errors } = await readThroughClient(
      respond(
        source(
          [{ type: 'start' }, { type: 'text', delta: 'He wor' }],
          new ProviderError('Overloaded'),
        ),
      ).response,
    );
    expect(text).toBe('He wor');
    expect(errors).toHaveLength(1);
    expect(String(errors[0])).toContain(
      'Something went wrong. Please try again.',
    );
  });
});
