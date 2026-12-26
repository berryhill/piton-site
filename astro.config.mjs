import { defineConfig } from 'astro/config';
import { agentReadyAssets } from './src/integrations/agentReadyAssets';

const siteUrl = process.env.SITE_URL || 'https://pitonstudio.com';

export default defineConfig({
  site: siteUrl,
  output: 'static',
  trailingSlash: 'never',
  compressHTML: false,
  build: {
    format: 'directory',
  },
  integrations: [agentReadyAssets(siteUrl)],
});
