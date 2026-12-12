# News Website — Claude Instructions

## Project
Static news website for a client. Articles, images, YouTube embeds, Google AdSense. Admin content management via Decap CMS. No user accounts.

## Tech Stack
- **Astro** (latest) — static site generator, SSG
- **Tailwind CSS** — styling, responsive design (mobile-first)
- **TypeScript** — strict mode throughout
- **Decap CMS** — Git-based headless CMS, no database
- **Cloudflare Pages** — hosting and CDN (free tier)

## Working Directory
`c:\self project\news website\`

## Commit Rules — CRITICAL
- **NEVER commit without explicit user approval**
- Always show the user what will be committed and wait for a "yes / go ahead" before running `git commit`
- Commit message format: `type(scope): short description`
  - Types: `feat`, `fix`, `style`, `docs`, `chore`, `config`
  - Example: `feat(homepage): add article card grid with responsive layout`
- Commit in logical chunks — one concern per commit, not everything at once

## Multi-Agent Protocol
Building happens in three phases:

**Phase 1 — Sequential (1 agent)**
Sets up project scaffolding, design tokens, shared TypeScript types, and a contract document that all Phase 2 agents must follow.

**Phase 2 — Parallel (agents run simultaneously, only after Phase 1 contract is ready)**
- Agent A: Core components (Header, Footer, Nav, ArticleCard, AdSlot, YouTubeEmbed)
- Agent B: Pages (Homepage, Category, About, Contact)
- Agent C: Article detail page + SEO head component + sitemap
- Agent D: Decap CMS config + sample articles (3 posts)

**Phase 3 — Sequential (1 agent)**
Integration, responsive testing, bug fixes, security headers, README.

Agents must import types from `src/types/` and follow the design contract from Phase 1.

## Project Structure
```
src/
  components/     # Reusable UI components
  pages/          # Astro page routes
  content/        # Articles as MDX files (managed by Decap CMS)
  layouts/        # Page layout wrappers
  types/          # Shared TypeScript interfaces
  styles/         # Global styles (minimal)
public/
  _headers        # Cloudflare security headers
  admin/          # Decap CMS admin UI
```

## Code Conventions
- Components: PascalCase (`ArticleCard.astro`)
- Pages: kebab-case (`[slug].astro`)
- Types: in `src/types/index.ts`
- Tailwind only — no custom CSS unless a Tailwind plugin cannot do it
- No `any` in TypeScript
- All images go through Astro's `<Image />` component

## Design Rules
- Palette: `#000` black, `#fff` white, Tailwind grays + one accent (`slate` or `blue`)
- Typography: system serif for headings, system sans for body
- Mobile-first: start at 320px, breakpoints `sm md lg xl`
- Newspaper/editorial feel — whitespace, hierarchy, readability over decoration
- Ad slots must be clearly boxed with a light background so they don't blend with content

## Security Rules
- No secrets in source code — environment variables only
- Security headers in `public/_headers` (CSP, HSTS, X-Frame-Options, X-Content-Type)
- Decap CMS uses Cloudflare Pages' built-in OAuth — no custom auth server
- No third-party scripts except Google AdSense and YouTube embeds (both sandboxed)

## White-Label / Multi-Client Config — CRITICAL
- ALL client-specific values (site name, logo, URL, tagline, AdSense ID, contact email, social links) must live ONLY in `src/config/site.ts`
- NEVER hardcode a site name, logo path, or brand value inside any component or page
- Every component that needs the site name imports it from `src/config/site.ts`
- Changing one client's config must never require touching any component file

## Article Cards & Pagination
- Listing pages (homepage, category, /articles) show ArticleCards ONLY — never full article content inline
- Each card: featured image, category badge, title, excerpt, date, "Read More →" link
- Articles per page: 6
- Pagination: numbered page links (1 2 3 …) at the bottom of listing pages
- Homepage shows latest 6 articles + "View All Articles" link to `/articles/1`

## Article Sorting & Date Display
- All article listings (homepage, category pages) must be sorted by `date` descending (latest first)
- Article dates displayed as human-readable format: `Dec 6, 2026` (use `toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })`)
- Article page shows published date below the title
- `date` field in frontmatter must be ISO 8601 format: `YYYY-MM-DD`

## Content Schema (Decap CMS / MDX frontmatter)
```yaml
title: string
slug: string
date: ISO date
author: string
category: string
excerpt: string
featuredImage: string (path or URL)
youtubeId: string (optional, YouTube video ID only)
draft: boolean
```

## Traffic Target
Built for 2,000 users/month. Expected actual: ~200/month. No scaling concerns on Cloudflare Pages free tier.
