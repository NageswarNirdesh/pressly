import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import mdx from '@astrojs/mdx';
// AFTER — add sitemap import and add it to integrations
import sitemap from '@astrojs/sitemap';
import { siteConfig } from './src/config/site.ts';
export default defineConfig({
  site: siteConfig.url,
  integrations: [tailwind({ applyBaseStyles: false }), mdx(), sitemap()],
  markdown: {
    shikiConfig: {
      theme: 'github-light',
    },
  },
});
