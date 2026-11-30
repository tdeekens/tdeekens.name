import {
  EMPTY_FILTERS,
  parseFilters,
  serializeFilters,
  type TBlogrollFilters,
  toggleTag as toggleTagIn,
} from '@lib/blogroll-search';
import { useCallback, useEffect, useRef, useState } from 'react';

/** Delay before the URL and the screen reader announcement catch up. */
export const SETTLE_DELAY_MS = 300;

const sameFilters = (a: TBlogrollFilters, b: TBlogrollFilters) =>
  a.query.trim() === b.query.trim() &&
  a.tags.length === b.tags.length &&
  a.tags.every((tag, i) => tag === b.tags[i]);

/**
 * Filter state for the blogroll, mirrored in the URL (`?q=…&tag=…`).
 *
 * - `filters` changes on every keystroke and drives the list.
 * - `settledFilters` lags by `SETTLE_DELAY_MS` and drives the URL and the
 *   live-region announcement, so neither churns while someone types.
 *
 * The page is static, so the URL is only read after hydration; a filtered
 * link may show the full list for about a frame first.
 */
export function useBlogrollFilters(tagOrder: string[]) {
  const [filters, setFilters] = useState<TBlogrollFilters>(EMPTY_FILTERS);
  const [settledFilters, setSettledFilters] =
    useState<TBlogrollFilters>(EMPTY_FILTERS);
  const hasReadUrl = useRef(false);

  // Read the URL once, after hydration.
  useEffect(() => {
    if (hasReadUrl.current) {
      return;
    }
    hasReadUrl.current = true;
    const fromUrl = parseFilters(
      new URLSearchParams(window.location.search),
      tagOrder,
    );
    setFilters(fromUrl);
    setSettledFilters(fromUrl);
  }, [tagOrder]);

  // Let changes settle before they reach the URL and screen readers.
  useEffect(() => {
    if (!hasReadUrl.current) {
      return;
    }
    const timer = setTimeout(() => setSettledFilters(filters), SETTLE_DELAY_MS);
    return () => clearTimeout(timer);
  }, [filters]);

  // Mirror settled filters in the URL, in place (no history entry per change).
  useEffect(() => {
    if (!hasReadUrl.current) {
      return;
    }
    const current = parseFilters(
      new URLSearchParams(window.location.search),
      tagOrder,
    );
    if (sameFilters(settledFilters, current)) {
      return;
    }
    const search = serializeFilters(settledFilters).toString();
    const url = `${window.location.pathname}${search ? `?${search}` : ''}${window.location.hash}`;
    window.history.replaceState(window.history.state, '', url);
  }, [settledFilters, tagOrder]);

  const setQuery = useCallback(
    (query: string) => setFilters((current) => ({ ...current, query })),
    [],
  );

  const toggleTag = useCallback(
    (tag: string) =>
      setFilters((current) => ({
        ...current,
        tags: toggleTagIn(current.tags, tag, tagOrder),
      })),
    [tagOrder],
  );

  const clear = useCallback(() => setFilters(EMPTY_FILTERS), []);

  return { filters, settledFilters, setQuery, toggleTag, clear };
}
