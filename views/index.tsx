import ExternalLink from '@components/external-link';
import Image from '@components/image';
import InternalLink from '@components/internal-link';
import List from '@components/list';
import Text from '@components/text';

type THomePost = {
  title: string;
  slug: string;
  description?: string;
  readingMinutes: number;
};

type THomeProps = {
  posts: THomePost[];
  /** The ask-about-me island, rendered by Astro (named slot `ask`). */
  ask?: React.ReactNode;
};

type TArticle = {
  title: string;
  /** Internal post paths start with `/`; anything else is external. */
  href: string;
  description?: string;
  /** Shown after the description: reading time or the external host. */
  meta: string;
};

const externalArticles: TArticle[] = [
  {
    title:
      'The commercetools AI-first engineering journey: From autocomplete to near-universal adoption',
    href: 'https://commercetools.com/blog/ai-first-engineering-at-commercetools',
    description:
      'How AI use in commercetools engineering grew over four years, from autocomplete to near-universal adoption.',
    meta: 'commercetools.com ↗',
  },
];

/** Posts and external articles as one list, newest posts first, deduped by href. */
export const mergeArticles = (posts: THomePost[]): TArticle[] => {
  const articles = [
    ...externalArticles,
    ...posts.map((post) => ({
      title: post.title,
      href: `/posts/${post.slug}`,
      description: post.description,
      meta: `${post.readingMinutes} min read`,
    })),
  ];
  return [...new Map(articles.map((a) => [a.href, a])).values()];
};

const Home = (props: THomeProps) => (
  <>
    <div className="flex-auto">
      <section>
        <div className="flex-auto mb-8 text-center">
          <center>
            <Image
              className="object-cover rounded-full w-[200px] h-[200px] ring-2 ring-avatar-ring"
              src="/me.jpg"
              alt="@tdeekens avatar"
              width="200"
              height="200"
              priority
            />
          </center>
        </div>
        <Text.Headline as="h1" testId="index-welcome-heading">
          👋 Hi there,
        </Text.Headline>

        <Text.Paragraph>
          my name is <strong>Tobias Deekens</strong>. I like to design and build{' '}
          <strong>software for the web</strong>. I currently work at
          commercetools as a Principal Engineer on the Composable Commerce Team
          focussing on Frontend Architecture.
        </Text.Paragraph>

        {props.ask}

        <Text.Paragraph>You can also find me on:</Text.Paragraph>

        <List.Unordered>
          <li className="list-none">
            <ExternalLink
              underline={false}
              href="http://www.github.com/tdeekens"
            >
              <div className="flex items-baseline space-x-2">
                <Image
                  src="/github-icon.svg"
                  className="theme-invert"
                  alt="GitHub profile"
                  width="13"
                  height="13"
                />
                <span>GitHub</span>
              </div>
            </ExternalLink>
          </li>
          <li className="list-none">
            <ExternalLink underline={false} href="http://twitter.com/tdeekens">
              <div className="flex items-baseline space-x-2">
                <Image
                  src="/twitter-icon.svg"
                  className="theme-invert"
                  alt="Twitter profile"
                  width="13"
                  height="13"
                />
                <span>Twitter</span>
              </div>
            </ExternalLink>
          </li>
          <li className="list-none">
            <ExternalLink
              underline={false}
              href="http://www.linkedin.com/pub/tobias-deekens/76/b00/197"
            >
              <div className="flex items-baseline space-x-2">
                <Image
                  src="/linkedin-icon.svg"
                  className="theme-invert"
                  alt="Linkedin profile"
                  width="11"
                  height="11"
                />
                <span>LinkedIn</span>
              </div>
            </ExternalLink>
          </li>
        </List.Unordered>

        <Text.Paragraph>
          If you want to learn more about my work please head to my{' '}
          <InternalLink href="/curriculum-vitae" testId="cv-link">
            curriculum vitae
          </InternalLink>
          . Given you&apos;re here for nonserious matters you can check out a{' '}
          <InternalLink testId="bookshelf-link" href="/bookshelf">
            bookshelf
          </InternalLink>
          , browse a <InternalLink href="/blogroll">blogroll</InternalLink>,
          listen to some music in my{' '}
          <InternalLink href="/jukebox">jukebox</InternalLink> or enjoy some
          hopefully entertaining{' '}
          <InternalLink href="/nonsense">nonsense</InternalLink>. If you are
          enjoying cooking I made some mediocre fotos of things I cooked in my{' '}
          <InternalLink href="/cooking-diary">cooking diary</InternalLink>.
        </Text.Paragraph>
      </section>

      <section id="articles" className="my-8">
        <Text.Headline as="h2">📝 Articles</Text.Headline>
        {mergeArticles(props.posts).map((article) => (
          <Text.Paragraph key={article.href}>
            {article.href.startsWith('/') ? (
              <InternalLink href={article.href}>{article.title}</InternalLink>
            ) : (
              <ExternalLink href={article.href}>{article.title}</ExternalLink>
            )}
            <span className="block mt-1 text-sm text-muted">
              {article.description && `${article.description} `}
              {/* Keeps "· 8 min read" from breaking across lines. */}
              <span className="whitespace-nowrap">
                {article.description && '· '}
                {article.meta}
              </span>
            </span>
          </Text.Paragraph>
        ))}
      </section>

      <section className="my-8">
        <Text.Headline as="h2">🗣️ Talks</Text.Headline>
        <Text.Paragraph>
          <ExternalLink href="./bedcon.pdf">
            Bridging silos using cross-team rotations
          </ExternalLink>
        </Text.Paragraph>
        <Text.Paragraph>
          <ExternalLink href="./decompiled.pdf">
            Ingredients to successfully manage cross-team projects
          </ExternalLink>
        </Text.Paragraph>
        <Text.Paragraph>
          <ExternalLink href="https://slides.com/tdeekens/power-to-the-toggles-exended">
            Power to the toggles - how feature flags liberate your development
            workflow
          </ExternalLink>
        </Text.Paragraph>
        <Text.Paragraph>
          <ExternalLink href="https://slides.com/tdeekens/this-immutable-thing">
            Escaping mutability hell with persistent immutable data structures
          </ExternalLink>
        </Text.Paragraph>
        <Text.Paragraph>
          <ExternalLink href="https://slides.com/tdeekens/micropuzzling">
            Micropuzzling: Implications of slicing web frontends according to
            Microservices
          </ExternalLink>
        </Text.Paragraph>
        <Text.Paragraph>
          <ExternalLink href="https://slides.com/tdeekens/css-with-a-hash">
            CSS with a hash
          </ExternalLink>
        </Text.Paragraph>
      </section>
    </div>
  </>
);

export default Home;
