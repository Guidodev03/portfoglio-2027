import { defineConfig, fontProviders } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  // Serve per canonical, hreflang, Open Graph e sitemap.
  site: 'https://guidoverini.com',
  trailingSlash: 'always',
  // Inter è servito dal sito: nessuna richiesta a Google Fonts e niente CSS esterno che blocca il rendering.
  fonts: [
    {
      provider: fontProviders.local(),
      name: 'Inter',
      cssVariable: '--font-inter',
      fallbacks: ['system-ui', 'sans-serif'],
      options: { variants: [{ weight: '400 700', style: 'normal', src: ['./src/assets/fonts/inter-latin.woff2'] }] },
    },
  ],
  integrations: [
    sitemap({
      // La radice è solo lo smistamento per lingua (x-default): non va nella sitemap.
      filter: (page) => new URL(page).pathname !== '/',
      i18n: { defaultLocale: 'it', locales: { it: 'it', es: 'es', en: 'en' } },
    }),
  ],
});
