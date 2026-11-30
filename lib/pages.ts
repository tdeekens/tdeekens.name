/**
 * Top-level pages and what the site says about them: navigation label,
 * `g …` shortcut, title and meta description. Read by the layout, the
 * shortcuts and the chat context, so adding a page is one entry here plus
 * its file in `src/pages/`.
 */
export const SITE_TITLE = 'Tobias Deekens (@tdeekens)';

export const DEFAULT_DESCRIPTION =
  'Tobias Deekens is a Principal Engineer at commercetools focussing on frontend architecture. Articles, talks, a blog and some nonsense.';

export type TPage = {
  path: string;
  /** Shortcut list, chat context and the default title suffix. */
  label: string;
  /** Keys for tinykeys, e.g. `g b`. */
  shortcut: string;
  /** Replaces `${SITE_TITLE} - ${label}`. */
  fullTitle?: string;
  description?: string;
};

export const PAGES: TPage[] = [
  { path: '/', label: 'Home', shortcut: 'g h', fullTitle: SITE_TITLE },
  {
    path: '/curriculum-vitae',
    label: 'Curriculum vitae',
    shortcut: 'g c',
    fullTitle: 'Curriculum vitae of Tobias Deekens',
    description:
      'Curriculum vitae of Tobias Deekens, Principal Engineer at commercetools focussing on frontend architecture.',
  },
  {
    path: '/bookshelf',
    label: 'Bookshelf',
    shortcut: 'g b',
    description: 'Books Tobias Deekens has read, is reading and wants to read.',
  },
  {
    path: '/blogroll',
    label: 'Blogroll',
    shortcut: 'g r',
    description:
      'A blogroll of articles and blog posts Tobias Deekens read and recommends.',
  },
  {
    path: '/jukebox',
    label: 'Jukebox',
    shortcut: 'g j',
    description: 'Music Tobias Deekens has been listening to and enjoying.',
  },
  {
    path: '/cooking-diary',
    label: 'Cooking diary',
    shortcut: 'g d',
    description:
      'A cooking diary with mediocre photos of things Tobias Deekens cooked.',
  },
  {
    path: '/nonsense',
    label: 'Nonsense',
    shortcut: 'g n',
    description: 'Hopefully entertaining nonsense collected by Tobias Deekens.',
  },
];

export const pageFor = (path: string): TPage | undefined =>
  PAGES.find((page) => page.path === path);

/** `Tobias Deekens (@tdeekens) - Bookshelf`, or the page's `fullTitle`. */
export const titleFor = (section: string): string =>
  `${SITE_TITLE} - ${section}`;
