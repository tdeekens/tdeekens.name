// @vitest-environment node
import { describe, expect, it } from 'vitest';

import type { CvContext } from './context';
import { buildSystemMessages } from './system-prompt';
import { ASK_VARIANTS } from './variants';

const context: CvContext = {
  combinedMarkdown: '# Curriculum vitae\n\nTobias works at commercetools.',
  approxTokens: 12,
};

describe('buildSystemMessages', () => {
  // Order is load-bearing: rules, then the cacheable context, then the
  // variant nudge, which must stay behind the breakpoint and uncached.
  it('orders rules, cacheable context, then the uncached nudge', () => {
    const [rules, ctx, nudge] = buildSystemMessages(context, 'cv');

    expect(rules?.cache).toBeUndefined();
    expect(ctx?.cache).toBe(true);
    expect(ctx?.text).toBe(`CONTEXT:\n\n${context.combinedMarkdown}`);
    expect(nudge?.cache).toBeUndefined();
    expect(nudge?.text).toMatch(/curriculum vitae/i);
  });

  it.each(ASK_VARIANTS)(
    'has exactly one cache breakpoint for %s',
    (variant) => {
      const blocks = buildSystemMessages(context, variant);
      expect(blocks).toHaveLength(3);
      expect(blocks.filter((block) => block.cache)).toHaveLength(1);
    },
  );

  // The homepage and the CV page send different variants. Anthropic caches the
  // prefix up to the breakpoint, so everything up to and including the context
  // has to stay byte-identical or each variant pays for its own cache entry.
  it('keeps the cacheable prefix identical across variants', () => {
    const cv = buildSystemMessages(context, 'cv');
    const general = buildSystemMessages(context, 'general');

    expect(cv.slice(0, 2)).toEqual(general.slice(0, 2));
    expect(cv.at(-1)?.text).not.toEqual(general.at(-1)?.text);
  });

  // The blogroll box must only see the blogroll: the nudge is what keeps the
  // answer on-topic, so it has to name the blogroll and rule out other sources.
  it('restricts the blogroll variant to the blogroll context', () => {
    const [, , nudge] = buildSystemMessages(context, 'blogroll');

    expect(nudge?.text).toMatch(/blogroll/i);
    expect(nudge?.text).toMatch(/do not use or mention the CV/i);
    expect(nudge?.cache).toBeUndefined();
  });
});
