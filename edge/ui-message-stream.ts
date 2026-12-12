// Type-only: checks every chunk against what `useChat` parses, without
// bundling the AI SDK into the edge script.
import type { UIMessageChunk } from 'ai';

import type { CompletionEvent, FinishReason, Usage } from './chat-model';

/**
 * Headers the AI SDK set on a UI message stream (`UI_MESSAGE_STREAM_HEADERS`,
 * not exported). `Connection` is left out: it is hop-by-hop and invalid on
 * HTTP/2.
 */
const UI_MESSAGE_STREAM_HEADERS = {
  'content-type': 'text/event-stream',
  'cache-control': 'no-cache',
  'x-vercel-ai-ui-message-stream': 'v1',
  'x-accel-buffering': 'no',
} as const;

export type StreamResult = {
  finishReason: FinishReason;
  /** Unset when the stream broke before the provider reported usage. */
  usage?: Usage;
  text: string;
};

export type UIMessageStreamOptions = {
  headers?: Record<string, string>;
  /** After a finished answer, and after a stream that broke mid-answer. */
  onFinish?: (result: StreamResult) => void;
  onError?: (error: unknown) => void;
  /** Shown to the visitor instead of the provider error. */
  errorText: string;
  /** Aborts are the visitor leaving; they are neither errors nor answers. */
  signal?: AbortSignal;
};

const TEXT_ID = '0';
const encoder = new TextEncoder();
const frame = (chunk: UIMessageChunk) =>
  encoder.encode(`data: ${JSON.stringify(chunk)}\n\n`);
const DONE = encoder.encode('data: [DONE]\n\n');

/**
 * Turns provider events into the AI SDK's UI message stream, chunk for chunk
 * as `streamText(...).toUIMessageStreamResponse()` wrote it:
 *
 * - answer: start, start-step, text-start, text-delta…, text-end,
 *   finish-step, finish, [DONE]
 * - failure before the provider streams: start, error, [DONE]
 * - failure mid-answer: … text-delta, error, finish-step, finish (error), [DONE]
 */
export function toUIMessageStreamResponse(
  events: AsyncIterable<CompletionEvent>,
  options: UIMessageStreamOptions,
): Response {
  const iterator = events[Symbol.asyncIterator]();
  let text = '';
  let stepStarted = false;
  let textOpen = false;

  // Pull-based: one provider event per read, so a slow visitor applies
  // backpressure and a disconnect (`cancel`) stops the provider stream.
  // Every event enqueues at least one frame, which keeps reads flowing.
  const stream = new ReadableStream<Uint8Array>({
    start(controller) {
      controller.enqueue(frame({ type: 'start' }));
    },
    async pull(controller) {
      const send = (chunk: UIMessageChunk) => controller.enqueue(frame(chunk));
      try {
        const next = await iterator.next();
        if (!next.done) {
          const event = next.value;
          if (event.type === 'start') {
            send({ type: 'start-step' });
            stepStarted = true;
          } else if (event.type === 'text') {
            if (!textOpen) {
              send({ type: 'text-start', id: TEXT_ID });
              textOpen = true;
            }
            text += event.delta;
            send({ type: 'text-delta', id: TEXT_ID, delta: event.delta });
          } else {
            if (textOpen) {
              send({ type: 'text-end', id: TEXT_ID });
            }
            send({ type: 'finish-step' });
            send({ type: 'finish', finishReason: event.finishReason });
            options.onFinish?.({
              finishReason: event.finishReason,
              usage: event.usage,
              text,
            });
          }
          return;
        }
      } catch (error) {
        if (options.signal?.aborted) {
          controller.close();
          return;
        }
        options.onError?.(error);
        send({ type: 'error', errorText: options.errorText });
        if (stepStarted) {
          send({ type: 'finish-step' });
          send({ type: 'finish', finishReason: 'error' });
          options.onFinish?.({ finishReason: 'error', text });
        }
      }
      controller.enqueue(DONE);
      controller.close();
    },
    async cancel() {
      await iterator.return?.();
    },
  });

  // `set`, not object spread: header names are case-insensitive, and a
  // caller's `Cache-Control` must replace the default, not join it.
  const headers = new Headers(UI_MESSAGE_STREAM_HEADERS);
  for (const [name, value] of Object.entries(options.headers ?? {})) {
    headers.set(name, value);
  }
  return new Response(stream, { headers });
}
