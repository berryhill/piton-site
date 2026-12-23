import type { APIRoute } from 'astro';
import {
  CORE_DOMAINS,
  MCP_TOOLS,
  SITE_META,
  SUPPORTED_HARNESSES,
  WORKFLOW_SPOTLIGHTS,
} from '../data/pitonData';

export const GET: APIRoute = ({ site }) => {
  const base = (site?.toString() || SITE_META.siteUrl).replace(/\/$/, '');

  const lines: string[] = [
    `# ${SITE_META.brand}`,
    '',
    `> Open-source, local-first 3D CAD, SE(3) assembly, architectural/structural/MEP, and LiDAR terrain engineering workbench that runs on your own machine and plugs natively into your existing AI coding harnesses (${SUPPORTED_HARNESSES.join(', ')}) via ${MCP_TOOLS.length} typed MCP and CLI tools.`,
    '',
    'Piton Studio combines an exact OpenCASCADE (OCCT) B-rep geometry kernel, a closed-loop 3D SE(3) mate solver, a 100-meter architectural/structural/MEP engine, and a GeoTIFF LiDAR terrain engine with immutable local SQLite project history. Every AI edit previews cleanly (`propose -> inspect -> commit`), and all outputs are review-only.',
    '',
    '## Key Links',
    '',
    `- [Homepage & Live Workbench Tour](${base}/): Full overview, 12 capability previews, live agent-to-CAD loop, and ${MCP_TOOLS.length} MCP/CLI tool reference.`,
    `- [Full LLM Reference (llms-full.txt)](${base}/llms-full.txt): Complete plain-Markdown specification of all 12 capabilities, 14 SE(3) mate types, 4 in-workbench workflows, all ${MCP_TOOLS.length} MCP/CLI tools, and FAQ.`,
    `- [Terms of Service](${base}/terms): Legal terms, open-source vs. commercial engine boundaries, local-first data ownership, and review-only engineering disclaimer.`,
    `- [XML Sitemap](${base}/sitemap.xml): Canonical URLs and workbench image index.`,
    `- [Pre-Open-Source Beta Discord](${SITE_META.discordInvite}): Join the pre-open-source beta testing program for early local builds and repository access.`,
    '',
    '## Core Capabilities (12)',
    '',
    ...CORE_DOMAINS.map((d) => `- **${d.index} — ${d.title}:** ${d.summary}`),
    '',
    '## In-Workbench Workflows',
    '',
    ...WORKFLOW_SPOTLIGHTS.map((w) => `- **${w.title}:** ${w.summary}`),
    '',
    '## Supported AI Coding Harnesses',
    '',
    `- ${SUPPORTED_HARNESSES.join(', ')} — connected via \`piton-mcp\` (JSON-RPC MCP server) and the \`piton\` CLI using your own models and subscriptions.`,
    '',
    '## Open File Formats & Local Ownership',
    '',
    '- **CAD & OpenBIM:** Native STEP AP214 (import & export), OpenBIM `.ifc` import (`IfcDoor`/`IfcWindow` + mateable datum planes), `.stl`, `.3mf`, `.glb`, `.obj`.',
    '- **Drawings & 3D Print:** ISO A3 Third-Angle 4-view & 6-view SVG/PDF drawings with BOM & Tube Cut Lists, plus scale-down (`1:1`, `1:10`, `1:20`, `1:40`) `.3mf` Print Plates and `.stl` kits.',
    '- **Geospatial:** Bare-earth GeoTIFF DTMs, orthophotos (e.g., public-domain USGS 3DEP & NAIP), and WGS84 GeoJSON parcel polygons.',
    '- **Data Custody:** Local SQLite WAL project history and portable `.piton-custody.json` backups on your own machine—zero cloud lock-in and zero training on your local CAD files.',
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
