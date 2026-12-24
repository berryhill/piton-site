# Piton Studio Website (`piton-site`)

Single-page flagship website for **Piton Studio** (`https://pitonstudio.com`) — open-source, local-first parametric CAD, LiDAR terrain, and AI-agent engineering software built to run on your machine with your existing AI harnesses.

## Structure

- **`/` (Single-Page Flagship):**
  - Auto-scanning 6-stop camera-zoom Workbench Tour (Modular Steel Frame, Piton AI + MCP inline schematics, Parts/Assemblies/Outputs tree, Rebar X-Ray Foundation, public-domain **USGS 3DEP Red Rocks Foothills, CO** LiDAR Terrain, Exploded Flange Coupling)
  - Interactive 4-scenario Agent-to-CAD MCP loop
  - 12-card Unified Engineering Capabilities grid (Mechanical Core, Global Equations, Verification, Structural Concrete, Framing, Openings, Code-Checked MEP, LiDAR Terrain, PBR Visualization, OpenBIM/Drawings/Print Plates, AI Harnesses) + 14 SE(3) Mates & Open Interchange strip
  - Supported AI Harnesses (Claude Code, Codex CLI, OpenCode, Antigravity, Hermes, OpenClaw), Multimodal Spatial Collaboration cards, and collapsible/filterable 49-tool `piton-mcp` ↔ `piton` CLI reference
  - Open-Source · Extensible · Bring Your Own Harness 3-layer architecture section
  - Self-serve **Get Started** modal wired to the site-wide primary CTA with copyable AI-agent setup instructions (`https://github.com/berryhill/piton-beta/releases/latest`) and macOS/Linux/Windows one-liners, paired with a separate optional **Discord** CTA (`https://discord.gg/xJGBRC7xz`)

## Local Development & Verification

Requires Node `>= 22.22.0 < 23`.

```bash
npm install
npm run dev       # http://127.0.0.1:4321
npm run verify    # astro check + astro build + node --test suite
```

## Kubernetes / Helm Deployment

Production deploys to Linode LKE (`https://pitonstudio.com`) via `.github/workflows/deploy.yml`:

- **Container image:** `ghcr.io/berryhill/piton-site-app` (multi-stage Astro static build + `nginx:1.27-alpine` with strict CSP/security headers, `www` → apex 301 redirect, and `/healthz` probes)
- **Analytics build variables (GitHub Actions repository variables):**
  - `PUBLIC_CF_ANALYTICS_TOKEN` — Cloudflare Web Analytics site token (renders `static.cloudflareinsights.com/beacon.min.js` on prod builds)
  - `PUBLIC_GA_MEASUREMENT_ID` — Google Analytics 4 Measurement ID (`G-...`), powering `gtag` pageviews plus click, scroll depth, section visibility, and engaged-time events (`get_started_click`, `get_started_tab_select`, `install_command_copy`, `beta_release_click`, `discord_invite_click`, `scroll_depth`, `section_view`, `engaged_time`, `workbench_tour_select`, `agent_loop_select`, `mcp_drawer_toggle`, `mcp_tool_filter`)
- **Helm chart:** `helm/` (`ingressClassName: nginx`, `cert-manager.io/cluster-issuer: "letsencrypt-http"`, TLS secret `piton-site-tls`)
