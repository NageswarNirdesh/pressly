import type { Article } from '../types/index.ts';

/** Sort articles by date descending (newest first) */
export function sortByDateDesc(articles: Article[]): Article[] {
  return [...articles].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );
}

/** Filter out draft articles */
export function filterPublished(articles: Article[]): Article[] {
  return articles.filter(a => !a.draft);
}

/** Paginate an array — returns items for a given page */
export function paginate<T>(items: T[], page: number, pageSize: number): T[] {
  const start = (page - 1) * pageSize;
  return items.slice(start, start + pageSize);
}

/** Calculate total number of pages */
export function totalPages(itemCount: number, pageSize: number): number {
  return Math.ceil(itemCount / pageSize);
}
