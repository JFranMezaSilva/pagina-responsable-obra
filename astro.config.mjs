// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Cambia SITE_URL (en Cloudflare Pages > Settings > Variables) cuando tengas dominio.
const site = process.env.SITE_URL || 'https://pagina-responsable-obra.pages.dev';

export default defineConfig({
  site,
  integrations: [sitemap()],
  build: { inlineStylesheets: 'auto' },
});
