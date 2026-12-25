import { defineConfig } from 'astro/config';

// GitHub Pages serves the site under the repository name.
// With a custom domain, set `site` to it and remove `base`.
export default defineConfig({
  site: 'https://skygok.github.io',
  base: '/crest-physics-website',
  i18n: { defaultLocale: 'en', locales: ['en', 'tr'] },
});
