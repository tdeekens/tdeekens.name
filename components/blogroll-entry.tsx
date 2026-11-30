import ExternalLink from '@components/external-link';
import TagToggle from '@components/tag-toggle';
import Text from '@components/text';

type TBlogrollEntryProps = {
  title: string;
  href: string;
  author: string;
  teaser: string;
  tags?: string[];
};

/**
 * One blogroll entry. `data-search-field` marks the text search looks at, and
 * `data-tags` the entry's tags, for `lib/blogroll-page.ts`.
 */
function BlogrollEntry(props: TBlogrollEntryProps) {
  const tags = props.tags ?? [];

  return (
    <article
      data-entry
      data-tags={tags.join(' ')}
      className="flex flex-col space-y-1"
    >
      <Text.Headline as="h3">
        <ExternalLink href={props.href}>
          <span data-search-field>{props.title}</span>
        </ExternalLink>
      </Text.Headline>
      <div className="flex items-baseline gap-2">
        <Text.Headline as="h4">
          by <span data-search-field>{props.author}</span>
        </Text.Headline>
        {tags.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {tags.map((tag) => (
              <TagToggle key={tag} tag={tag} label={`Filter by tag: ${tag}`} />
            ))}
          </div>
        )}
      </div>
      <Text.Paragraph>
        <span data-search-field>{props.teaser}</span>
      </Text.Paragraph>
    </article>
  );
}

export default BlogrollEntry;
