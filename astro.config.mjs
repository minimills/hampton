// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import { SITE } from './src/config/site.js';

export default defineConfig({
  site: SITE.url,
  output: 'static',
  integrations: [
    sitemap({
      // /styleguide is an internal review page; keep it out of the sitemap.
      filter: (page) => !page.includes('/styleguide'),
    }),
  ],
  vite: { plugins: [tailwindcss()] },
  image: { responsiveStyles: true },
});
