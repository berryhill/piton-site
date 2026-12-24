# Piton Studio Website Repository Rules (`piton-site`)

## Product & Positioning Invariants
- **Single-page flagship (pre-open-source beta):** Keep `/quickstart`, `/templates`, `/capabilities`, and `/ai-mcp` hidden until launch; present the complete story cleanly on `/` with anchor navigation.
- **Value proposition:** Piton Studio is open-source, local-first parametric CAD that runs on your own machine and works natively with your existing AI agent harnesses (Claude Code, Codex CLI, OpenCode, Antigravity, Hermes, OpenClaw). Do **not** position Piton Studio as "runs in browser" / "browser-local" / "no Python environment".
- **Public Beta CTAs (Self-Serve + Optional Discord):** Use `Get Started` as the primary CTA opening the self-serve install modal (AI agent prompt + release link `https://github.com/berryhill/piton-beta/releases/latest` + macOS/Linux/Windows one-liners), paired with a dedicated optional `Discord` CTA (`https://discord.gg/xJGBRC7xz`)—do not gate downloads behind Discord.
- **Public-domain LiDAR showcase only:** Use public-domain USGS 3DEP / NAIP terrain imagery (`USGS 3DEP · Red Rocks Foothills, CO`); never reference Azuero or non-owned private terrain datasets.
- **No internal safety flag banners on public marketing pages:** Do not expose internal repo flags (`review_state`, `fabrication_release`, `machine_actuation`) on public pages or footers; highlight open architecture, local SQLite model ownership, and bring-your-own-harness extensibility instead.
- **Zero secrets or private host leaks:** Never commit tokens, credentials, Tailscale hostnames, local workstation paths, or private operational details to public pages, configs, or tests.

## Stack & Visual Identity
- **Static Astro site** (`astro` + TypeScript strict mode), deployable to Kubernetes/LKE (`Dockerfile` + `nginx.conf` + `helm/`) or Cloudflare Pages (`npm run build` -> `dist/`).
- **Visual identity:** Piton Dark CAD Instrumentation palette (`#060b11` obsidian canvas, `#0b121b` shell, `#0f1823` panel, `#f47a35` Piton orange, `#59d8ff` viewport cyan, `#34d399` emerald, `#fbbf24` safety amber; `Space Grotesk` + `Inter` + `JetBrains Mono`) paired with real captured screenshots from the live Piton workbench.

## Canonical Commands
```bash
npm run dev      # Local Astro dev server (127.0.0.1)
npm run check    # Astro + TypeScript strict checks
npm run build    # Static build into dist/
npm test         # Static build, route, link & positioning verification tests
npm run verify   # Full check + build + test gate
```

## Workflow
- Work in a dedicated git worktree under `.worktrees/<slug>` on a typed branch (`feat/`, `fix/`, `docs/`, `chore/`).
- Run `npm run verify`, `npm audit --audit-level=moderate`, and `helm lint ./helm` locally and confirm GitHub Actions CI is green before merging PRs into `main`.
