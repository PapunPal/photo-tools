import type { APIRoute } from 'astro';
import { tools } from '../data/tools';
export const prerender = true;
export const GET: APIRoute = ({ site }) => {
  if (!site) return new Response('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"></urlset>', { headers: { 'Content-Type': 'application/xml' } });
  const paths = ['/', '/about/', '/privacy/', '/contact/', ...tools.map(t => '/' + t.slug + '/')];
  const escape = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const urls = paths.map(path => '<url><loc>' + escape(new URL(path, site).href) + '</loc></url>').join('');
  return new Response('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + urls + '</urlset>', { headers: { 'Content-Type': 'application/xml' } });
};

