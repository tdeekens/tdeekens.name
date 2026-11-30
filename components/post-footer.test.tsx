import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import PostFooter from './post-footer';

const newer = { title: 'Newer post', slug: 'newer-post' };
const older = { title: 'Older post', slug: 'older-post' };

const link = (name: string) => screen.getByRole('link', { name });

describe('PostFooter', () => {
  it('links back to all articles on the homepage', () => {
    render(<PostFooter />);
    expect(link('← All articles')).toHaveAttribute('href', '/#articles');
  });

  it('links to the newer and older post', () => {
    render(<PostFooter newer={newer} older={older} />);
    expect(link('Newer post')).toHaveAttribute('href', '/posts/newer-post');
    expect(link('Older post')).toHaveAttribute('href', '/posts/older-post');
  });

  it('leaves out a missing neighbour', () => {
    render(<PostFooter older={older} />);
    expect(screen.queryByText('Newer →')).not.toBeInTheDocument();
    expect(link('Older post')).toBeInTheDocument();
  });

  it('shows the author with GitHub, LinkedIn and CV but no Twitter', () => {
    render(<PostFooter />);
    const author = within(
      screen.getByRole('complementary', { name: 'About the author' }),
    );
    expect(author.getByText('Tobias Deekens')).toBeInTheDocument();
    expect(
      author.getAllByRole('link').map((element) => element.textContent),
    ).toEqual(['GitHub', 'LinkedIn', 'CV']);
  });
});
