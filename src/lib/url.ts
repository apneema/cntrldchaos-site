// Prefix a site path with the deploy base ('' on cntrldchaos.com, '/cntrldchaos-site' on github.io).
const base = import.meta.env.BASE_URL.replace(/\/$/, '');
export const u = (path: string) => `${base}${path}`;
export const stripBase = (path: string) => path.replace(new RegExp(`^${base}`), '') || '/';
