import { defineConfig } from 'astro/config';

// GitHub Pages serves the site at <owner>.github.io/<repository>/. GitHub Actions sets
// GITHUB_REPOSITORY, so the same code works in any copy of the repository.
// With a custom domain, set `site` to it and remove `base`.
const [owner, repo] = (process.env.GITHUB_REPOSITORY ?? 'KorayGokceler/crest-physics-website').split('/');

export default defineConfig({
  site: `https://${owner.toLowerCase()}.github.io`,
  base: `/${repo}`,
  i18n: { defaultLocale: 'en', locales: ['en', 'tr'] },
});
