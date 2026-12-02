import { DEFAULT_DESCRIPTION } from './pages';
import { SITE_URL } from './site';

/**
 * schema.org `Person` for the homepage, so machines can read the identity
 * without scraping the prose. Profile links mirror the ones on the page.
 */
export const personJsonLd = () => ({
  '@context': 'https://schema.org',
  '@type': 'Person',
  '@id': `${SITE_URL}/#person`,
  name: 'Tobias Deekens',
  alternateName: 'tdeekens',
  description: DEFAULT_DESCRIPTION,
  url: `${SITE_URL}/`,
  image: `${SITE_URL}/me.jpg`,
  jobTitle: 'Principal Engineer',
  worksFor: {
    '@type': 'Organization',
    name: 'commercetools',
    url: 'https://commercetools.com',
  },
  knowsAbout: [
    'Frontend architecture',
    'Software engineering',
    'Web development',
  ],
  sameAs: [
    'https://github.com/tdeekens',
    'https://twitter.com/tdeekens',
    'https://www.linkedin.com/pub/tobias-deekens/76/b00/197',
  ],
});

/**
 * Serialized for a `<script type="application/ld+json">`. `<` is escaped so
 * no value can close the script element early.
 */
export const toJsonLdScript = (data: Record<string, unknown>) =>
  JSON.stringify(data).replace(/</g, '\\u003c');
