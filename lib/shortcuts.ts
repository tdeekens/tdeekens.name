import { PAGES } from '@lib/pages';

/** Shortcut actions by name, so static markup can refer to them. */
export type TShortcutAction = 'toggle-theme' | 'focus-blogroll-search';

type TShortcutBase = {
  keys: string;
  label: string;
  /** Only active (and listed in the help) on this route, e.g. '/blogroll'. */
  onlyOn?: string;
};

/** Either navigates to `path` or runs `action`. */
export type TShortcut = TShortcutBase &
  (
    | { path: string; action?: never }
    | { action: TShortcutAction; path?: never }
  );

export const shortcuts: TShortcut[] = [
  ...PAGES.map(({ shortcut, path, label }) => ({
    keys: shortcut,
    path,
    label,
  })),
  { keys: 't', action: 'toggle-theme', label: 'Toggle dark / light theme' },
  {
    keys: '/',
    action: 'focus-blogroll-search',
    label: 'Search the blogroll',
    onlyOn: '/blogroll',
  },
];

/** Shortcuts that apply on `pathname`. */
export function shortcutsFor(pathname: string): TShortcut[] {
  return shortcuts.filter(
    (shortcut) => !shortcut.onlyOn || shortcut.onlyOn === pathname,
  );
}
