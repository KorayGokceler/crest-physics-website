import { defineConfig } from 'astro/config';

// Set `site` to the real domain once it is known.
export default defineConfig({
  i18n: { defaultLocale: 'en', locales: ['en', 'tr'] },
});
