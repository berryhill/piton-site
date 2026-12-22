import type { APIRoute } from 'astro';
import { SITE_META } from '../data/pitonData';

const ROUTES = ['/', '/capabilities', '/ai-mcp', '/templates', '/quickstart'];

export const GET: APIRoute = ({ site }) => {
  const base = (site?.toString() || SITE_META.siteUrl).replace(/\/$/, '');
  const urls = ROUTES.map(
    (route) => `  <url>\n    <loc>${base}${route === '/' ? '/' : route}</loc>\n  </url>`
  ).join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
