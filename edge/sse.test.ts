// @vitest-environment node
import { describe, expect, it } from 'vitest';

import { readSse } from './sse';

const streamOf = (...chunks: string[]) => {
  const encoder = new TextEncoder();
  return new ReadableStream<Uint8Array>({
    start(controller) {
      for (const chunk of chunks) {
        controller.enqueue(encoder.encode(chunk));
      }
      controller.close();
    },
  });
};

const read = async (...chunks: string[]) => {
  const events = [];
  for await (const event of readSse(streamOf(...chunks))) {
    events.push(event);
  }
  return events;
};

describe('readSse', () => {
  it('reads event names and data', async () => {
    expect(
      await read('event: ping\ndata: {"a":1}\n\ndata: [DONE]\n\n'),
    ).toEqual([
      { event: 'ping', data: '{"a":1}' },
      { event: undefined, data: '[DONE]' },
    ]);
  });

  it('handles chunks split anywhere, even inside a field', async () => {
    const text = 'event: one\ndata: first\n\nevent: two\ndata: second\n\n';
    const chunks = text.split('');
    expect(await read(...chunks)).toEqual([
      { event: 'one', data: 'first' },
      { event: 'two', data: 'second' },
    ]);
  });

  it('handles CRLF, including a CRLF split across chunks', async () => {
    expect(await read('data: a\r', '\n\r', '\ndata: b\r\n\r\n')).toEqual([
      { event: undefined, data: 'a' },
      { event: undefined, data: 'b' },
    ]);
  });

  it('joins multi-line data and skips comments', async () => {
    expect(await read(': keep-alive\ndata: line 1\ndata: line 2\n\n')).toEqual([
      { event: undefined, data: 'line 1\nline 2' },
    ]);
  });

  it('keeps a value without the optional space after the colon', async () => {
    expect(await read('data:tight\n\n')).toEqual([
      { event: undefined, data: 'tight' },
    ]);
  });

  it('emits a last event without a trailing blank line', async () => {
    expect(await read('data: last')).toEqual([
      { event: undefined, data: 'last' },
    ]);
  });

  it('decodes multi-byte characters split across chunks', async () => {
    const bytes = new TextEncoder().encode('data: Grüße 👋\n\n');
    const stream = new ReadableStream<Uint8Array>({
      start(controller) {
        for (const byte of bytes) {
          controller.enqueue(Uint8Array.of(byte));
        }
        controller.close();
      },
    });
    const events = [];
    for await (const event of readSse(stream)) {
      events.push(event);
    }
    expect(events).toEqual([{ event: undefined, data: 'Grüße 👋' }]);
  });
});
