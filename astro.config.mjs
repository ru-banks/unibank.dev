import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import devEdit from 'astro-dev-edit';

export default defineConfig({
  site: 'https://unibank.dev',
  output: 'static',
  trailingSlash: 'always',
  integrations: [
    sitemap({
      serialize(item) {
        return {
          ...item,
          url: item.url.endsWith('/') ? item.url : `${item.url}/`,
        };
      },
    }),
    devEdit(),
  ],
  build: {
    inlineStylesheets: 'auto',
  },
  compressHTML: true,
});
