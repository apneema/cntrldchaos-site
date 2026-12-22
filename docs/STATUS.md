# Status

Last checked: 2026-12-22

## Decisions

- Wordmark: Archivo Condensed Black. Nav and UI: Space Mono. Body: Inter.
- One SoundCloud widget drives the whole tracklist, so only one track plays at a time.
- The intro loader plays on every home page load.
- `www` is the main address; the bare domain redirects to it.
- DNS is managed at Squarespace.

## Open

- [ ] `/about` still shows placeholder bio text on the live site
- [ ] Turn on Enforce HTTPS (GitHub repo → Settings → Pages); http:// does not redirect
- [ ] `/visual` was planned but never built (404)
- [ ] `og:image` is a relative path, so link previews may have no image; needs an absolute URL
- [ ] `glyphs.png` is 860 KB and loads on every page; compress it
- [ ] Patch updates available for astro, lenis and inter; `npm audit` reports 4 moderate issues via svgo
