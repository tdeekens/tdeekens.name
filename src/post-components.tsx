import type { TOrderedProps, TUnorderedProps } from '@components/list';
import List from '@components/list';
import type { THeadlineProps, TParagraphProps } from '@components/text';
import Text from '@components/text';

type TPostImageAlign = 'badge' | 'center' | 'left' | 'right';

type TPostImageProps = {
  src: string;
  alt: string;
  align?: TPostImageAlign;
};

// Content images are centered and large; small badges stay at their size.
const postImageClasses: Record<TPostImageAlign, string> = {
  badge: 'mx-auto my-6 block h-auto max-w-[280px]',
  center: 'mx-auto my-6 block h-auto w-full max-w-[680px]',
  left: 'mx-auto my-6 block h-auto w-full max-w-[680px]',
  right: 'mx-auto my-6 block h-auto w-full max-w-[680px]',
};

/** Image in a post, aligned beside the text with `align="left" | "right"`. */
export const PostImage = (props: TPostImageProps) => (
  <img
    src={props.src}
    alt={props.alt}
    className={postImageClasses[props.align ?? 'center']}
    loading="lazy"
    decoding="async"
  />
);

/** Maps markdown elements in posts to the site's typography components. */
export const postComponents = {
  h1: (props: Omit<THeadlineProps, 'as'>) => (
    <Text.Headline as="h1" {...props} />
  ),
  h2: (props: Omit<THeadlineProps, 'as'>) => (
    <Text.Headline as="h2" {...props} />
  ),
  p: (props: TParagraphProps) => <Text.Paragraph {...props} />,
  ul: (props: TUnorderedProps) => <List.Unordered {...props} />,
  ol: (props: TOrderedProps) => <List.Ordered {...props} />,
  // Fenced code, highlighted by Shiki; Astro sets the colours inline.
  pre: (props: React.HTMLAttributes<HTMLPreElement>) => (
    <pre
      {...props}
      className={`${props.className ?? ''} code-block my-6 p-4 font-mono text-sm leading-relaxed rounded-md`.trim()}
    />
  ),
  PostImage,
};
