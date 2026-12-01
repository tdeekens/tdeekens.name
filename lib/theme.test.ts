import { afterEach, beforeEach, describe, expect, it } from 'vitest';

import {
  applyTheme,
  DEFAULT_THEME,
  getInitialTheme,
  getStoredTheme,
  setTheme,
  THEME_COLORS,
  THEME_STORAGE_KEY,
  themeInitScript,
  toggleTheme,
  watchThemeSources,
} from './theme';

type TListener = () => void;

/** `null` models a device without a colour-scheme preference. */
function mockPrefersDark(prefersDark: boolean | null) {
  const listeners = new Set<TListener>();
  let current = prefersDark;
  window.matchMedia = ((query: string) => ({
    get matches() {
      if (current === null) {
        return false;
      }
      return query.includes('dark') ? current : !current;
    },
    media: query,
    addEventListener: (_: string, l: TListener) => listeners.add(l),
    removeEventListener: (_: string, l: TListener) => listeners.delete(l),
  })) as unknown as typeof window.matchMedia;
  return {
    change(next: boolean) {
      current = next;
      for (const l of listeners) {
        l();
      }
    },
  };
}

const originalMatchMedia = window.matchMedia;

beforeEach(() => {
  localStorage.clear();
  delete document.documentElement.dataset.theme;
  document.head.innerHTML = '<meta name="theme-color" content="#ffffff">';
});

afterEach(() => {
  window.matchMedia = originalMatchMedia;
});

const appliedTheme = () => document.documentElement.dataset.theme;
const metaColor = () =>
  document.querySelector('meta[name="theme-color"]')?.getAttribute('content');
const run = () => new Function(themeInitScript)();

describe('applyTheme', () => {
  it('sets data-theme and theme-color without persisting', () => {
    applyTheme('dark');
    expect(appliedTheme()).toBe('dark');
    expect(metaColor()).toBe(THEME_COLORS.dark);
    expect(getStoredTheme()).toBeNull();
  });
});

describe('setTheme / toggleTheme', () => {
  it('persists the explicit choice', () => {
    setTheme('dark');
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe('dark');
    expect(appliedTheme()).toBe('dark');
  });

  it('toggles between the two themes', () => {
    applyTheme('light');
    toggleTheme();
    expect(appliedTheme()).toBe('dark');
    expect(getStoredTheme()).toBe('dark');
    toggleTheme();
    expect(appliedTheme()).toBe('light');
    expect(getStoredTheme()).toBe('light');
  });

  it('ignores garbage in storage', () => {
    localStorage.setItem(THEME_STORAGE_KEY, 'sepia');
    expect(getStoredTheme()).toBeNull();
  });
});

const fireStorage = () =>
  window.dispatchEvent(new StorageEvent('storage', { key: THEME_STORAGE_KEY }));

describe('getInitialTheme', () => {
  it('defaults to light regardless of the device preference', () => {
    mockPrefersDark(true);
    expect(DEFAULT_THEME).toBe('light');
    expect(getInitialTheme()).toBe('light');
  });

  it('prefers a stored choice', () => {
    localStorage.setItem(THEME_STORAGE_KEY, 'dark');
    expect(getInitialTheme()).toBe('dark');
  });
});

describe('watchThemeSources', () => {
  it('ignores OS changes', () => {
    const media = mockPrefersDark(false);
    applyTheme('light');
    const stop = watchThemeSources();

    media.change(true);
    expect(appliedTheme()).toBe('light');

    stop();
  });

  it('mirrors choices made in other tabs', () => {
    applyTheme('light');
    const stop = watchThemeSources();

    localStorage.setItem(THEME_STORAGE_KEY, 'dark');
    fireStorage();
    expect(appliedTheme()).toBe('dark');

    stop();
  });

  it('falls back to light when another tab clears the choice', () => {
    mockPrefersDark(true);
    applyTheme('dark');
    const stop = watchThemeSources();

    fireStorage();
    expect(appliedTheme()).toBe('light');

    stop();
  });
});

describe('themeInitScript', () => {
  it('defaults to light even on a dark device', () => {
    mockPrefersDark(true);
    run();
    expect(appliedTheme()).toBe('light');
    expect(metaColor()).toBe(THEME_COLORS.light);
  });

  it('defaults to light without a device preference', () => {
    mockPrefersDark(null);
    run();
    expect(appliedTheme()).toBe('light');
  });

  it('applies a stored dark choice', () => {
    localStorage.setItem(THEME_STORAGE_KEY, 'dark');
    run();
    expect(appliedTheme()).toBe('dark');
    expect(metaColor()).toBe(THEME_COLORS.dark);
  });

  it('applies a stored light choice', () => {
    mockPrefersDark(true);
    localStorage.setItem(THEME_STORAGE_KEY, 'light');
    run();
    expect(appliedTheme()).toBe('light');
  });
});
