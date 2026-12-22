# Piton Studio Website (`piton-site`)

Public website, engineering capability catalog, and AI harness / MCP reference for **Piton Studio** — open-source, local-first parametric CAD, LiDAR terrain, and AI-agent engineering software built to run on your machine with your existing AI harnesses.

## Pages

| Route | Purpose |
|---|---|
| `/` | Flagship overview: auto-scanning 6-stop camera-zoom Workbench Tour (5 projects, Piton AI + MCP inline schematics, Parts/Assemblies/Terrain trees, Rebar X-Ray, LiDAR Terrain, Exploded Kinematics), interactive Agent-to-CAD MCP loop, 6 engineering domains, Open Architecture / BYO-Harness section, and Pre-Open-Source Beta Discord CTA |
| `/capabilities` | Technical catalog across Parametric B-Rep Parts, SE(3) Assemblies, LiDAR Terrain & Cross-Project Siting, Foundations / Rebar X-Ray / Openings / MEP, STEP & OpenBIM IFC Import, Deliverables (ISO A3 Drawings, `.3mf` Print Plates), and Open Architecture |
| `/ai-mcp` | Multi-harness capability matrix (Claude Code, Codex CLI, OpenCode, Antigravity, Hermes, OpenClaw), multimodal spatial workflows, and filterable 38-tool `piton-mcp` ↔ `piton` CLI reference |

> **Pre-Open-Source Beta:** Both **Get Started** and **GitHub** CTAs open the Pre-Open-Source Beta modal pointing visitors to our Discord community (`https://discord.gg/xJGBRC7xz`). Installation pages (`/quickstart`) and `/templates` remain hidden until public launch.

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
- **Helm chart:** `helm/` (`ingressClassName: nginx`, `cert-manager.io/cluster-issuer: "letsencrypt-http"`, TLS secret `piton-site-tls`)
- **Manual render / lint:**

```bash
helm lint ./helm
helm template piton-site ./helm
```

## Cloudflare Pages Deployment

This repo also supports zero-config static Cloudflare Pages deployment (`public/_headers` ships strict CSP and security headers):

- **Framework preset:** `Astro`
- **Build command:** `npm run build`
- **Build output directory:** `dist`
- **Environment variable (optional):** `SITE_URL=https://pitonstudio.com`
