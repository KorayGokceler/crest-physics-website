# Crest Physics website

Marketing website for Crest Physics, a small company that builds neural models trained on high-fidelity engineering simulations. The homepage design and English copy are in `Ana sayfa (EN).pdf`, which is the source of truth for both.

## Stack and commands

Static [Astro](https://astro.build) site, plain CSS, self-hosted IBM Plex fonts, no client-side JavaScript.

- `npm install`: install dependencies
- `npm run dev`: local server at http://localhost:4321/crest-physics-website/
- `npm run build`: build to `dist/`
- Pushing to `main` publishes to https://skygok.github.io/crest-physics-website/ via `.github/workflows/deploy.yml`

Internal links must use the `base` prefix from `Home.astro`, because the site is served from a subpath.

Where things live:

- `src/i18n/en.ts`, `src/i18n/tr.ts`: all page copy. Change both together.
- `src/site.ts`: contact email and validation note path. While null, the closing buttons are inactive.
- `src/components/Home.astro`: the homepage, shared by `/` (English) and `/tr/` (Turkish)
- `src/styles/global.css`: all styles

## Why we are building it

High-fidelity solvers are accurate but slow: each sweep takes hours, so engineering teams test fewer design variants than they should. Our models predict fields and quantities of interest quickly across many variants, and teams then confirm the cases that matter with the full solver.

Core message: **"Fast prediction. Solver-verified."** We don't replace the customer's solver, we replace the wait.

The site should:

- Convince engineers in defense and industrial programs that the approach is credible.
- Get them to start a pilot on an unclassified model, book a technical call, or download the validation note (PDF).

## Homepage sections, in order

1. Header: Approach, Evidence, Security, About, EN / TR switch, "Talk to an engineer"
2. Hero: headline, two CTAs, illustrative mesh/field figure
3. Evidence strip: first validation, model performance, speed
4. Problem and three steps: geometry and mesh, neural prediction, solver verification
5. Timeline (dark band): slide rule, electronic computers, finite elements, solvers that learn physics
6. Security and deployment
7. Physics roadmap: electromagnetics (first product), more electromagnetic problems (in development), structural/thermal/fluid (vision)
8. Team
9. Closing CTA, then footer with company details

## Content rules

- Bracketed text such as `[RESULT]`, `[MEASUREMENT]`, `[STATUS]` or `[SURNAME]` is missing information. Never invent a value; keep the placeholder and ask. None should remain at launch.
- Keep claims exact. The ~0.2 dB figure is our own full-wave solver against the Austin benchmark (VV), a **solver** result, not a model result.
- Keep what works today, what is in development and what is vision clearly separate. Label illustrative figures as illustrative.
- State known limits and failure cases openly. This honesty is part of the pitch.
- Tone: plain, precise, engineer to engineer. No hype.
- The site is bilingual (English and Turkish). The Turkish copy is a draft translation and needs a founder's review before launch.

## Visual direction

Restrained, like a technical drawing: thin rules, grid layout, square corners, generous whitespace.

- Colors (sampled from the PDF, approximate): background `#F4F3EF`, light panels `#FAF9F5`, ink and dark band `#121619`. Burnt orange `#C2410C` is the only accent; use it sparingly.
- Type: IBM Plex Sans for headings and body, IBM Plex Mono for small labels and captions (matched by eye to the PDF).
