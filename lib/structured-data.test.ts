import { describe, expect, it } from 'vitest';

import { personJsonLd, toJsonLdScript } from './structured-data';

describe('personJsonLd', () => {
  const data = personJsonLd();

  it('describes the homepage owner as a schema.org Person', () => {
    expect(data['@context']).toBe('https://schema.org');
    expect(data['@type']).toBe('Person');
    expect(data.name).toBe('Tobias Deekens');
    expect(data.jobTitle).toBe('Principal Engineer');
  });

  it('links the homepage and profiles', () => {
    expect(data.url).toMatch(/^https:\/\/.+\/$/);
    expect(data.image).toMatch(/\/me\.jpg$/);
    expect(data.sameAs).toEqual(
      expect.arrayContaining(['https://github.com/tdeekens']),
    );
  });

  it('has a description', () => {
    expect(data.description).toEqual(expect.stringContaining('commercetools'));
  });
});

describe('toJsonLdScript', () => {
  it('round-trips as JSON', () => {
    const data = personJsonLd();
    expect(JSON.parse(toJsonLdScript(data))).toEqual(data);
  });

  it('escapes < so a value cannot close the script element', () => {
    const script = toJsonLdScript({ name: '</script><b>' });
    expect(script).not.toContain('<');
    expect(JSON.parse(script)).toEqual({ name: '</script><b>' });
  });
});
