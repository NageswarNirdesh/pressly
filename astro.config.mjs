import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import mdx from '@astrojs/mdx';
import { siteConfig } from './src/config/site.ts';
export default defineConfig({
  site: siteConfig.url,
  integrations: [tailwind({ applyBaseStyles: false }), mdx()],
  markdown: {
    shikiConfig: {
      theme: 'github-light',
    },
  },
});
