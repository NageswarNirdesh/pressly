/** Shared TypeScript interfaces — import from here, never redefine locally */

export interface Article {
  slug: string;
  title: string;
  date: string;          // ISO 8601: YYYY-MM-DD
  author: string;
  category: string;
  excerpt: string;
  featuredImage: string; // path relative to /public, e.g. /images/articles/my-post.jpg
  youtubeId?: string;    // YouTube video ID only (not full URL)
  draft: boolean;
  body?: string;         // rendered HTML (available on article detail page)
}

export interface Category {
  name: string;
  slug: string;          // kebab-case version of name
  count?: number;        // number of published articles
}

export interface PaginationProps {
  currentPage: number;
  totalPages: number;
  baseUrl: string;       // e.g. /articles or /category/politics
}

export interface ArticleCardProps {
  article: Article;
}

export interface AdSlotProps {
  slot: 'homepage-top' | 'article-top' | 'article-bottom';
  className?: string;
}
