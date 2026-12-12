// @vitest-environment node
import { describe, expect, it } from 'vitest';

import { ASK_ABOUT_ME_CONFIG } from './config';
import { parseAskRequest } from './schema';
import { ASK_VARIANTS } from './variants';

const { maxMessages, maxCharsPerMessage } = ASK_ABOUT_ME_CONFIG.request;

type TPart = Record<string, unknown>;
type TMessage = Record<string, unknown>;

const part = (text = 'Where does he work?'): TPart => ({ type: 'text', text });

const message = (overrides: TMessage = {}): TMessage => ({
  id: 'u1',
  role: 'user',
  parts: [part()],
  ...overrides,
});

const body = (overrides: Record<string, unknown> = {}) => ({
  messages: [message()],
  ...overrides,
});

const expectValid = (input: unknown) => {
  const result = parseAskRequest(input);
  if (!result.success) {
    throw new Error(`expected valid, got ${JSON.stringify(result.issues)}`);
  }
  return result.data;
};

const issuesOf = (input: unknown) => {
  const result = parseAskRequest(input);
  if (result.success) {
    throw new Error('expected invalid');
  }
  return result.issues;
};

const pathsOf = (input: unknown) => issuesOf(input).map((issue) => issue.path);

describe('parseAskRequest', () => {
  describe('valid bodies', () => {
    it('accepts a single user message', () => {
      expect(expectValid(body()).messages).toHaveLength(1);
    });

    it('defaults the variant to general', () => {
      expect(expectValid(body()).variant).toBe('general');
    });

    it.each(ASK_VARIANTS)('accepts the %s variant', (variant) => {
      expect(expectValid(body({ variant })).variant).toBe(variant);
    });

    it('accepts a conversation with assistant replies', () => {
      const data = expectValid(
        body({
          messages: [
            message(),
            message({
              id: 'a1',
              role: 'assistant',
              parts: [part('Commercetools.')],
            }),
            message({ id: 'u2', parts: [part('Since when?')] }),
          ],
        }),
      );
      expect(data.messages.map((m) => m.role)).toEqual([
        'user',
        'assistant',
        'user',
      ]);
    });

    it(`accepts exactly ${maxMessages} messages`, () => {
      const messages = Array.from({ length: maxMessages }, (_, i) =>
        message({ id: `u${i}` }),
      );
      expect(expectValid(body({ messages })).messages).toHaveLength(
        maxMessages,
      );
    });

    it('accepts an id of 128 characters', () => {
      const id = 'x'.repeat(128);
      expect(
        expectValid(body({ messages: [message({ id })] })).messages[0]?.id,
      ).toBe(id);
    });

    it(`accepts text of ${maxCharsPerMessage} characters`, () => {
      const text = 'a'.repeat(maxCharsPerMessage);
      const data = expectValid(
        body({ messages: [message({ parts: [part(text)] })] }),
      );
      expect(data.messages[0]?.parts[0]).toMatchObject({ type: 'text', text });
    });

    it('accepts non-text parts sent by the chat client', () => {
      const data = expectValid(
        body({
          messages: [message({ parts: [{ type: 'step-start' }, part()] })],
        }),
      );
      expect(data.messages[0]?.parts.map((p) => p.type)).toEqual([
        'step-start',
        'text',
      ]);
    });

    it('keeps unknown keys on messages and non-text parts', () => {
      const data = expectValid(
        body({
          messages: [
            message({
              metadata: { sentAt: 1 },
              parts: [{ type: 'step-start', state: 'done' }, part()],
            }),
          ],
        }),
      );
      expect(data.messages[0]).toMatchObject({ metadata: { sentAt: 1 } });
      expect(data.messages[0]?.parts[0]).toEqual({
        type: 'step-start',
        state: 'done',
      });
    });

    it('strips unknown keys from text parts', () => {
      const data = expectValid(
        body({
          messages: [message({ parts: [{ ...part(), state: 'done' }] })],
        }),
      );
      expect(data.messages[0]?.parts[0]).toEqual(part());
    });

    // Current behavior, kept by this refactor: a text part that fails the
    // length checks still matches the loose `{ type: string }` part, so the
    // limits are not enforced. The 64 KB body cap still bounds requests.
    it.each([
      ['empty', ''],
      ['over-long', 'a'.repeat(maxCharsPerMessage + 1)],
    ])('currently accepts %s text parts via the loose part', (_label, text) => {
      const result = parseAskRequest(
        body({ messages: [message({ parts: [part(text)] })] }),
      );
      expect(result.success).toBe(true);
    });
  });

  describe('invalid bodies', () => {
    it.each([
      ['undefined (unparseable JSON)', undefined],
      ['null', null],
      ['a string', 'hello'],
      ['an array', []],
    ])('rejects %s', (_label, input) => {
      expect(issuesOf(input).length).toBeGreaterThan(0);
    });

    it('rejects a missing messages field', () => {
      expect(pathsOf({})).toContain('messages');
    });

    it('rejects an empty messages array', () => {
      expect(pathsOf(body({ messages: [] }))).toContain('messages');
    });

    it(`rejects more than ${maxMessages} messages`, () => {
      const messages = Array.from({ length: maxMessages + 1 }, (_, i) =>
        message({ id: `u${i}` }),
      );
      expect(pathsOf(body({ messages }))).toContain('messages');
    });

    it('rejects a conversation without a user message', () => {
      const issues = issuesOf(
        body({ messages: [message({ role: 'assistant' })] }),
      );
      expect(issues).toEqual([
        { path: 'messages', message: 'At least one user message is required' },
      ]);
    });

    it('rejects an unknown variant', () => {
      expect(pathsOf(body({ variant: 'admin' }))).toEqual(['variant']);
    });

    it.each([
      ['an unknown role', { role: 'system' }, 'messages.0.role'],
      ['an empty id', { id: '' }, 'messages.0.id'],
      ['an id over 128 characters', { id: 'x'.repeat(129) }, 'messages.0.id'],
      ['a missing id', { id: undefined }, 'messages.0.id'],
      ['empty parts', { parts: [] }, 'messages.0.parts'],
    ])('rejects a message with %s', (_label, overrides, path) => {
      expect(pathsOf(body({ messages: [message(overrides)] }))).toContain(path);
    });

    it.each([
      ['without a type', { text: 'hi' }],
      ['with a non-string type', { type: 1 }],
    ])('rejects a part %s', (_label, badPart) => {
      const paths = pathsOf(
        body({ messages: [message({ parts: [badPart] })] }),
      );
      expect(paths.some((path) => path.startsWith('messages.0.parts.0'))).toBe(
        true,
      );
    });

    it('reports issues as path and message only', () => {
      for (const issue of issuesOf(body({ messages: [] }))) {
        expect(Object.keys(issue).sort()).toEqual(['message', 'path']);
        expect(issue.message).not.toBe('');
      }
    });
  });
});
