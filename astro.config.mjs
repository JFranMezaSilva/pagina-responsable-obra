// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Cambia SITE_URL (en Cloudflare > Settings > Build > Variables) cuando tengas dominio.
const site = process.env.SITE_URL || 'https://pagina-responsable-obra.fcomeza-construccion.workers.dev';

export default defineConfig({
  site,
  integrations: [sitemap()],
  build: { inlineStylesheets: 'auto' },
});
