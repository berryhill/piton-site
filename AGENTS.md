# Piton Studio Website Repository Rules (`piton-site`)

## Product & Positioning Invariants
- **Value proposition:** Piton Studio is open-source, local-first parametric CAD that runs on your own machine and works natively with your existing AI agent harnesses (Claude Code, Codex CLI, OpenCode, Antigravity, Hermes, OpenClaw). Do **not** position Piton Studio as "runs in browser" / "browser-local" / "no Python environment".
- **Pre-Open-Source Beta CTAs:** Both `Get Started` and `GitHub` CTAs must open the Pre-Open-Source Beta modal redirecting visitors to Discord (`https://discord.gg/xJGBRC7xz`). Keep installation pages (`/quickstart`), setup instructions, and `/templates` hidden/removed until public launch.
- **No internal safety flag banners on public marketing pages:** Do not expose internal repo flags (`review_state=needs_human_review`, `fabrication_release=false`, `machine_actuation=false`) on public pages or footers; highlight open architecture, local SQLite model ownership, and bring-your-own-harness extensibility instead.
- **Truthful to shipped Piton capabilities:** Every CAD capability, OpenCASCADE feature, SE(3) mate type, LiDAR Terrain feature, Foundation/Rebar/Opening/MEP builder, and `piton-mcp` / `piton` CLI command documented on this site must reflect real shipped code in `berryhill/piton`. Never invent fictional benchmarks, fake user testimonials, or unshipped cloud/CAM features.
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
