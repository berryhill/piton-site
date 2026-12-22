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
];

test('single-page flagship build outputs index.html, sitemap, robots.txt, favicon, _headers, and hides subpages', () => {
  const indexFull = path.join(distDir, 'index.html');
  assert.ok(fs.existsSync(indexFull), 'Missing built index.html');
  const html = fs.readFileSync(indexFull, 'utf8');
  assert.match(html, /<title>[^<]+<\/title>/, 'index.html missing <title>');
  assert.match(html, /<meta name="description" content="[^"]+"/, 'index.html missing description');
  assert.match(html, /<link rel="canonical" href="https:\/\/pitonstudio\.com\/"/, 'index.html missing canonical');

  for (const hidden of ['quickstart/index.html', 'templates/index.html', 'capabilities/index.html', 'ai-mcp/index.html']) {
    assert.ok(!fs.existsSync(path.join(distDir, hidden)), `${hidden} must remain hidden`);
  }

  const sitemap = fs.readFileSync(path.join(distDir, 'sitemap.xml'), 'utf8');
  assert.match(sitemap, /https:\/\/pitonstudio\.com\//);
  for (const hiddenRoute of ['/quickstart', '/templates', '/capabilities', '/ai-mcp']) {
    assert.ok(!sitemap.includes(hiddenRoute), `sitemap must not include ${hiddenRoute}`);
  }

  const headers = fs.readFileSync(path.join(distDir, '_headers'), 'utf8');
  assert.match(headers, /Content-Security-Policy:/);
  assert.match(headers, /X-Frame-Options: DENY/);

  assert.ok(fs.existsSync(path.join(distDir, 'robots.txt')));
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

test('landing page ships Beta Discord modal, auto-tour hero, USGS LiDAR, capabilities, 6 harnesses, and 38 MCP tools', () => {
  const html = fs.readFileSync(path.join(distDir, 'index.html'), 'utf8');
  assert.match(html, /Piton Studio/);
  assert.match(html, /OpenCASCADE/i);
  assert.match(html, /id="beta-modal"/);
  assert.match(html, /https:\/\/discord\.gg\/xJGBRC7xz/);
  assert.match(html, /data-open-beta-modal="join-beta"/);
  assert.match(html, />Join Beta</);
  assert.match(html, /id="tour-play-toggle"/);
  assert.match(html, /id="tour-zoom-toggle"/);
  assert.match(html, /workbench-ai-mcp\.webp/);
  assert.match(html, /template-usgs-terrain\.webp/);
  assert.match(html, /USGS 3DEP/i);
  assert.match(html, /Red Rocks Foothills/i);
  assert.match(html, /Keep your existing AI tools/i);

  for (const harness of ['Claude Code', 'Codex CLI', 'OpenCode CLI', 'Antigravity', 'Hermes', 'OpenClaw']) {
    assert.ok(html.includes(harness), `Missing harness "${harness}" on landing page`);
  }
  assert.match(html, /piton_propose_features/);
  assert.match(html, /piton_verify_acceptance/);
  assert.match(html, /piton_place_assembly_on_terrain/);
  assert.match(html, /piton_export_print_plates/);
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
  const html = fs.readFileSync(path.join(distDir, 'index.html'), 'utf8');
  for (const m of html.matchAll(/href="(\/[^"#?]*)/g)) {
    const target = m[1];
    if (target.startsWith('/_astro/') || target === '/favicon.svg' || target === '/sitemap.xml' || target === '/') {
      continue;
    }
    assert.fail(`Unexpected non-root internal link "${target}" found in single-page index.html`);
  }
  for (const m of html.matchAll(/src="(\/images\/[^"]+)"/g)) {
    const imgPath = path.join(distDir, m[1].replace(/^\//, ''));
    assert.ok(fs.existsSync(imgPath), `Broken image src "${m[1]}" found in index.html`);
  }
});
