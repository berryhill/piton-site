import { defineConfig } from 'astro/config';

const siteUrl = process.env.SITE_URL || 'https://piton.studio';

export default defineConfig({
  site: siteUrl,
  output: 'static',
  trailingSlash: 'never',
  build: {
    format: 'directory',
  },
});
