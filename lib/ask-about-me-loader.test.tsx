import AskAboutMeShell from '@components/ask-about-me-shell';
import type { AskVariant } from '@lib/ask-about-me/variants';
import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderToStaticMarkup } from 'react-dom/server';
import { beforeEach, describe, expect, it, vi } from 'vitest';

const sendMessage = vi.fn();
// Only the real chat calls useChat, so this doubles as the "chat mounted"
// signal. Without it the hand-over tests would pass on the placeholder alone.
const useChat = vi.fn(() => ({
  messages: [],
  status: 'ready' as const,
  sendMessage,
  clearError: vi.fn(),
}));

vi.doMock('@ai-sdk/react', () => ({ useChat }));

const { initAskAboutMe } = await import('./ask-about-me-loader');

/** The placeholder as `ask-about-me-placeholder.astro` renders it. */
function renderPlaceholder(variant: AskVariant) {
  const noop = () => undefined;
  document.body.innerHTML = `<div data-ask-about-me data-variant="${variant}">${renderToStaticMarkup(
    <AskAboutMeShell
      variant={variant}
      input=""
      isBusy={false}
      showSuggestions
      onInputChange={noop}
      onSubmit={noop}
    />,
  )}</div>`;
  initAskAboutMe();
}

beforeEach(() => {
  sendMessage.mockClear();
  useChat.mockClear();
});

describe('initAskAboutMe', () => {
  it('leaves a working placeholder without loading the chat', () => {
    renderPlaceholder('general');

    expect(
      screen.getByRole('textbox', { name: 'Ask about Tobias' }),
    ).toBeEnabled();
    expect(
      screen.getByRole('button', { name: 'What does Tobias work on?' }),
    ).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Send' })).toBeDisabled();
    expect(useChat).not.toHaveBeenCalled();
  });

  // The placeholder keeps accepting keystrokes while the chunk is in flight, so
  // nothing typed during the swap may be dropped.
  it('carries typed input across the hand-over', async () => {
    renderPlaceholder('general');

    await userEvent.type(
      screen.getByRole('textbox', { name: 'Ask about Tobias' }),
      'Where does he work?',
    );

    await waitFor(() => {
      expect(useChat).toHaveBeenCalled();
    });
    expect(
      screen.getByRole('textbox', { name: 'Ask about Tobias' }),
    ).toHaveValue('Where does he work?');
    expect(sendMessage).not.toHaveBeenCalled();
  });

  it('submits a suggestion clicked before the chat loaded', async () => {
    renderPlaceholder('general');

    await userEvent.click(
      screen.getByRole('button', { name: 'What does Tobias work on?' }),
    );

    await waitFor(() => {
      expect(sendMessage).toHaveBeenCalledWith({
        text: 'What does Tobias work on?',
      });
    });
  });

  it('submits a question typed and sent before the chat loaded', async () => {
    renderPlaceholder('general');
    const user = userEvent.setup();

    await user.type(
      screen.getByRole('textbox', { name: 'Ask about Tobias' }),
      'Which books?{Enter}',
    );

    await waitFor(() => {
      expect(sendMessage).toHaveBeenCalledWith({ text: 'Which books?' });
    });
  });

  it('uses the variant copy in the placeholder', () => {
    renderPlaceholder('cv');

    expect(useChat).not.toHaveBeenCalled();
    expect(
      screen.getByRole('textbox', { name: "Ask about Tobias's career" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: "What's Tobias's current role?" }),
    ).toBeInTheDocument();
  });
});
