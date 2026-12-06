export const ASK_VARIANTS = ['cv', 'general', 'blogroll'] as const;

export type AskVariant = (typeof ASK_VARIANTS)[number];

type AskVariantConfig = {
  sectionLabel: string;
  inputLabel: string;
  placeholder: string;
  footnote: string;
  autoFocusOnDesktop: boolean;
  suggestions: readonly string[];
  /**
   * Tailwind width utilities for the section. The CV page leads with the
   * question box, so it takes the full column, while on the homepage it sits
   * next to other content and stays narrower.
   */
  widthClassName: string;
};

export const ASK_ABOUT_ME_VARIANTS: Record<AskVariant, AskVariantConfig> = {
  cv: {
    sectionLabel: "Ask about Tobias's career",
    inputLabel: "Ask about Tobias's career",
    placeholder: 'Ask about roles, companies, or skills…',
    footnote:
      "Answers come from Tobias's CV, with his bookshelf, blogroll, and writing as background. Replies stream live and may be wrong.",
    autoFocusOnDesktop: true,
    widthClassName: 'w-full',
    suggestions: [
      "What's Tobias's current role?",
      'Which companies has Tobias worked at?',
      'What does Tobias do at commercetools?',
    ],
  },
  general: {
    sectionLabel: 'Ask about Tobias',
    inputLabel: 'Ask about Tobias',
    placeholder: 'Ask anything about Tobias…',
    footnote:
      "Answers come from Tobias's CV, bookshelf, blogroll, and writing. Replies stream live and may be wrong.",
    autoFocusOnDesktop: false,
    widthClassName: 'w-full md:w-3/4',
    suggestions: [
      'What does Tobias work on?',
      'What books has Tobias read recently?',
    ],
  },
  blogroll: {
    sectionLabel: 'Ask about the blogroll',
    inputLabel: 'Ask about the blogroll',
    placeholder: 'Ask about the posts in the blogroll…',
    footnote:
      "Answers come only from the blogroll's titles, authors, tags, and summaries. Replies stream live and may be wrong.",
    autoFocusOnDesktop: false,
    widthClassName: 'w-full',
    suggestions: [
      'What has Tobi shared about testing?',
      'Which posts about code review has Tobi shared?',
      'What has Tobi shared about leadership?',
    ],
  },
};
