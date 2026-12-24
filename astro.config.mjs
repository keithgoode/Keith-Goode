import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Staging builds set SITE_URL and PUBLIC_STAGING=true (see .github/workflows/deploy.yml).
const site = process.env.SITE_URL || 'https://keithgoode.com';
const isStaging = process.env.PUBLIC_STAGING === 'true';

export default defineConfig({
  site,
  output: 'static',
  trailingSlash: 'always',
  build: {
    format: 'directory',
    inlineStylesheets: 'always',
  },
  integrations: isStaging ? [] : [sitemap()],
});
