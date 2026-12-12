export type SseEvent = { event?: string; data: string };

/**
 * Reads a `text/event-stream` body into events: `event:` and `data:` fields,
 * multi-line data joined with `\n`, comments and other fields ignored, LF or
 * CRLF line endings. Chunks may split lines and events anywhere.
 */
export async function* readSse(
  body: ReadableStream<Uint8Array>,
): AsyncGenerator<SseEvent> {
  const decoder = new TextDecoder();
  const reader = body.getReader();
  let buffer = '';
  let event: string | undefined;
  let data: string[] = [];

  function* takeLines(flush: boolean): Generator<SseEvent> {
    // A trailing `\r` may be the first half of a `\r\n` split across chunks.
    const held = !flush && buffer.endsWith('\r') ? '\r' : '';
    const lines = buffer
      .slice(0, buffer.length - held.length)
      .split(/\r\n|\r|\n/);
    buffer = flush ? '' : (lines.pop() ?? '') + held;
    for (const line of lines) {
      if (line === '') {
        if (data.length > 0) {
          yield { event, data: data.join('\n') };
        }
        event = undefined;
        data = [];
        continue;
      }
      if (line.startsWith(':')) {
        continue;
      }
      const colon = line.indexOf(':');
      const field = colon === -1 ? line : line.slice(0, colon);
      let value = colon === -1 ? '' : line.slice(colon + 1);
      if (value.startsWith(' ')) {
        value = value.slice(1);
      }
      if (field === 'event') {
        event = value;
      } else if (field === 'data') {
        data.push(value);
      }
    }
  }

  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) {
        buffer += decoder.decode();
        // A stream may end without the final blank line.
        yield* takeLines(true);
        if (data.length > 0) {
          yield { event, data: data.join('\n') };
        }
        return;
      }
      buffer += decoder.decode(value, { stream: true });
      yield* takeLines(false);
    }
  } finally {
    reader.releaseLock();
  }
}
