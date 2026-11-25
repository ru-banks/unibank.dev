import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import devEdit from 'astro-dev-edit';

export default defineConfig({
  site: 'https://unibank.dev',
  output: 'static',
  trailingSlash: 'never',
  integrations: [sitemap(), devEdit()],
  build: {
    inlineStylesheets: 'auto',
  },
  compressHTML: true,
});
