import type { APIRoute } from 'astro';
import {
  CORE_DOMAINS,
  MATE_GROUPS,
  MCP_TOOLS,
  SITE_META,
  SUPPORTED_HARNESSES,
  WORKFLOW_SPOTLIGHTS,
} from '../data/pitonData';

function htmlToMd(input: string): string {
  return input
    .replace(/<strong>(.*?)<\/strong>/g, '**$1**')
    .replace(/<code>(.*?)<\/code>/g, '`$1`')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"');
}

export const GET: APIRoute = ({ site }) => {
  const base = (site?.toString() || SITE_META.siteUrl).replace(/\/$/, '');

  const sections: string[] = [
    `# ${SITE_META.brand} — Complete Technical & AI Reference`,
    '',
    `Canonical URL: ${base}/`,
    `Concise Index: ${base}/llms.txt`,
    `Terms of Service: ${base}/terms`,
    `Pre-Open-Source Beta Discord: ${SITE_META.discordInvite}`,
    'Entity: Pineapple Workshop LLC (Colorado, United States)',
    'Contact: matt@berryhill.dev',
    '',
    '## Overview',
    '',
    'Piton Studio is an open-source, local-first 3D CAD and engineering workbench that runs on your own machine—combining an exact OpenCASCADE (OCCT) B-rep kernel, closed-loop SE(3) assembly solver, 100 m architectural/structural/MEP modeling engine, and LiDAR terrain siting engine. Instead of locking users into a closed chatbot or cloud SaaS CAD suite, Piton Studio exposes a typed MCP server (`piton-mcp`) and companion CLI (`piton`) that plug directly into existing AI coding harnesses.',
    '',
    '## Open 3-Layer Stack',
    '',
    '1. **Your AI Harnesses (Zero vendor lock-in):** Claude Code, Codex CLI, OpenCode CLI, Antigravity, Hermes, and OpenClaw connect using your own models and subscriptions.',
    `2. **Open MCP & CLI Protocol (${MCP_TOOLS.length} typed tools):** Scriptable JSON-RPC MCP server, companion CLI, portable CAD skills, inline 2D engineering schematics, and durable SQLite supplier catalog rules.`,
    '3. **Local CAD & Storage Engine (SQLite + STEP / IFC):** Exact OpenCASCADE B-rep solids, SE(3) assemblies, LiDAR terrain, and immutable local revision history on your machine.',
    '',
    '## Engineering Capabilities (12)',
    '',
  ];

  for (const domain of CORE_DOMAINS) {
    sections.push(`### ${domain.index} — ${domain.title}`);
    sections.push('');
    sections.push(domain.summary);
    sections.push('');
    for (const h of domain.highlights) {
      sections.push(`- ${htmlToMd(h)}`);
    }
    sections.push('');
  }

  sections.push('## In-Workbench Visual Workflows');
  sections.push('');
  for (const wf of WORKFLOW_SPOTLIGHTS) {
    sections.push(`### ${wf.title} (${wf.tag})`);
    sections.push('');
    sections.push(wf.summary);
    sections.push(`- Screenshot: ${base}${wf.image}`);
    sections.push('');
  }

  sections.push('## Mates & Open Interchange Formats');
  sections.push('');
  for (const group of MATE_GROUPS) {
    sections.push(`- **${group.label}:** ${group.items.join(', ')}`);
  }
  sections.push('');

  sections.push('## Supported AI Coding Harnesses');
  sections.push('');
  sections.push(SUPPORTED_HARNESSES.map((h) => `- ${h}`).join('\n'));
  sections.push('');

  sections.push(`## Complete MCP <-> CLI Tool Surface (${MCP_TOOLS.length} Tools)`);
  sections.push('');
  sections.push('| Domain | MCP Tool (`piton-mcp`) | CLI Equivalent | Purpose |');
  sections.push('| --- | --- | --- | --- |');
  for (const row of MCP_TOOLS) {
    sections.push(`| ${row.category} | \`${row.mcpTool}\` | \`${row.cliEquiv}\` | ${row.purpose} |`);
  }
  sections.push('');

  sections.push('## Frequently Asked Questions');
  sections.push('');
  sections.push('### What is Piton Studio?');
  sections.push('Piton Studio is an open-source, local-first 3D CAD workbench built for both humans and AI agents. It combines exact OpenCASCADE B-rep modeling, a closed-loop 3D SE(3) assembly solver, structural concrete/framing/openings/MEP builders, and LiDAR terrain siting.');
  sections.push('');
  sections.push('### Does Piton Studio run locally or in the cloud?');
  sections.push('Piton Studio runs locally on your own machine with local SQLite WAL revision history. You retain 100% ownership of your models, scripts, drawings, and exports, and we never collect or train AI models on your private local designs.');
  sections.push('');
  sections.push('### Which AI coding harnesses work with Piton Studio?');
  sections.push(`Piton Studio plugs natively into ${SUPPORTED_HARNESSES.join(', ')}, and any custom MCP or CLI agent via ${MCP_TOOLS.length} typed \`piton_*\` MCP tools and the \`piton\` CLI.`);
  sections.push('');
  sections.push('### What CAD, OpenBIM, 3D print, and terrain formats are supported?');
  sections.push('Piton Studio imports native STEP AP214, OpenBIM `.ifc`, `.stl`, `.3mf`, `.glb`, and `.obj` supplier parts (from catalogs like McMaster-Carr, Blum, Hafele, Southco, MISUMI, Simpson Strong-Tie, 80/20, and BIMobject), exports multi-body STEP AP214, ISO A3 Third-Angle SVG/PDF drawings with BOM/Cut Lists, scaled `.stl` kits, and bed-packed `.3mf` Print Plates (`1:1` to `1:40`), and ingests GeoTIFF DTMs, orthophotos, and WGS84 GeoJSON parcels.');
  sections.push('');
  sections.push('### How do I join the Piton Studio beta?');
  sections.push(`Piton Studio is currently in its Pre-Open-Source Beta program. Join the official Discord server (${SITE_META.discordInvite}) to receive early local builds and repository access ahead of the public open-source release.`);
  sections.push('');

  return new Response(sections.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
