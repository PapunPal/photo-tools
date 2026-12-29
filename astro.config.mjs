import { defineConfig } from 'astro/config';
const site = process.env.SITE_URL?.trim();
if (site) {
  const url = new URL(site);
  if (url.protocol !== 'https:' || url.pathname !== '/' || url.search || url.hash || url.username || url.password) throw new Error('SITE_URL must be an HTTPS origin');
}
export default defineConfig({ output: 'static', trailingSlash: 'always', site: site || undefined });

