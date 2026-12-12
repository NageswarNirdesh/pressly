/**
 * SITE CONFIGURATION — edit this file only to rebrand for a new client.
 * No component or page should hardcode any of these values.
 */
export const siteConfig = {
  // ── Identity ──────────────────────────────────────────────────────────────
  name: 'News Hub',
  tagline: 'Your trusted source for the latest news',
  description: 'Stay informed with breaking news, in-depth articles, and analysis.',

  // ── URLs ──────────────────────────────────────────────────────────────────
  // Update this to your Cloudflare Pages URL or custom domain
  url: 'https://news-hub.pages.dev',

  // ── Branding ──────────────────────────────────────────────────────────────
  // Set `logo` to an image path in /public/images/ to show a logo image.
  // Leave empty to show `logoText` as plain text instead.
  logo: '',
  logoText: 'News Hub',

  // ── Footer ────────────────────────────────────────────────────────────────
  footerText: `© ${new Date().getFullYear()} News Hub. All rights reserved.`,

  // ── Contact ───────────────────────────────────────────────────────────────
  contactEmail: 'contact@newshub.com',

  // ── Google Analytics ──────────────────────────────────────────────────────
  // GA4 Measurement ID, e.g. 'G-XXXXXXXXXX'. Leave empty to disable.
  googleAnalyticsId: '',

  // ── Breaking News Banner ──────────────────────────────────────────────────
  // Set text to show a dismissible top banner. Leave text empty to hide it.
  breakingNews: {
    text: '',
    url: '',
  },

  // ── Newsletter (Brevo) ────────────────────────────────────────────────────
  // Both must be set to show the signup form. Leave empty to hide it.
  newsletter: {
    brevoListId: '',
    brevoApiKey: '',
  },

  // ── Comments (Giscus) ─────────────────────────────────────────────────────
  // All three must be set to enable comments on article pages.
  // Get these from https://giscus.app after enabling GitHub Discussions.
  giscus: {
    repo: '',
    repoId: '',
    categoryId: '',
  },

  // ── Google AdSense ────────────────────────────────────────────────────────
  // Replace with your actual Publisher ID: ca-pub-XXXXXXXXXXXXXXXXXX
  // Leave empty to hide ad slots entirely
  adsPublisherId: '',

  // Individual ad unit slot IDs — get these from your AdSense dashboard
  // after creating three ad units (one per placement below)
  adSlots: {
    'homepage-top':    '0000000001',  // ← replace with real slot ID
    'article-top':     '0000000002',  // ← replace with real slot ID
    'article-bottom':  '0000000003',  // ← replace with real slot ID
  },

  // ── Defaults ──────────────────────────────────────────────────────────────
  defaultAuthor: 'Editorial Team',
  articlesPerPage: 6,

  // ── Social (optional — leave empty to hide) ───────────────────────────────
  social: {
    twitter: '',
    facebook: '',
    instagram: '',
  },

  // ── Navigation ────────────────────────────────────────────────────────────
  nav: [
    { label: 'Home',       href: '/' },
    { label: 'Articles',   href: '/articles/1' },
    { label: 'About',      href: '/about' },
    { label: 'Contact',    href: '/contact' },
  ],
} as const;

export type SiteConfig = typeof siteConfig;
