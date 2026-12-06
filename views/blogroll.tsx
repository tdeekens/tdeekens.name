import BlogrollEntry from '@components/blogroll-entry';
import BlogrollFilters from '@components/blogroll-filters';
import Text from '@components/text';
import { blogroll } from '@lib/blogroll';
import { countTags, getTagOrder, toSearchable } from '@lib/blogroll-search';

// Fixed for the page's lifetime so buttons never reorder while filtering.
const tagOrder = getTagOrder(blogroll);
const tagCounts = countTags(blogroll.map(toSearchable), '', tagOrder);

// The field's own box supplies the border; the select joins it on the left.
// Native arrow hidden so the chevron sits at a fixed, even distance.
const MODE_SELECT_CLASSES = [
  'w-full appearance-none pl-4 pr-10 py-2 bg-transparent border border-control-line border-r-0 cursor-pointer',
  'focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-focus',
].join(' ');

type TBlogrollProps = {
  /** The ask-about-me island, rendered by Astro (named slot `ask`). */
  ask?: React.ReactNode;
};

/**
 * Static markup for every entry and the filters. Filtering hides entries in
 * place (`lib/blogroll-page.ts`), so the list is not shipped again as data.
 */
const Blogroll = (props: TBlogrollProps) => {
  return (
    <>
      <Text.Headline testId="blogroll-heading" as="h1">
        Blogroll
      </Text.Headline>

      <Text.Paragraph>
        A collection of blog posts I enjoyed reading and found worth sharing.
        Also available as an{' '}
        <a
          href="/blogroll.xml"
          className="underline text-link decoration-link-underline hover:text-link-hover hover:no-underline"
        >
          RSS feed
        </a>
        .
      </Text.Paragraph>

      <section
        aria-label="Search or ask about the blogroll"
        className="flex items-start mt-6"
      >
        <label htmlFor="blogroll-mode" className="sr-only">
          Mode
        </label>
        <div className="relative shrink-0 self-start">
          <select
            id="blogroll-mode"
            data-mode-select
            defaultValue="search"
            className={MODE_SELECT_CLASSES}
          >
            <option value="search">Search</option>
            <option value="ask">Ask</option>
          </select>
          <svg
            aria-hidden="true"
            viewBox="0 0 12 8"
            className="pointer-events-none absolute right-4 top-1/2 h-2 w-3 -translate-y-1/2"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <path d="M1 1.5l5 5 5-5" />
          </svg>
        </div>

        <div className="flex-1 min-w-0">
          <div data-mode-panel="search" className="[&>section]:my-0">
            <BlogrollFilters tagOrder={tagOrder} tagCounts={tagCounts} />
          </div>

          <div data-mode-panel="ask" hidden className="[&_section]:my-0">
            {props.ask}
          </div>
        </div>
      </section>

      {/* Keeps the heading outline h1 > h2 > h3 (entries are h3). */}
      <h2 className="sr-only">Posts</h2>

      <div
        data-blogroll-empty
        data-no-markdown
        hidden
        className="my-8 space-y-3"
      >
        <Text.Paragraph>No posts match.</Text.Paragraph>
        <button
          type="button"
          data-blogroll-clear
          className="px-3 py-1 text-sm border border-control-line hover:bg-surface-2 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-focus"
        >
          Clear filters
        </button>
      </div>
      <section
        data-blogroll-list
        className="grid gap-4 my-8 sm:grid-cols-1 md:grid-cols-2"
      >
        {blogroll.map((entry) => (
          <BlogrollEntry
            key={entry.href}
            title={entry.title}
            href={entry.href}
            author={entry.author}
            teaser={entry.teaser}
            tags={entry.tags}
          />
        ))}
      </section>
    </>
  );
};

export default Blogroll;
