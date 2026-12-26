import type { APIRoute } from 'astro';
import { SITE_META, WORKBENCH_SLIDES, WORKFLOW_SPOTLIGHTS } from '../data/pitonData';

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export const GET: APIRoute = ({ site }) => {
  const base = (site?.toString() || SITE_META.siteUrl).replace(/\/$/, '');
  const lastmod = new Date().toISOString().slice(0, 10);

  const uniqueImages = new Map<string, { title: string; caption: string }>();
  uniqueImages.set('/images/og-piton-studio.jpg', {
    title: `${SITE_META.brand} — 3D CAD for Humans & AI Agents`,
    caption:
      'Open-source, local-first OpenCASCADE 3D CAD, SE(3) assemblies, structural framing, MEP, and LiDAR terrain with native MCP and CLI tools.',
  });
  for (const slide of WORKBENCH_SLIDES) {
    uniqueImages.set(slide.image, {
      title: `${SITE_META.brand} — ${slide.captionTitle}`,
      caption: slide.captionBody,
    });
  }
  for (const wf of WORKFLOW_SPOTLIGHTS) {
    uniqueImages.set(wf.image, {
      title: `${SITE_META.brand} — ${wf.title}`,
      caption: wf.summary,
    });
  }

  const imageNodes = [...uniqueImages.entries()]
    .map(
      ([imgPath, meta]) => `    <image:image>
      <image:loc>${escapeXml(`${base}${imgPath}`)}</image:loc>
      <image:title>${escapeXml(meta.title)}</image:title>
      <image:caption>${escapeXml(meta.caption)}</image:caption>
    </image:image>`
    )
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
  <url>
    <loc>${base}/</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
${imageNodes}
  </url>
  <url>
    <loc>${base}/terms</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.5</priority>
  </url>
  <url>
    <loc>${base}/get-started.md</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.85</priority>
  </url>
  <url>
    <loc>${base}/llms.txt</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>${base}/llms-full.txt</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>
</urlset>
`;
  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
