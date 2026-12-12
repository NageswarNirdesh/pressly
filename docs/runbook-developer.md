# Developer Runbook
## Setting up and deploying the news website on a new machine

---

## What this covers

You built this website on your old machine (Node 18). This runbook walks you through cloning it on a new machine (Node 22), deploying to Cloudflare Pages, setting up the admin login for your client, and customising it with their brand.

---

## Step 1 — Set up the new machine

Install these before you start:

- **Node.js 22** → https://nodejs.org (pick the LTS version)
- **Git** → https://git-scm.com
- **npm** comes bundled with Node — no separate install needed

Verify everything installed correctly:
```bash
node --version    # should say v22.x.x
npm --version     # should say 10.x.x or higher
git --version     # should say git version 2.x.x
```

---

## Step 2 — Get the code onto the new machine

### Option A — From GitHub (recommended)
```bash
git clone https://github.com/YOUR-USERNAME/news-website.git
cd news-website
```

### Option B — From a USB / shared folder
Copy the entire `news website` folder to the new machine, then open a terminal inside it.

> **Important:** Do NOT copy the `node_modules` folder — it is too large and will be regenerated.

---

## Step 3 — Install dependencies

```bash
npm install
```

This downloads all packages. Takes about 1–2 minutes.

---

## Step 4 — Run locally to verify everything works

```bash
npm run dev
```

Open your browser at `http://localhost:4321` — you should see the news website with 3 sample articles.

Press `Ctrl+C` to stop the dev server when done.

---

## Step 5 — Fix security vulnerabilities (Node 22 only step)

On Node 22 you can upgrade to the latest Astro which fixes known security issues:

```bash
npm audit fix --force
npm run build
```

If the build succeeds, you are good. If anything breaks, run:
```bash
git checkout package.json package-lock.json
npm install
```
...and skip this step (the site is still safe on Cloudflare's CDN).

---

## Step 6 — Re-enable the sitemap (Node 22 only step)

The sitemap was disabled because it was incompatible with the old setup. On Node 22 you can turn it back on.

Open `astro.config.mjs` and change:

```js
// BEFORE
import { siteConfig } from './src/config/site.ts';
export default defineConfig({
  site: siteConfig.url,
  integrations: [tailwind({ applyBaseStyles: false }), mdx()],
  ...
```

```js
// AFTER — add sitemap import and add it to integrations
import sitemap from '@astrojs/sitemap';
import { siteConfig } from './src/config/site.ts';
export default defineConfig({
  site: siteConfig.url,
  integrations: [tailwind({ applyBaseStyles: false }), mdx(), sitemap()],
  ...
```

Then run `npm run build` to confirm it still builds.

---

## Step 7 — Customise for the client

Open `src/config/site.ts` — this is the **only file you need to edit** for rebranding.

```ts
export const siteConfig = {
  name: 'Your Client Name',               // ← change this
  tagline: 'Their tagline here',          // ← change this
  description: 'A short description for Google search results',  // ← change this
  url: 'https://clientsite.pages.dev',    // ← change this after Cloudflare setup
  logoText: 'Client Name',               // ← shown if no logo image
  logo: '',                              // ← put '/logo.png' here if they have a logo
  footerText: '© 2026 Client Name. All rights reserved.',  // ← change this
  contactEmail: 'contact@clientsite.com', // ← change this
  adsPublisherId: '',                     // ← paste Google AdSense publisher ID here (or leave blank to hide ads)
  ...
```

Save the file. Run `npm run build` to verify no errors.

---

## Step 8 — Push the code to GitHub

If the code is not on GitHub yet:

1. Go to https://github.com and create a **New repository** (name it `news-website`, set it to **Private**)
2. Copy the repo URL (looks like `https://github.com/YOUR-USERNAME/news-website.git`)
3. Run these commands:

```bash
git remote add origin https://github.com/YOUR-USERNAME/news-website.git
git branch -M main
git push -u origin main
```

---

## Step 9 — Deploy to Cloudflare Pages

1. Go to https://dash.cloudflare.com
2. Click **Workers & Pages** → **Create application** → **Pages** → **Connect to Git**
3. Select your GitHub repository
4. Set build settings:

   | Setting | Value |
   |---------|-------|
   | Framework preset | None (leave blank) |
   | Build command | `npm run build` |
   | Build output directory | `dist` |
   | Node.js version | `22` |

5. Click **Save and Deploy**
6. Wait about 2 minutes — Cloudflare will give you a URL like `https://news-website-abc.pages.dev`

---

## Step 10 — Set environment variables in Cloudflare

In your Cloudflare Pages project → **Settings** → **Environment variables** → **Add variable**:

| Variable name | Value |
|---------------|-------|
| `PUBLIC_SITE_URL` | `https://your-site.pages.dev` |
| `GITHUB_CLIENT_ID` | (get this from Step 11) |
| `GITHUB_CLIENT_SECRET` | (get this from Step 11) |

---

## Step 11 — Set up admin login (Decap CMS OAuth)

This lets your client log in to `/admin` with their GitHub account.

**Create a GitHub OAuth App:**

1. Go to https://github.com/settings/developers
2. Click **OAuth Apps** → **New OAuth App**
3. Fill in:
   - **Application name:** `News Website Admin`
   - **Homepage URL:** `https://your-site.pages.dev`
   - **Authorization callback URL:** `https://your-site.pages.dev/admin/`
4. Click **Register application**
5. Copy the **Client ID** — paste it into Cloudflare env variable `GITHUB_CLIENT_ID`
6. Click **Generate a new client secret** — paste it into `GITHUB_CLIENT_SECRET`

**Invite the client to the GitHub repo:**

1. Go to your GitHub repo → **Settings** → **Collaborators** → **Add people**
2. Enter the client's GitHub username or email
3. Set their role to **Write** (so they can commit articles through the CMS)

---

## Step 12 — Set up Google AdSense

AdSense is already wired into the site. When `adsPublisherId` is empty, the ad slots show a plain "Advertisement" placeholder. Once you fill in real IDs, live ads appear automatically.

### 12a — Apply for Google AdSense

1. Go to https://adsense.google.com and sign in with a Google account (the client's or yours)
2. Click **Get started** → enter the website URL → click **Save and continue**
3. Google will review the site — this takes **1–3 days** (sometimes longer)
4. Once approved, you'll see your **Publisher ID** at the top of the AdSense dashboard. It looks like:
   ```
   ca-pub-1234567890123456
   ```

### 12b — Create three ad units

You need one ad unit for each placement on the site:

1. In AdSense → **Ads** → **By ad unit** → **Display ads** → **Create new ad unit**
2. Create three units, one at a time:

   | Ad unit name | Placement on the site |
   |--------------|----------------------|
   | `Homepage Top` | Banner shown at the top of the homepage |
   | `Article Top` | Above the article content |
   | `Article Bottom` | Below the article content |

3. For each unit, select **Responsive** size and click **Create**
4. Copy the **ad slot ID** (a number like `1234567890`) shown after creation

### 12c — Add the IDs to the site config

Open `src/config/site.ts` and fill in:

```ts
adsPublisherId: 'ca-pub-1234567890123456',   // ← your Publisher ID

adSlots: {
  'homepage-top':   '1111111111',   // ← Homepage Top slot ID
  'article-top':    '2222222222',   // ← Article Top slot ID
  'article-bottom': '3333333333',   // ← Article Bottom slot ID
},
```

Then push to GitHub — Cloudflare will redeploy and ads will go live.

### 12d — Verify ads are loading

After deploy, open the homepage and right-click → **Inspect** → **Network** tab.  
Search for `pagead2` — you should see a request to Google's ad server.  
Ads may not show on day one (Google needs time to fill inventory) — this is normal.

> **Note:** Never click your own ads — Google will ban the account.

---

## Step 13 — Set up Phase 4 value-addition features

All features below are already built into the site. They are **off by default** (empty config = hidden). Enable them by filling in the relevant keys in `src/config/site.ts`.

---

### Dark mode
Already works out of the box — no config needed. Visitors see a moon/sun toggle in the header. Preference is saved per browser.

---

### Google Analytics (GA4)

1. Go to https://analytics.google.com → create a new **GA4 Property**
2. Under **Data Streams** → **Web** → enter the site URL
3. Copy the **Measurement ID** (looks like `G-XXXXXXXXXX`)
4. Open `src/config/site.ts`:
   ```ts
   googleAnalyticsId: 'G-XXXXXXXXXX',
   ```
5. Push to deploy. Stats appear in Analytics within 24–48 hours.

---

### Breaking news banner

Shows a dismissible red banner at the top of every page. Useful for election results, urgent news, etc.

```ts
breakingNews: {
  text: 'Breaking: City council votes on new budget — live updates',
  url: '/city-council-budget-vote',   // leave empty for no link
},
```

Clear both fields (empty strings) when the news is no longer breaking.

---

### Newsletter signup (Brevo)

1. Go to https://www.brevo.com and create a free account (up to 300 emails/day free)
2. Create a **Contact List** — note the **List ID** (a number)
3. Go to **Account** → **SMTP & API** → **API Keys** → create a new key
4. Open `src/config/site.ts`:
   ```ts
   newsletter: {
     brevoListId: '3',               // ← your list ID number
     brevoApiKey: 'xkeysib-...',     // ← your API key
   },
   ```
5. Push to deploy. The signup form appears on the homepage.

> **Important:** The API key is embedded in the client-side HTML. Use a **restricted key** in Brevo (Contacts write permission only) so it cannot be misused.

---

### Comments (Giscus)

Giscus uses GitHub Discussions as a comment store — free, no spam database.

**Prerequisites:** The GitHub repo must have Discussions enabled.

1. Go to your GitHub repo → **Settings** → **Features** → tick **Discussions**
2. Go to https://giscus.app
3. Enter your repo name → choose a Discussion category (e.g. "General")
4. Copy the three values it generates
5. Open `src/config/site.ts`:
   ```ts
   giscus: {
     repo: 'your-username/news-website',
     repoId: 'R_...',
     categoryId: 'DIC_...',
   },
   ```
6. Push to deploy. A comment section appears below every article.

---

### Search (Pagefind)

Search is already built in — it runs automatically every time you build:

```bash
npm run build   # builds site AND runs Pagefind indexing
```

The search page is at `/search`. The SearchBar in the header links to it.

**No extra setup needed.** It just works.

---

### RSS feed

Available at `/rss.xml` automatically after any deploy. No setup needed.

Add this to the site's `<head>` for auto-discovery (optional — currently not added):
```html
<link rel="alternate" type="application/rss+xml" title="Site Name" href="/rss.xml">
```

---

### Google News sitemap

Available at `/google-news-sitemap.xml` after deploy. No setup needed.

To submit to Google News:
1. Go to https://search.google.com/search-console
2. Add the site → verify ownership
3. Submit `/google-news-sitemap.xml` as a sitemap

---

## Step 14 — Add a custom domain (when the client buys one)

In Cloudflare Pages → your project → **Custom domains** → **Set up a custom domain**

Enter their domain (e.g. `www.clientsite.com`) and follow the DNS instructions.

After adding the domain, update `url` in `src/config/site.ts`:
```ts
url: 'https://www.clientsite.com',
```
Then push to GitHub — Cloudflare will auto-redeploy.

---

## Step 15 — Run tests to confirm everything is working

```bash
# Unit tests (no server needed)
npm run test

# E2E tests (needs build first + browser install)
npx playwright install   # one-time setup
npm run build
npm run test:e2e
```

All tests should pass before handing off to the client.

---

## Quick reference — commands you'll use most

| Command | When to use |
|---------|------------|
| `npm run dev` | Daily development, see changes live |
| `npm run build` | Before deploying, check for errors |
| `npm run check` | Check TypeScript for errors |
| `npm run test` | Run all unit tests |
| `npm run test:e2e` | Run browser tests (needs build first) |
| `git add . && git commit -m "..."` | Save a change |
| `git push` | Deploy to Cloudflare (auto-triggers rebuild) |

---

## Troubleshooting

**Build fails after `npm audit fix --force`**
→ Run `git checkout package.json package-lock.json && npm install` to undo the upgrade.

**Admin page at `/admin` shows an error**
→ Check that GitHub OAuth App callback URL ends with `/admin/` (trailing slash required).
→ Check that `GITHUB_CLIENT_ID` and `GITHUB_CLIENT_SECRET` are set in Cloudflare env variables.

**Images not showing**
→ Make sure image files are in `public/images/articles/` and the filename in the article frontmatter matches exactly (case-sensitive).

**Articles not appearing after the client posts**
→ Cloudflare Pages rebuilds automatically on every GitHub commit. Wait 2–3 minutes after the client publishes.
