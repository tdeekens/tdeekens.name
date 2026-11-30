import type { TOrderedProps, TUnorderedProps } from '@components/list';
import List from '@components/list';
import type { THeadlineProps, TParagraphProps } from '@components/text';
import Text from '@components/text';

type TPostImageAlign = 'left' | 'center' | 'right';

type TPostImageProps = {
  src: string;
  alt: string;
  align?: TPostImageAlign;
};

// Stacked and centered on small screens; floated beside the text from `sm`.
const postImageClasses: Record<TPostImageAlign, string> = {
  center: 'mx-auto my-6 block h-auto max-w-[480px]',
  left: 'mx-auto my-4 block h-auto max-w-[280px] sm:float-left sm:mx-0 sm:mb-4 sm:mr-6 sm:max-w-[260px]',
  right:
    'mx-auto my-4 block h-auto max-w-[280px] sm:float-right sm:mx-0 sm:mb-4 sm:ml-6 sm:max-w-[260px]',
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
  PostImage,
};
