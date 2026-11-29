import {
  getShortcutsEnabled,
  SHORTCUTS_STORAGE_KEY,
} from '@lib/shortcuts-preference';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import ShortcutsHelp from './shortcuts-help';

beforeEach(() => {
  localStorage.clear();
});

describe('ShortcutsHelp', () => {
  it('opens as a labelled dialog', () => {
    render(<ShortcutsHelp open pathname="/" onClose={() => {}} />);
    expect(
      screen.getByRole('dialog', { name: 'Keyboard shortcuts' }),
    ).toBeInTheDocument();
  });

  it('turns single-key shortcuts off and on again', async () => {
    const user = userEvent.setup();
    render(<ShortcutsHelp open pathname="/" onClose={() => {}} />);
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

  it('lists page-specific shortcuts only on their page', () => {
    const { rerender } = render(
      <ShortcutsHelp open pathname="/" onClose={() => {}} />,
    );
    expect(screen.queryByText('Search the blogroll')).not.toBeInTheDocument();

    rerender(<ShortcutsHelp open pathname="/blogroll" onClose={() => {}} />);
    expect(screen.getByText('Search the blogroll')).toBeInTheDocument();
  });

  it('renders page shortcuts as links, marking the current page', () => {
    render(<ShortcutsHelp open pathname="/bookshelf" onClose={() => {}} />);

    const home = screen.getByRole('link', { name: /^Home/ });
    expect(home).toHaveAttribute('href', '/');
    expect(home).toHaveAccessibleName('Home, shortcut g then h');
    expect(screen.getByRole('link', { name: /^Bookshelf/ })).toHaveAttribute(
      'aria-current',
      'page',
    );
    expect(home).not.toHaveAttribute('aria-current');
  });

  it('runs action shortcuts on click and closes the dialog', async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();
    document.documentElement.dataset.theme = 'light';
    render(<ShortcutsHelp open pathname="/" onClose={onClose} />);

    await user.click(
      screen.getByRole('button', { name: /^Toggle dark \/ light theme/ }),
    );
    expect(document.documentElement.dataset.theme).toBe('dark');
    expect(onClose).toHaveBeenCalled();
  });

  it('focuses the blogroll search from its row', async () => {
    const user = userEvent.setup();
    const search = document.createElement('input');
    search.id = 'blogroll-search';
    document.body.append(search);
    render(<ShortcutsHelp open pathname="/blogroll" onClose={() => {}} />);

    await user.click(
      screen.getByRole('button', { name: /^Search the blogroll/ }),
    );
    expect(search).toHaveFocus();
    search.remove();
  });

  it('keeps "Show this help" as plain text', () => {
    render(<ShortcutsHelp open pathname="/" onClose={() => {}} />);
    expect(screen.getByText('Show this help').closest('a, button')).toBeNull();
  });

  it('lets every row be reached with Tab', async () => {
    const user = userEvent.setup();
    render(<ShortcutsHelp open pathname="/" onClose={() => {}} />);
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

  it('keeps rows clickable but drops spoken keys when shortcuts are off', async () => {
    const user = userEvent.setup();
    render(<ShortcutsHelp open pathname="/" onClose={() => {}} />);

    await user.click(
      screen.getByRole('checkbox', { name: 'Enable single-key shortcuts' }),
    );
    expect(screen.getByRole('link', { name: 'Home' })).toHaveAttribute(
      'href',
      '/',
    );
  });

  it('closes via the close button', async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();
    render(<ShortcutsHelp open pathname="/" onClose={onClose} />);

    await user.click(screen.getByRole('button', { name: 'Close (esc)' }));
    expect(onClose).toHaveBeenCalled();
  });
});
