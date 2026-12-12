# Phase 2 Contract — All Agents Must Follow

This document is the single source of truth for Phase 2 agents. Read it completely before writing any code.

---

## Project Root
`c:\self project\news website\`

## Tech Stack
- **Astro 4.16.19** — static site generator (Node 18 compatible)
- **Tailwind CSS 3.4.19** + `@tailwindcss/typography`
- **TypeScript** strict mode
- **@astrojs/mdx 3.1.9** — MDX content
- **@astrojs/sitemap 3.7.7** — auto sitemap

## Critical Rules (all agents)

### 1. Site config — white-label
- ALL site name, logo, URL, tagline, AdSense ID references come from `src/config/site.ts`
- Import: `import { siteConfig } from '../config/site.ts'`
- **Never hardcode** "News Hub" or any client name in a component

### 2. Types — use shared interfaces
- Import all types from `src/types/index.ts`
- Key types: `Article`, `Category`, `PaginationProps`, `ArticleCardProps`, `AdSlotProps`

### 3. Content collection
- Articles live in `src/content/articles/[slug].mdx`
- Schema defined in `src/content/config.ts`
- Frontmatter fields: `title`, `date` (YYYY-MM-DD), `author`, `category`, `excerpt`, `featuredImage`, `youtubeId?`, `draft`

### 4. Article sorting
- **Always sort by `date` descending** (newest first) using:
  ```ts
  .sort((a, b) => new Date(b.data.date).getTime() - new Date(a.data.date).getTime())
  ```
- Filter out drafts: `.filter(a => !a.data.draft)`

### 5. Pagination
- 6 articles per page → `siteConfig.articlesPerPage`
- Use Astro's `paginate()` in `getStaticPaths`
- Routes: `/articles/[page]`, `/category/[name]/[page]`
- Homepage shows latest 6 (no pagination on homepage itself)

### 6. Date display format
```ts
new Date(date).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })
// Output: "Dec 6, 2026"
```

### 7. Article cards (Read More pattern)
- Listing pages show cards ONLY — never inline full article body
- Every card must have a "Read More →" link to `/[slug]`

### 8. Styling
- Tailwind classes only (no custom CSS beyond `src/styles/global.css`)
- Mobile-first: start at 320px, breakpoints `sm:` `md:` `lg:` `xl:`
- Accent color: `accent-500` / `accent-600` (defined in `tailwind.config.ts`)
- Body font: `font-sans`, headings: `font-serif`
- Use `ad-slot` class for all ad placeholder containers
- Use `read-more-link` class for all "Read More" anchors

### 9. Accessibility
- Every `<img>` must have descriptive `alt` text
- Use `<article>`, `<nav>`, `<main>`, `<header>`, `<footer>` semantic tags
- All interactive elements need `focus-visible` styles (already in global.css)
- Include `<a class="skip-link" href="#main-content">Skip to content</a>` in BaseLayout

### 10. No hardcoded URLs in components
- Internal links use relative paths or Astro's `Astro.url`
- Canonical URL: `new URL(Astro.url.pathname, siteConfig.url).href`

---

## Directory Map

```
src/
  components/
    Header.astro        → Agent A
    Footer.astro        → Agent A
    ArticleCard.astro   → Agent A
    AdSlot.astro        → Agent A
    YouTubeEmbed.astro  → Agent A
    CategoryBadge.astro → Agent A
    Pagination.astro    → Agent A
    SEOHead.astro       → Agent C
  layouts/
    BaseLayout.astro    → Agent C (wraps every page: SEOHead + Header + Footer)
  pages/
    index.astro         → Agent B (homepage: latest 6 cards + hero)
    about.astro         → Agent B
    contact.astro       → Agent B
    [slug].astro        → Agent C (individual article page)
    articles/
      [page].astro      → Agent B (paginated all-articles list)
    category/
      [name]/
        [page].astro    → Agent B (paginated category list)
  content/
    config.ts           ✅ done (Phase 1)
    articles/           → Agent D (3 sample articles)
  config/
    site.ts             ✅ done (Phase 1)
  types/
    index.ts            ✅ done (Phase 1)
  styles/
    global.css          ✅ done (Phase 1)
public/
  _headers              ✅ done (Phase 1)
  robots.txt            ✅ done (Phase 1)
  images/
    articles/           → Agent D (placeholder images)
  admin/
    index.html          → Agent D (Decap CMS entry point)
    config.yml          → Agent D (Decap CMS config)
```

---

## Agent Assignments

| Agent | Scope | Key files |
|-------|-------|-----------|
| **A** | Core components | Header, Footer, ArticleCard, AdSlot, YouTubeEmbed, CategoryBadge, Pagination |
| **B** | Pages | index, about, contact, articles/[page], category/[name]/[page] |
| **C** | Article + SEO | [slug].astro, BaseLayout, SEOHead |
| **D** | CMS + Content | Decap admin config, 3 sample MDX articles |

Agents A, B, C, D run **simultaneously** after this contract is committed.

---

## Decap CMS Config Notes (Agent D)
- Backend: `git-gateway` (works with Cloudflare Pages OAuth)
- Media folder: `public/images/articles`
- Public folder: `/images/articles`
- Collection: `articles`, folder: `src/content/articles`, extension: `mdx`
- Fields match schema in `src/content/config.ts`

## Google AdSense Notes (Agent A — AdSlot.astro)
- Read `siteConfig.adsPublisherId` — if empty, render a styled placeholder div
- If set, render the `<ins class="adsbygoogle">` tag with the slot
- Three named slots: `homepage-top`, `article-top`, `article-bottom`

## YouTube Embed Notes (Agent A — YouTubeEmbed.astro)
- Accept `youtubeId` prop (ID only, not full URL)
- Use `https://www.youtube-nocookie.com/embed/{id}` (privacy-enhanced)
- Wrap in `aspect-video` div for responsive 16:9
- Add `loading="lazy"` on the iframe
