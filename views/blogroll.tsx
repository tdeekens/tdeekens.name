import BlogrollEntry from '@components/blogroll-entry';
import BlogrollFilters from '@components/blogroll-filters';
import Text from '@components/text';
import { blogroll } from '@lib/blogroll';
import { countTags, getTagOrder, toSearchable } from '@lib/blogroll-search';

// Fixed for the page's lifetime so buttons never reorder while filtering.
const tagOrder = getTagOrder(blogroll);
const tagCounts = countTags(blogroll.map(toSearchable), '', tagOrder);

/**
 * Static markup for every entry and the filters. Filtering hides entries in
 * place (`lib/blogroll-page.ts`), so the list is not shipped again as data.
 */
const Blogroll = () => {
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

      <BlogrollFilters tagOrder={tagOrder} tagCounts={tagCounts} />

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
