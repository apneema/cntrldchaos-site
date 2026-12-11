# cntrldchaos.com

Static site for cntrldchaos, built with [Astro](https://astro.build), [GSAP](https://gsap.com) and [Lenis](https://lenis.darkroom.engineering). Hosted on GitHub Pages; every push to `main` deploys automatically.

## Run it locally

```bash
npm install
npm run dev     # http://localhost:4321
```

## Common edits

- **Add a SoundCloud track or mix:** `src/data/tracks.js`. Paste the share link and a title.
- **Home page copy:** `src/pages/index.astro`
- **Nav, background, footer, intro loader:** `src/layouts/Base.astro`
- **Animations:** `src/scripts/animations.js`
- **Styles:** `src/styles/global.css`
- **Images:** `public/images/`
