import { defineConfig } from 'astro/config';
import { agentReadyAssets } from './src/integrations/agentReadyAssets';

const siteUrl = process.env.SITE_URL || 'https://pitonstudio.com';

export default defineConfig({
  site: siteUrl,
  output: 'static',
  trailingSlash: 'never',
  build: {
    format: 'directory',
  },
  integrations: [agentReadyAssets(siteUrl)],
});
