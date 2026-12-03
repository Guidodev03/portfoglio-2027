import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  // TODO: il tuo dominio. Serve per canonical, hreflang, Open Graph e sitemap.
  site: 'https://guidoverini.com',
  trailingSlash: 'always',
  integrations: [
    sitemap({
      // La radice è solo lo smistamento per lingua (x-default): non va nella sitemap.
      filter: (page) => new URL(page).pathname !== '/',
      i18n: { defaultLocale: 'it', locales: { it: 'it', es: 'es', en: 'en' } },
    }),
  ],
});
