import ExternalLink from '@components/external-link';
import Image from '@components/image';
import InternalLink from '@components/internal-link';

type TPostLink = { title: string; slug: string };

type TPostFooterProps = {
  /** The post listed above this one on the homepage. */
  newer?: TPostLink;
  /** The post listed below this one on the homepage. */
  older?: TPostLink;
};

/** Navigation to the other posts plus a short author box, after a post. */
function PostFooter(props: TPostFooterProps) {
  return (
    <footer className="clear-both pt-6 mt-12 border-t border-line-soft print:hidden">
      <nav aria-label="Posts" className="text-sm">
        <InternalLink href="/#articles" underline={false}>
          ← All articles
        </InternalLink>
        {(props.older || props.newer) && (
          <div className="grid gap-4 mt-6 sm:grid-cols-2">
            {props.older ? (
              <div>
                <div className="text-muted">← Older</div>
                <InternalLink href={`/posts/${props.older.slug}`}>
                  {props.older.title}
                </InternalLink>
              </div>
            ) : (
              <div />
            )}
            {props.newer && (
              <div className="sm:text-right">
                <div className="text-muted">Newer →</div>
                <InternalLink href={`/posts/${props.newer.slug}`}>
                  {props.newer.title}
                </InternalLink>
              </div>
            )}
          </div>
        )}
      </nav>

      <aside
        aria-label="About the author"
        className="flex items-center gap-4 p-4 mt-8 rounded-lg bg-surface-2"
      >
        <Image
          className="object-cover rounded-full shrink-0 w-14 h-14 ring-1 ring-avatar-ring"
          src="/me.jpg"
          alt=""
          width="56"
          height="56"
        />
        <div className="text-sm">
          <p>
            Written by <strong>Tobias Deekens</strong>
          </p>
          <p className="text-subtle">
            Principal Engineer at commercetools, focussing on frontend
            architecture.
          </p>
          <p className="mt-1 space-x-3">
            <ExternalLink href="https://github.com/tdeekens">
              GitHub
            </ExternalLink>
            <ExternalLink href="https://www.linkedin.com/pub/tobias-deekens/76/b00/197">
              LinkedIn
            </ExternalLink>
            <InternalLink href="/curriculum-vitae">CV</InternalLink>
          </p>
        </div>
      </aside>
    </footer>
  );
}

export default PostFooter;
