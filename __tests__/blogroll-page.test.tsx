import { act, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import {
  afterEach,
  beforeEach,
  describe,
  expect,
  it,
  vi,
  type MockInstance,
} from 'vitest';

const { default: Blogroll } = await import('@views/blogroll');
const { blogroll } = await import('@lib/blogroll');
const { initChrome } = await import('@lib/chrome');
const { initBlogroll } = await import('@lib/blogroll-page');

/** Static markup plus the page script, as on the built page. */
let cleanupBlogroll = () => {};
const renderBlogroll = () => {
  render(<Blogroll />);
  cleanupBlogroll = initBlogroll();
};

let replaceState: MockInstance<History['replaceState']>;

const articles = () => screen.queryAllByRole('article');
const search = () => screen.getByRole('searchbox');
const tagBar = () => screen.getByRole('group', { name: 'Filter by tag' });
/** Tag bar button by exact tag, e.g. "ai" must not match "ai-impact". */
const tagButton = (tag: string) =>
  within(tagBar()).getByRole('button', {
    name: (name) => name.split(' ')[0] === tag,
  });
/** Search string of the last in-place URL update, e.g. `?q=agent`. */
const lastReplace = () => {
  const url = replaceState.mock.calls.at(-1)?.[2];
  return url === undefined || url === null
    ? undefined
    : new URL(String(url), 'http://localhost').search;
};
const setup = () =>
  userEvent.setup({ advanceTimers: (ms) => vi.advanceTimersByTime(ms) });
const settle = () => act(() => vi.advanceTimersByTime(300));

beforeEach(() => {
  vi.useFakeTimers();
  window.history.replaceState(null, '', '/blogroll');
  replaceState = vi.spyOn(window.history, 'replaceState');
  localStorage.clear();
});

afterEach(() => {
  cleanupBlogroll();
  vi.useRealTimers();
  replaceState.mockRestore();
});

describe('Blogroll search', () => {
  it('shows every entry and no count without filters', () => {
    renderBlogroll();
    expect(articles()).toHaveLength(blogroll.length);
    expect(screen.queryByText(/^Showing/)).not.toBeInTheDocument();
  });

  it('filters while typing, then updates the URL and announces the count', async () => {
    const user = setup();
    renderBlogroll();
    const expected = blogroll.filter((e) =>
      `${e.title} ${e.author} ${e.teaser}`.toLowerCase().includes('agent'),
    ).length;

    await user.type(search(), 'agent');
    expect(articles()).toHaveLength(expected);
    expect(
      screen.getByText(`Showing ${expected} of ${blogroll.length} posts`),
    ).toBeInTheDocument();
    // Nothing announced or written mid-typing...
    expect(replaceState).not.toHaveBeenCalled();

    await settle();
    expect(lastReplace()).toBe('?q=agent');
    expect(screen.getByRole('status')).toHaveTextContent(
      `Showing ${expected} of ${blogroll.length} posts`,
    );
  });

  it('toggles tags from the bar with OR semantics and pressed state', async () => {
    const user = setup();
    renderBlogroll();
    const career = tagButton('career');
    const frontend = tagButton('frontend');

    await user.click(career);
    expect(career).toHaveAttribute('aria-pressed', 'true');
    const careerOnly = blogroll.filter((e) => e.tags?.includes('career'));
    expect(articles()).toHaveLength(careerOnly.length);

    await user.click(frontend);
    const either = blogroll.filter(
      (e) => e.tags?.includes('career') || e.tags?.includes('frontend'),
    );
    expect(articles()).toHaveLength(either.length);

    await settle();
    expect(lastReplace()).toBe('?tag=frontend&tag=career');
  });

  it('shows per-tag counts that follow the search text', async () => {
    const user = setup();
    renderBlogroll();
    const total = blogroll.filter((e) => e.tags?.includes('ai')).length;
    expect(
      within(tagBar()).getByRole('button', { name: `ai ${total} posts` }),
    ).toBeInTheDocument();

    await user.type(search(), 'zzzz-no-match');
    expect(
      within(tagBar()).getByRole('button', { name: 'ai 0 posts' }),
    ).toBeInTheDocument();
  });

  it('toggles the same filter from a tag on an entry', async () => {
    const user = setup();
    renderBlogroll();
    const first = articles()[0];
    const tag = blogroll[0].tags?.[0] as string;

    await user.click(
      within(first).getByRole('button', { name: `Filter by tag: ${tag}` }),
    );
    expect(tagButton(tag)).toHaveAttribute('aria-pressed', 'true');
    expect(articles().length).toBeLessThan(blogroll.length);
  });

  it('shows an empty state with a working Clear filters button', async () => {
    const user = setup();
    renderBlogroll();

    await user.type(search(), 'zzzz-no-match');
    expect(articles()).toHaveLength(0);
    expect(screen.getByText('No posts match.')).toBeInTheDocument();
    await settle();
    expect(screen.getByRole('status')).toHaveTextContent('No posts match');

    await user.click(screen.getByRole('button', { name: 'Clear filters' }));
    expect(articles()).toHaveLength(blogroll.length);
    expect(search()).toHaveValue('');
  });

  it('clears the search with Escape', async () => {
    const user = setup();
    renderBlogroll();

    await user.type(search(), 'agent');
    await user.keyboard('{Escape}');
    expect(search()).toHaveValue('');
    expect(articles()).toHaveLength(blogroll.length);
  });

  it('applies filters from the URL on load, ignoring unknown tags', () => {
    window.history.replaceState(null, '', '/blogroll?q=agent&tag=AI&tag=nope');
    renderBlogroll();

    expect(search()).toHaveValue('agent');
    expect(tagButton('ai')).toHaveAttribute('aria-pressed', 'true');
    expect(articles().length).toBeLessThan(blogroll.length);
  });

  it('focuses the search with "/" without typing the slash', async () => {
    const user = setup();
    renderBlogroll();
    // No chrome markup here; the page route comes from the URL.
    const cleanupChrome = initChrome();

    await user.keyboard('/');
    expect(search()).toHaveFocus();
    expect(search()).toHaveValue('');
    cleanupChrome();
  });
});

describe('Search | Ask mode', () => {
  const modeSelect = () => screen.getByRole('combobox', { name: 'Mode' });

  it('shows every post in Ask mode and keeps the search for Search mode', async () => {
    const user = setup();
    renderBlogroll();

    await user.type(search(), 'agent');
    expect(articles().length).toBeLessThan(blogroll.length);

    await user.selectOptions(modeSelect(), 'ask');
    expect(modeSelect()).toHaveValue('ask');
    expect(articles()).toHaveLength(blogroll.length);
    expect(screen.queryByRole('searchbox')).not.toBeInTheDocument();

    await user.selectOptions(modeSelect(), 'search');
    expect(search()).toHaveValue('agent');
    expect(articles().length).toBeLessThan(blogroll.length);
  });

  it('keeps the search URL in sync with what is shown', async () => {
    const user = setup();
    renderBlogroll();

    await user.type(search(), 'agent');
    await settle();
    expect(lastReplace()).toBe('?q=agent');

    await user.selectOptions(modeSelect(), 'ask');
    await settle();
    expect(lastReplace()).toBe('');
  });
});
