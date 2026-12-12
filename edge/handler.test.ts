// @vitest-environment node
import type { CvContext } from '@lib/ask-about-me/context';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { createHandler, type HandlerDeps } from './handler';
import {
  ANTHROPIC_ANSWER,
  ANTHROPIC_MID_STREAM_ERROR,
  ANTHROPIC_NO_TEXT,
  frames,
  streamReply,
  stubFetch,
  type RecordedRequest,
  type Reply,
} from './llm/test-fixtures';
import { createLog } from './log';
import { createModel, type AiEnv } from './model';
import type { AsyncRateLimiter } from './rate-limit';

const FILES: Record<string, { body: string; type: string }> = {
  '/index.html': { body: '<h1>Home</h1>', type: 'text/html' },
  '/index.md': { body: '# Home\n\nHello there', type: 'text/markdown' },
  '/bookshelf.html': { body: '<h1>Books</h1>', type: 'text/html' },
  '/bookshelf.md': { body: '# Books', type: 'text/markdown' },
  '/posts/foo.html': { body: '<h1>Foo</h1>', type: 'text/html' },
  '/posts/draft.html': { body: '<h1>Draft</h1>', type: 'text/html' },
  '/posts/draft.md': { body: '# Draft', type: 'text/markdown' },
  '/404.html': { body: '<h1>404</h1>', type: 'text/html' },
  '/_astro/app.js': { body: 'console.log(1)', type: 'text/javascript' },
  '/me.jpg': { body: 'jpg', type: 'image/jpeg' },
};

const fetchAsset = vi.fn<HandlerDeps['fetchAsset']>(async (path, method) => {
  const file = FILES[path];
  return file
    ? new Response(method === 'HEAD' ? null : file.body, {
        headers: { 'Content-Type': file.type },
      })
    : new Response('missing', { status: 404 });
});

// `/posts/foo` has no markdown; the token counts come from postbuild.
const routes: HandlerDeps['routes'] = {
  '/': { markdownTokens: 4 },
  '/bookshelf': { markdownTokens: 2 },
  '/posts/foo': {},
  '/posts/draft': { markdownTokens: 2, draft: true },
};

const context: CvContext = {
  combinedMarkdown: 'Tobias works at commercetools.',
  approxTokens: 8,
};

const ANTHROPIC_ENV: AiEnv = { AI_API_KEY: 'secret', AI_MODEL: 'claude-x' };

let allowed: boolean;
const limiter: AsyncRateLimiter = {
  check: async () => ({ allowed, remaining: 0, resetAt: Date.now() + 60_000 }),
};
const waitUntil = vi.fn();
// Per-test provider config and replies, and the requests the model sent:
// the real model code runs against recorded Anthropic streams.
let modelEnv: AiEnv = ANTHROPIC_ENV;
let providerReplies: Reply[] = [];
let providerRequests: RecordedRequest[] = [];
const log = {
  ...createLog(),
  info: vi.fn(),
  warn: vi.fn(),
  error: vi.fn(),
  // The handler logs through a child logger; keep it on the same spies.
  child: () => log,
};

const handle = createHandler({
  fetchAsset,
  routes,
  isNoIndex: (url) => url.hostname === 'site.b-cdn.net',
  waitUntil,
  ask: {
    contexts: { cv: context, general: context, blogroll: context },
    limiter,
    getModel: () => {
      const stub = stubFetch(...providerReplies);
      providerRequests = stub.requests;
      return createModel(modelEnv, {
        fetch: stub.fetch,
        sleep: async () => {},
      });
    },
    log,
  },
});

const get = (path: string, headers: Record<string, string> = {}) =>
  handle(new Request(`https://www.example.com${path}`, { headers }));

const ask = (body: unknown) =>
  handle(
    new Request('https://www.example.com/api/ask-about-me', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: typeof body === 'string' ? body : JSON.stringify(body),
    }),
  );

const question = {
  variant: 'general',
  messages: [
    {
      id: 'u1',
      role: 'user',
      parts: [{ type: 'text', text: 'Where does he work?' }],
    },
  ],
};

beforeEach(() => {
  allowed = true;
  modelEnv = ANTHROPIC_ENV;
  providerReplies = [streamReply(ANTHROPIC_ANSWER)];
  log.info.mockClear();
  log.error.mockClear();
  waitUntil.mockClear();
  log.warn.mockClear();
});

describe('pages', () => {
  it('serves clean URLs from the built .html files', async () => {
    const response = await get('/bookshelf');
    expect(response.status).toBe(200);
    expect(response.headers.get('content-type')).toBe(
      'text/html; charset=utf-8',
    );
    expect(response.headers.get('vary')).toBe('Accept');
    expect(await response.text()).toBe('<h1>Books</h1>');
  });

  it('serves the home page with the Link header', async () => {
    const response = await get('/');
    expect(await response.text()).toBe('<h1>Home</h1>');
    expect(response.headers.get('link')).toContain('</sitemap.xml>');
  });

  it('serves nested pages', async () => {
    expect(await (await get('/posts/foo')).text()).toBe('<h1>Foo</h1>');
  });

  it('answers unknown pages with the 404 page after one .html lookup', async () => {
    fetchAsset.mockClear();
    expect((await get('/nope')).status).toBe(404);
    expect(fetchAsset.mock.calls).toEqual([
      ['/nope.html', 'GET'],
      ['/404.html', 'GET'],
    ]);
  });

  it('answers unknown pages with a markdown body for markdown clients', async () => {
    fetchAsset.mockClear();
    const response = await get('/nope', { accept: 'text/markdown' });
    expect(response.status).toBe(404);
    expect(response.headers.get('content-type')).toBe(
      'text/markdown; charset=utf-8',
    );
    expect(response.headers.get('vary')).toBe('Accept');
    const body = await response.text();
    expect(body.length).toBeGreaterThanOrEqual(20);
    expect(body).toContain('# 404: Page not found');
    expect(body).toContain('[Sitemap](https://www.example.com/sitemap.xml)');
    expect(body).toContain('[Home](https://www.example.com/)');
    expect(fetchAsset.mock.calls).toEqual([['/nope.html', 'GET']]);
  });

  it('answers HEAD requests for unknown markdown pages without a body', async () => {
    const response = await handle(
      new Request('https://www.example.com/nope', {
        method: 'HEAD',
        headers: { accept: 'text/markdown' },
      }),
    );
    expect(response.status).toBe(404);
    expect(response.headers.get('content-type')).toBe(
      'text/markdown; charset=utf-8',
    );
    expect(response.body).toBeNull();
  });

  it('answers unknown files with a markdown body for markdown clients', async () => {
    const response = await get('/missing.png', { accept: 'text/markdown' });
    expect(response.status).toBe(404);
    expect(response.headers.get('content-type')).toBe(
      'text/markdown; charset=utf-8',
    );
  });

  it('serves pages uploaded before the route list knows them', async () => {
    FILES['/new-post.html'] = { body: '<h1>New</h1>', type: 'text/html' };
    const response = await get('/new-post', { accept: 'text/markdown' });
    expect(response.status).toBe(200);
    expect(await response.text()).toBe('<h1>New</h1>');
    delete FILES['/new-post.html'];
  });

  it('answers unknown pages with the 404 page', async () => {
    const response = await get('/nope');
    expect(response.status).toBe(404);
    expect(await response.text()).toBe('<h1>404</h1>');
  });

  it('hides the built file names', async () => {
    expect((await get('/bookshelf.html')).status).toBe(404);
    expect((await get('/bookshelf.md')).status).toBe(404);
  });

  it('rejects writes to pages', async () => {
    const response = await handle(
      new Request('https://www.example.com/bookshelf', { method: 'POST' }),
    );
    expect(response.status).toBe(405);
  });
});

describe('redirects', () => {
  it.each([
    ['/bookshelf/', 308, '/bookshelf'],
    ['/posts/foo/?a=1', 308, '/posts/foo?a=1'],
    ['/cv', 308, '/curriculum-vitae'],
    ['/posts', 307, '/'],
  ])('%s → %i %s', async (path, status, location) => {
    const response = await get(path);
    expect(response.status).toBe(status);
    expect(response.headers.get('location')).toBe(location);
  });
});

describe('markdown negotiation', () => {
  it('serves markdown for Accept: text/markdown', async () => {
    const response = await get('/', { accept: 'text/markdown, text/html' });
    expect(response.headers.get('content-type')).toBe(
      'text/markdown; charset=utf-8',
    );
    expect(response.headers.get('x-markdown-tokens')).toBe('4');
    expect(response.headers.get('vary')).toBe('Accept');
    expect(await response.text()).toBe('# Home\n\nHello there');
  });

  it('streams HEAD requests without a body', async () => {
    const response = await handle(
      new Request('https://www.example.com/', {
        method: 'HEAD',
        headers: { accept: 'text/markdown' },
      }),
    );
    expect(response.headers.get('x-markdown-tokens')).toBe('4');
    expect(fetchAsset).toHaveBeenLastCalledWith('/index.md', 'HEAD');
    expect(response.body).toBeNull();
  });

  it('falls back to HTML when a page has no markdown', async () => {
    const response = await get('/posts/foo', { accept: 'text/markdown' });
    expect(await response.text()).toBe('<h1>Foo</h1>');
  });

  it('serves HTML to browsers', async () => {
    const response = await get('/bookshelf', { accept: 'text/html' });
    expect(await response.text()).toBe('<h1>Books</h1>');
  });
});

describe('assets', () => {
  it('caches hashed build assets forever', async () => {
    const response = await get('/_astro/app.js');
    expect(response.headers.get('cache-control')).toContain('immutable');
  });

  it('serves public files with a shorter cache', async () => {
    const response = await get('/me.jpg');
    expect(response.headers.get('content-type')).toBe('image/jpeg');
    expect(response.headers.get('cache-control')).toBe('public, max-age=86400');
  });

  it('404s missing files', async () => {
    expect((await get('/missing.png')).status).toBe(404);
  });
});

describe('noindex hosts', () => {
  it('marks every response noindex', async () => {
    const response = await handle(
      new Request('https://site.b-cdn.net/bookshelf'),
    );
    expect(response.headers.get('x-robots-tag')).toBe('noindex, nofollow');
  });

  it('leaves the real domain indexable', async () => {
    expect((await get('/bookshelf')).headers.get('x-robots-tag')).toBeNull();
  });
});

describe('draft posts', () => {
  it('serves the page for previews but marks it noindex', async () => {
    const response = await get('/posts/draft');
    expect(response.status).toBe(200);
    expect(response.headers.get('x-robots-tag')).toBe('noindex, nofollow');
  });

  it('marks the markdown version noindex too', async () => {
    const response = await get('/posts/draft', { Accept: 'text/markdown' });
    expect(response.headers.get('content-type')).toContain('text/markdown');
    expect(response.headers.get('x-robots-tag')).toBe('noindex, nofollow');
  });

  it('leaves published posts indexable', async () => {
    expect((await get('/posts/foo')).headers.get('x-robots-tag')).toBeNull();
  });
});

describe('/api/ask-about-me', () => {
  /** Body of the one request the model sent to the provider. */
  const sentBody = () => {
    expect(providerRequests).toHaveLength(1);
    const [sent] = providerRequests;
    if (!sent) {
      throw new Error('no provider request');
    }
    return sent.body;
  };

  it('streams an answer and keeps the runtime alive until done', async () => {
    const response = await ask(question);
    expect(response.status).toBe(200);
    expect(response.headers.get('x-context-tokens')).toBe('8');
    const deltas = frames(await response.text())
      .filter((frame) => frame.includes('"text-delta"'))
      .map((frame) => (JSON.parse(frame) as { delta: string }).delta);
    expect(deltas.join('')).toBe('He works at commercetools.');
    expect(waitUntil).toHaveBeenCalledTimes(1);
    await expect(waitUntil.mock.calls[0][0]).resolves.toBe('finished');
  });

  it('turns extended thinking off so the answer gets the budget', async () => {
    await (await ask(question)).text();
    expect(providerRequests[0]?.body).toMatchObject({
      thinking: { type: 'disabled' },
    });
  });

  it('sends the system prompt with the context as the cache breakpoint', async () => {
    await (await ask(question)).text();
    const { system } = sentBody() as {
      system: { text: string; cache_control?: unknown }[];
    };
    expect(system.map((block) => block.cache_control ?? null)).toEqual([
      null,
      { type: 'ephemeral' },
      null,
    ]);
    expect(system[1]?.text).toContain(context.combinedMarkdown);
  });

  it('sends only the text of the conversation', async () => {
    await (
      await ask({
        variant: 'general',
        messages: [
          question.messages[0],
          {
            id: 'a1',
            role: 'assistant',
            parts: [
              { type: 'step-start' },
              { type: 'text', text: 'At commercetools.' },
            ],
          },
          // An aborted reply leaves a message without text.
          { id: 'a2', role: 'assistant', parts: [{ type: 'step-start' }] },
          {
            id: 'u2',
            role: 'user',
            parts: [{ type: 'text', text: 'Since when?' }],
          },
        ],
      })
    ).text();
    expect((sentBody() as { messages: unknown }).messages).toEqual([
      {
        role: 'user',
        content: [{ type: 'text', text: 'Where does he work?' }],
      },
      {
        role: 'assistant',
        content: [{ type: 'text', text: 'At commercetools.' }],
      },
      { role: 'user', content: [{ type: 'text', text: 'Since when?' }] },
    ]);
  });

  // Field for field what the AI SDK logged for the same Anthropic stream.
  it('logs the answer with usage as before', async () => {
    await (await ask(question)).text();
    expect(log.info).toHaveBeenCalledWith(
      {
        question: 'Where does he work?',
        turn: 1,
        variant: 'general',
        finishReason: 'stop',
        latencyMs: expect.any(Number),
        inputTokens: 942,
        cachedInputTokens: 900,
        outputTokens: 6,
        answerChars: 26,
      },
      'answered',
    );
    expect(log.error).not.toHaveBeenCalled();
  });

  it('warns when a finished answer has no text', async () => {
    providerReplies = [streamReply(ANTHROPIC_NO_TEXT)];
    await (await ask(question)).text();
    expect(log.warn).toHaveBeenCalledWith(
      expect.objectContaining({ variant: 'general', finishReason: 'length' }),
      'answer had no text',
    );
  });

  it('keeps a broken answer, shows the fallback error and logs both', async () => {
    providerReplies = [streamReply(ANTHROPIC_MID_STREAM_ERROR)];
    const response = await ask(question);
    expect(response.status).toBe(200);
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
    expect(log.error).toHaveBeenCalledWith(
      { err: expect.objectContaining({ message: 'Overloaded' }) },
      'stream error',
    );
    expect(log.info).toHaveBeenCalledWith(
      expect.objectContaining({
        finishReason: 'error',
        answerChars: 6,
        inputTokens: undefined,
      }),
      'answered',
    );
  });

  it('answers 503 when the AI settings are missing', async () => {
    modelEnv = {};
    const response = await ask(question);
    expect(response.status).toBe(503);
    expect(await response.json()).toMatchObject({ error: 'model_unavailable' });
  });

  it('rejects GET', async () => {
    const response = await get('/api/ask-about-me');
    expect(response.status).toBe(405);
    expect(response.headers.get('allow')).toBe('POST');
  });

  it('rejects malformed bodies', async () => {
    expect((await ask('not json')).status).toBe(400);
    expect((await ask({ messages: [] })).status).toBe(400);
  });

  it('rate limits with Retry-After', async () => {
    allowed = false;
    const response = await ask(question);
    expect(response.status).toBe(429);
    expect(Number(response.headers.get('retry-after'))).toBeGreaterThan(0);
  });

  it('404s other API paths', async () => {
    expect((await get('/api/accept-md')).status).toBe(404);
  });
});
