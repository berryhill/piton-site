import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve(process.cwd(), 'dist');

const expectedHtmlFiles = [
  'index.html',
  'capabilities/index.html',
  'ai-mcp/index.html',
];

const expectedImages = [
  'images/workbench-modular-frame.webp',
  'images/workbench-ai-mcp.webp',
  'images/template-modular-frame.webp',
  'images/template-flange-coupling.webp',
  'images/template-bench-vise.webp',
  'images/template-azuero-terrain.webp',
  'images/template-pier-foundation.webp',
  'images/drawing-iso-a3.webp',
];

test('all expected static HTML pages, sitemap, robots.txt, favicon, and Cloudflare _headers exist (no /quickstart or /templates)', () => {
  for (const rel of expectedHtmlFiles) {
    const full = path.join(distDir, rel);
    assert.ok(fs.existsSync(full), `Missing built page: ${rel}`);
    const html = fs.readFileSync(full, 'utf8');
    assert.match(html, /<title>[^<]+<\/title>/, `${rel} missing <title>`);
    assert.match(html, /<meta name="description" content="[^"]+"/, `${rel} missing description`);
    assert.match(html, /<link rel="canonical" href="https:\/\/pitonstudio\.com/, `${rel} missing canonical`);
  }

  assert.ok(!fs.existsSync(path.join(distDir, 'quickstart/index.html')), '/quickstart page must remain removed during pre-open-source beta');
  assert.ok(!fs.existsSync(path.join(distDir, 'templates/index.html')), '/templates page must remain hidden');

  const sitemap = fs.readFileSync(path.join(distDir, 'sitemap.xml'), 'utf8');
  assert.match(sitemap, /\/capabilities/);
  assert.match(sitemap, /\/ai-mcp/);
  assert.ok(!sitemap.includes('/quickstart'), 'sitemap must not include /quickstart');
  assert.ok(!sitemap.includes('/templates'), 'sitemap must not include /templates');

  const headers = fs.readFileSync(path.join(distDir, '_headers'), 'utf8');
  assert.match(headers, /Content-Security-Policy:/);
  assert.match(headers, /X-Frame-Options: DENY/);

  assert.ok(fs.existsSync(path.join(distDir, 'robots.txt')));
  assert.ok(fs.existsSync(path.join(distDir, 'favicon.svg')));
});

test('all real captured Piton workbench WebP images exist in dist/ and are non-empty', () => {
  for (const rel of expectedImages) {
    const full = path.join(distDir, rel);
    assert.ok(fs.existsSync(full), `Missing image asset: ${rel}`);
    const stat = fs.statSync(full);
    assert.ok(stat.size > 5_000, `Image asset unexpectedly small (${stat.size} bytes): ${rel}`);
  }
});

test('every page ships the Pre-Open-Source Beta Discord modal, auto-tour hero, and accurate Piton Studio content', () => {
  for (const rel of expectedHtmlFiles) {
    const html = fs.readFileSync(path.join(distDir, rel), 'utf8');
    assert.match(html, /id="beta-modal"/, `${rel} missing pre-open-source beta modal`);
    assert.match(html, /https:\/\/discord\.gg\/xJGBRC7xz/, `${rel} missing Discord invite URL`);
    assert.match(html, /data-open-beta-modal="get-started"/, `${rel} missing Get Started modal trigger`);
    assert.match(html, /data-open-beta-modal="github"/, `${rel} missing GitHub modal trigger`);
  }

  const home = fs.readFileSync(path.join(distDir, 'index.html'), 'utf8');
  assert.match(home, /Piton Studio/);
  assert.match(home, /OpenCASCADE/i);
  assert.match(home, /id="tour-play-toggle"/, 'Home missing hero tour play/pause toggle');
  assert.match(home, /id="tour-zoom-toggle"/, 'Home missing hero focus zoom toggle');
  assert.match(home, /workbench-ai-mcp\.webp/, 'Home missing Piton AI zoom slide');
  assert.match(home, /Keep your existing AI tools/i, 'Home missing Open Architecture & BYO Harness section');

  const aiMcp = fs.readFileSync(path.join(distDir, 'ai-mcp/index.html'), 'utf8');
  for (const harness of ['Claude Code', 'Codex CLI', 'OpenCode CLI', 'Antigravity', 'Hermes', 'OpenClaw']) {
    assert.ok(aiMcp.includes(harness), `Missing harness "${harness}" in /ai-mcp`);
  }
  assert.match(aiMcp, /piton_propose_features/);
  assert.match(aiMcp, /piton_verify_acceptance/);
  assert.match(aiMcp, /piton_place_assembly_on_terrain/);
  assert.match(aiMcp, /piton_export_print_plates/);
});

test('built HTML omits retired templates, install docs, internal safety flags, browser-only positioning, and private leaks', () => {
  const forbidden = [
    // Private host / secret safety
    'silas-workstation',
    'taild7c550.ts.net',
    '/home/javi',
    '/home/silas',
    'nick-mercer',
    'static_creds',
    'ghp_',
    'sk-ant-',
    // Retired install instructions, templates page, internal safety flags & browser-only positioning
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
    'Starter Templates',
    'review_state',
    'fabrication_release',
    'machine_actuation',
    'Zero silent release',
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

test('all internal href links and image src paths resolve to built assets or valid routes', () => {
  const validRoutes = new Set([
    '/',
    '/capabilities',
    '/ai-mcp',
  ]);
  for (const rel of expectedHtmlFiles) {
    const html = fs.readFileSync(path.join(distDir, rel), 'utf8');
    for (const m of html.matchAll(/href="(\/[^"#?]*)/g)) {
      const target = m[1];
      if (
        target.startsWith('/_astro/') ||
        target === '/favicon.svg' ||
        target === '/sitemap.xml'
      ) {
        continue;
      }
      assert.ok(validRoutes.has(target), `Broken internal link "${target}" found in ${rel}`);
    }
    for (const m of html.matchAll(/src="(\/images\/[^"]+)"/g)) {
      const imgPath = path.join(distDir, m[1].replace(/^\//, ''));
      assert.ok(fs.existsSync(imgPath), `Broken image src "${m[1]}" found in ${rel}`);
    }
  }
});
