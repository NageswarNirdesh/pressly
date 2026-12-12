import { describe, it, expect } from 'vitest';
import { sortByDateDesc, filterPublished, paginate, totalPages } from '../../src/utils/articles.ts';
import type { Article } from '../../src/types/index.ts';

const makeArticle = (overrides: Partial<Article>): Article => ({
  slug: 'test-article',
  title: 'Test Article',
  date: '2026-01-01',
  author: 'Author',
  category: 'Politics',
  excerpt: 'Excerpt text.',
  featuredImage: '/images/test.svg',
  draft: false,
  ...overrides,
});

describe('sortByDateDesc', () => {
  it('sorts articles newest first', () => {
    const articles = [
      makeArticle({ slug: 'old', date: '2026-01-01' }),
      makeArticle({ slug: 'new', date: '2026-12-01' }),
      makeArticle({ slug: 'mid', date: '2026-06-15' }),
    ];
    const sorted = sortByDateDesc(articles);
    expect(sorted[0].slug).toBe('new');
    expect(sorted[1].slug).toBe('mid');
    expect(sorted[2].slug).toBe('old');
  });

  it('does not mutate the original array', () => {
    const articles = [
      makeArticle({ slug: 'a', date: '2026-01-01' }),
      makeArticle({ slug: 'b', date: '2026-12-01' }),
    ];
    const original = [...articles];
    sortByDateDesc(articles);
    expect(articles[0].slug).toBe(original[0].slug);
  });

  it('returns empty array for empty input', () => {
    expect(sortByDateDesc([])).toEqual([]);
  });
});

describe('filterPublished', () => {
  it('removes draft articles', () => {
    const articles = [
      makeArticle({ slug: 'live', draft: false }),
      makeArticle({ slug: 'draft', draft: true }),
    ];
    const result = filterPublished(articles);
    expect(result).toHaveLength(1);
    expect(result[0].slug).toBe('live');
  });

  it('returns all articles when none are drafts', () => {
    const articles = [
      makeArticle({ slug: 'a', draft: false }),
      makeArticle({ slug: 'b', draft: false }),
    ];
    expect(filterPublished(articles)).toHaveLength(2);
  });

  it('returns empty array when all are drafts', () => {
    const articles = [makeArticle({ draft: true }), makeArticle({ draft: true })];
    expect(filterPublished(articles)).toHaveLength(0);
  });
});

describe('paginate', () => {
  const items = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

  it('returns first page correctly', () => {
    expect(paginate(items, 1, 3)).toEqual([1, 2, 3]);
  });

  it('returns second page correctly', () => {
    expect(paginate(items, 2, 3)).toEqual([4, 5, 6]);
  });

  it('returns partial last page', () => {
    expect(paginate(items, 4, 3)).toEqual([10]);
  });

  it('returns empty for out-of-range page', () => {
    expect(paginate(items, 5, 3)).toEqual([]);
  });
});

describe('totalPages', () => {
  it('calculates pages correctly when evenly divisible', () => {
    expect(totalPages(12, 6)).toBe(2);
  });

  it('rounds up for partial last page', () => {
    expect(totalPages(7, 6)).toBe(2);
  });

  it('returns 1 for fewer items than page size', () => {
    expect(totalPages(3, 6)).toBe(1);
  });

  it('returns 0 for empty list', () => {
    expect(totalPages(0, 6)).toBe(0);
  });
});
