import AskAboutMe, { type TAskAboutMeProps } from '@components/ask-about-me';
import { createRoot } from 'react-dom/client';

/**
 * Replaces the static placeholder with the streaming chat. Loaded on intent
 * by `lib/ask-about-me-loader.ts`, so React, `ai` and `react-markdown` stay
 * out of the page until then.
 */
export function mountAskAboutMe(
  container: HTMLElement,
  props: TAskAboutMeProps,
) {
  createRoot(container).render(<AskAboutMe {...props} />);
}
