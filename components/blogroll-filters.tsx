import TagToggle from '@components/tag-toggle';
import { BLOGROLL_SEARCH_ID } from '@lib/blogroll-search';

type TBlogrollFiltersProps = {
  tagOrder: string[];
  /** Per-tag counts without a search; the page script updates them. */
  tagCounts: Record<string, number>;
};

/** Search field, tag bar and status lines; driven by `lib/blogroll-page.ts`. */
function BlogrollFilters(props: TBlogrollFiltersProps) {
  return (
    <section aria-label="Search the blogroll" className="my-6 space-y-3">
      <search>
        <form
          data-blogroll-form
          className="flex border border-control-line focus-within:ring-2 focus-within:ring-focus focus-within:ring-offset-1 focus-within:ring-offset-bg"
        >
          <label htmlFor={BLOGROLL_SEARCH_ID} className="sr-only">
            Search posts, authors and topics
          </label>
          <input
            id={BLOGROLL_SEARCH_ID}
            type="search"
            placeholder="Search posts, authors, topics…"
            autoComplete="off"
            spellCheck={false}
            className="flex-1 min-w-0 px-4 py-2 bg-transparent outline-hidden placeholder:text-muted"
          />
        </form>
      </search>

      <fieldset data-tag-bar className="flex flex-wrap items-center gap-2">
        <legend className="sr-only">Filter by tag</legend>
        {props.tagOrder.map((tag) => (
          <TagToggle key={tag} tag={tag} count={props.tagCounts[tag] ?? 0} />
        ))}
      </fieldset>

      {/* Visible count updates instantly; it is not a live region so it does
          not announce every keystroke. */}
      <p data-blogroll-count hidden className="text-sm text-muted" />
      <p data-blogroll-status role="status" className="sr-only" />
    </section>
  );
}

export default BlogrollFilters;
