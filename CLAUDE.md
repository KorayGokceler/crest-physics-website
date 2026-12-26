# Crest Physics website

Marketing website for Crest Physics, a small company that builds neural models trained on high-fidelity engineering simulations. The homepage design and English copy are in `Ana sayfa (EN).pdf`, which is the source of truth for the look and the wording. The PDF shows one long page; the site splits it into separate pages.

## Stack and commands

Static [Astro](https://astro.build) site, plain CSS, self-hosted IBM Plex fonts, no client-side JavaScript except the contact form's submit script.

- `npm install`: install dependencies
- `npm run dev`: local server at http://localhost:4321/crest-physics-website/
- `npm run build`: build to `dist/`
- Pushing to `main` publishes to https://koraygokceler.github.io/crest-physics-website/ via `.github/workflows/deploy.yml`. In a new copy of the repository, first set Settings > Pages > Source to "GitHub Actions"; the address follows the owner and repository name

Build internal links with `href()` from `src/i18n/index.ts`, because the site is served from a subpath.

Where things live:

- `src/i18n/en.ts`, `src/i18n/tr.ts`: all page copy. Change both together.
- `src/site.ts`: contact form endpoint and validation note path. While null, the form's Send button and the validation note button are inactive.
- `src/pages/[...lang]/`: one file per page, built for both `/` (English) and `/tr/` (Turkish)
- `src/components/Layout.astro`: header, footer and closing band shared by every page
- `src/components/Logo.astro`: the logo, same drawing as Crest Studio; `public/favicon.svg` repeats it
- `src/components/ContactForm.astro`: contact form; posts to the endpoint in `src/site.ts`
- `src/styles/global.css`: all styles

## Why we are building it

High-fidelity solvers are accurate but slow: each sweep takes hours, so engineering teams test fewer design variants than they should. Our models predict fields and quantities of interest quickly across many variants, and teams then confirm the cases that matter with the full solver.

Core message: **"Fast prediction. Solver-verified."** We don't replace the customer's solver, we replace the wait.

The site should:

- Convince engineers in defense and industrial programs that the approach is credible.
- Get them to start a pilot on an unclassified model, book a technical call, or download the validation note (PDF).

## Pages

- Home: hero with mesh figure, evidence strip, timeline (dark band)
- Approach: problem, three steps, physics roadmap (first product, in development, vision)
- Evidence: first validation, model performance, speed
- Security: security and deployment table
- About: team
- Contact: contact form. Contact goes through this form, not an email link.

Every page except Contact ends with the closing call to action.

## Content rules

- Bracketed text such as `[RESULT]`, `[MEASUREMENT]`, `[STATUS]` or `[TITLE]` is missing information. Never invent a value; keep the placeholder and ask. None should remain at launch.
- Keep claims exact. The ~0.2 dB figure is our own full-wave solver against the Austin benchmark (VV), a **solver** result, not a model result.
- Keep what works today, what is in development and what is vision clearly separate. Label illustrative figures as illustrative.
- State known limits and failure cases openly. This honesty is part of the pitch.
- Tone: plain, precise, engineer to engineer. No hype.
- The site is bilingual (English and Turkish). The Turkish copy is a draft translation and needs a founder's review before launch.

## Company status

The founders are Koray Gökçeler and Gökhan Dülger. The PDF misspells the second surname as "Dükger"; do not copy it.

Crest Physics is not a registered company yet (as of 2026-12-25). Do not write "Ltd." or show MERSİS, KEP or a company address. Once it is registered, add the legal details to the footer.

## Visual direction

Restrained, like a technical drawing: thin rules, grid layout, square corners, generous whitespace.

- Colors (sampled from the PDF, approximate): background `#F4F3EF`, light panels `#FAF9F5`, ink and dark band `#121619`. Burnt orange `#C2410C` is the only accent; use it sparingly.
- Type: IBM Plex Sans for headings and body, IBM Plex Mono for small labels and captions (matched by eye to the PDF).
