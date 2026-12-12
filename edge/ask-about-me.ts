import { ASK_ABOUT_ME_CONFIG } from '@lib/ask-about-me/config';
import type { CvContext } from '@lib/ask-about-me/context';
import { parseAskRequest, type AskRequest } from '@lib/ask-about-me/schema';
import { buildSystemMessages } from '@lib/ask-about-me/system-prompt';
import type { AskVariant } from '@lib/ask-about-me/variants';

import type { ChatMessage, ChatModel } from './chat-model';
import type { Log } from './log';
import type { AsyncRateLimiter } from './rate-limit';
import { toUIMessageStreamResponse } from './ui-message-stream';

type AskErrorCode =
  | 'method_not_allowed'
  | 'invalid_body'
  | 'payload_too_large'
  | 'rate_limited'
  | 'model_unavailable';

const MAX_BODY_BYTES = 64 * 1024;

type AskMessage = AskRequest['messages'][number];

/** The text parts of a message; other parts such as `step-start` are UI state. */
const textOf = (message: AskMessage, separator: string) =>
  message.parts
    .filter((p): p is { type: 'text'; text: string } => p.type === 'text')
    .map((p) => p.text)
    .join(separator);

const json = (
  status: number,
  body: { error: AskErrorCode; message: string; retryAfterSeconds?: number },
  headers: Record<string, string> = {},
) => Response.json(body, { status, headers });

export type AskDeps = {
  /** One context per variant; variants may share an object. */
  contexts: Record<AskVariant, CvContext>;
  limiter: AsyncRateLimiter;
  /** Lazy so a missing AI config only fails chat requests, not the site. */
  getModel: () => ChatModel;
  log: Log;
};

/** Client IP as forwarded by the CDN; falls back to a shared bucket. */
export const clientKey = (request: Request): string =>
  request.headers.get('cf-connecting-ip') ??
  request.headers.get('x-real-ip') ??
  request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ??
  'unknown';

export async function handleAsk(
  request: Request,
  deps: AskDeps,
): Promise<Response> {
  const log = deps.log.child({
    feature: 'ask-about-me',
    reqId: crypto.randomUUID(),
  });
  const startedAt = Date.now();

  if (request.method !== 'POST') {
    return json(
      405,
      { error: 'method_not_allowed', message: 'POST only' },
      { Allow: 'POST' },
    );
  }

  const raw = await request.text();
  if (raw.length > MAX_BODY_BYTES) {
    return json(413, { error: 'payload_too_large', message: 'Body too large' });
  }

  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    body = undefined;
  }
  const parsed = parseAskRequest(body);
  if (!parsed.success) {
    log.warn({ issues: parsed.issues }, 'invalid body');
    return json(400, {
      error: 'invalid_body',
      message: 'Request body did not match schema',
    });
  }

  const limit = await deps.limiter.check(clientKey(request));
  if (!limit.allowed) {
    const retryAfterSeconds = Math.ceil((limit.resetAt - Date.now()) / 1000);
    log.warn({ retryAfterSeconds }, 'rate limited');
    return json(
      429,
      {
        error: 'rate_limited',
        message: 'Too many requests. Try again later.',
        retryAfterSeconds,
      },
      { 'Retry-After': String(retryAfterSeconds) },
    );
  }

  let model: ChatModel;
  try {
    model = deps.getModel();
  } catch (error) {
    log.error({ err: error }, 'model unavailable');
    return json(503, {
      error: 'model_unavailable',
      message: 'The assistant is not available right now',
    });
  }

  const userMessages = parsed.data.messages.filter((m) => m.role === 'user');
  const lastUserMessage = userMessages.at(-1);
  const question = lastUserMessage ? textOf(lastUserMessage, ' ').trim() : '';
  const turn = userMessages.length;
  const { variant } = parsed.data;
  const context = deps.contexts[variant];

  log.info(
    { question, turn, variant, contextTokens: context.approxTokens },
    'asked',
  );

  // Only text reaches the model; parts such as `step-start` are UI state.
  // A message without text (e.g. an aborted reply) carries nothing to send.
  const messages: ChatMessage[] = parsed.data.messages.flatMap((message) => {
    const text = textOf(message, '');
    return text === '' ? [] : [{ role: message.role, text }];
  });

  const events = model.stream({
    system: buildSystemMessages(context, variant),
    messages,
    maxOutputTokens: ASK_ABOUT_ME_CONFIG.model.maxOutputTokens,
    signal: request.signal,
  });

  return toUIMessageStreamResponse(events, {
    headers: {
      'Cache-Control': 'no-cache, no-transform',
      'X-Context-Tokens': String(context.approxTokens),
    },
    errorText: 'Something went wrong. Please try again.',
    signal: request.signal,
    onFinish: ({ usage, finishReason, text }) => {
      log.info(
        {
          question,
          turn,
          variant,
          finishReason,
          latencyMs: Date.now() - startedAt,
          inputTokens: usage?.inputTokens,
          cachedInputTokens: usage?.cachedInputTokens,
          outputTokens: usage?.outputTokens,
          answerChars: text.length,
        },
        'answered',
      );
      if (text.trim() === '') {
        log.warn({ question, variant, finishReason }, 'answer had no text');
      }
    },
    onError: (error) => {
      log.error({ err: error }, 'stream error');
    },
  });
}
