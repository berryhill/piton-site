import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';

const rootDir = process.cwd();
const distDir = path.resolve(rootDir, 'dist');

const expectedImages = [
  'images/workbench-modular-frame.webp',
  'images/workbench-ai-mcp.webp',
  'images/template-modular-frame.webp',
  'images/template-flange-coupling.webp',
  'images/template-bench-vise.webp',
  'images/template-usgs-terrain.webp',
  'images/template-pier-foundation.webp',
  'images/drawing-iso-a3.webp',
  'images/cap-04-section-verify.webp',
  'images/cap-06-framing.webp',
  'images/cap-07-openings.webp',
  'images/cap-08-mep.webp',
  'images/cap-10-pbr-viz.webp',
  'images/workflow-ai-diagrams.webp',
  'images/workflow-supplier-import.webp',
  'images/workflow-supplier-directory.webp',
  'images/workflow-3mf-stl-export.webp',
];

test('flagship build outputs index.html, terms/index.html, sitemap, robots.txt, favicon, _headers, and hides pre-launch subpages', () => {
  const indexFull = path.join(distDir, 'index.html');
  assert.ok(fs.existsSync(indexFull), 'Missing built index.html');
  const html = fs.readFileSync(indexFull, 'utf8');
  assert.match(html, /<title>[^<]+<\/title>/, 'index.html missing <title>');
  assert.match(html, /<meta name="description" content="[^"]+"/, 'index.html missing description');
  assert.match(html, /<link rel="canonical" href="https:\/\/pitonstudio\.com\/"/, 'index.html missing canonical');
  assert.match(html, /href="\/terms"[^>]*>Terms of Service<\/a>/, 'index.html missing Terms of Service link');

  const termsFull = path.join(distDir, 'terms/index.html');
  assert.ok(fs.existsSync(termsFull), 'Missing built terms/index.html');
  const termsHtml = fs.readFileSync(termsFull, 'utf8');
  assert.match(termsHtml, /<title>Terms of Service · Piton Studio<\/title>/);
  assert.match(termsHtml, /<link rel="canonical" href="https:\/\/pitonstudio\.com\/terms"/);
  assert.match(termsHtml, /Pineapple Workshop LLC/);
  assert.match(termsHtml, /State of Colorado, United States/);
  assert.match(termsHtml, /matt@berryhill\.dev/);
  assert.match(termsHtml, /1\. ELIGIBILITY/);
  assert.match(termsHtml, /7\. CRITICAL ENGINEERING, FABRICATION &amp; SAFETY DISCLAIMER/);
  assert.match(termsHtml, /19\. CHANGES TO THESE TERMS &amp; CONTACT/);
  for (const placeholder of ['[ENTITY_NAME]', '[JURISDICTION]', '[CONTACT_EMAIL]']) {
    assert.ok(!termsHtml.includes(placeholder), `Unreplaced placeholder "${placeholder}" in terms/index.html`);
  }

  for (const hidden of ['quickstart/index.html', 'templates/index.html', 'capabilities/index.html', 'ai-mcp/index.html']) {
    assert.ok(!fs.existsSync(path.join(distDir, hidden)), `${hidden} must remain hidden`);
  }

  const sitemap = fs.readFileSync(path.join(distDir, 'sitemap.xml'), 'utf8');
  assert.match(sitemap, /https:\/\/pitonstudio\.com\//);
  assert.match(sitemap, /https:\/\/pitonstudio\.com\/terms/);
  assert.match(sitemap, /https:\/\/pitonstudio\.com\/get-started\.md/);
  assert.match(sitemap, /https:\/\/pitonstudio\.com\/llms\.txt/);
  assert.match(sitemap, /https:\/\/pitonstudio\.com\/llms-full\.txt/);
  assert.match(sitemap, /<image:loc>https:\/\/pitonstudio\.com\/images\/workflow-ai-diagrams\.webp<\/image:loc>/);
  for (const hiddenRoute of ['/quickstart', '/templates', '/capabilities', '/ai-mcp']) {
    assert.ok(!sitemap.includes(hiddenRoute), `sitemap must not include ${hiddenRoute}`);
  }

  const robots = fs.readFileSync(path.join(distDir, 'robots.txt'), 'utf8');
  assert.match(robots, /Content-Signal: ai-train=yes, search=yes, ai-input=yes/);
  for (const bot of [
    'Googlebot',
    'GPTBot',
    'OAI-SearchBot',
    'ClaudeBot',
    'PerplexityBot',
    'Applebot',
    'Bingbot',
    'WhatsApp',
    'facebookexternalhit',
    'Twitterbot',
    'Slackbot-LinkExpanding',
    'Discordbot',
    'TelegramBot',
    'LinkedInBot',
  ]) {
    assert.ok(robots.includes(`User-agent: ${bot}`), `robots.txt missing explicit allow for ${bot}`);
  }

  const llms = fs.readFileSync(path.join(distDir, 'llms.txt'), 'utf8');
  assert.match(llms, /# Piton Studio/);
  assert.match(llms, /https:\/\/pitonstudio\.com\/llms-full\.txt/);
  assert.match(llms, /https:\/\/github\.com\/berryhill\/piton-beta\/releases\/latest/);
  assert.match(llms, /install\.sh/);
  assert.match(llms, /install\.ps1/);
  assert.match(llms, /49 typed MCP and CLI tools/);

  const llmsFull = fs.readFileSync(path.join(distDir, 'llms-full.txt'), 'utf8');
  assert.match(llmsFull, /piton_propose_features/);
  assert.match(llmsFull, /piton_import_cad/);
  assert.match(llmsFull, /piton_export_print_plates/);
  assert.match(llmsFull, /https:\/\/github\.com\/berryhill\/piton-beta\/releases\/latest/);
  assert.ok(!llmsFull.includes('<code>'), 'llms-full.txt must strip HTML <code> tags into clean Markdown');

  // Verify JSON-LD structured data parses cleanly and contains SoftwareApplication + FAQPage
  const ldMatch = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
  assert.ok(ldMatch, 'index.html missing application/ld+json structured data');
  const ld = JSON.parse(ldMatch[1]);
  const graphTypes = (ld['@graph'] || []).map((n) => n['@type']);
  for (const t of ['Organization', 'WebSite', 'SoftwareApplication', 'FAQPage']) {
    assert.ok(graphTypes.includes(t), `JSON-LD @graph missing ${t}`);
  }
  assert.match(html, /rel="alternate" type="text\/plain"[^>]*href="https:\/\/pitonstudio\.com\/llms\.txt"/);
  assert.match(html, /max-image-preview:large/);

  const headers = fs.readFileSync(path.join(distDir, '_headers'), 'utf8');
  assert.match(headers, /Content-Security-Policy:/);
  assert.match(headers, /static\.cloudflareinsights\.com/);
  assert.match(headers, /www\.googletagmanager\.com/);
  assert.match(headers, /X-Robots-Tag: all/);
  assert.match(headers, /Vary: Accept/);
  assert.match(headers, /Content-Signal: ai-train=yes, search=yes, ai-input=yes/);
  assert.match(headers, /index\.md>; rel="alternate"; type="text\/markdown"/);
  assert.match(headers, /llms\.txt>; rel="describedby"/);
  assert.match(headers, /X-Frame-Options: DENY/);

  assert.ok(fs.existsSync(path.join(distDir, 'favicon.svg')));
  for (const icon of ['favicon.ico', 'favicon-32x32.png', 'apple-touch-icon.png', 'icon-192.png', 'icon-512.png']) {
    const iconPath = path.join(distDir, icon);
    assert.ok(fs.existsSync(iconPath), `Missing icon asset: ${icon}`);
    assert.ok(fs.statSync(iconPath).size > 500, `Icon asset unexpectedly small: ${icon}`);
  }
});

test('social share link preview (Open Graph, Twitter Card, compact multi-line head, 1200x630 JPEG < 300KB, icons) is crawler-safe', () => {
  const ogPath = path.join(distDir, 'images/og-piton-studio.jpg');
  assert.ok(fs.existsSync(ogPath), 'Missing built images/og-piton-studio.jpg');
  const ogBytes = fs.readFileSync(ogPath);
  assert.equal(ogBytes[0], 0xff, 'og-piton-studio.jpg must be valid JPEG (0xFF SOI)');
  assert.equal(ogBytes[1], 0xd8, 'og-piton-studio.jpg must be valid JPEG (0xD8 SOI)');
  assert.equal(ogBytes[2], 0xff, 'og-piton-studio.jpg must be valid JPEG (0xFF marker)');
  assert.ok(ogBytes.length > 20_000, `og-piton-studio.jpg unexpectedly small (${ogBytes.length} bytes)`);
  assert.ok(
    ogBytes.length < 300_000,
    `og-piton-studio.jpg (${ogBytes.length} bytes) must stay under 300 KB for reliable WhatsApp/mobile previews`
  );

  for (const page of ['index.html', 'terms/index.html']) {
    const html = fs.readFileSync(path.join(distDir, page), 'utf8');
    const headEndIdx = html.indexOf('</head>');
    assert.ok(headEndIdx > 0, `${page} missing </head>`);
    const headChunk = html.slice(0, headEndIdx + '</head>'.length);
    const headBytes = Buffer.byteLength(headChunk, 'utf8');
    assert.ok(
      headBytes < 6_000,
      `${page} <head> is ${headBytes} bytes; keep <head> under 6 KB so strict link preview scrapers always read OG tags`
    );
    assert.ok(
      headChunk.split('\n').length >= 15,
      `${page} <head> should be formatted across multiple lines rather than a single minified line`
    );
    assert.ok(
      !headChunk.includes('application/ld+json'),
      `${page} JSON-LD should sit in <body> so it never bloats <head> past strict crawler buffers`
    );

    assert.match(html, /<html lang="en" prefix="og: https:\/\/ogp\.me\/ns#">/);
    assert.match(headChunk, /<meta property="og:image" content="https:\/\/pitonstudio\.com\/images\/og-piton-studio\.jpg"/);
    assert.match(headChunk, /<meta property="og:image:secure_url" content="https:\/\/pitonstudio\.com\/images\/og-piton-studio\.jpg"/);
    assert.match(headChunk, /<meta property="og:image:type" content="image\/jpeg"/);
    assert.match(headChunk, /<meta property="og:image:width" content="1200"/);
    assert.match(headChunk, /<meta property="og:image:height" content="630"/);
    assert.match(headChunk, /<meta name="twitter:card" content="summary_large_image"/);
    assert.match(headChunk, /<meta name="twitter:image" content="https:\/\/pitonstudio\.com\/images\/og-piton-studio\.jpg"/);
    assert.ok(!headChunk.includes('.webp'), `${page} social OG/Twitter image tags must use JPEG/PNG rather than WebP`);
    assert.match(headChunk, /<link rel="shortcut icon" href="\/favicon\.ico"/);
    assert.match(headChunk, /<link rel="apple-touch-icon" sizes="180x180" href="\/apple-touch-icon\.png"/);

    const ogTitleMatch = headChunk.match(/<meta property="og:title" content="([^"]+)"/);
    const ogDescMatch = headChunk.match(/<meta property="og:description" content="([^"]+)"/);
    assert.ok(ogTitleMatch && ogTitleMatch[1].length <= 65, `${page} og:title should stay concise (<= 65 chars)`);
    assert.ok(ogDescMatch && ogDescMatch[1].length <= 160, `${page} og:description should stay concise (<= 160 chars)`);
  }

  const sitemap = fs.readFileSync(path.join(distDir, 'sitemap.xml'), 'utf8');
  assert.match(sitemap, /<image:loc>https:\/\/pitonstudio\.com\/images\/og-piton-studio\.jpg<\/image:loc>/);

  const nginxConf = fs.readFileSync(path.join(rootDir, 'nginx.conf'), 'utf8');
  assert.match(nginxConf, /location = \/apple-touch-icon-precomposed\.png/);
});

test('agent-ready Markdown twins, Agent Skills Discovery v0.2.0 manifest, WebMCP, Terms JSON-LD, and Nginx config are valid', () => {
  const indexHtml = fs.readFileSync(path.join(distDir, 'index.html'), 'utf8');
  const indexMd = fs.readFileSync(path.join(distDir, 'index.md'), 'utf8');
  const getStartedMd = fs.readFileSync(path.join(distDir, 'get-started.md'), 'utf8');
  const termsHtml = fs.readFileSync(path.join(distDir, 'terms/index.html'), 'utf8');
  const termsMd = fs.readFileSync(path.join(distDir, 'terms.md'), 'utf8');

  // HTML <link rel="alternate" type="text/markdown"> discovery tags
  assert.match(indexHtml, /rel="alternate" type="text\/markdown"[^>]*href="https:\/\/pitonstudio\.com\/index\.md"/);
  assert.match(termsHtml, /rel="alternate" type="text\/markdown"[^>]*href="https:\/\/pitonstudio\.com\/terms\.md"/);

  // Markdown twins exist, carry frontmatter, and achieve substantial byte reduction over HTML
  assert.match(indexMd, /^---\n[\s\S]*canonical: "https:\/\/pitonstudio\.com\/"[\s\S]*---/);
  assert.match(indexMd, /# Piton Studio/);
  assert.match(indexMd, /https:\/\/github\.com\/berryhill\/piton-beta\/releases\/latest/);
  assert.match(indexMd, /piton_propose_features/);
  assert.match(indexMd, /piton_export_print_plates/);
  assert.ok(
    Buffer.byteLength(indexMd, 'utf8') < Buffer.byteLength(indexHtml, 'utf8') * 0.35,
    'index.md should be substantially more token-efficient than index.html'
  );

  assert.match(termsMd, /^---\n[\s\S]*canonical: "https:\/\/pitonstudio\.com\/terms"[\s\S]*---/);
  assert.match(termsMd, /# PITON STUDIO TERMS OF SERVICE/);
  assert.match(termsMd, /## 19\. CHANGES TO THESE TERMS & CONTACT/);
  assert.ok(
    Buffer.byteLength(termsMd, 'utf8') < Buffer.byteLength(termsHtml, 'utf8') * 0.65,
    'terms.md should be substantially smaller than terms/index.html'
  );

  // Agentic Get Started setup runbook (/get-started.md)
  assert.match(getStartedMd, /^---\n[\s\S]*markdown_url: "https:\/\/pitonstudio\.com\/get-started\.md"[\s\S]*---/);
  assert.match(getStartedMd, /# Get Started with Piton Studio \(Agentic Setup Runbook\)/);
  assert.match(getStartedMd, /install\.sh/);
  assert.match(getStartedMd, /install\.ps1/);
  assert.match(getStartedMd, /export PATH="\$HOME\/\.local\/bin:\$PATH"/);
  assert.match(getStartedMd, /harness-setup\.md/);
  assert.match(getStartedMd, /Non-Blocking for Agents/);
  assert.match(getStartedMd, /piton sessions/);

  // Terms page WebPage JSON-LD
  const termsLdMatch = termsHtml.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
  assert.ok(termsLdMatch, 'terms/index.html missing application/ld+json structured data');
  const termsLd = JSON.parse(termsLdMatch[1]);
  assert.equal(termsLd['@type'], 'WebPage');
  assert.equal(termsLd.url, 'https://pitonstudio.com/terms');
  assert.equal(termsLd.publisher?.name, 'Pineapple Workshop LLC');

  // Agent Skills Discovery RFC v0.2.0 manifest + cryptographic SHA-256 verification
  const skillsIndexPath = path.join(distDir, '.well-known/agent-skills/index.json');
  assert.ok(fs.existsSync(skillsIndexPath), 'Missing .well-known/agent-skills/index.json');
  const skillsManifest = JSON.parse(fs.readFileSync(skillsIndexPath, 'utf8'));
  assert.equal(skillsManifest.$schema, 'https://schemas.agentskills.io/discovery/0.2.0/schema.json');
  assert.ok(Array.isArray(skillsManifest.skills) && skillsManifest.skills.length >= 1, 'Agent skills list must be non-empty');

  const pitonSkill = skillsManifest.skills.find((s) => s.name === 'piton-studio');
  assert.ok(pitonSkill, 'Missing piton-studio skill entry in .well-known/agent-skills/index.json');
  assert.equal(pitonSkill.type, 'skill-md');
  assert.equal(pitonSkill.url, '/.well-known/agent-skills/piton-studio/SKILL.md');
  assert.match(pitonSkill.digest, /^sha256:[0-9a-f]{64}$/);

  const skillFilePath = path.join(distDir, pitonSkill.url.replace(/^\//, ''));
  assert.ok(fs.existsSync(skillFilePath), `Missing skill artifact at ${pitonSkill.url}`);
  const skillBytes = fs.readFileSync(skillFilePath);
  const actualDigest = `sha256:${createHash('sha256').update(skillBytes).digest('hex')}`;
  assert.equal(pitonSkill.digest, actualDigest, 'Agent Skills index.json SHA-256 digest must match SKILL.md bytes');
  const skillText = skillBytes.toString('utf8');
  assert.match(skillText, /^---\nname: piton-studio\n/);
  assert.match(skillText, /https:\/\/github\.com\/berryhill\/piton-beta\/releases\/latest/);
  assert.match(skillText, /piton_propose_features/);

  // Generated Nginx x-markdown-tokens map
  const tokenMapPath = path.join(rootDir, '.generated/md-tokens.map');
  assert.ok(fs.existsSync(tokenMapPath), 'Missing .generated/md-tokens.map');
  const tokenMap = fs.readFileSync(tokenMapPath, 'utf8');
  assert.match(tokenMap, /"\/index\.md" "[1-9][0-9]*"/);
  assert.match(tokenMap, /"\/get-started\.md" "[1-9][0-9]*"/);
  assert.match(tokenMap, /"\/terms\.md" "[1-9][0-9]*"/);
  assert.match(tokenMap, /"\/\.well-known\/agent-skills\/piton-studio\/SKILL\.md" "[1-9][0-9]*"/);

  // WebMCP declarative + imperative registration
  assert.match(indexHtml, /toolname="filter_piton_mcp_tools"/);
  assert.match(indexHtml, /tooldescription="[^"]+"/);
  assert.match(indexHtml, /document\.modelContext \|\| navigator\.modelContext/);
  assert.match(indexHtml, /name: 'get_piton_overview'/);
  assert.match(indexHtml, /name: 'search_piton_mcp_tools'/);
  assert.match(indexHtml, /name: 'get_install_runbook'/);
  assert.match(indexHtml, /name: 'get_beta_access_info'/);

  // Nginx agent-readiness directives
  const nginxConf = fs.readFileSync(path.join(rootDir, 'nginx.conf'), 'utf8');
  assert.match(nginxConf, /charset utf-8;/);
  assert.match(nginxConf, /map \$http_accept \$wants_markdown/);
  assert.match(nginxConf, /"1:\/get-started" "\/get-started\.md";/);
  assert.match(nginxConf, /add_header Vary "Accept" always;/);
  assert.match(nginxConf, /add_header Content-Signal "ai-train=yes, search=yes, ai-input=yes" always;/);
  assert.match(nginxConf, /add_header x-markdown-tokens \$md_tokens always;/);
  assert.match(nginxConf, /location = \/\.well-known\/agent-skills\/index\.json/);
  assert.match(nginxConf, /location ~\* \\\.md\$/);
  assert.match(nginxConf, /location ~ \^\/\(get-started\(\/copy-\[a-z-\]\+\)\?\|join-beta\)\$/);
  assert.match(nginxConf, /location ~ \^\/\(get-started\|join-beta\)\/discord/);
  assert.match(nginxConf, /location ~ \^\/get-started\/release/);
});

test('all real captured Piton workbench WebP images exist (using USGS 3DEP terrain, zero Azuero image)', () => {
  for (const rel of expectedImages) {
    const full = path.join(distDir, rel);
    assert.ok(fs.existsSync(full), `Missing image asset: ${rel}`);
    const stat = fs.statSync(full);
    assert.ok(stat.size > 5_000, `Image asset unexpectedly small (${stat.size} bytes): ${rel}`);
  }
  assert.ok(!fs.existsSync(path.join(distDir, 'images/template-azuero-terrain.webp')), 'Retired Azuero terrain image must be removed');
});

test('landing page ships Get Started install modal, separate Discord CTAs, auto-tour hero, USGS LiDAR, 12 capability cards, 6 harnesses, and 49 MCP tools', () => {
  const html = fs.readFileSync(path.join(distDir, 'index.html'), 'utf8');
  assert.match(html, /Piton Studio/);
  assert.match(html, /3D CAD built for <span class="hero-accent">humans and AI agents\.<\/span>/);
  assert.ok(!html.includes('Parametric 3D CAD built for'), 'Hero H1 must drop leading "Parametric"');
  assert.match(html, /OpenCASCADE/i);
  assert.match(html, /Hawaiian Sling Assembly/);
  assert.match(html, /Studio Garage \+ Studio V2\.1/);
  assert.match(html, /id="workflow-lightbox"/);
  assert.match(html, /id="get-started-modal"/);
  assert.match(html, /data-open-get-started-modal="get-started"/);
  assert.match(html, />\s*Get Started\s*</);
  assert.match(html, /data-install-tab="agent"/);
  assert.match(html, /data-install-tab="unix"/);
  assert.match(html, /data-install-tab="windows"/);
  assert.match(html, /https:\/\/github\.com\/berryhill\/piton-beta\/releases\/latest/);
  assert.match(html, /install\.sh/);
  assert.match(html, /install\.ps1/);
  assert.match(html, /piton doctor/);
  assert.match(html, /piton start --open/);
  assert.match(html, /\/get-started\/discord/);
  assert.match(html, /\/get-started\/release/);
  assert.match(html, /https:\/\/discord\.gg\/xJGBRC7xz/);
  assert.match(html, /data-track-discord="header"/);
  assert.match(html, /data-track-discord="hero"/);
  assert.match(html, /data-track-discord="closing_cta"/);
  assert.match(html, /data-track-discord="get_started_modal"/);
  assert.match(html, /id="tour-play-toggle"/);
  assert.match(html, /id="tour-zoom-toggle"/);
  assert.match(html, /01 \/ 12 ·/);
  assert.ok(!html.includes('01 / 012'), 'Slide counter must be padded cleanly as 01 / 12');
  const slideTabsCount = [...html.matchAll(/data-slide-target="/g)].length;
  assert.equal(slideTabsCount, 12, `Expected 12 hero showcase tabs, found ${slideTabsCount}`);
  for (const img of [
    'template-bench-vise.webp',
    'template-flange-coupling.webp',
    'workbench-modular-frame.webp',
    'cap-04-section-verify.webp',
    'template-pier-foundation.webp',
    'cap-06-framing.webp',
    'cap-07-openings.webp',
    'cap-08-mep.webp',
    'template-usgs-terrain.webp',
    'cap-10-pbr-viz.webp',
    'drawing-iso-a3.webp',
    'workbench-ai-mcp.webp',
    'workflow-ai-diagrams.webp',
    'workflow-supplier-import.webp',
    'workflow-supplier-directory.webp',
    'workflow-3mf-stl-export.webp',
  ]) {
    assert.ok(html.includes(img), `Hero/workflow showcase missing image "${img}"`);
  }
  assert.match(html, /USGS 3DEP/i);
  assert.match(html, /Red Rocks Foothills/i);
  assert.match(html, /Keep your existing AI tools/i);
  const navMatch = html.match(/<nav class="site-nav"[\s\S]*?<\/nav>/);
  assert.ok(navMatch && !navMatch[0].includes('>Architecture<'), 'Top nav must not include misleading Architecture link');
  assert.ok(
    html.indexOf('id="capabilities"') < html.indexOf('id="agent-loop"'),
    '#capabilities section must appear before #agent-loop'
  );
  for (const ev of [
    'get_started_click',
    'get_started_tab_select',
    'install_command_copy',
    'beta_release_click',
    'discord_invite_click',
    'get_started_modal_dismiss',
    'workbench_tour_select',
    'workbench_tour_toggle',
    'agent_loop_select',
    'mcp_drawer_toggle',
    'mcp_tool_filter',
    'workflow_lightbox_open',
    'scroll_depth',
    'section_view',
    'engaged_time',
  ]) {
    assert.ok(html.includes(ev), `Missing analytics event instrumentation "${ev}"`);
  }

  const expectedCards = [
    '01 / B-REP KERNEL',
    '02 / SE(3) ASSEMBLIES',
    '03 / GLOBAL EQUATIONS',
    '04 / VERIFICATION &amp; SECTIONING',
    '05 / STRUCTURAL CONCRETE',
    '06 / ARCHITECTURAL FRAMING',
    '07 / ARCHITECTURAL OPENINGS',
    '08 / CODE-CHECKED MEP',
    '09 / LIDAR TERRAIN &amp; SITING',
    '10 / ARCHITECTURAL VISUALIZATION',
    '11 / OPENBIM, DRAWINGS &amp; 3D PRINT',
    '12 / AGENT HARNESSES &amp; CUSTODY',
  ];
  for (const card of expectedCards) {
    assert.ok(html.includes(card), `Missing capability card "${card}" on landing page`);
  }

  for (const harness of ['Claude Code', 'Codex CLI', 'OpenCode CLI', 'Antigravity', 'Hermes', 'OpenClaw']) {
    assert.ok(html.includes(harness), `Missing harness "${harness}" on landing page`);
  }

  // Exact 1:1 count parity between headline/badges/drawer and #mcp-tools-table rows (49 tools)
  const toolRows = [...html.matchAll(/data-row-cat="/g)].length;
  assert.equal(toolRows, 49, `Expected 49 MCP tool rows, found ${toolRows}`);
  assert.match(html, /49 MCP \/ CLI Tools/);
  assert.match(html, /49 typed tools/);
  assert.match(html, /Inspect all 49 shipped/);
  assert.match(html, /49 MCP ↔ CLI Tools/);
  assert.ok(!html.includes('38 MCP'), 'Stale "38 MCP" count still present');
  assert.ok(!html.includes('38 typed'), 'Stale "38 typed" count still present');

  for (const tool of [
    'piton_propose_features',
    'piton_verify_acceptance',
    'piton_place_assembly_on_terrain',
    'piton_export_print_plates',
    'piton_build_foundation',
    'piton_build_opening',
    'piton_frame_opening',
    'piton_build_plumbing',
    'piton_validate_plumbing',
    'piton_build_electrical',
    'piton_validate_electrical',
    'piton_build_gas',
    'piton_validate_gas',
    'piton_import_cad',
    'piton_manage_assembly_layers',
  ]) {
    assert.ok(html.includes(tool), `Missing MCP tool "${tool}" in #mcp-tools-table`);
  }
});

test('built site omits Azuero references, hidden subpage links, source build docs, internal safety flags, browser-only framing, and leaks', () => {
  const forbidden = [
    // Non-owned terrain reference
    'Azuero',
    'azuero',
    'EPSG:32617',
    'Finca West Ridge',
    'Finca East Bench',
    // Private host / secret safety
    'silas-workstation',
    'taild7c550.ts.net',
    '/home/javi',
    '/home/silas',
    'nick-mercer',
    'static_creds',
    'ghp_',
    'sk-ant-',
    // Hidden subpages, source-build internals, internal safety flags & browser-only positioning
    'Run Locally',
    'No Python environment',
    'Runs in Browser',
    'runs directly in your browser',
    'in your browser',
    'browser-local',
    'Browser-Local',
    'browser tab',
    'browser kernel',
    'git clone',
    'pnpm start',
    'pnpm build:chat',
    'PITON_CHAT_STATE',
    'mcpServers',
    '/quickstart',
    '/templates',
    'href="/capabilities',
    'href="/ai-mcp',
    'Starter Templates',
    'review_state',
    'fabrication_release',
    'machine_actuation',
    'Zero silent release',
    'GitHub ↗',
    'data-open-beta-modal="github"',
    'data-open-beta-modal="join-beta"',
    'Session Resume',
    'Integration Notes',
    'Warm --resume',
  ];
  const walk = (dir) => {
    const out = [];
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) out.push(...walk(full));
      else if (/\.(html|css|js|xml|txt|md|json)$/.test(entry.name)) out.push(full);
    }
    return out;
  };
  for (const file of walk(distDir)) {
    const content = fs.readFileSync(file, 'utf8');
    for (const token of forbidden) {
      assert.ok(!content.includes(token), `Forbidden string "${token}" found in ${file}`);
    }
  }
});

test('all internal links and image src paths resolve cleanly', () => {
  const allowedStaticRoutes = new Set([
    '/',
    '/terms',
    '/favicon.svg',
    '/favicon.ico',
    '/favicon-32x32.png',
    '/apple-touch-icon.png',
    '/icon-192.png',
    '/icon-512.png',
    '/sitemap.xml',
    '/llms.txt',
    '/llms-full.txt',
    '/index.md',
    '/get-started.md',
    '/terms.md',
    '/.well-known/agent-skills/index.json',
  ]);
  for (const page of ['index.html', 'terms/index.html']) {
    const html = fs.readFileSync(path.join(distDir, page), 'utf8');
    for (const m of html.matchAll(/href="(\/[^"#?]*)/g)) {
      const target = m[1];
      if (target.startsWith('/_astro/') || allowedStaticRoutes.has(target)) {
        continue;
      }
      assert.fail(`Unexpected internal link "${target}" found in ${page}`);
    }
    for (const m of html.matchAll(/src="(\/images\/[^"]+)"/g)) {
      const imgPath = path.join(distDir, m[1].replace(/^\//, ''));
      assert.ok(fs.existsSync(imgPath), `Broken image src "${m[1]}" found in ${page}`);
    }
  }
});
