import { createHash } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import {
  AGENT_SCENARIOS,
  CORE_DOMAINS,
  MATE_GROUPS,
  MCP_TOOLS,
  SITE_META,
  SUPPORTED_HARNESSES,
  WORKFLOW_SPOTLIGHTS,
} from '../data/pitonData';

export const AGENT_SKILL_NAME = 'piton-studio';
export const AGENT_SKILL_PATH = `/.well-known/agent-skills/${AGENT_SKILL_NAME}/SKILL.md`;
export const AGENT_SKILLS_INDEX_PATH = '/.well-known/agent-skills/index.json';
export const AGENT_SKILLS_SCHEMA = 'https://schemas.agentskills.io/discovery/0.2.0/schema.json';

export const AGENT_SKILL_DESCRIPTION =
  'Reference and setup guide for Piton Studio: how to install and configure the local OpenCASCADE 3D CAD workbench (macOS, Linux, Windows), connect piton-mcp and the piton CLI across AI coding harnesses, and use 14 SE(3) assembly mates, structural/architectural/MEP/LiDAR builders, STEP/IFC/3MF/STL/GeoTIFF interchange, and 49 typed piton_* tools.';

export function htmlToMd(input: string): string {
  return input
    .replace(/<strong>(.*?)<\/strong>/g, '**$1**')
    .replace(/<code>(.*?)<\/code>/g, '`$1`')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"');
}

export function normalizeSiteBase(site?: string | URL | null): string {
  return (site?.toString() || SITE_META.siteUrl).replace(/\/$/, '');
}

export function estimateMarkdownTokens(markdown: string): number {
  return Math.max(1, Math.ceil(Buffer.byteLength(markdown, 'utf8') / 4));
}

export function sha256Digest(content: string): string {
  const hex = createHash('sha256').update(Buffer.from(content, 'utf8')).digest('hex');
  return `sha256:${hex}`;
}

export function buildLlmsTxt(baseInput?: string | URL | null): string {
  const base = normalizeSiteBase(baseInput);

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
    `- [Homepage Markdown Twin (index.md)](${base}/index.md): Clean Markdown representation of the homepage (also served automatically on \`/\` when requesting \`Accept: text/markdown\`).`,
    `- [Full LLM Reference (llms-full.txt)](${base}/llms-full.txt): Complete plain-Markdown specification of all 12 capabilities, 14 SE(3) mate types, 4 in-workbench workflows, all ${MCP_TOOLS.length} MCP/CLI tools, and FAQ.`,
    `- [Agent Skills Discovery Index](${base}${AGENT_SKILLS_INDEX_PATH}): Machine-readable Agent Skills Discovery v0.2.0 manifest with SHA-256 verified \`SKILL.md\`.`,
    `- [Terms of Service](${base}/terms) ([Markdown](${base}/terms.md)): Legal terms, open-source vs. commercial engine boundaries, local-first data ownership, and review-only engineering disclaimer.`,
    `- [XML Sitemap](${base}/sitemap.xml): Canonical URLs and workbench image index.`,
    `- [Agentic Setup & Install Runbook (get-started.md)](${base}/get-started.md): Step-by-step autonomous installation, PATH check, harness MCP wiring, background launch, and verification commands for AI agents (also served on \`/get-started\` when requesting \`Accept: text/markdown\`).`,
    `- [Latest Beta Releases (macOS, Linux, Windows)](${SITE_META.betaReleaseUrl}): Self-contained local installers bundling Node.js, OpenCASCADE, Manifold, SQLite, \`piton\` CLI, \`piton-mcp\`, and Agent Skills.`,
    `- [Public Agent Skills Pack (skills/piton)](${SITE_META.betaSkillsUrl}): Core modeling, assembly, terrain, MEP, and harness setup reference skills.`,
    `- [Bug Reports & Feature Requests](${SITE_META.betaIssuesUrl}): Public issue tracker for beta releases.`,
    `- [Community Discord (Optional)](${SITE_META.discordInvite}): Share builds, ask questions, and discuss feedback with the Piton Studio team.`,
    '',
    '## Quick Install (Public Beta)',
    '',
    `- **Autonomous Agent Runbook:** Fetch \`${base}/get-started.md\` for full OS-branched install, PATH fallback, non-blocking background server launch, and MCP/CLI verification steps.`,
    `- **AI Agent Prompt:** ${SITE_META.agentInstallPrompt}`,
    `- **macOS & Linux:** \`${SITE_META.installUnixCmd}\``,
    `- **Windows (PowerShell):** \`${SITE_META.installWindowsCmd}\``,
    '- **Verify & Launch:** Run `piton doctor` (prepend `$HOME/.local/bin` to `PATH` if needed on macOS/Linux), start `piton start --open` in the background, and verify with `piton sessions`.',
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

  return lines.join('\n');
}

export function buildLlmsFullTxt(baseInput?: string | URL | null): string {
  const base = normalizeSiteBase(baseInput);

  const sections: string[] = [
    `# ${SITE_META.brand} — Complete Technical & AI Reference`,
    '',
    `Canonical URL: ${base}/`,
    `Markdown Homepage: ${base}/index.md`,
    `Concise Index: ${base}/llms.txt`,
    `Agent Skills Discovery: ${base}${AGENT_SKILLS_INDEX_PATH}`,
    `Terms of Service: ${base}/terms (${base}/terms.md)`,
    `Agentic Install Runbook: ${base}/get-started.md`,
    `Latest Beta Releases: ${SITE_META.betaReleaseUrl}`,
    `Agent Skills Repository: ${SITE_META.betaSkillsUrl}`,
    `Harness Setup Reference: ${SITE_META.betaHarnessSetupUrl}`,
    `Public Issue Tracker: ${SITE_META.betaIssuesUrl}`,
    `Community Discord (Optional): ${SITE_META.discordInvite}`,
    'Entity: Pineapple Workshop LLC (Colorado, United States)',
    'Contact: matt@berryhill.dev',
    '',
    '## Overview',
    '',
    'Piton Studio is an open-source, local-first 3D CAD and engineering workbench that runs on your own machine—combining an exact OpenCASCADE (OCCT) B-rep kernel, closed-loop SE(3) assembly solver, 100 m architectural/structural/MEP modeling engine, and LiDAR terrain siting engine. Instead of locking users into a closed chatbot or cloud SaaS CAD suite, Piton Studio exposes a typed MCP server (`piton-mcp`) and companion CLI (`piton`) that plug directly into existing AI coding harnesses.',
    '',
    '## Install & Quickstart (Public Beta)',
    '',
    'Self-contained local release bundles support Apple Silicon (`darwin-arm64`), Intel Mac (`darwin-x64`), Linux (`linux-x64`, `linux-arm64`), and Windows (`win32-x64`). No account or Discord signup is required.',
    '',
    `- **Autonomous Agent Runbook:** ${base}/get-started.md`,
    `- **AI Agent Setup Prompt:** ${SITE_META.agentInstallPrompt}`,
    `- **macOS & Linux:** \`${SITE_META.installUnixCmd}\``,
    `- **Windows (PowerShell):** \`${SITE_META.installWindowsCmd}\``,
    '- **Verify, Configure & Launch (Non-Blocking for Agents):** Check `piton doctor` (prepend `$HOME/.local/bin` to `PATH` if `piton` is not yet resolved), read `~/.piton/current/skills/piton/references/harness-setup.md` to register `piton-mcp`, launch `piton start --open` detached in the background (default loopback `http://127.0.0.1:14445`), and confirm connectivity via `piton sessions`. The installer automatically links `skills/piton/` into `~/.agents/skills/piton` and detected harness directories (`~/.claude/skills/piton`, `~/.codex/skills/piton`, `~/.config/opencode/skills/piton`, `~/.openclaw/skills/piton`).',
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
  sections.push('### How do I install and get started with Piton Studio?');
  sections.push(`Download or run the self-contained public beta installer from ${SITE_META.betaReleaseUrl} (macOS, Linux, or Windows), or paste that release link directly into your AI coding harness so your agent can install Piton, sync \`skills/piton\`, and run \`piton start --open\`. No account or Discord signup is required; you can optionally join Discord (${SITE_META.discordInvite}) or file issues at ${SITE_META.betaIssuesUrl}.`);
  sections.push('');

  return sections.join('\n');
}

export function buildHomeMarkdown(baseInput?: string | URL | null): string {
  const base = normalizeSiteBase(baseInput);

  const lines: string[] = [
    '---',
    `title: "${SITE_META.brand} — Open-Source Local-First 3D CAD & AI Engineering Workbench"`,
    `canonical: "${base}/"`,
    `markdown_url: "${base}/index.md"`,
    `llms_txt: "${base}/llms.txt"`,
    `llms_full_txt: "${base}/llms-full.txt"`,
    `agent_skills: "${base}${AGENT_SKILLS_INDEX_PATH}"`,
    `terms_url: "${base}/terms"`,
    `get_started_markdown: "${base}/get-started.md"`,
    `beta_releases: "${SITE_META.betaReleaseUrl}"`,
    `beta_discord: "${SITE_META.discordInvite}"`,
    'content_signal: "ai-train=yes, search=yes, ai-input=yes"',
    '---',
    '',
    '# Piton Studio — 3D CAD built for humans and AI agents.',
    '',
    `Piton Studio is an open-source engineering workbench that runs locally on your own machine—combining an exact OpenCASCADE B-rep kernel, closed-loop SE(3) assembly solver, and LiDAR terrain engine that plugs straight into your existing AI coding harnesses (${SUPPORTED_HARNESSES.join(', ')}).`,
    '',
    `- **Get Started (Agentic Setup Runbook):** [get-started.md](${base}/get-started.md) · [Latest Public Beta Release](${SITE_META.betaReleaseUrl}) (macOS, Linux & Windows, no signup required)`,
    `- **AI Agent Setup Prompt:** ${SITE_META.agentInstallPrompt}`,
    `- **macOS / Linux:** \`${SITE_META.installUnixCmd} && export PATH="$HOME/.local/bin:$PATH" && piton doctor\``,
    `- **Windows (PowerShell):** \`${SITE_META.installWindowsCmd}; piton doctor\``,
    '- **Launch:** Start `piton start --open` (in the background when run by an agent) and confirm with `piton sessions`.',
    `- **Community Discord (Optional):** [Join Piton Discord](${SITE_META.discordInvite}) · [Bug Reports & Issues](${SITE_META.betaIssuesUrl})`,
    `- **Machine-Readable Docs:** [get-started.md](${base}/get-started.md) · [llms.txt](${base}/llms.txt) · [llms-full.txt](${base}/llms-full.txt) · [Agent Skills Index](${base}${AGENT_SKILLS_INDEX_PATH}) · [Terms of Service](${base}/terms.md)`,
    '',
    '## Core Architecture Metrics',
    '',
    '- **OpenCASCADE B-Rep:** Exact parametric solids on your machine',
    '- **14 SE(3) Mates:** Closed-loop solver + kinematics',
    `- **${MCP_TOOLS.length} MCP / CLI Tools:** Works with your existing AI harnesses`,
    '- **Local SQLite Storage:** 100% private models & revisions',
    '- **100 m Engine:** Parts, frames, foundations & terrain',
    '',
    '## Unified Engineering Capabilities (12)',
    '',
  ];

  for (const domain of CORE_DOMAINS) {
    lines.push(`### ${domain.index} — ${domain.title}`);
    lines.push('');
    lines.push(domain.summary);
    lines.push('');
    for (const h of domain.highlights) {
      lines.push(`- ${htmlToMd(h)}`);
    }
    lines.push('');
  }

  lines.push('## Shipped SE(3) Mates & Open Interchange Formats');
  lines.push('');
  for (const group of MATE_GROUPS) {
    lines.push(`- **${group.label}:** ${group.items.join(', ')}`);
  }
  lines.push('');

  lines.push('## Live Agent-to-CAD Loop');
  lines.push('');
  lines.push('Your existing coding agent drives your live Piton Studio workspace via `piton-mcp` or the `piton` CLI. Every change stages a verified preview, inspects real OCCT faces and clashes, captures 3D views, and commits an immutable revision only when ready.');
  lines.push('');
  for (const sc of AGENT_SCENARIOS) {
    lines.push(`### ${sc.label}`);
    lines.push('');
    lines.push(`> ${sc.prompt}`);
    lines.push('');
    for (let i = 0; i < sc.steps.length; i += 1) {
      lines.push(`${i + 1}. ${sc.steps[i]}`);
    }
    lines.push('');
    lines.push('```text');
    lines.push(sc.code);
    lines.push('```');
    lines.push('');
    lines.push(`Verified outcomes: ${sc.outcomes.join(' · ')}`);
    lines.push('');
  }

  lines.push('## Pluggable AI Coding Harnesses & In-Workbench Visual Workflows');
  lines.push('');
  lines.push(`Supported harnesses: ${SUPPORTED_HARNESSES.join(', ')}.`);
  lines.push('');
  for (const wf of WORKFLOW_SPOTLIGHTS) {
    lines.push(`- **${wf.title}** (${wf.tag}): ${wf.summary} ([Screenshot](${base}${wf.image}))`);
  }
  lines.push('');

  lines.push(`## Complete MCP <-> CLI Tool Reference (${MCP_TOOLS.length} Tools)`);
  lines.push('');
  lines.push('| Domain | MCP Tool (`piton-mcp`) | CLI Equivalent | Purpose |');
  lines.push('| --- | --- | --- | --- |');
  for (const row of MCP_TOOLS) {
    lines.push(`| ${row.category} | \`${row.mcpTool}\` | \`${row.cliEquiv}\` | ${row.purpose} |`);
  }
  lines.push('');

  lines.push('## Open 3-Layer Stack & Local Custody');
  lines.push('');
  lines.push('1. **Your AI Harnesses (Zero vendor lock-in):** Claude Code, Codex CLI, OpenCode CLI, Antigravity, Hermes & OpenClaw connect using your own models and subscriptions.');
  lines.push(`2. **Open MCP & CLI Protocol (${MCP_TOOLS.length} typed tools):** Scriptable JSON-RPC MCP server, companion CLI, portable CAD skills, and strict supplier catalog rules.`);
  lines.push('3. **Local CAD & Storage Engine (SQLite + STEP / IFC):** Exact OpenCASCADE B-rep solids, SE(3) assemblies, LiDAR terrain, and immutable local revision history on your machine.');
  lines.push('');

  lines.push('## Beta Releases, Community & Legal');
  lines.push('');
  lines.push(`- **Get Started (Latest Beta Releases):** ${SITE_META.betaReleaseUrl}`);
  lines.push(`- **Agent Skills Pack:** ${SITE_META.betaSkillsUrl}`);
  lines.push(`- **Bug Reports & Issues:** ${SITE_META.betaIssuesUrl}`);
  lines.push(`- **Community Discord (Optional):** ${SITE_META.discordInvite}`);
  lines.push(`- **Terms of Service:** ${base}/terms ([Markdown](${base}/terms.md))`);
  lines.push('- **Entity & Contact:** Pineapple Workshop LLC (Colorado, USA) · matt@berryhill.dev');
  lines.push('- **Sample LiDAR Attribution:** Public-domain USGS 3DEP & NAIP imagery (Red Rocks Foothills, CO).');
  lines.push('');

  return lines.join('\n');
}

export function buildGetStartedMarkdown(baseInput?: string | URL | null): string {
  const base = normalizeSiteBase(baseInput);

  const lines: string[] = [
    '---',
    'title: "Get Started with Piton Studio — Autonomous Agent & Local Setup Runbook"',
    `canonical: "${base}/get-started"`,
    `markdown_url: "${base}/get-started.md"`,
    `latest_release: "${SITE_META.betaReleaseUrl}"`,
    `install_unix: "${SITE_META.installUnixCmd}"`,
    `install_windows: "${SITE_META.installWindowsCmd}"`,
    `skills_repo: "${SITE_META.betaSkillsUrl}"`,
    `harness_setup_doc: "${SITE_META.betaHarnessSetupUrl}"`,
    `issues_url: "${SITE_META.betaIssuesUrl}"`,
    `discord_optional: "${SITE_META.discordInvite}"`,
    'default_loopback_url: "http://127.0.0.1:14445"',
    'content_signal: "ai-train=yes, search=yes, ai-input=yes"',
    '---',
    '',
    '# Get Started with Piton Studio (Agentic Setup Runbook)',
    '',
    'Piton Studio ships self-contained local beta releases for **macOS** (`darwin-arm64`, `darwin-x64`), **Linux** (`linux-x64`, `linux-arm64`), and **Windows** (`win32-x64`). Each archive bundles a pinned Node.js runtime, OpenCASCADE + Manifold + SQLite workbench, the `piton` CLI, the `piton-mcp` stdio JSON-RPC server, and the full `skills/piton/` skill pack. No account or Discord signup is required.',
    '',
    'Follow these steps in order when installing and verifying Piton Studio autonomously on a user machine.',
    '',
    '## Step 1 — Detect OS & Install the Latest Release',
    '',
    '### macOS & Linux',
    '',
    '```sh',
    SITE_META.installUnixCmd,
    '```',
    '',
    '### Windows (PowerShell)',
    '',
    '```powershell',
    SITE_META.installWindowsCmd,
    '```',
    '',
    'What the installer does automatically:',
    '- Resolves the latest release tag and verifies the archive against `SHA256SUMS.txt`.',
    '- Extracts the self-contained bundle to `~/.piton/releases/<version>` and updates `~/.piton/current`.',
    '- Symlinks `piton` and `piton-mcp` into `~/.local/bin` (macOS/Linux) and runs `piton doctor`.',
    '- Links `skills/piton/` into `~/.agents/skills/piton` and any detected harness skill directory (`~/.claude/skills/piton`, `~/.codex/skills/piton`, `~/.config/opencode/skills/piton`, `~/.openclaw/skills/piton`). Set `PITON_SKIP_SKILL_SYNC=1` to opt out.',
    '',
    '## Step 2 — Ensure `PATH` & Verify with `piton doctor`',
    '',
    'On macOS/Linux, `~/.local/bin` may not yet be on the current shell `PATH`. Prepend it before calling `piton` if needed:',
    '',
    '```sh',
    'export PATH="$HOME/.local/bin:$PATH"',
    'piton version',
    'piton doctor',
    '```',
    '',
    '- **macOS Gatekeeper note:** Early beta binaries are SHA-256 verified and not yet Apple-notarized. If macOS blocks the first launch, run `xattr -dr com.apple.quarantine ~/.piton` and re-run `piton doctor`.',
    '',
    '## Step 3 — Read the Local Bundled Skills & Wire Your AI Harness',
    '',
    'Read the installed local skill pack directly from disk (guaranteed to match the installed binary version):',
    '',
    '- Core CAD & verification workflow: `~/.piton/current/skills/piton/SKILL.md`',
    `- Per-harness MCP registration (Claude Code, Codex CLI, OpenCode, Antigravity, Hermes, OpenClaw): \`~/.piton/current/skills/piton/references/harness-setup.md\` (mirror: ${SITE_META.betaHarnessSetupUrl})`,
    '- Schema & recipe references: `~/.piton/current/skills/piton/references/` (`features-schema.md`, `assemblies-schema.md`, `modeling-recipes.md`, `assembly-recipes.md`)',
    '',
    '## Step 4 — Start Piton in the Background (Non-Blocking for Agents)',
    '',
    '**Important for AI agents:** `piton start --open` runs a persistent local workbench server (default loopback: `http://127.0.0.1:14445`). Do **not** run it as a blocking foreground command that waits for exit.',
    '',
    '1. Launch `piton start --open` detached / as a background daemon task.',
    '2. Wait briefly for startup and check for a live connected workspace session:',
    '',
    '```sh',
    'piton sessions',
    '```',
    '',
    '3. If running over SSH or in a headless environment where `--open` cannot launch a local desktop window, ask the user to open `http://127.0.0.1:14445` on their machine so the live CAD viewport connects to the relay.',
    '',
    '## Step 5 — Drive Piton Immediately (MCP or CLI)',
    '',
    '- **Via `piton-mcp`:** Once configured per `harness-setup.md` (and reloaded if your harness requires a restart), invoke the 49 typed `piton_*` MCP tools.',
    '- **Immediate same-session CLI fallback (no harness restart needed):** Every core workflow also works immediately through the `piton` CLI:',
    '',
    '```sh',
    'piton sessions',
    'piton inspect',
    'piton create-part "Mounting Bracket"',
    'piton export-step --out bracket.step',
    '```',
    '',
    '- **Modeling loop:** Always follow `propose -> inspect -> verify -> commit` (`piton_inspect_part` / `piton inspect` to read live OCCT `brepFaces` and `brepEdges` before face/edge features, `piton_verify_acceptance` or `piton_check_interference`, `piton_capture_viewport`, then `piton_commit_preview`).',
    '',
    '## Step 6 — Bug Reports, Support & Optional Community',
    '',
    `- **Latest Releases:** ${SITE_META.betaReleaseUrl}`,
    `- **Public Issue Tracker:** ${SITE_META.betaIssuesUrl} (include OS/architecture, \`piton version\`, and \`piton doctor\` output)`,
    `- **Optional Community Discord:** ${SITE_META.discordInvite}`,
    `- **Full Technical Reference:** ${base}/llms-full.txt`,
    `- **Terms of Service:** ${base}/terms`,
    '',
  ];

  return lines.join('\n');
}

export function buildTermsMarkdown(baseInput?: string | URL | null, rawTermsOverride?: string): string {
  const base = normalizeSiteBase(baseInput);
  const rawTerms =
    rawTermsOverride ??
    fs.readFileSync(path.resolve(process.cwd(), 'TERMS_OF_SERVICE.md'), 'utf8');

  const frontmatter = [
    '---',
    'title: "Terms of Service · Piton Studio"',
    `canonical: "${base}/terms"`,
    `markdown_url: "${base}/terms.md"`,
    'entity: "Pineapple Workshop LLC"',
    'governing_law: "Colorado, United States"',
    'last_updated: "2026-12-22"',
    'contact: "matt@berryhill.dev"',
    'content_signal: "ai-train=yes, search=yes, ai-input=yes"',
    '---',
    '',
  ].join('\n');

  return `${frontmatter}${rawTerms.trimEnd()}\n`;
}

export function buildPitonStudioSkillMd(baseInput?: string | URL | null): string {
  const base = normalizeSiteBase(baseInput);

  const lines: string[] = [
    '---',
    `name: ${AGENT_SKILL_NAME}`,
    `description: ${AGENT_SKILL_DESCRIPTION}`,
    'metadata:',
    `  homepage: ${base}/`,
    `  llms_index: ${base}/llms.txt`,
    `  llms_full: ${base}/llms-full.txt`,
    `  terms: ${base}/terms`,
    `  install_runbook: ${base}/get-started.md`,
    `  beta_releases: ${SITE_META.betaReleaseUrl}`,
    `  beta_skills: ${SITE_META.betaSkillsUrl}`,
    `  beta_discord: ${SITE_META.discordInvite}`,
    '---',
    '',
    '# Piton Studio — Agent Reference Skill',
    '',
    'Use this skill when a user asks about Piton Studio capabilities, installation, harness setup, supported CAD/BIM/terrain formats, compatible AI coding harnesses, local data custody, or how to structure CAD automation workflows across Piton Studio\'s 49 typed MCP and CLI tools.',
    '',
    '## Product Positioning (Canonical Facts)',
    '',
    '- **What it is:** Open-source, local-first 3D CAD, SE(3) assembly, structural/architectural/MEP, and LiDAR terrain engineering workbench powered by an exact OpenCASCADE (OCCT) B-rep kernel.',
    '- **Execution model:** Runs locally on the user\'s own machine with immutable SQLite WAL project history and zero cloud geometry lock-in.',
    `- **AI Harness Support:** Plugs natively into ${SUPPORTED_HARNESSES.join(', ')}, and any MCP-compatible or CLI agent via \`piton-mcp\` (JSON-RPC) and the \`piton\` CLI using the user\'s own models and subscriptions.`,
    `- **Access Status:** Public pre-open-source beta with self-contained cross-platform releases (${SITE_META.betaReleaseUrl}); Apache-2.0 binaries & Agent Skills, no Discord or account signup required.`,
    '- **Engineering Notice:** Piton Studio is a design, modeling, and drafting aid; all generated CAD geometry, code checks, schedules, and drawings are review-only and not a substitute for licensed engineering sign-off.',
    '',
    '## Autonomous Install & Setup (macOS, Linux, Windows)',
    '',
    `- **Full Agentic Setup Runbook:** ${base}/get-started.md`,
    `- **Latest Release:** ${SITE_META.betaReleaseUrl}`,
    `- **macOS & Linux:** \`${SITE_META.installUnixCmd}\``,
    `- **Windows (PowerShell):** \`${SITE_META.installWindowsCmd}\``,
    '- **PATH & Verification:** On macOS/Linux prepend `$HOME/.local/bin` to `PATH` if needed, then run `piton version && piton doctor` (on macOS, if Gatekeeper blocks first launch, run `xattr -dr com.apple.quarantine ~/.piton`).',
    `- **Local Harness Setup & Modeling Skill Pack:** The installer auto-links \`~/.piton/current/skills/piton\` into \`~/.agents/skills/piton\` and detected harness directories. Read \`~/.piton/current/skills/piton/references/harness-setup.md\` (mirror: ${SITE_META.betaHarnessSetupUrl}) to configure \`piton-mcp\`.`,
    '- **Non-Blocking Launch:** Start `piton start --open` detached in the background (default loopback `http://127.0.0.1:14445`), then verify connectivity with `piton sessions`. Use `piton-mcp` tools or the immediate same-session `piton` CLI (`piton sessions`, `piton inspect`, `piton create-part`, `piton export-step`).',
    '',
    '## Standard Agent-to-CAD Loop (`propose -> inspect -> verify -> commit`)',
    '',
    '1. **Discover & Inspect:** Call `piton_list_sessions`, `piton_inspect_part`, `piton_inspect_assembly`, `piton_inspect_terrain`, or `piton_get_parameters` to read live OCCT `brepFaces`, `brepEdges`, solved poses, and project equations—never guess blind face/edge IDs.',
    '2. **Stage Preview:** Use `piton_propose_features`, `piton_propose_assembly`, `piton_patch_assembly`, or domain builders (`piton_build_foundation`, `piton_build_opening`, `piton_frame_opening`, `piton_build_plumbing`, `piton_build_electrical`, `piton_build_gas`) to stage changes without mutating committed history.',
    '3. **Verify Deterministically:** Run `piton_check_interference`, `piton_measure_clearance`, `piton_verify_acceptance`, and read-only MEP validators (`piton_validate_plumbing`, `piton_validate_electrical`, `piton_validate_gas`).',
    '4. **Visual Audit & Commit:** Capture renders with `piton_capture_viewport` (including `6-view` `orthographic_sheet`) or `piton_set_section_view`, then finalize with `piton_commit_preview` (or discard via `piton_cancel_preview`).',
    '5. **Open Interchange Exports:** Deliver exact geometry via `piton_export_step` (STEP AP214), `piton_export_drawing` (ISO A3 Third-Angle SVG/PDF + BOM/Cut List), `piton_export_stl`, and `piton_export_print_plates` (plan-first `.3mf` beds with `planOnly: true` before export).',
    '',
    '## Supported Mates & Open File Formats',
    '',
    ...MATE_GROUPS.map((g) => `- **${g.label}:** ${g.items.join(', ')}`),
    '',
    `## Complete Tool Surface (${MCP_TOOLS.length} \`piton-mcp\` <-> \`piton\` CLI Tools)`,
    '',
    '| Domain | MCP Tool | CLI Equivalent | Purpose |',
    '| --- | --- | --- | --- |',
    ...MCP_TOOLS.map((row) => `| ${row.category} | \`${row.mcpTool}\` | \`${row.cliEquiv}\` | ${row.purpose} |`),
    '',
    '## Authoritative Links',
    '',
    `- Website: ${base}/`,
    `- Agentic Setup Runbook: ${base}/get-started.md`,
    `- Concise AI Index: ${base}/llms.txt`,
    `- Complete Reference: ${base}/llms-full.txt`,
    `- Terms of Service: ${base}/terms`,
    `- Latest Beta Releases: ${SITE_META.betaReleaseUrl}`,
    `- Agent Skills Pack: ${SITE_META.betaSkillsUrl}`,
    `- Bug Reports & Issues: ${SITE_META.betaIssuesUrl}`,
    `- Community Discord (Optional): ${SITE_META.discordInvite}`,
    '',
  ];

  return lines.join('\n');
}

export interface AgentSkillsBundle {
  skillMd: string;
  digest: string;
  indexJson: string;
}

export function buildAgentSkillsBundle(baseInput?: string | URL | null): AgentSkillsBundle {
  const skillMd = buildPitonStudioSkillMd(baseInput);
  const digest = sha256Digest(skillMd);
  const manifest = {
    $schema: AGENT_SKILLS_SCHEMA,
    skills: [
      {
        name: AGENT_SKILL_NAME,
        type: 'skill-md',
        description: AGENT_SKILL_DESCRIPTION,
        url: AGENT_SKILL_PATH,
        digest,
      },
    ],
  };

  return {
    skillMd,
    digest,
    indexJson: `${JSON.stringify(manifest, null, 2)}\n`,
  };
}
