/**
 * Reads a `text/event-stream` body into the `data` of each event: multi-line
 * data joined with `\n`, comments and other fields ignored, LF, CR or CRLF
 * line endings. Chunks may split lines and events anywhere.
 *
 * Exiting early (a parse error, a stream error, the consumer stopping)
 * cancels the body, so the provider stops streaming tokens nobody reads.
 */
export async function* readSse(
  body: ReadableStream<Uint8Array>,
): AsyncGenerator<string> {
  // lib.dom types the decoder's writable side as `BufferSource`, which a
  // `Uint8Array` stream does not satisfy; the runtime accepts it.
  const decoder = new TextDecoderStream() as ReadableWritablePair<
    string,
    Uint8Array
  >;
  const reader = body.pipeThrough(decoder).getReader();
  let buffer = '';
  let data: string[] = [];
  let finished = false;

  function* takeLines(flush: boolean): Generator<string> {
    // A trailing `\r` may be the first half of a `\r\n` split across chunks.
    const held = !flush && buffer.endsWith('\r') ? '\r' : '';
    const lines = buffer
      .slice(0, buffer.length - held.length)
      .split(/\r\n|\r|\n/);
    buffer = flush ? '' : (lines.pop() ?? '') + held;
    for (const line of lines) {
      if (line === '') {
        if (data.length > 0) {
          yield data.join('\n');
        }
        data = [];
      } else if (line === 'data' || line.startsWith('data:')) {
        const value = line.slice(5);
        data.push(value.startsWith(' ') ? value.slice(1) : value);
      }
    }
  }

  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) {
        finished = true;
        // A stream may end without the final blank line.
        yield* takeLines(true);
        if (data.length > 0) {
          yield data.join('\n');
        }
        return;
      }
      buffer += value;
      yield* takeLines(false);
    }
  } finally {
    if (!finished) {
      // Best effort: the body may already have errored.
      await reader.cancel().catch(() => undefined);
    }
    reader.releaseLock();
  }
}
