import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import PostFooter from './post-footer';

const newer = { title: 'Sustaining open source', slug: 'newer-post' };
const older = { title: 'Evaluating Copilot', slug: 'older-post' };

const link = (name: string | RegExp) => screen.getByRole('link', { name });

describe('PostFooter', () => {
  it('links back to all articles on the homepage', () => {
    render(<PostFooter />);
    expect(link('All articles')).toHaveAttribute('href', '/#articles');
  });

  it('links to the newer and older post with label and title', () => {
    render(<PostFooter newer={newer} older={older} />);
    expect(link(/Newer post.*Sustaining open source/)).toHaveAttribute(
      'href',
      '/posts/newer-post',
    );
    expect(link(/Older post.*Evaluating Copilot/)).toHaveAttribute(
      'href',
      '/posts/older-post',
    );
  });

  it('lists the older post before the newer one', () => {
    render(<PostFooter newer={newer} older={older} />);
    const nav = within(screen.getByRole('navigation', { name: 'Posts' }));
    expect(
      nav.getAllByRole('link').map((element) => element.getAttribute('href')),
    ).toEqual(['/posts/older-post', '/posts/newer-post', '/#articles']);
  });

  it('leaves out a missing neighbour', () => {
    render(<PostFooter older={older} />);
    expect(screen.queryByText('Newer post →')).not.toBeInTheDocument();
    expect(link(/Older post/)).toBeInTheDocument();
  });

  it('places the author before the post navigation', () => {
    render(<PostFooter older={older} />);
    const author = screen.getByRole('complementary', {
      name: 'About the author',
    });
    const nav = screen.getByRole('navigation', { name: 'Posts' });
    expect(
      author.compareDocumentPosition(nav) & Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();
  });

  it('shows the author with GitHub, LinkedIn and CV but no Twitter', () => {
    render(<PostFooter />);
    const author = within(
      screen.getByRole('complementary', { name: 'About the author' }),
    );
    expect(author.getByText('Tobias Deekens')).toBeInTheDocument();
    expect(author.queryByText(/Written by/)).not.toBeInTheDocument();
    expect(
      author.getAllByRole('link').map((element) => element.textContent),
    ).toEqual(['GitHub', 'LinkedIn', 'CV']);
  });
});
