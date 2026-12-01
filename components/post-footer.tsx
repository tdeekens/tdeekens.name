import Image from '@components/image';

type TPostLink = { title: string; slug: string };

type TPostFooterProps = {
  /** The post listed above this one on the homepage. */
  newer?: TPostLink;
  /** The post listed below this one on the homepage. */
  older?: TPostLink;
};

const MUTED_LINK = 'text-muted hover:text-fg hover:underline';

const SOCIAL_LINKS = [
  { label: 'GitHub', href: 'https://github.com/tdeekens' },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/pub/tobias-deekens/76/b00/197',
  },
  { label: 'CV', href: '/curriculum-vitae' },
];

type TNeighbourProps = {
  post: TPostLink;
  label: string;
  className?: string;
};

/** A neighbouring post: label and title form one link. */
function Neighbour(props: TNeighbourProps) {
  return (
    <a
      href={`/posts/${props.post.slug}`}
      className={['group block', props.className].filter(Boolean).join(' ')}
    >
      <span className="block text-muted">{props.label}</span>
      <span className="block mt-1 group-hover:underline">
        {props.post.title}
      </span>
    </a>
  );
}

/** A short author note plus navigation to the other posts, after a post. */
function PostFooter(props: TPostFooterProps) {
  return (
    <footer className="clear-both mt-12 text-sm print:hidden">
      <aside
        aria-label="About the author"
        className="flex items-start gap-4 py-6 border-t border-line-soft"
      >
        <Image
          className="object-cover rounded-full shrink-0 w-12 h-12"
          src="/me.jpg"
          alt=""
          width="48"
          height="48"
        />
        <div>
          <p className="font-semibold">Tobias Deekens</p>
          <p className="text-subtle">
            Principal Engineer at commercetools, focussing on frontend
            architecture.
          </p>
          <p className="mt-1 text-muted">
            {SOCIAL_LINKS.map((link, index) => (
              <span key={link.href}>
                {index > 0 && <span aria-hidden="true"> · </span>}
                <a href={link.href} className={MUTED_LINK}>
                  {link.label}
                </a>
              </span>
            ))}
          </p>
        </div>
      </aside>

      <nav aria-label="Posts" className="pt-6 border-t border-line-soft">
        {(props.older || props.newer) && (
          <div className="grid gap-6 mb-6 sm:grid-cols-2">
            {props.older ? (
              <Neighbour post={props.older} label="← Older post" />
            ) : (
              <div className="hidden sm:block" />
            )}
            {props.newer && (
              <Neighbour
                post={props.newer}
                label="Newer post →"
                className="sm:text-right"
              />
            )}
          </div>
        )}
        <a href="/#articles" className={MUTED_LINK}>
          All articles
        </a>
      </nav>
    </footer>
  );
}

export default PostFooter;
