import { defineConfig } from 'astro/config';

// BASE_PATH is set by the deploy workflow: '' once cntrldchaos.com is connected,
// '/cntrldchaos-site' while the site only lives at apneema.github.io.
export default defineConfig({
  site: 'https://www.cntrldchaos.com',
  base: process.env.BASE_PATH || '/',
});
