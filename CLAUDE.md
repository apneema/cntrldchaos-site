# cntrldchaos.com

Portfolio site for cntrldchaos (audio/visual project, hypnotic techno). Static Astro site
with GSAP + Lenis, hosted on GitHub Pages. It replaced a Framer site in December 2026.

## Commands

- `npm ci` installs the locked dependencies
- `npm run dev` serves http://localhost:4321
- `npm run build` writes `dist/`. There is no test suite, so this plus a look in the browser is the check.

## Deploying

Every push to `main` goes live at https://www.cntrldchaos.com via `.github/workflows/deploy.yml`.
Work on a branch and merge only when the change is ready to be public. The repo is public.

## Where things are

- `src/data/tracks.js`: audio page content. Titles are `artist · name`; the ` · ` separator is parsed.
- `src/pages/`: `index`, `audio` (includes the SoundCloud widget player script), `about`
- `src/layouts/Base.astro`: head/meta, intro loader, nav, glyph background, footer
- `src/scripts/animations.js`: all GSAP and Lenis code
- `src/styles/global.css`: all styles; design tokens are in `:root`
- `docs/STATUS.md`: open work and past decisions

## Conventions

- Wrap internal links and image paths in `u()` from `src/lib/url.ts`, so they work under a base path.
- `data-reveal`, `data-line`, `data-wordmark` and `data-parallax` attributes opt elements into animations.
- Keep `prefers-reduced-motion` working when adding motion.
- Labels use the `//lowercase` style. Black, white and gray only.
- Keep video out of the repo; embed it instead.
