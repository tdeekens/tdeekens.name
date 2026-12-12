// @vitest-environment node
import { describe, expect, it } from 'vitest';

import { readSse } from './sse';
import { collect, streamOf } from './test-fixtures';

const read = async (...chunks: (string | Uint8Array)[]) =>
  (await collect(readSse(streamOf(...chunks)))).events;

describe('readSse', () => {
  it('reads the data of each event and ignores other fields', async () => {
    expect(
      await read('event: ping\ndata: {"a":1}\n\nid: 7\ndata: [DONE]\n\n'),
    ).toEqual(['{"a":1}', '[DONE]']);
  });

  it('handles chunks split anywhere, even inside a field', async () => {
    const text = 'event: one\ndata: first\n\nevent: two\ndata: second\n\n';
    expect(await read(...text.split(''))).toEqual(['first', 'second']);
  });

  it('handles CRLF, including a CRLF split across chunks', async () => {
    expect(await read('data: a\r', '\n\r', '\ndata: b\r\n\r\n')).toEqual([
      'a',
      'b',
    ]);
  });

  it('joins multi-line data and skips comments', async () => {
    expect(await read(': keep-alive\ndata: line 1\ndata: line 2\n\n')).toEqual([
      'line 1\nline 2',
    ]);
  });

  it('keeps a value without the optional space after the colon', async () => {
    expect(await read('data:tight\n\n')).toEqual(['tight']);
  });

  it('emits a last event without a trailing blank line', async () => {
    expect(await read('data: last')).toEqual(['last']);
  });

  it('decodes multi-byte characters split across chunks', async () => {
    const bytes = new TextEncoder().encode('data: Grüße 👋\n\n');
    expect(
      await read(...Array.from(bytes, (byte) => Uint8Array.of(byte))),
    ).toEqual(['Grüße 👋']);
  });

  it('cancels the body when the consumer stops early', async () => {
    let cancelled = false;
    const body = new ReadableStream<Uint8Array>({
      start(controller) {
        controller.enqueue(new TextEncoder().encode('data: one\n\n'));
      },
      cancel() {
        cancelled = true;
      },
    });
    for await (const data of readSse(body)) {
      expect(data).toBe('one');
      break;
    }
    expect(cancelled).toBe(true);
  });
});
