import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://vedicworld.vedabase.cc',
  output: 'static',
  integrations: [
    sitemap({
      filter: page => !/\/(thank-you|404|sonic)\/?$/.test(page),
    }),
  ],
});
