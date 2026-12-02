import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { describe, expect, it } from 'vitest';

import { PAGES } from './pages';

// Format from https://llmstxt.org: H1 title, blockquote summary, optional
// paragraphs, then H2 sections of `- [name](url): notes` link lists.
const text = readFileSync(join(process.cwd(), 'public/llms.txt'), 'utf8');
const lines = text.split('\n');

describe('llms.txt', () => {
  it('starts with an H1 title', () => {
    expect(lines[0]).toMatch(/^# \S/);
  });

  it('has a blockquote summary right after the title', () => {
    const summary = lines.find((line) => line.startsWith('> '));
    expect(summary).toBeDefined();
    expect(lines.indexOf(summary!)).toBeLessThan(
      lines.findIndex((l) => l.startsWith('## ')),
    );
  });

  it('lists links as "- [name](url): notes" under H2 sections', () => {
    const links = lines.filter((line) => line.startsWith('- '));
    expect(links.length).toBeGreaterThan(0);
    for (const link of links) {
      expect(link).toMatch(/^- \[[^\]]+\]\(https:\/\/[^)]+\)(: .+)?$/);
    }
    const firstLink = lines.findIndex((line) => line.startsWith('- '));
    const lastH2 = lines
      .slice(0, firstLink)
      .findLastIndex((l) => l.startsWith('## '));
    expect(lastH2).toBeGreaterThanOrEqual(0);
  });

  it('uses only https links on the site or on its profiles', () => {
    const urls = [...text.matchAll(/\]\((https:\/\/[^)]+)\)/g)].map(
      (m) => m[1],
    );
    for (const url of urls) {
      expect(url).toMatch(
        /^https:\/\/(www\.tdeekens\.name|github\.com|www\.linkedin\.com|twitter\.com)\//,
      );
    }
  });

  it('links every page of the site', () => {
    for (const page of PAGES) {
      const url = `https://www.tdeekens.name${page.path === '/' ? '/' : page.path}`;
      expect(text).toContain(`](${url})`);
    }
  });
});
