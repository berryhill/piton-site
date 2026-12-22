import type { APIRoute } from 'astro';
import { SITE_META } from '../data/pitonData';

export const GET: APIRoute = ({ site }) => {
  const base = (site?.toString() || SITE_META.siteUrl).replace(/\/$/, '');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url>\n    <loc>${base}/</loc>\n  </url>\n  <url>\n    <loc>${base}/terms</loc>\n  </url>\n</urlset>\n`;
  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
