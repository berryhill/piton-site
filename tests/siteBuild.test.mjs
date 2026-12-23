import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve(process.cwd(), 'dist');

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
  assert.match(sitemap, /https:\/\/pitonstudio\.com\/llms\.txt/);
  assert.match(sitemap, /https:\/\/pitonstudio\.com\/llms-full\.txt/);
  assert.match(sitemap, /<image:loc>https:\/\/pitonstudio\.com\/images\/workflow-ai-diagrams\.webp<\/image:loc>/);
  for (const hiddenRoute of ['/quickstart', '/templates', '/capabilities', '/ai-mcp']) {
    assert.ok(!sitemap.includes(hiddenRoute), `sitemap must not include ${hiddenRoute}`);
  }

  const robots = fs.readFileSync(path.join(distDir, 'robots.txt'), 'utf8');
  assert.match(robots, /Content-Signal: ai-train=yes, search=yes, ai-input=yes/);
  for (const bot of ['Googlebot', 'GPTBot', 'OAI-SearchBot', 'ClaudeBot', 'PerplexityBot', 'Applebot', 'Bingbot']) {
    assert.ok(robots.includes(`User-agent: ${bot}`), `robots.txt missing explicit allow for ${bot}`);
  }

  const llms = fs.readFileSync(path.join(distDir, 'llms.txt'), 'utf8');
  assert.match(llms, /# Piton Studio/);
  assert.match(llms, /https:\/\/pitonstudio\.com\/llms-full\.txt/);
  assert.match(llms, /49 typed MCP and CLI tools/);

  const llmsFull = fs.readFileSync(path.join(distDir, 'llms-full.txt'), 'utf8');
  assert.match(llmsFull, /piton_propose_features/);
  assert.match(llmsFull, /piton_import_cad/);
  assert.match(llmsFull, /piton_export_print_plates/);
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
  assert.match(headers, /llms\.txt>; rel="describedby"/);
  assert.match(headers, /X-Frame-Options: DENY/);

  assert.ok(fs.existsSync(path.join(distDir, 'favicon.svg')));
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

test('landing page ships Beta Discord modal, auto-tour hero, USGS LiDAR, 12 capability cards, 6 harnesses, and 49 MCP tools', () => {
  const html = fs.readFileSync(path.join(distDir, 'index.html'), 'utf8');
  assert.match(html, /Piton Studio/);
  assert.match(html, /3D CAD built for <span class="hero-accent">humans and AI agents\.<\/span>/);
  assert.ok(!html.includes('Parametric 3D CAD built for'), 'Hero H1 must drop leading "Parametric"');
  assert.match(html, /OpenCASCADE/i);
  assert.match(html, /Hawaiian Sling Assembly/);
  assert.match(html, /Studio Garage \+ Studio V2\.1/);
  assert.match(html, /id="workflow-lightbox"/);
  assert.match(html, /id="beta-modal"/);
  assert.match(html, /\/join-beta\/discord/);
  assert.match(html, /\/join-beta\/discord-footer/);
  assert.match(html, /https:\/\/discord\.gg\/xJGBRC7xz/);
  assert.match(html, /data-open-beta-modal="join-beta"/);
  assert.match(html, />Join Beta</);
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
    'join_beta_click',
    'discord_invite_click',
    'beta_modal_dismiss',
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

test('built site omits Azuero references, hidden subpage links, install docs, internal safety flags, browser-only framing, and leaks', () => {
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
    // Hidden subpages, install instructions, internal safety flags & browser-only positioning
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
    'Get Started',
    'GitHub ↗',
    'data-open-beta-modal="github"',
    'data-open-beta-modal="get-started"',
    'Session Resume',
    'Integration Notes',
    'Warm --resume',
  ];
  const walk = (dir) => {
    const out = [];
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) out.push(...walk(full));
      else if (/\.(html|css|js|xml|txt)$/.test(entry.name)) out.push(full);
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
  const allowedStaticRoutes = new Set(['/', '/terms', '/favicon.svg', '/sitemap.xml', '/llms.txt', '/llms-full.txt']);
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
