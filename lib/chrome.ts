import { BLOGROLL_SEARCH_ID } from '@lib/blogroll-search';
import { routeFromFile } from '@lib/route';
import { shortcutsFor, type TShortcutAction } from '@lib/shortcuts';
import {
  getShortcutsEnabled,
  onShortcutsPreferenceChange,
  setShortcutsEnabled,
} from '@lib/shortcuts-preference';
import {
  getAppliedTheme,
  toggleTheme,
  type TTheme,
  watchThemeSources,
} from '@lib/theme';
import { tinykeys } from 'tinykeys';

/**
 * Behaviour for the site chrome rendered by `page-controls.astro` and
 * `shortcuts-help.astro`: theme toggle, keyboard shortcuts and the shortcuts
 * dialog. Plain DOM, so static pages ship no UI framework. Every element is
 * optional; missing ones are skipped.
 */

const THEME_ANNOUNCEMENTS: Record<TTheme, string> = {
  dark: 'Dark theme on',
  light: 'Light theme on',
};

type TChromeOptions = {
  /** Full page navigation; replaceable in tests. */
  navigate?: (path: string) => void;
};

const ACTIONS: Record<TShortcutAction, () => void> = {
  'toggle-theme': toggleTheme,
  'focus-blogroll-search': () =>
    document.getElementById(BLOGROLL_SEARCH_ID)?.focus(),
};

function isEditableTarget(target: EventTarget | null) {
  return (
    target instanceof HTMLElement &&
    target.matches('input, textarea, select, [contenteditable="true"]')
  );
}

/** Wires up the chrome; returns a cleanup function. */
export function initChrome({
  navigate = (path) => window.location.assign(path),
}: TChromeOptions = {}): () => void {
  const dialog = document.querySelector<HTMLDialogElement>('#shortcuts-help');
  const openButton = document.querySelector<HTMLButtonElement>(
    '[data-open-shortcuts]',
  );
  const themeToggle = document.querySelector<HTMLButtonElement>(
    '[data-theme-toggle]',
  );
  const themeStatus = document.querySelector('[data-theme-status]');
  const shortcutsToggle = document.querySelector<HTMLInputElement>(
    '[data-shortcuts-toggle]',
  );
  const pathname =
    dialog?.dataset.pathname ?? routeFromFile(window.location.pathname);
  const cleanups: (() => void)[] = [];

  const listen = <TEvent extends Event>(
    target: EventTarget | null,
    type: string,
    handler: (event: TEvent) => void,
  ) => {
    if (!target) {
      return;
    }
    target.addEventListener(type, handler as EventListener);
    cleanups.push(() =>
      target.removeEventListener(type, handler as EventListener),
    );
  };

  const openHelp = () => {
    if (dialog && !dialog.open) {
      dialog.showModal();
    }
  };
  const closeHelp = () => {
    if (dialog?.open) {
      dialog.close();
    }
  };

  // Theme: `<html data-theme>` is the single source of truth.
  cleanups.push(watchThemeSources());
  let theme = getAppliedTheme();
  const syncTheme = () => {
    const next = getAppliedTheme();
    themeToggle?.setAttribute('aria-pressed', String(next === 'dark'));
    // The focused button already conveys its own change.
    if (
      themeStatus &&
      next &&
      next !== theme &&
      document.activeElement !== themeToggle
    ) {
      themeStatus.textContent = THEME_ANNOUNCEMENTS[next];
    }
    theme = next;
  };
  syncTheme();
  const observer = new MutationObserver(syncTheme);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['data-theme'],
  });
  cleanups.push(() => observer.disconnect());
  listen(themeToggle, 'click', toggleTheme);

  // Dialog.
  listen(openButton, 'click', openHelp);
  listen(
    dialog?.querySelector('[data-close-shortcuts]') ?? null,
    'click',
    closeHelp,
  );
  // Backdrop click is a mouse convenience; keyboard users have Escape
  // (native) and the Close button. Backdrop clicks target the dialog itself.
  listen<MouseEvent>(dialog, 'click', (event) => {
    if (event.target === dialog) {
      closeHelp();
    }
  });
  for (const row of dialog?.querySelectorAll<HTMLButtonElement>(
    '[data-shortcut-action]',
  ) ?? []) {
    listen(row, 'click', () => {
      // Close first so the browser returns focus to the opener; the action can
      // then move focus elsewhere (e.g. `/` focusing the blogroll search).
      closeHelp();
      ACTIONS[row.dataset.shortcutAction as TShortcutAction]();
    });
  }

  // Shortcuts. All are character keys (WCAG 2.1.4), so the off switch
  // disables every one, including `?`; the keyboard button stays the way back.
  let unbindKeys: (() => void) | undefined;
  const bindKeys = () => {
    const map: Record<string, (event: KeyboardEvent) => void> = {
      'Shift+?': (event) => {
        if (!isEditableTarget(event.target)) {
          event.preventDefault();
          openHelp();
        }
      },
    };
    for (const shortcut of shortcutsFor(pathname)) {
      map[shortcut.keys] = (event) => {
        if (isEditableTarget(event.target)) {
          return;
        }
        if (shortcut.action) {
          // Keeps e.g. `/` from being typed into the field it focuses, and
          // from opening Firefox's quick find.
          event.preventDefault();
          ACTIONS[shortcut.action]();
          return;
        }
        navigate(shortcut.path);
      };
    }
    return tinykeys(window, map);
  };

  const syncPreference = () => {
    const enabled = getShortcutsEnabled();
    unbindKeys?.();
    unbindKeys = enabled ? bindKeys() : undefined;

    for (const [button, keys, name] of [
      [openButton, '?', 'Keyboard shortcuts'],
      [themeToggle, 't', 'Dark theme'],
    ] as const) {
      button?.toggleAttribute('aria-keyshortcuts', enabled);
      if (enabled) {
        button?.setAttribute('aria-keyshortcuts', keys);
      }
      button?.setAttribute('title', enabled ? `${name} (${keys})` : name);
    }
    for (const hint of document.querySelectorAll('[data-shortcut-keys]')) {
      hint.toggleAttribute('data-dimmed', !enabled);
    }
    for (const spoken of document.querySelectorAll<HTMLElement>(
      '[data-shortcut-spoken]',
    )) {
      spoken.hidden = !enabled;
    }
    if (shortcutsToggle) {
      shortcutsToggle.checked = enabled;
    }
  };
  syncPreference();
  cleanups.push(onShortcutsPreferenceChange(syncPreference));
  cleanups.push(() => unbindKeys?.());
  listen(shortcutsToggle, 'change', () =>
    setShortcutsEnabled(Boolean(shortcutsToggle?.checked)),
  );

  return () => {
    for (const cleanup of cleanups.toReversed()) {
      cleanup();
    }
  };
}
