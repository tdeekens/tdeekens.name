// @vitest-environment node
// `.astro` components only render under Vite's SSR transform, which the jsdom
// environment does not use. So the markup is rendered in node, and each test
// then sets up Vitest's jsdom environment around it by hand.
import PageControls from '@components/page-controls.astro';
import ShortcutsHelp from '@components/shortcuts-help.astro';
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { builtinEnvironments } from 'vitest/runtime';

const container = await AstroContainer.create();
let cleanup = () => {};
let teardown = async () => {};

afterEach(async () => {
  cleanup();
  await teardown();
});

// jsdom lacks these; setupTests.ts stubs them the same way for jsdom tests.
const noMatch = () =>
  ({
    matches: false,
    addEventListener() {},
    removeEventListener() {},
  }) as never;
function showModal(this: HTMLDialogElement) {
  this.setAttribute('open', '');
}
function close(this: HTMLDialogElement) {
  this.removeAttribute('open');
  this.dispatchEvent(new Event('close'));
}

/** Renders the chrome for `pathname`, wires it up, returns DOM helpers. */
async function setup(pathname = '/', { theme = 'dark', extra = '' } = {}) {
  const markup =
    (await container.renderToString(PageControls)) +
    (await container.renderToString(ShortcutsHelp, { props: { pathname } }));
  const environment = await builtinEnvironments.jsdom.setup(globalThis, {
    jsdom: {
      html: `<!doctype html><html data-theme="${theme}"><body>${markup}${extra}</body></html>`,
      url: `http://localhost${pathname}`,
      pretendToBeVisual: true,
    },
  });
  teardown = async () => environment.teardown(globalThis);
  window.matchMedia = noMatch;
  HTMLDialogElement.prototype.showModal = showModal;
  HTMLDialogElement.prototype.close = close;

  // Imported after the DOM exists: both bind to the global document.
  const { within } = await import('@testing-library/dom');
  const { default: userEvent } = await import('@testing-library/user-event');
  const { initChrome } = await import('./chrome');
  const { SHORTCUTS_STORAGE_KEY, getShortcutsEnabled, setShortcutsEnabled } =
    await import('./shortcuts-preference');
  const { THEME_STORAGE_KEY, toggleTheme } = await import('./theme');

  const navigate = vi.fn();
  cleanup = initChrome({ navigate });
  const screen = within(document.body);

  return {
    screen,
    user: userEvent.setup({ document }),
    navigate,
    open: () =>
      userEvent.click(
        screen.getByRole('button', { name: 'Keyboard shortcuts' }),
      ),
    getShortcutsEnabled,
    setShortcutsEnabled,
    toggleTheme,
    SHORTCUTS_STORAGE_KEY,
    THEME_STORAGE_KEY,
  };
}

const dialog = () =>
  document.querySelector<HTMLDialogElement>('#shortcuts-help')!;

describe('theme toggle', () => {
  it('is a toggle button with a fixed name and pressed state', async () => {
    const { screen } = await setup();
    const button = screen.getByRole('button', { name: 'Dark theme' });
    expect(button).toHaveAttribute('aria-pressed', 'true');
    expect(button).toHaveAttribute('aria-keyshortcuts', 't');
  });

  it('toggles, persists and updates the pressed state on click', async () => {
    const { screen, user, THEME_STORAGE_KEY } = await setup();
    const button = screen.getByRole('button', { name: 'Dark theme' });

    await user.click(button);
    expect(document.documentElement.dataset.theme).toBe('light');
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe('light');
    await vi.waitFor(() =>
      expect(button).toHaveAttribute('aria-pressed', 'false'),
    );
    // The focused button already conveys the change; no double announcement.
    expect(screen.getByRole('status')).toHaveTextContent('');
  });

  it('announces changes made elsewhere, e.g. via the shortcut', async () => {
    const { screen, toggleTheme } = await setup();
    toggleTheme();
    await vi.waitFor(() =>
      expect(screen.getByRole('status')).toHaveTextContent('Light theme on'),
    );
  });
});

describe('shortcuts dialog', () => {
  it('opens as a labelled dialog from the keyboard button', async () => {
    const { open } = await setup();
    expect(dialog()).not.toHaveAttribute('open');
    await open();
    expect(dialog()).toHaveAttribute('open');
    expect(dialog()).toHaveAccessibleName('Keyboard shortcuts');
  });

  it('lists page-specific shortcuts only on their page', async () => {
    expect(
      (await setup('/')).screen.queryByText('Search the blogroll'),
    ).toBeNull();
    cleanup();
    expect(
      (await setup('/blogroll')).screen.queryByText('Search the blogroll'),
    ).not.toBeNull();
  });

  it('renders page shortcuts as links, marking the current page', async () => {
    const { screen } = await setup('/bookshelf');
    const home = screen.getByRole('link', { name: /^Home/, hidden: true });
    expect(home).toHaveAttribute('href', '/');
    expect(home).toHaveAccessibleName('Home, shortcut g then h');
    expect(
      screen.getByRole('link', { name: /^Bookshelf/, hidden: true }),
    ).toHaveAttribute('aria-current', 'page');
    expect(home).not.toHaveAttribute('aria-current');
  });

  it('runs action shortcuts on click and closes the dialog', async () => {
    const { screen, user, open } = await setup('/', { theme: 'light' });
    await open();
    await user.click(
      screen.getByRole('button', { name: /^Toggle dark \/ light theme/ }),
    );
    expect(document.documentElement.dataset.theme).toBe('dark');
    expect(dialog()).not.toHaveAttribute('open');
  });

  it('focuses the blogroll search from its row', async () => {
    const { screen, user, open } = await setup('/blogroll', {
      extra: '<input id="blogroll-search" aria-label="Search" />',
    });
    await open();
    await user.click(
      screen.getByRole('button', { name: /^Search the blogroll/ }),
    );
    expect(screen.getByRole('textbox', { name: 'Search' })).toHaveFocus();
  });

  it('keeps "Show this help" as plain text', async () => {
    const { screen } = await setup();
    expect(screen.getByText('Show this help').closest('a, button')).toBeNull();
  });

  it('lets every row be reached with Tab', async () => {
    const { screen, user, open } = await setup();
    await open();
    const rows = [
      ...screen.getAllByRole('link'),
      screen.getByRole('button', { name: /^Toggle/ }),
    ];
    screen.getByRole('button', { name: 'Close (esc)' }).focus();
    for (const row of rows) {
      await user.tab();
      expect(row).toHaveFocus();
    }
  });

  it('closes via the close button and the backdrop', async () => {
    const { screen, user, open } = await setup();
    await open();
    await user.click(screen.getByRole('button', { name: 'Close (esc)' }));
    expect(dialog()).not.toHaveAttribute('open');

    await open();
    await user.click(dialog());
    expect(dialog()).not.toHaveAttribute('open');
  });
});

describe('keyboard shortcuts', () => {
  it('toggles the theme with "t"', async () => {
    const { user } = await setup();
    await user.keyboard('t');
    expect(document.documentElement.dataset.theme).toBe('light');
    await user.keyboard('t');
    expect(document.documentElement.dataset.theme).toBe('dark');
  });

  it('ignores "t" while typing in an input', async () => {
    const { screen, user } = await setup('/', {
      extra: '<input aria-label="field" />',
    });
    await user.type(screen.getByRole('textbox', { name: 'field' }), 't');
    expect(document.documentElement.dataset.theme).toBe('dark');
  });

  it('navigates with path shortcuts and opens help with "?"', async () => {
    const { user, navigate } = await setup();
    await user.keyboard('gb');
    expect(navigate).toHaveBeenCalledWith('/bookshelf');
    // `?` is Shift+/ on most layouts, which is what the binding expects.
    await user.keyboard('{Shift>}?{/Shift}');
    expect(dialog()).toHaveAttribute('open');
  });
});

describe('turning single-key shortcuts off', () => {
  it('persists the choice from the checkbox', async () => {
    const { screen, user, open, getShortcutsEnabled, SHORTCUTS_STORAGE_KEY } =
      await setup();
    await open();
    const checkbox = screen.getByRole('checkbox', {
      name: 'Enable single-key shortcuts',
    });
    expect(checkbox).toBeChecked();

    await user.click(checkbox);
    expect(checkbox).not.toBeChecked();
    expect(localStorage.getItem(SHORTCUTS_STORAGE_KEY)).toBe('off');
    expect(getShortcutsEnabled()).toBe(false);

    await user.click(checkbox);
    expect(getShortcutsEnabled()).toBe(true);
  });

  it('disables every shortcut, including "?"', async () => {
    const { user, navigate, setShortcutsEnabled } = await setup();
    setShortcutsEnabled(false);

    await user.keyboard('t');
    await user.keyboard('gb');
    await user.keyboard('{Shift>}?{/Shift}');
    expect(document.documentElement.dataset.theme).toBe('dark');
    expect(navigate).not.toHaveBeenCalled();
    expect(dialog()).not.toHaveAttribute('open');

    setShortcutsEnabled(true);
    await user.keyboard('t');
    expect(document.documentElement.dataset.theme).toBe('light');
  });

  it('keeps rows usable but drops key hints from names and buttons', async () => {
    const { screen, setShortcutsEnabled } = await setup();
    setShortcutsEnabled(false);
    expect(
      screen.getByRole('link', { name: 'Home', hidden: true }),
    ).toHaveAttribute('href', '/');
    expect(
      screen.getByRole('button', { name: 'Dark theme' }),
    ).not.toHaveAttribute('aria-keyshortcuts');
    expect(
      screen.getByRole('button', { name: 'Keyboard shortcuts' }),
    ).toHaveAttribute('title', 'Keyboard shortcuts');
  });
});
