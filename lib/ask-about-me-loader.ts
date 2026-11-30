import {
  ASK_ABOUT_ME_VARIANTS,
  type AskVariant,
} from '@lib/ask-about-me/variants';

type TMountModule = typeof import('@components/ask-about-me-mount');

const loadChat = () => import('@components/ask-about-me-mount');

/**
 * Wires every static `[data-ask-about-me]` placeholder. Focusing the input
 * warms the chat chunk; typing, submitting or picking a suggestion mounts the
 * chat with whatever was typed meanwhile, so no keystroke is dropped.
 */
export function initAskAboutMe(load: () => Promise<TMountModule> = loadChat) {
  for (const container of document.querySelectorAll<HTMLElement>(
    '[data-ask-about-me]',
  )) {
    wire(container, load);
  }
}

function wire(container: HTMLElement, load: () => Promise<TMountModule>) {
  const variant = container.dataset.variant as AskVariant;
  const config = ASK_ABOUT_ME_VARIANTS[variant];
  const form = container.querySelector('form');
  const input = container.querySelector<HTMLInputElement>('input');
  const send = container.querySelector<HTMLButtonElement>(
    'button[type="submit"]',
  );
  if (!form || !input) {
    return;
  }

  let chunk: Promise<TMountModule> | undefined;
  const warm = () => (chunk ??= load());
  let mounting = false;
  let pendingQuestion: string | undefined;
  let programmaticFocus = false;

  const mount = async () => {
    if (mounting) {
      return;
    }
    mounting = true;
    const { mountAskAboutMe } = await warm();
    // Read after the await: input typed or submitted during the load counts.
    mountAskAboutMe(container, {
      variant,
      initialInput: pendingQuestion ? '' : input.value,
      initialQuestion: pendingQuestion,
      shouldFocusOnMount: true,
    });
  };

  const ask = (text: string) => {
    const question = text.trim();
    if (!question) {
      return;
    }
    pendingQuestion = question;
    input.value = '';
    void mount();
  };

  if (
    config.autoFocusOnDesktop &&
    window.matchMedia('(min-width: 768px)').matches
  ) {
    // Flagged so this autofocus does not count as intent and warm the chunk.
    programmaticFocus = true;
    input.focus();
  }
  input.addEventListener('focus', () => {
    if (programmaticFocus) {
      programmaticFocus = false;
      return;
    }
    void warm();
  });
  input.addEventListener('input', () => {
    if (send) {
      send.disabled = input.value.trim().length === 0;
    }
    void mount();
  });
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    ask(input.value);
  });
  for (const suggestion of container.querySelectorAll<HTMLButtonElement>(
    'ul button',
  )) {
    suggestion.addEventListener('click', () =>
      ask(suggestion.textContent ?? ''),
    );
  }
}
