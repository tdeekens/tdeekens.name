import {
  BLOGROLL_SEARCH_ID,
  countTags,
  EMPTY_FILTERS,
  filterEntries,
  hasActiveFilters,
  normalize,
  parseFilters,
  serializeFilters,
  type TBlogrollFilters,
  type TSearchable,
  toggleTag,
} from '@lib/blogroll-search';

/** Delay before the URL and the screen reader announcement catch up. */
export const SETTLE_DELAY_MS = 300;

type TDomEntry = TSearchable & { element: HTMLElement };
type TMode = 'search' | 'ask';

type TDom = {
  search: HTMLInputElement;
  form: Element | null;
  countLine: HTMLElement | null;
  status: Element | null;
  empty: HTMLElement | null;
  list: HTMLElement | null;
  clearButton: Element | null;
  tagButtons: HTMLButtonElement[];
  /** Count element per tag in the tag bar; also fixes the tag order. */
  barCounts: Map<string, Element | null>;
  tagOrder: string[];
  modeSelect: HTMLSelectElement | null;
  panels: Map<TMode, HTMLElement>;
  entries: TDomEntry[];
};

const sameFilters = (a: TBlogrollFilters, b: TBlogrollFilters) =>
  a.query.trim() === b.query.trim() &&
  a.tags.length === b.tags.length &&
  a.tags.every((tag, i) => tag === b.tags[i]);

const collectEntries = (): TDomEntry[] =>
  [...document.querySelectorAll<HTMLElement>('[data-entry]')].map(
    (element) => ({
      element,
      haystack: normalize(
        [...element.querySelectorAll('[data-search-field]')]
          .map((field) => field.textContent)
          .join(' '),
      ),
      tags: element.dataset.tags?.split(' ').filter(Boolean) ?? [],
    }),
  );

const collectBarCounts = (): Map<string, Element | null> => {
  const tagBar = document.querySelector('[data-tag-bar]');
  return new Map(
    [...(tagBar?.querySelectorAll<HTMLElement>('[data-tag]') ?? [])].map(
      (button) => [
        button.dataset.tag as string,
        button.querySelector('[data-tag-count]'),
      ],
    ),
  );
};

/** Null when the page has no blogroll search, so the script does nothing. */
const queryDom = (): TDom | null => {
  const search = document.getElementById(
    BLOGROLL_SEARCH_ID,
  ) as HTMLInputElement | null;
  if (!search) {
    return null;
  }
  const barCounts = collectBarCounts();
  return {
    search,
    form: document.querySelector('[data-blogroll-form]'),
    countLine: document.querySelector<HTMLElement>('[data-blogroll-count]'),
    status: document.querySelector('[data-blogroll-status]'),
    empty: document.querySelector<HTMLElement>('[data-blogroll-empty]'),
    list: document.querySelector<HTMLElement>('[data-blogroll-list]'),
    clearButton: document.querySelector('[data-blogroll-clear]'),
    tagButtons: [
      ...document.querySelectorAll<HTMLButtonElement>('button[data-tag]'),
    ],
    barCounts,
    // Fixed for the page's lifetime so buttons never reorder while filtering.
    tagOrder: [...barCounts.keys()],
    modeSelect: document.querySelector<HTMLSelectElement>('[data-mode-select]'),
    panels: new Map(
      [...document.querySelectorAll<HTMLElement>('[data-mode-panel]')].map(
        (panel) => [panel.dataset.modePanel as TMode, panel],
      ),
    ),
    entries: collectEntries(),
  };
};

/** Shows the panel for `mode` and hides the other. */
const showPanel = (dom: TDom, mode: TMode) => {
  for (const [name, panel] of dom.panels) {
    panel.hidden = name !== mode;
  }
};

/** Puts focus on the box that is now showing, for keyboard users. */
const focusField = (dom: TDom, mode: TMode) => {
  const field =
    mode === 'ask'
      ? dom.panels.get('ask')?.querySelector<HTMLInputElement>('input')
      : dom.search;
  field?.focus();
};

const showEntries = (dom: TDom, visible: Set<TDomEntry>) => {
  for (const entry of dom.entries) {
    entry.element.hidden = !visible.has(entry);
  }
  if (dom.list) {
    dom.list.hidden = visible.size === 0;
  }
  if (dom.empty) {
    dom.empty.hidden = visible.size > 0;
  }
};

const showCount = (dom: TDom, view: TBlogrollFilters, shownCount: number) => {
  if (!dom.countLine) {
    return;
  }
  const active = hasActiveFilters(view);
  dom.countLine.hidden = !active;
  dom.countLine.textContent = active
    ? `Showing ${shownCount} of ${dom.entries.length} posts`
    : '';
};

const showTagState = (dom: TDom, view: TBlogrollFilters) => {
  const counts = countTags(dom.entries, view.query, dom.tagOrder);
  for (const [tag, count] of dom.barCounts) {
    if (count) {
      count.textContent = String(counts[tag] ?? 0);
    }
  }
  for (const button of dom.tagButtons) {
    const pressed = view.tags.includes(button.dataset.tag as string);
    button.setAttribute('aria-pressed', String(pressed));
  }
};

/** The live-region line; written after the settle delay, not per keystroke. */
const announce = (dom: TDom, view: TBlogrollFilters, shownCount: number) => {
  if (!dom.status) {
    return;
  }
  let announcement = '';
  if (hasActiveFilters(view)) {
    announcement =
      shownCount === 0
        ? 'No posts match'
        : `Showing ${shownCount} of ${dom.entries.length} posts`;
  }
  dom.status.textContent = announcement;
};

/** In place, so there is no history entry per change. */
const syncUrl = (view: TBlogrollFilters, tagOrder: string[]) => {
  const current = parseFilters(
    new URLSearchParams(window.location.search),
    tagOrder,
  );
  if (sameFilters(view, current)) {
    return;
  }
  const query = serializeFilters(view).toString();
  window.history.replaceState(
    window.history.state,
    '',
    `${window.location.pathname}${query ? `?${query}` : ''}${window.location.hash}`,
  );
};

/**
 * Search and tag filters for the statically rendered blogroll, mirrored in
 * the URL (`?q=…&tag=…`). Entries are hidden in place, so the list never
 * travels as data.
 *
 * - The list, counts and pressed tags follow every keystroke.
 * - The URL and the live-region announcement lag by `SETTLE_DELAY_MS`, so
 *   neither churns while someone types.
 * - The Search | Ask dropdown swaps the one box. In Ask mode the list shows
 *   every post; the filters are kept and come back when Search is selected.
 *
 * Returns a cleanup function.
 */
export function initBlogroll(): () => void {
  const dom = queryDom();
  if (!dom) {
    return () => undefined;
  }

  let filters = parseFilters(
    new URLSearchParams(window.location.search),
    dom.tagOrder,
  );
  // The dropdown can keep its value across a reload, so start from it.
  let mode: TMode = dom.modeSelect?.value === 'ask' ? 'ask' : 'search';
  // What the list, counts and URL reflect: Ask mode always shows every post.
  const shown = () => (mode === 'ask' ? EMPTY_FILTERS : filters);

  let settleTimer: ReturnType<typeof setTimeout> | undefined;
  const cleanups: (() => void)[] = [() => clearTimeout(settleTimer)];
  const listen = (
    target: EventTarget | null,
    type: string,
    handler: (event: Event) => void,
  ) => {
    target?.addEventListener(type, handler);
    cleanups.push(() => target?.removeEventListener(type, handler));
  };

  const render = () => {
    const view = shown();
    const visible = new Set(filterEntries(dom.entries, view));
    showEntries(dom, visible);
    showCount(dom, view, visible.size);
    showTagState(dom, view);
    // The box shows what was typed, even while Ask mode hides the filters.
    if (dom.search.value !== filters.query) {
      dom.search.value = filters.query;
    }
  };

  const settle = () => {
    const view = shown();
    announce(dom, view, filterEntries(dom.entries, view).length);
    syncUrl(view, dom.tagOrder);
  };

  const scheduleSettle = () => {
    clearTimeout(settleTimer);
    settleTimer = setTimeout(settle, SETTLE_DELAY_MS);
  };

  const update = (next: TBlogrollFilters) => {
    filters = next;
    render();
    scheduleSettle();
  };

  const setMode = (next: TMode) => {
    mode = next;
    showPanel(dom, next);
    render();
    scheduleSettle();
    focusField(dom, next);
  };

  showPanel(dom, mode);
  listen(dom.form, 'submit', (event) => event.preventDefault());
  listen(dom.search, 'input', () =>
    update({ ...filters, query: dom.search.value }),
  );
  listen(dom.search, 'keydown', (event) => {
    if ((event as KeyboardEvent).key === 'Escape' && filters.query) {
      event.preventDefault();
      update({ ...filters, query: '' });
    }
  });
  for (const button of dom.tagButtons) {
    listen(button, 'click', () =>
      update({
        ...filters,
        tags: toggleTag(
          filters.tags,
          button.dataset.tag as string,
          dom.tagOrder,
        ),
      }),
    );
  }
  if (dom.modeSelect) {
    const select = dom.modeSelect;
    listen(select, 'change', () => setMode(select.value as TMode));
  }
  listen(dom.clearButton, 'click', () => update(EMPTY_FILTERS));

  // Filters from the URL apply at once, without waiting to settle.
  render();
  settle();

  return () => {
    for (const cleanup of cleanups) {
      cleanup();
    }
  };
}
