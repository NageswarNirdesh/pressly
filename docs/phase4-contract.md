# Phase 4 Agent Contract

## Directory
`c:/self project/news website/`

## Rules
- Create NEW files only — do NOT modify any existing file
- Import types from `../../src/types/index.ts` using the `Article` interface
- Import siteConfig from `../../src/config/site.ts` — but do NOT edit site.ts
- Use Tailwind classes only — no inline styles except where required by third-party scripts
- No `any` in TypeScript
- Astro components: `.astro` extension, frontmatter in `---` fences
- All components go in `src/components/`

## Existing Article type (from src/types/index.ts)
```ts
interface Article {
  slug: string;
  title: string;
  date: string;        // ISO format YYYY-MM-DD
  author: string;
  category: string;
  excerpt: string;
  featuredImage: string;
  youtubeId?: string;
  draft: boolean;
  body?: string;
}
```

## Existing siteConfig shape (from src/config/site.ts)
```ts
{
  name: string;
  tagline: string;
  description: string;
  url: string;
  logo: string;
  logoText: string;
  footerText: string;
  contactEmail: string;
  adsPublisherId: string;
  adSlots: { 'homepage-top': string; 'article-top': string; 'article-bottom': string };
  defaultAuthor: string;
  articlesPerPage: number;  // = 6
  social: { twitter: string; facebook: string; instagram: string };
  nav: Array<{ label: string; href: string }>;
  // Phase 4 additions — these keys do NOT exist yet, agents must guard with optional chaining
  googleAnalyticsId?: string;
  breakingNews?: { text: string; url: string };
  newsletter?: { brevoListId: string; brevoApiKey: string };
  giscus?: { repo: string; repoId: string; categoryId: string };
}
```

## Component Interfaces (what each agent must produce)

### Agent A must export these component signatures:
```
ReadingTime.astro    — Props: { body: string }
SocialShare.astro    — Props: { title: string; url: string }
RelatedArticles.astro — Props: { category: string; currentSlug: string }
```

### Agent B must export these:
```
SearchBar.astro      — Props: none (links to /search)
src/pages/rss.xml.ts         — no props, GET endpoint
src/pages/search.astro       — no props, Pagefind-powered search page
src/pages/google-news-sitemap.xml.ts — no props, GET endpoint
```

### Agent C must export these:
```
NewsletterSignup.astro   — Props: none (reads siteConfig.newsletter)
BreakingNewsBanner.astro — Props: none (reads siteConfig.breakingNews)
Comments.astro           — Props: none (reads siteConfig.giscus)
```

## Accent color
Tailwind custom color: `accent-500` = #3b82f6, `accent-600` = #2563eb (defined in tailwind.config.ts)

## Dark mode
Tailwind strategy is `darkMode: 'class'` — a parent element receives `class="dark"` to activate.
Use `dark:` variants freely.
