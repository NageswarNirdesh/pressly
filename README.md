# News Website

A production-ready static news website built with Astro, Tailwind CSS, and Decap CMS. Hosted free on Cloudflare Pages.

---

## For the client: How to post articles

1. Go to `https://your-site.pages.dev/admin`
2. Log in with your GitHub account (you will be invited once)
3. Click **New Article** in the sidebar
4. Fill in the fields:
   - **Title** — the article headline
   - **Date** — pick today's date
   - **Category** — select from the list (Politics, Technology, Business, Sports, Health, Entertainment, World, Local)
   - **Excerpt** — a 1–2 sentence summary shown on listing pages
   - **Featured Image** — upload a photo (JPG or PNG, minimum 800×450px recommended)
   - **YouTube Video ID** — optional. Paste only the ID from the URL, e.g. `dQw4w9WgXcQ` from `https://www.youtube.com/watch?v=dQw4w9WgXcQ`
   - **Draft** — check this to save without publishing; uncheck to go live
   - **Body** — write the article using the rich-text editor
5. Click **Publish**. The article will appear on the site within 2–3 minutes.

---

## For developers: Local development

### Prerequisites
- Node 18.17.1+ (this project) or Node 22+ (production machine)
- Git

### Setup

```bash
git clone <your-repo>
cd news-website
npm install
npm run dev
```

The dev server runs at `http://localhost:4321`.

### Available commands

| Command | What it does |
|---------|-------------|
| `npm run dev` | Start dev server with hot reload |
| `npm run build` | Build production static files to `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run check` | Run Astro TypeScript checks |
| `npm run test` | Run unit tests |
| `npm run test:unit` | Run unit tests (Vitest) |
| `npm run test:unit:watch` | Run unit tests in watch mode |
| `npm run test:e2e` | Run E2E + accessibility tests (Playwright) |
| `npm run test:e2e:ui` | Run Playwright in interactive UI mode |

### Running E2E tests

E2E tests require a production build:

```bash
npm run build        # build first
npm run test:e2e     # then test
```

Playwright browsers must be installed once:

```bash
npx playwright install
```

---

## Rebranding for a new client

All client-specific values live in one file: [src/config/site.ts](src/config/site.ts)

Edit only that file:

```ts
export const siteConfig = {
  name: 'Client Name',           // appears in header, footer, SEO
  tagline: 'Their tagline',
  description: 'Meta description for search engines',
  url: 'https://clientsite.pages.dev',
  logoText: 'Client Name',       // text shown if no logo image
  logo: '/logo.png',             // optional: path to logo image in public/
  footerText: '© 2026 Client Name. All rights reserved.',
  contactEmail: 'hello@client.com',
  adsPublisherId: 'ca-pub-XXXXXXXXXXXXXXXX',  // leave empty to hide ads
  defaultAuthor: 'Editorial Team',
  articlesPerPage: 6,
  social: {
    twitter: 'https://twitter.com/handle',   // leave empty to hide icon
    facebook: '',
    instagram: '',
  },
  nav: [
    { label: 'Home', href: '/' },
    { label: 'Articles', href: '/articles/1' },
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' },
  ],
};
```

No other files need to change.

---

## Deployment to Cloudflare Pages

1. Push the repo to GitHub
2. In Cloudflare Pages dashboard: **Create a project** → connect GitHub repo
3. Build settings:
   - **Build command:** `npm run build`
   - **Output directory:** `dist`
   - **Node version:** `18` (or `22` on production machine)
4. Add environment variables (from `.env.example`):
   - `GITHUB_CLIENT_ID`
   - `GITHUB_CLIENT_SECRET`
   - `PUBLIC_SITE_URL`
5. Deploy

After deployment, set up Decap CMS OAuth:
- In GitHub: Settings → Developer settings → OAuth Apps → New OAuth App
- Authorization callback URL: `https://your-site.pages.dev/admin/`

---

## Upgrading to Node 22 (production machine)

On the Node 22 production machine, upgrade to Astro 7+ for the latest security fixes:

```bash
npm audit fix --force   # upgrades Astro and fixes CVEs
npm run build           # verify build still works
```

Also re-enable the sitemap in [astro.config.mjs](astro.config.mjs):

```js
import sitemap from '@astrojs/sitemap';
// add sitemap() to integrations array
```

---

## Project structure

```
src/
  config/site.ts      ← ONLY file to edit when rebranding
  components/         ← UI components (Header, Footer, ArticleCard, etc.)
  pages/              ← Routes (index, [slug], articles/[page], category/...)
  content/articles/   ← MDX article files (managed by Decap CMS)
  layouts/            ← BaseLayout wrapping all pages
  types/index.ts      ← Shared TypeScript interfaces
  utils/              ← date, slug, article utility functions
  styles/global.css   ← Tailwind base + utility classes
public/
  _headers            ← Cloudflare security headers + cache rules
  admin/              ← Decap CMS admin UI
  images/articles/    ← Article featured images
  favicon.svg
tests/
  unit/               ← Vitest unit tests (utils)
  e2e/                ← Playwright E2E + accessibility tests
```
