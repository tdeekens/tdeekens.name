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

const sameFilters = (a: TBlogrollFilters, b: TBlogrollFilters) =>
  a.query.trim() === b.query.trim() &&
  a.tags.length === b.tags.length &&
  a.tags.every((tag, i) => tag === b.tags[i]);

/**
 * Search and tag filters for the statically rendered blogroll, mirrored in
 * the URL (`?q=…&tag=…`). Entries are hidden in place, so the list never
 * travels as data.
 *
 * - The list, counts and pressed tags follow every keystroke.
 * - The URL and the live-region announcement lag by `SETTLE_DELAY_MS`, so
 *   neither churns while someone types.
 *
 * Returns a cleanup function.
 */
export function initBlogroll(): () => void {
  const search = document.getElementById(
    BLOGROLL_SEARCH_ID,
  ) as HTMLInputElement | null;
  if (!search) {
    return () => undefined;
  }
  const form = document.querySelector('[data-blogroll-form]');
  const countLine = document.querySelector<HTMLElement>(
    '[data-blogroll-count]',
  );
  const status = document.querySelector('[data-blogroll-status]');
  const empty = document.querySelector<HTMLElement>('[data-blogroll-empty]');
  const list = document.querySelector<HTMLElement>('[data-blogroll-list]');
  const tagBar = document.querySelector('[data-tag-bar]');
  const tagButtons = [
    ...document.querySelectorAll<HTMLButtonElement>('button[data-tag]'),
  ];
  const barCounts = new Map(
    [...(tagBar?.querySelectorAll<HTMLElement>('[data-tag]') ?? [])].map(
      (button) => [
        button.dataset.tag as string,
        button.querySelector('[data-tag-count]'),
      ],
    ),
  );
  // Fixed for the page's lifetime so buttons never reorder while filtering.
  const tagOrder = [...barCounts.keys()];
  const entries: TDomEntry[] = [
    ...document.querySelectorAll<HTMLElement>('[data-entry]'),
  ].map((element) => ({
    element,
    haystack: normalize(
      [...element.querySelectorAll('[data-search-field]')]
        .map((field) => field.textContent)
        .join(' '),
    ),
    tags: element.dataset.tags?.split(' ').filter(Boolean) ?? [],
  }));
  const total = entries.length;

  let filters = parseFilters(
    new URLSearchParams(window.location.search),
    tagOrder,
  );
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

  const settle = () => {
    const shown = filterEntries(entries, filters).length;
    let announcement = '';
    if (hasActiveFilters(filters)) {
      announcement =
        shown === 0 ? 'No posts match' : `Showing ${shown} of ${total} posts`;
    }
    if (status) {
      status.textContent = announcement;
    }

    // In place, so there is no history entry per change.
    const current = parseFilters(
      new URLSearchParams(window.location.search),
      tagOrder,
    );
    if (!sameFilters(filters, current)) {
      const query = serializeFilters(filters).toString();
      window.history.replaceState(
        window.history.state,
        '',
        `${window.location.pathname}${query ? `?${query}` : ''}${window.location.hash}`,
      );
    }
  };

  const render = () => {
    const visible = new Set(filterEntries(entries, filters));
    for (const entry of entries) {
      entry.element.hidden = !visible.has(entry);
    }
    if (list) {
      list.hidden = visible.size === 0;
    }
    if (empty) {
      empty.hidden = visible.size > 0;
    }
    if (countLine) {
      const active = hasActiveFilters(filters);
      countLine.hidden = !active;
      countLine.textContent = active
        ? `Showing ${visible.size} of ${total} posts`
        : '';
    }
    const counts = countTags(entries, filters.query, tagOrder);
    for (const [tag, count] of barCounts) {
      if (count) {
        count.textContent = String(counts[tag] ?? 0);
      }
    }
    for (const button of tagButtons) {
      const pressed = filters.tags.includes(button.dataset.tag as string);
      button.setAttribute('aria-pressed', String(pressed));
    }
    if (search.value !== filters.query) {
      search.value = filters.query;
    }
  };

  const update = (next: TBlogrollFilters) => {
    filters = next;
    render();
    clearTimeout(settleTimer);
    settleTimer = setTimeout(settle, SETTLE_DELAY_MS);
  };

  listen(form, 'submit', (event) => event.preventDefault());
  listen(search, 'input', () => update({ ...filters, query: search.value }));
  listen(search, 'keydown', (event) => {
    if ((event as KeyboardEvent).key === 'Escape' && filters.query) {
      event.preventDefault();
      update({ ...filters, query: '' });
    }
  });
  for (const button of tagButtons) {
    listen(button, 'click', () =>
      update({
        ...filters,
        tags: toggleTag(filters.tags, button.dataset.tag as string, tagOrder),
      }),
    );
  }
  listen(document.querySelector('[data-blogroll-clear]'), 'click', () =>
    update(EMPTY_FILTERS),
  );

  // Filters from the URL apply at once, without waiting to settle.
  render();
  settle();

  return () => {
    for (const cleanup of cleanups) {
      cleanup();
    }
  };
}
