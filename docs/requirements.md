# Requirements: Client News Website

## Summary
A static, secure, SEO-optimized news website. The client posts articles; visitors read them. No user accounts, no database, no server. Fully managed through a web-based CMS.

---

## Tech Stack
| Tool | Role |
|------|------|
| Astro | Static site generator |
| Tailwind CSS | Styling and responsive layout |
| TypeScript | Type-safe code |
| Decap CMS | Web UI for client to post articles (Git-backed) |
| Cloudflare Pages | Hosting, CDN, HTTPS, security headers |

---

## Traffic
- Expected: ~200 users/month
- Built for: 2,000 users/month
- Hosting free tier easily covers this

---

## Pages

| Page | Route | Description |
|------|-------|-------------|
| Homepage | `/` | Latest 6 articles sorted by date descending; "Read More" card links; pagination to `/articles/[page]` |
| Article | `/[slug]` | Full article, featured image, body, YouTube embed, published date displayed below title |
| Category | `/category/[name]` | Articles filtered by category, sorted by date descending, paginated (6 per page) |
| All Articles | `/articles/[page]` | Paginated list of all articles, 6 per page, sorted latest first |
| About | `/about` | About the publication |
| Contact | `/contact` | Contact form or email link |
| Admin | `/admin` | Decap CMS login (client only) |

---

## Components

| Component | Purpose |
|-----------|---------|
| Header | Logo, navigation links |
| Footer | Links, copyright |
| ArticleCard | Thumbnail, title, excerpt, formatted date (e.g. "Dec 6, 2026"), category |
| AdSlot | Google AdSense placeholder (3 placements) |
| YouTubeEmbed | Lazy-loaded, responsive YouTube player |
| SEOHead | Meta tags, Open Graph, canonical URL |
| CategoryBadge | Colored label for article categories |

---

## Content Management
- Client logs into `/admin` with their Cloudflare/GitHub account
- Writes articles using a rich-text web editor (no Markdown knowledge needed)
- Supported fields: title, slug, date, author, category, excerpt, featured image, body, YouTube video ID, draft toggle
- On publish: article saved to Git, Cloudflare Pages auto-rebuilds and deploys (~1-2 min)

---

## Google Ads
Three AdSense placeholder slots:
1. Homepage — below hero / top of feed
2. Article page — below title / above body
3. Article page — after body content

Placeholders are ready; client plugs in their AdSense Publisher ID to activate.

---

## SEO
- [ ] Unique `<title>` and `<meta description>` per page
- [ ] Open Graph tags (title, description, image) for social sharing
- [ ] Canonical URLs
- [ ] XML sitemap at `/sitemap.xml`
- [ ] `robots.txt`
- [ ] Structured data (Article schema) on article pages

---

## Security
- Static site — no server, no database = minimal attack surface
- HTTPS enforced by Cloudflare (automatic)
- Security headers in `public/_headers`:
  - `Content-Security-Policy`
  - `X-Frame-Options: DENY`
  - `X-Content-Type-Options: nosniff`
  - `Referrer-Policy: strict-origin-when-cross-origin`
  - `Permissions-Policy`
  - `Strict-Transport-Security`
- No user passwords stored anywhere
- Admin login handled by GitHub OAuth via Cloudflare Pages

---

## Design
- Palette: black, white, grays + single accent color
- Editorial/newspaper aesthetic — clean, high readability
- Responsive: 320px mobile → 2560px widescreen
- Devices tested: iOS Safari, Android Chrome, Samsung Internet, desktop Chrome/Firefox/Edge

---

## Deliverables Checklist
- [ ] All pages built and linked
- [ ] 3 sample articles with images
- [ ] Decap CMS configured and working
- [ ] Google AdSense slots in place
- [ ] YouTube embed component working
- [ ] SEO complete (sitemap, OG tags, schema)
- [ ] Security headers configured
- [ ] Responsive on all screen sizes
- [ ] Deployed to Cloudflare Pages (`*.pages.dev` test URL)
- [ ] README with client guide for posting articles

---

## Article Cards (Read More Pattern)
- Homepage and listing pages show **ArticleCards only** — never full article content
- Each card shows: featured image, category badge, title, excerpt (2-3 lines), date, "Read More →" link
- Clicking card or "Read More" navigates to the full article page at `/[slug]`
- Pagination: 6 articles per page; numbered page links at the bottom (1, 2, 3 …)

---

## Site Configuration (White-Label / Multi-Client)
All client-specific values must live in **one file only**: `src/config/site.ts`
No client name, logo, URL, or brand detail should be hardcoded in any component or page.

| Config Key | Example Value | Purpose |
|------------|--------------|---------|
| `name` | `"City Daily News"` | Site title shown in header, `<title>` tags |
| `tagline` | `"Your trusted local source"` | Sub-header / meta description default |
| `url` | `"https://citydaily.pages.dev"` | Canonical URL for SEO and OG tags |
| `logo` | `"/images/logo.svg"` | Logo image path (leave empty to use `logoText`) |
| `logoText` | `"CityDaily"` | Text fallback if no logo image |
| `footerText` | `"© 2026 City Daily News"` | Footer copyright line |
| `contactEmail` | `"hello@citydaily.com"` | Contact page email |
| `adsPublisherId` | `"ca-pub-XXXXXXXXXX"` | Google AdSense publisher ID |
| `defaultAuthor` | `"Editorial Team"` | Fallback author name |
| `social.twitter` | `"@citydaily"` | Twitter/X handle (optional) |
| `social.facebook` | `"citydailynews"` | Facebook page slug (optional) |

To rebrand for a new client: edit `src/config/site.ts` only — nothing else changes.

---

## Out of Scope
- User registration / login
- Video hosting (YouTube embeds only)

---

## Phase 4 — Value Additions

### Reader Experience
| Feature | Description |
|---------|-------------|
| **Reading time estimate** | "5 min read" badge on article cards and article page header. Computed from word count at build time. |
| **Social sharing buttons** | Per-article share buttons: WhatsApp, Twitter/X, Facebook. Uses native share URLs — no third-party SDK. |
| **Related articles** | 2–3 articles from the same category shown at the bottom of every article page. Excludes the current article. |
| **Dark mode toggle** | System-preference-aware dark mode with manual toggle in the header. Persists via `localStorage`. Tailwind `darkMode: 'class'` strategy. |

### Discoverability
| Feature | Description |
|---------|-------------|
| **Pagefind search** | Static full-text search — no backend needed. Runs at build time, served as static files. Search page at `/search`. SearchBar component in header. |
| **RSS feed** | XML feed at `/rss.xml` listing all published articles. Standard RSS 2.0 format for news readers. |
| **Google News sitemap** | Special sitemap at `/google-news-sitemap.xml` for faster Google News indexing. |
| **Google Analytics** | GA4 tracking script loaded via site config. Config key: `googleAnalyticsId`. Empty = disabled. No cookie banner needed for static content-only sites in many regions. |

### Revenue & Retention
| Feature | Description |
|---------|-------------|
| **Newsletter signup** | Email capture form using Brevo (formerly Sendinblue) free tier. Submits to Brevo API. Config key: `brevoListId` + `brevoApiKey`. Empty = component hidden. |
| **Breaking news banner** | Dismissible top-of-page banner for urgent news. Config-driven: `breakingNews.text` + `breakingNews.url`. Empty = banner hidden. Dismissed state persists in `sessionStorage`. |
| **Comment section** | Giscus (GitHub Discussions-based, free, no spam database). Loaded on article pages. Config key: `giscus` object with `repo`, `repoId`, `categoryId`. Empty = hidden. |

### New Config Keys in `src/config/site.ts`
```ts
googleAnalyticsId: '',           // GA4 measurement ID e.g. 'G-XXXXXXXXXX'
breakingNews: {
  text: '',                      // e.g. 'Election results live — tap for updates'
  url: '',                       // e.g. '/election-results-2026'
},
newsletter: {
  brevoListId: '',               // Brevo list ID number as string
  brevoApiKey: '',               // Brevo API key
},
giscus: {
  repo: '',                      // e.g. 'username/news-website'
  repoId: '',
  categoryId: '',
},
```

### New Pages
| Route | Description |
|-------|-------------|
| `/search` | Search results page powered by Pagefind |
| `/rss.xml` | RSS 2.0 feed |
| `/google-news-sitemap.xml` | Google News sitemap |

### New Components
| Component | Props |
|-----------|-------|
| `ReadingTime.astro` | `body: string` |
| `SocialShare.astro` | `title: string, url: string` |
| `RelatedArticles.astro` | `category: string, currentSlug: string` |
| `SearchBar.astro` | _(none — links to /search)_ |
| `NewsletterSignup.astro` | _(none — reads from siteConfig)_ |
| `BreakingNewsBanner.astro` | _(none — reads from siteConfig)_ |
| `Comments.astro` | _(none — reads from siteConfig)_ |
