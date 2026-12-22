# Piton Studio Website (`piton-site`)

Public open-source website, capability documentation, AI/MCP harness integration guide, and Starter Template showcase for **Piton Studio** (`https://github.com/berryhill/piton`) — the browser-local parametric 3D CAD, LiDAR Terrain, and AI-agent engineering workbench powered by OpenCASCADE WASM, Three.js, and SQLite OPFS.

## Pages

| Route | Purpose |
|---|---|
| `/` | Flagship overview: real Piton 3D workbench switcher, interactive Agent-to-CAD MCP loop, 5 engineering domains, local-first safety invariants, and quickstart |
| `/capabilities` | Technical catalog across Parametric B-Rep Parts, SE(3) Assemblies, LiDAR Terrain & Cross-Project Siting, Concrete Foundations & Rebar X-Ray, Deliverables (ISO A3 Drawings, STEP AP214, `.3mf` Print Plates), and Local-First Authority |
| `/ai-mcp` | Multi-harness MCP & CLI integration guide (Claude Code, Codex CLI, OpenCode, Antigravity, Hermes, OpenClaw), copy-paste configs, multimodal workflows, and filterable `piton_*` tool reference |
| `/templates` | Visual showcase with full-resolution screenshots of all 5 built-in Starter Templates and ISO A3 2D Orthographic Drawings |
| `/quickstart` | 2-minute local quickstart, OPFS/COOP-COEP notes, portable skillset installation, verification gate, and contribution guide |

## Local Development & Verification

Requires Node `>= 22.22.0 < 23`.

```bash
npm install
npm run dev       # http://127.0.0.1:4321
npm run verify    # astro check + astro build + node --test suite
```

## Kubernetes / Helm Deployment

Supports Linode LKE deployment (`https://pitonstudio.com`) via `.github/workflows/deploy.yml`:

- **Container image:** `ghcr.io/berryhill/piton-site-app` (multi-stage Astro static build + `nginx:1.27-alpine` with strict CSP/security headers and `/healthz` probes)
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
