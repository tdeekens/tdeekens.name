import * as v from 'valibot';

import { ASK_ABOUT_ME_CONFIG } from './config';
import { ASK_VARIANTS } from './variants';

const { maxMessages, maxCharsPerMessage } = ASK_ABOUT_ME_CONFIG.request;

// `v.object` strips unknown keys; `v.looseObject` keeps them for the chat
// client's own fields (metadata, part state, …).
const textPartSchema = v.object({
  type: v.literal('text'),
  text: v.pipe(v.string(), v.minLength(1), v.maxLength(maxCharsPerMessage)),
});

const otherPartSchema = v.looseObject({ type: v.string() });

// The first option that passes wins, so a text part failing the length
// checks still passes as an `otherPartSchema` part.
const partSchema = v.union([textPartSchema, otherPartSchema]);

const uiMessageSchema = v.looseObject({
  id: v.pipe(v.string(), v.minLength(1), v.maxLength(128)),
  role: v.picklist(['user', 'assistant']),
  parts: v.pipe(v.array(partSchema), v.minLength(1)),
});

const askRequestSchema = v.object({
  messages: v.pipe(
    v.array(uiMessageSchema),
    v.minLength(1),
    v.maxLength(maxMessages),
    v.check(
      (messages) => messages.some((m) => m.role === 'user'),
      'At least one user message is required',
    ),
  ),
  // Defaulted so a cached client from before this field existed keeps working.
  variant: v.optional(v.picklist(ASK_VARIANTS), 'general'),
});

export type AskRequest = v.InferOutput<typeof askRequestSchema>;

/** Where and why a body failed validation; small enough to log. */
export type AskRequestIssue = { path: string; message: string };

export type AskRequestResult =
  | { success: true; data: AskRequest }
  | { success: false; issues: AskRequestIssue[] };

/**
 * Validates a parsed JSON body. Callers depend on this, not on the
 * validation library, so the library can change without touching them.
 * Issues leave out the offending input, so logs never echo visitor text.
 */
export function parseAskRequest(body: unknown): AskRequestResult {
  const result = v.safeParse(askRequestSchema, body);
  if (result.success) {
    return { success: true, data: result.output };
  }
  return {
    success: false,
    issues: result.issues.map((issue) => ({
      path: v.getDotPath(issue) ?? '',
      message: issue.message,
    })),
  };
}
