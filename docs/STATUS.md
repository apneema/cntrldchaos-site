# Status

Last checked: 2026-12-22

## Decisions

- Type: the wordmark is CNTRL Bias, an original sliced typeface drawn for this site (`src/fonts/`), in lowercase. Everything else is Space Mono (400 and 700).
- The homepage tagline is only `//néant vivant`. `//perpetual study` and `//wavelengths dissected` are saved for the about page.
- One SoundCloud widget drives the whole tracklist, so only one track plays at a time.
- The intro plays on every home page load: eye logo, then wordmark, then the rest of the site.
- `www` is the main address; the bare domain redirects to it.
- DNS is managed at Squarespace. HTTPS is enforced in GitHub Pages.
- Original background art is `artwork/glyphs.png`; the site serves compressed copies from `public/images/`.
- Link previews use `public/images/share.jpg` (1200×630).

## Open

- [ ] `/about` still shows placeholder bio text on the live site. Work in `//perpetual study` and `//wavelengths dissected` when the bio is written
- [ ] `/visual` was planned but never built (404)
- [ ] Patch updates available for astro, lenis and inter; `npm audit` reports 4 moderate issues via svgo
