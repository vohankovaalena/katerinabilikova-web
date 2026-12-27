import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

// Adresu webu doplňuje při nasazení GitHub Actions (viz .github/workflows/deploy.yml).
export default defineConfig({
  site: process.env.SITE_URL ?? 'http://localhost:4321',
  base: process.env.BASE_PATH || '/',
  trailingSlash: 'always',
  i18n: { locales: ['cs', 'en'], defaultLocale: 'cs' },
  integrations: [sitemap()],
});
