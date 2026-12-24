export const SITE_META = {
  brand: 'Piton Studio',
  shortName: 'Piton',
  tagline: 'Open-source, local-first parametric CAD, LiDAR terrain, and AI-agent engineering workbench.',
  discordInvite: 'https://discord.gg/xJGBRC7xz',
  betaRepoUrl: 'https://github.com/berryhill/piton-beta',
  betaReleaseUrl: 'https://github.com/berryhill/piton-beta/releases/latest',
  betaIssuesUrl: 'https://github.com/berryhill/piton-beta/issues',
  betaSkillsUrl: 'https://github.com/berryhill/piton-beta/tree/main/skills/piton',
  betaHarnessSetupUrl: 'https://github.com/berryhill/piton-beta/blob/main/skills/piton/references/harness-setup.md',
  getStartedMarkdownUrl: 'https://pitonstudio.com/get-started.md',
  installUnixCmd: 'curl -fsSL https://github.com/berryhill/piton-beta/releases/latest/download/install.sh | sh',
  installWindowsCmd: 'irm https://github.com/berryhill/piton-beta/releases/latest/download/install.ps1 | iex',
  agentInstallPrompt:
    'Read https://pitonstudio.com/get-started.md and set up Piton Studio on this machine: install the latest release from https://github.com/berryhill/piton-beta/releases/latest, verify with `piton doctor` (add `~/.local/bin` to PATH if needed), follow `~/.piton/current/skills/piton/references/harness-setup.md` to configure `piton-mcp` for my harness, start `piton start --open` in the background, and confirm `piton sessions` is connected so we can start modeling.',
  siteUrl: 'https://pitonstudio.com',
};

export interface WorkbenchSlide {
  id: string;
  step: string;
  tabLabel: string;
  chromeTitle: string;
  badge: string;
  focusLabel: string;
  focusRegion: 'full' | 'right' | 'left' | 'center';
  zoomScale: number;
  zoomOrigin: string;
  hudCorner: 'bottom-left' | 'bottom-right' | 'top-left' | 'top-right';
  image: string;
  alt: string;
  captionTitle: string;
  captionBody: string;
}

export const WORKBENCH_SLIDES: readonly WorkbenchSlide[] = [
  {
    id: 'brep-parts',
    step: '01',
    tabLabel: '01 · B-Rep Parts',
    chromeTitle: 'PITON / Nested Bench Vise · ACME Threaded Lead Screw & Parts',
    badge: '6 OCCT Parts · ACME & M6 Threads · 13 Mates',
    focusLabel: 'FULL WORKBENCH · B-REP PARTS & THREADS',
    focusRegion: 'full',
    zoomScale: 1,
    zoomOrigin: '50% 50%',
    hudCorner: 'bottom-left',
    image: '/images/template-bench-vise.webp',
    alt: 'Piton Studio Workbench showing the Nested Bench Vise with real OpenCASCADE 3D modeled ACME threads on the brass lead screw, M6 threaded jaw bolts, 6 parametric Parts, and nested Movable Jaw Sub-Assembly',
    captionTitle: 'Parametric B-Rep Parts & Modeled Threads',
    captionBody: 'Model exact OpenCASCADE (OCCT) solids locally—including 360°-revolved ACME & metric screw threads, constrained sketches, cuts, fillets, and instant STEP/STL/3MF outputs.',
  },
  {
    id: 'se3-assemblies',
    step: '02',
    tabLabel: '02 · Assemblies',
    chromeTitle: 'PITON / Bolted Flange Coupling · Threaded M10 Bolts (Exploded 75%)',
    badge: '16 solids · M10×1.5 Threads · 4 BOM items',
    focusLabel: 'FULL WORKBENCH · SE(3) EXPLODED ASSEMBLY',
    focusRegion: 'full',
    zoomScale: 1,
    zoomOrigin: '50% 50%',
    hudCorner: 'bottom-left',
    image: '/images/template-flange-coupling.webp',
    alt: 'Piton Studio Workbench showing an exploded Bolted Flange Coupling assembly with 6 threaded M10 hex bolts, 6 brass hex nuts, circular patterns, and dashed explosion trails',
    captionTitle: 'Assemblies, Kinematics & Exploded Views',
    captionBody: 'Solve closed-loop 3D SE(3) mates across circular bolt patterns and nested sub-assemblies with sequential Exploded Views, live Motion Drivers, and BOM / Tube Cut Lists.',
  },
  {
    id: 'global-equations',
    step: '03',
    tabLabel: '03 · Equations',
    chromeTitle: 'PITON / 20-ft Modular Steel Frame · fx Parameters (21)',
    badge: 'OCCT SE(3) · 20 instances · 100 m engine',
    focusLabel: 'ZOOM → GLOBAL PARAMETERS & EQUATIONS',
    focusRegion: 'right',
    zoomScale: 1.62,
    zoomOrigin: '100% 34%',
    hudCorner: 'bottom-left',
    image: '/images/workbench-modular-frame.webp',
    alt: 'Piton Studio Workbench zoomed onto the 21 live Global Parameters and Equations driving the 20-ft Modular Steel Frame assembly',
    captionTitle: 'Project-Wide Equations & 100 m Scale',
    captionBody: 'Edit frame_X, tube_W, or clearance once in shared ƒx Global Equations and atomically regenerate every bound Part, connector, and mated Assembly up to 100 m building scale.',
  },
  {
    id: 'section-verify',
    step: '04',
    tabLabel: '04 · Sectioning',
    chromeTitle: 'PITON / Hawaiian Sling Assembly · Live Multi-Color Section Slice',
    badge: '4 instances · 9 mates · Section XZ @ 0 mm',
    focusLabel: 'FULL WORKBENCH · MULTI-COLOR SECTION CAPS',
    focusRegion: 'full',
    zoomScale: 1,
    zoomOrigin: '50% 50%',
    hudCorner: 'bottom-left',
    image: '/images/cap-04-section-verify.webp',
    alt: 'Piton Studio Workbench Evaluate mode showing a live multi-color stencil Section Slice cutting vertically through the Hawaiian Sling Assembly to inspect internal bores, grip grooves, and band plug clearances',
    captionTitle: 'Multi-Color Sections, Clearance & Acceptance Gates',
    captionBody: 'Slice straight through consumer products or full buildings with live multi-color 3D stencil caps while running exact OCCT Interference Detection, Clearance checks, and Acceptance Gates.',
  },
  {
    id: 'structural-concrete',
    step: '05',
    tabLabel: '05 · Concrete',
    chromeTitle: 'PITON / Reinforced Pier & I-Beam Foundation · Rebar X-Ray',
    badge: '6 piers · 179 solids · 0 clashes',
    focusLabel: 'FULL WORKBENCH · REBAR X-RAY & CONCRETE',
    focusRegion: 'full',
    zoomScale: 1,
    zoomOrigin: '50% 50%',
    hudCorner: 'bottom-left',
    image: '/images/template-pier-foundation.webp',
    alt: 'Piton Studio Workbench showing a 2x3 reinforced concrete pier foundation with translucent Rebar X-Ray, #4 mats, #5 L-dowels, stirrups, and W8x18 I-beams',
    captionTitle: 'Reinforced Concrete Foundations & Steel Subframes',
    captionBody: 'Inspect #3–#8 OCCT bentBar rebar mats, L-dowels, stirrups, J-anchor base plates, and AISC W-flange girders inside translucent concrete footings with Rebar X-Ray and material takeoffs.',
  },
  {
    id: 'architectural-framing',
    step: '06',
    tabLabel: '06 · Framing',
    chromeTitle: 'PITON / Parametric Studio V0.2.1 · CFS 92mm Framing & Steel Shell',
    badge: '14/28 layers · CFS studs · X-bracing · 48 mates',
    focusLabel: 'ZOOM → ZERO-CLASH WALL FRAMING & X-BRACING',
    focusRegion: 'center',
    zoomScale: 1.92,
    zoomOrigin: '48% 58%',
    hudCorner: 'bottom-left',
    image: '/images/cap-06-framing.webp',
    alt: 'Piton Studio Workbench zoomed directly into the structural steel tube shell, CFS 92mm and 64mm wall studs, rough openings, orange diagonal shear X-bracing, weldless floor cross-grid, and roof rafters',
    captionTitle: 'Wall Framing, Modular Structures & Stock Catalogs',
    captionBody: 'Frame full steel or lumber structures with king/jack/cripple studs, headers, shear X-bracing, and weldless floor grids constrained to strict supplier stock catalogs and 1D/2D cut lists.',
  },
  {
    id: 'architectural-openings',
    step: '07',
    tabLabel: '07 · Openings',
    chromeTitle: 'PITON / Parametric Studio V0.2.1 · 9ft Low-E Slider & Glazing',
    badge: '24mm Low-E DGU · Rough openings · 0 clashes',
    focusLabel: 'FULL WORKBENCH · 9FT SLIDER & LOW-E GLAZING',
    focusRegion: 'full',
    zoomScale: 1,
    zoomOrigin: '50% 50%',
    hudCorner: 'bottom-left',
    image: '/images/cap-07-openings.webp',
    alt: 'Piton Studio Workbench displaying charcoal aluminum 9-foot sliding glass doors and Low-E glazed windows fitted clash-free inside CFS rough-opening framing above a teak floor',
    captionTitle: 'Parametric Doors, Windows & Low-E Glazing',
    captionBody: 'Place clash-free sliding, French, pocket, or hinged doors and Low-E glazed windows directly into rough-opening framing with live swing/slide kinematics and swing clearance keep-outs.',
  },
  {
    id: 'code-checked-mep',
    step: '08',
    tabLabel: '08 · MEP Systems',
    chromeTitle: 'PITON / Parametric Studio V0.2.1 · Plumbing, NEC Electrical & Gas',
    badge: 'IPC DWV/PEX · 100A NEC EMT · IFGC LP Gas',
    focusLabel: 'FULL WORKBENCH · PLUMBING, ELECTRICAL & GAS',
    focusRegion: 'full',
    zoomScale: 1,
    zoomOrigin: '50% 50%',
    hudCorner: 'bottom-left',
    image: '/images/cap-08-mep.webp',
    alt: 'Piton Studio Workbench isolating coordinated MEP systems inside the steel frame: under-floor PVC DWV and PEX-A plumbing, 100A NEC electrical load center with orange EMT conduits and pendant lighting, and exterior 50lb LP propane fuel gas manifold',
    captionTitle: 'Plumbing (IPC), Electrical (NEC) & Fuel Gas (IFGC)',
    captionBody: 'Coordinate slope-aware PVC DWV and PEX-A plumbing, 100A–200A NEC load centers with EMT conduits, and IFGC LP/NG fuel gas piping in one clash-checked, code-validated model.',
  },
  {
    id: 'lidar-terrain',
    step: '09',
    tabLabel: '09 · LiDAR',
    chromeTitle: 'PITON / USGS 3DEP · Red Rocks Foothills, CO (Public Domain LiDAR)',
    badge: 'EPSG:32613 · 25.97 ha · 172 m relief',
    focusLabel: 'ZOOM → USGS 3DEP LIDAR, DTM & RUNOFF',
    focusRegion: 'left',
    zoomScale: 1.58,
    zoomOrigin: '0% 60%',
    hudCorner: 'top-right',
    image: '/images/template-usgs-terrain.webp',
    alt: 'Piton Studio LiDAR Terrain viewport zoomed onto the left Terrain tree and public-domain USGS 3DEP 1m bare-earth DTM and NAIP orthophoto for Red Rocks Foothills, Colorado with GPU contour lines, A to B elevation profile, and runoff trace',
    captionTitle: 'Public-Domain LiDAR Terrain, Drainage & 1:1 Siting',
    captionBody: 'Ingest real GeoTIFF bare-earth DTMs (shown: USGS 3DEP & NAIP imagery of Red Rocks Foothills, CO), orthophotos, and GeoJSON parcels to inspect GPU contours, runoff traces, and 1:1 pier heights.',
  },
  {
    id: 'pbr-visualization',
    step: '10',
    tabLabel: '10 · PBR & Grass',
    chromeTitle: 'PITON / Studio Garage + Studio V2.1 · Level Grass Site & 3D Grass',
    badge: '30×30 m 3D GPU Grass · Gravel Pad · Cut/Fill 132 m³',
    focusLabel: 'FULL WORKBENCH · SITE GROUND & 3D GRASS',
    focusRegion: 'full',
    zoomScale: 1,
    zoomOrigin: '50% 50%',
    hudCorner: 'bottom-left',
    image: '/images/cap-10-pbr-viz.webp',
    alt: 'Piton Studio Workbench showing a two-story Studio Garage and Studio V2.1 timber-and-steel pavilion sited at 1:1 scale on a 30x30 m lush 3D GPU mixed-grass parcel with a feathered compacted gravel pad and live Site Analysis cut/fill telemetry',
    captionTitle: 'Realistic PBR Display, Site Ground & 3D Grass',
    captionBody: 'Site full multi-story assemblies onto GPU-instanced 3D mixed grass and feathered gravel pads with zero-rebuild PBR lighting—strictly excluded from BOM, STEP, and clash checks.',
  },
  {
    id: 'drawings-print',
    step: '11',
    tabLabel: '11 · Drawings',
    chromeTitle: 'PITON / Modular Frame 20ft ISO · 2D Engineering Drawing (ISO A3)',
    badge: 'ISO A3 Third-Angle · 4 HLR Views · BOM & Cut List',
    focusLabel: 'FULL WORKBENCH · ISO A3 DRAWINGS & BOM',
    focusRegion: 'full',
    zoomScale: 1,
    zoomOrigin: '50% 50%',
    hudCorner: 'bottom-left',
    image: '/images/drawing-iso-a3.webp',
    alt: 'Piton Studio 2D Engineering Drawing modal showing an ISO A3 Third-Angle 4-view drawing of the 20-ft Modular Steel Frame with dimensions, Bill of Materials, Tube Cut List, SVG download, and PDF print',
    captionTitle: 'STEP / IFC Import, ISO A3 Drawings & .3mf Print Plates',
    captionBody: 'Import STEP and OpenBIM IFC models, generate ISO A3 Third-Angle 4-view/6-view SVG/PDF drawings with BOM and Cut Lists, and auto-pack multi-plate .3mf or scaled STL kits.',
  },
  {
    id: 'ai-harnesses',
    step: '12',
    tabLabel: '12 · AI & MCP',
    chromeTitle: 'PITON / 20-ft Modular Steel Frame · Piton AI (Claude Code MCP)',
    badge: 'Live MCP · 49 Tools · Inline 2D Schematics',
    focusLabel: 'ZOOM → PITON AI, MCP & INLINE SCHEMATICS',
    focusRegion: 'right',
    zoomScale: 1.64,
    zoomOrigin: '100% 42%',
    hudCorner: 'bottom-left',
    image: '/images/workbench-ai-mcp.webp',
    alt: 'Piton Studio Workbench zoomed on the Piton AI panel connected to Claude Code via MCP with an expanded inline 2D engineering schematic option card',
    captionTitle: 'Native MCP, CLI, Multimodal AI & Local Custody',
    captionBody: 'Plug Claude Code, Codex CLI, OpenCode, Antigravity, Hermes, or OpenClaw into 49 typed MCP/CLI tools with inline 2D schematic options, spatial voice, staged previews, and local SQLite history.',
  },
];

export interface WorkflowSpotlight {
  id: string;
  tag: string;
  tone: 'orange' | 'cyan' | 'emerald' | 'amber';
  title: string;
  summary: string;
  image: string;
  alt: string;
  caption: string;
}

export const WORKFLOW_SPOTLIGHTS: readonly WorkflowSpotlight[] = [
  {
    id: 'ai-2d-schematics',
    tag: 'AI Visual UX · piton-diagram',
    tone: 'cyan',
    title: 'Inline 2D Engineering Schematics & Side-by-Side Compare',
    summary:
      'Before spending compute rebuilding 3D solids, your AI agent draws millimeter-accurate 2D CAD elevations (Existing / Added / Highlight) in a full-width Compare Lightbox so you pick the exact geometry trade-off.',
    image: '/images/workflow-ai-diagrams.webp',
    alt: 'Piton AI Compare Lightbox displaying three side-by-side 2D millimeter elevation schematics for a loft ladder design with Selected and Choose actions',
    caption: 'Piton AI Compare Lightbox · 3 millimeter-scaled 2D CAD elevation options side by side',
  },
  {
    id: 'supplier-cad-import',
    tag: 'Supplier Parts · .step / .ifc',
    tone: 'orange',
    title: 'Import Real Supplier Parts with BOM Provenance',
    summary:
      'Drop exact OCCT B-rep (.step/.stp) or OpenBIM/mesh (.ifc, .stl, .3mf, .glb, .obj) parts directly into your project with Supplier, SKU, Unit Price, URL auto-fill, and 1-click Workspace Part Library reuse.',
    image: '/images/workflow-supplier-import.webp',
    alt: 'Piton Studio Import Supplier CAD, Mesh, and OpenBIM Part dialog showing .step/.ifc dropzone, BOM Role, Supplier, SKU, Unit Price, Product URL, and Part Library save toggle',
    caption: 'Import Supplier CAD / Mesh / OpenBIM Part · BOM SKU, Unit Price & Part Library',
  },
  {
    id: 'supplier-catalog-browser',
    tag: 'Vendor Catalogs · 9+ Suppliers',
    tone: 'emerald',
    title: 'Built-In Certified Supplier CAD & BIM Directory',
    summary:
      'Jump straight into McMaster-Carr, Blum, Häfele, Southco, Sugatsune, MISUMI, Simpson Strong-Tie, 80/20 Aluminum Framing, and BIMobject STEP/IFC catalogs right from the workbench.',
    image: '/images/workflow-supplier-directory.webp',
    alt: 'Piton Studio Find Real Supplier CAD and BIM Parts directory listing McMaster-Carr, Blum, Hafele, Southco, Sugatsune, MISUMI, Simpson Strong-Tie, 80/20, and BIMobject',
    caption: 'Find Real Supplier CAD & BIM Parts · Direct STEP & IFC vendor catalog browser',
  },
  {
    id: 'scaled-3mf-stl-export',
    tag: '3D Print · .3mf & Scaled .stl',
    tone: 'amber',
    title: 'Scale-Down .3mf Print Plates & .stl Kit Exports',
    summary:
      'Scale full-size structures down (1:1, 1:10, 1:20, 1:40), auto-orient flat on Z=0, split by support requirements, verify the Live 2D Bed Preview, and export ready-to-slice .3mf packs or scaled .stl kits.',
    image: '/images/workflow-3mf-stl-export.webp',
    alt: 'Piton Studio Print Plates (.3mf) exporter set to 1:20 scale on a 350x350 mm bed showing all 20 color-coded scaled frame pieces auto-packed in the Live 2D Bed Preview with auto-orient flat and zero supports',
    caption: 'Print Plates (.3mf) & Scaled .stl · 1:20 Scale-Down · Live 2D 350×350 mm Bed Preview',
  },
];

export interface AgentWorkflowScenario {
  id: string;
  label: string;
  prompt: string;
  steps: readonly string[];
  code: string;
  outcomes: readonly string[];
}

export const AGENT_SCENARIOS: readonly AgentWorkflowScenario[] = [
  {
    id: 'parametric-part',
    label: '01 · Parametric B-Rep Part',
    prompt: '“Model a 3-way corner connector for 100×100×3 mm square tubing with 0.5 mm slip clearance, M10 through-bolt holes, and 4 mm outer edge fillets.”',
    steps: [
      'Inspect active project & bind shared global parameters in millimeters.',
      'Stage an OpenCASCADE B-rep preview (extrude + hollow sockets + through-holes) without overwriting committed history.',
      'Query live brepEdges from OCCT, propose selective 4 mm fillets, capture isometric + section screenshots, and commit.',
    ],
    code: `$ piton-mcp -> piton_propose_features({
    units: "mm",
    features: [
      { id: "extrude1", kind: "extrude", profile: "rectangle", paramExprs: { width: "core_size" } },
      { id: "cut1",     kind: "extrude", operation: "cut", targetBodyId: "extrude1", ... },
      { id: "fillet1",  kind: "edgeFillet", targetBodyId: "cut1", radiusMm: 4, edgeIds: [...] }
    ]
  })
✓ staged proposalKey="prop_9f3a" · manifold=true · volume=684,120 mm³
$ piton-mcp -> piton_capture_viewport({ preset: "isometric" })
$ piton-mcp -> piton_commit_preview({ proposalKey: "prop_9f3a" })
✓ committed revision rev_14 · saved to local SQLite`,
    outcomes: [
      'Exact OCCT B-Rep solid',
      'Zero invented face/edge IDs',
      'Immutable local revision',
    ],
  },
  {
    id: 'assembly-gate',
    label: '02 · Assembly & Acceptance Gate',
    prompt: '“Assemble the 20-ft modular steel frame from our sub-assemblies, enforce strict catalog stock limits, verify zero clashes, and export a 6-view drawing pack.”',
    steps: [
      'Compose rigid & flexible nested sub-assemblies via incremental piton_patch_assembly operations.',
      'Run deterministic piton_verify_acceptance checking envelope, OCCT solid clashes, floating members, and strict catalog stock compliance.',
      'Capture a 6-view orthographic_sheet audit and export Assembly + unique-part ISO A3 drawings.',
    ],
    code: `$ piton-mcp -> piton_verify_acceptance({
    envelopeMm: { x: 6058, y: 2438, z: 2591, tolMm: 2 },
    maxInterferences: 0,
    maxDisconnectedMembers: 0,
    enforceCatalog: true
  })
✓ passed=true · interferences=0 · disconnected=0 · catalogViolations=0
$ piton-mcp -> piton_export_drawing({
    layout: "6-view",
    includeUniqueParts: true,
    download: true
  })
✓ generated modular-frame-drawing-pack.zip (Assembly + 4 unique parts)`,
    outcomes: [
      '0 OCCT solid clashes',
      '100% catalog compliant',
      '6-view ISO A3 + BOM pack',
    ],
  },
  {
    id: 'terrain-siting',
    label: '03 · LiDAR Terrain & Pier Siting',
    prompt: '“Analyze the USGS 3DEP Red Rocks Foothills DTM, site our 20-ft modular frame on the lower bench at true 1:1 scale, and report corner pier heights and slope runoff.”',
    steps: [
      'Inspect live UTM 13N (EPSG:32613) USGS 3DEP GeoTIFF DTM metrics, slope buildability buckets, and elevation bounds.',
      'Place the cross-project Assembly directly on the terrain mesh at 1:1 scale with zero part duplication.',
      'Cut an A→B cross-section profile and steepest-descent drainage trace to verify foundation pier drops.',
    ],
    code: `$ piton-mcp -> piton_place_assembly_on_terrain({
    sourceProjectId: "proj_modular_frame",
    assemblyDocumentId: "asm_20ft_iso",
    eastingM: 482350.0, northingM: 4390650.0, yawDeg: 18
  })
✓ sited at 1:1 · piers SW=0.45m SE=1.12m NE=1.58m NW=0.84m
  crossSlopeDrop=1.13 m · cutFillEstimate=+4.2 m³ fill
$ piton-mcp -> piton_analyze_terrain({ action: "drainage", ... })
✓ traced 167 m runoff path · ΔZ=-33.2 m`,
    outcomes: [
      'True 1:1 UTM siting',
      'Live 4-corner pier heights',
      'Zero part duplication',
    ],
  },
  {
    id: 'print-plates',
    label: '04 · 3D Print Plates (.3mf)',
    prompt: '“Plan a 1:20 scale 3D-printable kit of the steel frame for a 256×256 mm build plate, split supports vs. no-supports, and export slicer-safe plates.”',
    steps: [
      'Run planOnly: true first to inspect exact BOM multiplicity, auto-orientation flat on Z=0, and 45° diagonal bar packing.',
      'Separate bridgeable hollow tubes (no supports) from cantilevered connectors (supports with 15 mm edge margin).',
      'Export per_bed_zip packaging with zero bundled slicer profiles so OrcaSlicer / Bambu Studio preserve your printer config.',
    ],
    code: `$ piton-mcp -> piton_export_print_plates({
    planOnly: true, scale: "1:20",
    bedWidthMm: 256, bedDepthMm: 256, splitBySupports: true
  })
✓ 2 beds planned · 20 BOM parts · autoOrient=Z0 · 45° bar nesting
  Plate 01 (No Supports): 12 hollow SHS tubes (bridgeable)
  Plate 02 (Supports, 15mm margin): 8 3-way corner connectors
$ piton-mcp -> piton_export_print_plates({
    planOnly: false, packaging: "per_bed_zip", ...
  })
✓ exported modular-frame-1to20-plates.zip`,
    outcomes: [
      'Exact BOM multiplicity',
      '45° diagonal bar nesting',
      'Slicer-profile safe .3mf',
    ],
  },
];

export interface DomainOverview {
  index: string;
  accent: 'orange' | 'cyan' | 'emerald' | 'amber';
  title: string;
  summary: string;
  highlights: readonly string[];
}

export const CORE_DOMAINS: readonly DomainOverview[] = [
  {
    index: '01 / B-REP KERNEL',
    accent: 'orange',
    title: 'Parametric B-Rep Parts',
    summary: 'Exact OpenCASCADE (OCCT) solid modeling running locally on your machine—zero cloud geometry servers and zero mesh approximations.',
    highlights: [
      '2D Sketcher with constraints, arcs, splines &amp; polygons',
      'Extrude, Cut, Revolve, Hole Wizard, Shell, Rib &amp; Mirror',
      'Selective Edge Fillet/Chamfer, <code>bentBar</code> sweep &amp; exact mass/CoM',
    ],
  },
  {
    index: '02 / SE(3) ASSEMBLIES',
    accent: 'cyan',
    title: 'Assemblies & Kinematics',
    summary: 'Closed-loop 3D SE(3) mate solver with sparse Jacobian and chirality pre-check supporting nested rigid & flexible sub-assemblies.',
    highlights: [
      '14 mate types including Gear, Screw, Hinge, Slot &amp; Limits',
      'Live kinematic Motion Driver, 3D drag &amp; sequential Exploded Views',
      'Nested sub-assemblies, component patterns, BOM &amp; Tube Cut Lists',
    ],
  },
  {
    index: '03 / GLOBAL EQUATIONS',
    accent: 'emerald',
    title: 'Project-Wide Parameters & 100 m Engine',
    summary: 'Drive mechanical assemblies or full-scale buildings from one shared equation table instead of editing parts one by one.',
    highlights: [
      'Shared <code>ƒx</code> global equations (<code>min</code>, <code>max</code>, <code>sqrt</code>, <code>sin</code>, <code>cos</code>) in canonical millimeters',
      'One-click atomic regeneration across every bound Part, connector, and mated Assembly',
      'True <code>100,000 mm</code> (100 m) architectural &amp; structural scale with instant <code>MMGS</code> / <code>IPS</code> unit switching',
    ],
  },
  {
    index: '04 / VERIFICATION & SECTIONING',
    accent: 'amber',
    title: 'Multi-Color Sections, Clearance & Acceptance Gates',
    summary: 'Inspect internal assemblies visually and catch clashes, floating members, or stock violations deterministically before committing.',
    highlights: [
      'Live multi-color 3D stencil Section Slices plus instant zero-rebuild Visibility (<code>hide</code>, <code>isolate</code>, <code>transparent</code>)',
      'Exact OCCT solid Interference Detection, minimum 3D surface Clearance (<code>BRepExtrema</code>) &amp; MateXpert diagnostics',
      'Deterministic Acceptance Gate verifying envelopes, zero clashes, zero disconnected members &amp; strict catalog rules',
    ],
  },
  {
    index: '05 / STRUCTURAL CONCRETE',
    accent: 'orange',
    title: 'Reinforced Concrete Foundations & Steel Subframes',
    summary: 'Generate clash-free reinforced concrete foundations and structural steel subframes with live Rebar X-Ray and material takeoffs.',
    highlights: [
      'Spread footings, piers &amp; pedestals, strip/stem walls, monolithic slabs &amp; AISC W-flange steel girders (<code>W6x15</code>–<code>W12x26</code>)',
      'Parametric <code>#3–#8</code> <code>bentBar</code> rebar mats, L-dowels, 135°/90° stirrups, J/L anchor bolts, drilled base plates &amp; grout pads',
      'Auto-derives column grids from a house frame or solves variable hillside pier heights on LiDAR terrain with Concrete (<code>m³</code>/<code>yd³</code>) &amp; Rebar schedules',
    ],
  },
  {
    index: '06 / ARCHITECTURAL FRAMING',
    accent: 'cyan',
    title: 'Wall Framing, Modular Structures & Strict Stock Catalogs',
    summary: 'Frame walls, roofs, and modular structures in real lumber or structural steel constrained to stock sizes you can actually buy.',
    highlights: [
      'Zero-clash rough-opening wall framing (<code>2×4</code> / <code>2×6</code> lumber, steel SHS &amp; C-channel): king/jack/cripple studs, double headers, plates &amp; cut sheathing',
      'Workspace Part Library (<code>stock-1d</code> profiles, <code>stock-2d</code> sheets &amp; reusable static parts) with durable <code>strict_catalog</code> policies across AI turns',
      'Automated Supplier Cut Lists with 1D First-Fit Decreasing bar counts and 2D kerf-adjusted sheet takeoffs',
    ],
  },
  {
    index: '07 / ARCHITECTURAL OPENINGS',
    accent: 'emerald',
    title: 'Parametric Doors, Windows & Glazing',
    summary: 'Drop in clash-free architectural doors, windows, and hinges with live swing/slide kinematics, realistic glazing, and clearance keep-outs.',
    highlights: [
      '14 builders: single/French/sliding/pocket/barn doors, fixed/casement/awning/hung/slider windows &amp; butt/strap/pivot hinges',
      'Live <code>0–110°</code>/<code>180°</code> hinge swings and linear slide tracks, LH/RH/LHR/RHR handing, Low-E/tempered/frosted glass &amp; wood/anodized finishes',
      'Clash-checked Swing Clearance Keep-Out envelopes (excluded from fabrication BOM), opening schedules &amp; 2D plan swing arcs',
    ],
  },
  {
    index: '08 / CODE-CHECKED MEP',
    accent: 'amber',
    title: 'Plumbing (IPC), Electrical (NEC) & Fuel Gas (IFGC)',
    summary: 'Model coordinated, slope-aware mechanical, electrical, and plumbing systems with built-in code validators and framing penetration specs.',
    highlights: [
      '<strong>Plumbing (IPC):</strong> slope-aware Sch 40 PVC DWV, PEX-A/B &amp; Type L copper runs, manifolds, shutoffs, fixtures &amp; IPC §704/706/710/909 checks',
      '<strong>Electrical (NEC):</strong> 100A–200A load centers, translucent NEC 110.26 working-clearance zones, EMT/PVC/MC conduits, CFS boxes &amp; split-phase load calcs',
      '<strong>Fuel Gas (IFGC / NFPA 54 &amp; 58):</strong> LP tanks or NG meters, clearance envelopes, 2-stage regulators, Black Iron/CSST/PE-2708 piping &amp; BTU/h sizing',
    ],
  },
  {
    index: '09 / LIDAR TERRAIN & SITING',
    accent: 'emerald',
    title: 'LiDAR Terrain, Drainage & 1:1 Building Siting',
    summary: 'Ingest real bare-earth GeoTIFF DTMs, orthophotos, and parcel boundaries, then site full building assemblies onto sloped ground at 1:1 scale.',
    highlights: [
      'Whole-folder GeoTIFF DTM + <code>EPSG:3857</code>/<code>4326</code> → UTM orthophoto drape &amp; WGS84 GeoJSON parcel polygons',
      'Slope buildability buckets, GPU contours, real sun shadows, A→B elevation cross-sections &amp; steepest-descent runoff tracing',
      'Cross-project 1:1 Assembly siting with live 4-corner pier/stilt heights (<code>SW</code>/<code>SE</code>/<code>NE</code>/<code>NW</code>), cross-slope drop &amp; cut/fill volume (<code>m³</code>)',
    ],
  },
  {
    index: '10 / ARCHITECTURAL VISUALIZATION',
    accent: 'cyan',
    title: 'Realistic PBR Display, Site Ground & 3D Grass',
    summary: 'Switch effortlessly between precision engineering view and client-ready architectural site visuals—without polluting your CAD model.',
    highlights: [
      'Zero-rebuild display modes (<code>engineering</code>, <code>shaded</code>, <code>realistic</code> triplanar PBR) across Dark CAD, Daylight &amp; Studio lighting',
      'Declarative <code>siteGround</code> and synthetic terrain with GPU-instanced 3D grass blades that auto-clear under structural footprints',
      'Feathered dirt, gravel, tosca &amp; asphalt pads/driveways with 3D pebble scatter—strictly excluded from BOM, STEP &amp; clash checks',
    ],
  },
  {
    index: '11 / OPENBIM, DRAWINGS & 3D PRINT',
    accent: 'orange',
    title: 'STEP / IFC Import, Drawings & .3mf Print Plates',
    summary: 'Import supplier CAD and OpenBIM IFC models, export 6-view engineering drawings, and pack assemblies for mechanical or architectural scale 3D printing.',
    highlights: [
      'Native OCCT STEP B-rep &amp; OpenBIM <code>.ifc</code> (<code>IfcDoor</code>/<code>IfcWindow</code> + mateable datum planes) import with Supplier/SKU/Price BOM provenance',
      'ISO A3 Third-Angle 4-view &amp; 6-view SVG/PDF drawings with BOM/Cut Lists, unique-part <code>.zip</code> packs &amp; multi-body STEP AP214',
      'Plan-first <code>.3mf</code> Print Plates &amp; scaled STL kits (<code>1:10</code>, <code>1:20</code>, <code>1:40</code>) with <code>Z = 0</code> auto-orientation, bridge-aware support splitting &amp; 45° diagonal bar packing',
    ],
  },
  {
    index: '12 / AGENT HARNESSES & CUSTODY',
    accent: 'amber',
    title: 'Native MCP, CLI, Multimodal AI & Local Custody',
    summary: 'Plug your existing AI coding harnesses into a private, local-first workbench where every change previews cleanly into immutable SQLite history.',
    highlights: [
      'Works with Claude Code, Codex CLI, OpenCode, Antigravity, Hermes &amp; OpenClaw via typed <code>piton_*</code> MCP tools and the <code>piton</code> CLI',
      'Spatial Voice overlay on clicked 3D faces/edges, QR phone field capture &amp; zero-compute inline diagrams / annotated options',
      'Staged previews (<code>propose → inspect → commit</code>), immutable local SQLite WAL history, archive/restore &amp; portable <code>.piton-custody.json</code> backups',
    ],
  },
];

export const MATE_GROUPS = [
  {
    label: 'Standard Mates (7)',
    items: ['Coincident', 'Concentric', 'Distance', 'Angle', 'Parallel', 'Perpendicular', 'Width'],
  },
  {
    label: 'Kinematic & Limit (4)',
    items: ['Limit Distance', 'Limit Angle', 'Tangent', 'Slot'],
  },
  {
    label: 'Mechanical Coupling (3)',
    items: ['Screw', 'Gear', 'Hinge'],
  },
  {
    label: 'Open Interchange & Outputs',
    items: ['STEP AP214 (Import/Export)', 'OpenBIM IFC', 'ISO A3 SVG/PDF', 'Scaled STL', '.3mf Print Plates', 'GeoTIFF DTM & Ortho', 'WGS84 GeoJSON'],
  },
] as const;

export const SUPPORTED_HARNESSES = [
  'Claude Code',
  'Codex CLI',
  'OpenCode CLI',
  'Antigravity',
  'Hermes',
  'OpenClaw',
] as const;

export interface McpToolRow {
  category: 'Parts' | 'Assemblies' | 'Architecture & MEP' | 'Verification' | 'Library & Rules' | 'Terrain' | 'Viewport & Exports';
  mcpTool: string;
  cliEquiv: string;
  purpose: string;
}

export const MCP_TOOLS: readonly McpToolRow[] = [
  { category: 'Parts', mcpTool: 'piton_list_sessions', cliEquiv: 'piton sessions', purpose: 'Discover connected live Piton Studio sessions on your machine' },
  { category: 'Parts', mcpTool: 'piton_inspect_part', cliEquiv: 'piton inspect', purpose: 'Read active or background Part(s), B-rep volume/mass/bounds, and live brepFaces / brepEdges' },
  { category: 'Parts', mcpTool: 'piton_create_part', cliEquiv: 'piton create-part <name>', purpose: 'Create and open a new parametric B-rep Part in the active project' },
  { category: 'Parts', mcpTool: 'piton_propose_features', cliEquiv: 'piton preview --file action.json', purpose: 'Evaluate & stage OpenCASCADE features (supports paramExprs up to 100,000 mm)' },
  { category: 'Parts', mcpTool: 'piton_get_parameters', cliEquiv: 'piton params list', purpose: 'Read Project Global Parameters & Equations with resolved values' },
  { category: 'Parts', mcpTool: 'piton_set_parameters', cliEquiv: 'piton params set --file p.json', purpose: 'Update Global Parameters and atomically regenerate all bound Parts & Assemblies' },
  { category: 'Parts', mcpTool: 'piton_open_document', cliEquiv: 'piton open <documentId>', purpose: 'Switch active document tab to any Part, Assembly, or Terrain UUID' },
  { category: 'Parts', mcpTool: 'piton_archive_documents', cliEquiv: 'piton archive / restore <id...>', purpose: 'Non-destructively archive or restore obsolete documents while preserving immutable revisions' },
  { category: 'Parts', mcpTool: 'piton_commit_preview', cliEquiv: 'piton commit <proposalKey>', purpose: 'Commit a verified staged Part or Assembly preview into immutable local history' },
  { category: 'Parts', mcpTool: 'piton_cancel_preview', cliEquiv: 'piton cancel [proposalKey]', purpose: 'Discard an uncommitted staged preview cleanly' },

  { category: 'Assemblies', mcpTool: 'piton_create_assembly', cliEquiv: 'piton create-assembly <name>', purpose: 'Create and open a new parametric multi-component Assembly' },
  { category: 'Assemblies', mcpTool: 'piton_inspect_assembly', cliEquiv: 'piton inspect-assembly', purpose: 'Read solved SE(3) poses, DOFs, faces, mates, conflicts, BOM & Cut List' },
  { category: 'Assemblies', mcpTool: 'piton_propose_assembly', cliEquiv: 'piton propose-assembly --file a.json', purpose: 'Stage Assembly operations (insert, 14 mate types, patterns, explodeStep)' },
  { category: 'Assemblies', mcpTool: 'piton_patch_assembly', cliEquiv: 'MCP incremental patch', purpose: 'Incrementally add, update, or remove Assembly operations by operation ID' },
  { category: 'Assemblies', mcpTool: 'piton_drive_motion', cliEquiv: 'piton drive <rotate|translate|reset>', purpose: 'Drive live SE(3) kinematics (screw, gear, hinge, limits) without mutating revisions' },
  { category: 'Assemblies', mcpTool: 'piton_set_exploded_view', cliEquiv: 'piton explode <0..1>', purpose: 'Interpolate sequential Exploded View with dashed trail lines' },
  { category: 'Assemblies', mcpTool: 'piton_set_assembly_visibility', cliEquiv: 'piton visibility --action <...>', purpose: 'Non-destructive hide/show/isolate/transparent overrides (e.g., Rebar X-Ray) with zero rebuild' },
  { category: 'Assemblies', mcpTool: 'piton_manage_assembly_layers', cliEquiv: 'piton layers --action <list|set|upsert|remove|toggle>', purpose: 'Create, assign, solo, hide, or make transparent logical assembly layers across complex models with zero OCCT rebuild' },
  { category: 'Assemblies', mcpTool: 'piton_import_assembly', cliEquiv: 'piton import-assembly', purpose: 'Import a cross-project Assembly + transitive Sub-Assemblies, Parts & Global Parameters' },

  { category: 'Architecture & MEP', mcpTool: 'piton_build_foundation', cliEquiv: 'piton build-foundation <kind>', purpose: 'Generate reinforced concrete footings, piers, strip/stem walls, slabs, rebar cages, J-anchors & W-flange steel girders with schedules' },
  { category: 'Architecture & MEP', mcpTool: 'piton_build_opening', cliEquiv: 'piton build-opening <kind>', purpose: 'Build parametric doors, windows & hinges (14 builders) with live swing/slide kinematics, glazing, keep-out zones & schedules' },
  { category: 'Architecture & MEP', mcpTool: 'piton_frame_opening', cliEquiv: 'piton frame-opening --opening-kind <door|window>', purpose: 'Generate zero-clash rough-opening wall framing (lumber 2×4/2×6, steel SHS/C-channel) with king/jack/cripple studs, headers & sheathing' },
  { category: 'Architecture & MEP', mcpTool: 'piton_build_plumbing', cliEquiv: 'piton build-plumbing <kind>', purpose: 'Generate slope-aware IPC-validated Sch 40 PVC DWV, PEX-A/B & Type L copper assemblies with manifolds, shutoffs, fixtures & penetrations' },
  { category: 'Architecture & MEP', mcpTool: 'piton_validate_plumbing', cliEquiv: 'piton validate-plumbing <kind>', purpose: 'Run read-only IPC §704/706/710/909 slope, trap-arm, DFU sizing, PEX bend radius & framing penetration checks' },
  { category: 'Architecture & MEP', mcpTool: 'piton_build_electrical', cliEquiv: 'piton build-electrical <kind>', purpose: 'Generate NEC-validated 100A–200A load centers, NEC 110.26 working-clearance zones, EMT/PVC/MC conduits, CFS boxes & split-phase circuits' },
  { category: 'Architecture & MEP', mcpTool: 'piton_validate_electrical', cliEquiv: 'piton validate-electrical <kind>', purpose: 'Run read-only NEC conduit fill, 360° bend limit, ampacity, voltage drop, working clearance, bonding & L1/L2 panel load calculations' },
  { category: 'Architecture & MEP', mcpTool: 'piton_build_gas', cliEquiv: 'piton build-gas <kind>', purpose: 'Generate IFGC / NFPA 54 & 58 Fuel Gas assemblies (LP tank or NG meter, 2-stage regulators, Black Iron/CSST/PE-2708 piping & shutoffs)' },
  { category: 'Architecture & MEP', mcpTool: 'piton_validate_gas', cliEquiv: 'piton validate-gas <kind>', purpose: 'Run read-only IFGC BTU/h longest-length pipe sizing, NFPA 58 tank clearances, CSST bonding, drip-leg & penetration checks' },

  { category: 'Verification', mcpTool: 'piton_check_interference', cliEquiv: 'piton interference', purpose: 'Exact pairwise OpenCASCADE BRepAlgoAPI_Common solid-overlap detection' },
  { category: 'Verification', mcpTool: 'piton_measure_clearance', cliEquiv: 'piton clearance <occA> <occB>', purpose: 'Exact OCCT BRepExtrema minimum 3D surface clearance + witness segment' },
  { category: 'Verification', mcpTool: 'piton_assembly_report', cliEquiv: 'piton assembly-report', purpose: 'Dimensional, interference, connectivity, BOM, Tube Cut List, Supplier Cut List & Catalog Compliance' },
  { category: 'Verification', mcpTool: 'piton_verify_acceptance', cliEquiv: 'MCP acceptance gate', purpose: 'Deterministic pass/fail gate on envelope, 0 clashes, 0 disconnected members, required profiles & strict catalog' },

  { category: 'Library & Rules', mcpTool: 'piton_list_library', cliEquiv: 'MCP library query', purpose: 'Query Workspace Part Library (1D linear stock, 2D sheet goods, static parts) and project policy' },
  { category: 'Library & Rules', mcpTool: 'piton_instantiate_library_part', cliEquiv: 'MCP stock drop-in', purpose: 'Instantiate catalog stock/parts as committed OCCT Parts stamped with catalogOrigin' },
  { category: 'Library & Rules', mcpTool: 'piton_set_project_rules', cliEquiv: 'MCP durable rules', purpose: 'Persist standing designRules and catalogPolicy (unrestricted / prefer_catalog / strict_catalog) in SQLite' },
  { category: 'Library & Rules', mcpTool: 'piton_save_to_library', cliEquiv: 'MCP opt-in promotion', purpose: 'Promote a committed Feature Part into the Workspace Part Library on explicit request' },

  { category: 'Terrain', mcpTool: 'piton_create_terrain', cliEquiv: 'piton create-terrain <name>', purpose: 'Create a LiDAR Terrain document from GeoTIFF bare-earth DTM, orthophoto & GeoJSON parcels' },
  { category: 'Terrain', mcpTool: 'piton_inspect_terrain', cliEquiv: 'piton inspect-terrain', purpose: 'Read CRS/EPSG, UTM bounds, area, relief, slope buildability buckets, parcels & overlays' },
  { category: 'Terrain', mcpTool: 'piton_set_terrain_display', cliEquiv: 'piton terrain-display', purpose: 'Update shader mode (ortho-hillshade/hillshade/slope/elevation), exaggeration, contours & sun' },
  { category: 'Terrain', mcpTool: 'piton_analyze_terrain', cliEquiv: 'piton analyze-terrain', purpose: 'Sample point elevation/slope/aspect, cut live A→B section profiles, or trace steepest-descent drainage' },
  { category: 'Terrain', mcpTool: 'piton_place_assembly_on_terrain', cliEquiv: 'piton place-assembly', purpose: 'Site any cross-project Assembly on the Terrain at 1:1 scale with live 4-corner pier heights & cut/fill' },

  { category: 'Viewport & Exports', mcpTool: 'piton_capture_viewport', cliEquiv: 'piton screenshot --preset <...>', purpose: 'Capture live 3D renders (isometric, ortho presets, current view, or 6-view orthographic_sheet)' },
  { category: 'Viewport & Exports', mcpTool: 'piton_set_section_view', cliEquiv: 'piton section --enable --plane XZ', purpose: 'Toggle stencil-capped 3D cross-section cutaway (Part or multi-color Assembly)' },
  { category: 'Viewport & Exports', mcpTool: 'piton_set_display_units', cliEquiv: 'piton units <mm|in>', purpose: 'Toggle viewport display between MMGS and IPS while keeping canonical mm source' },
  { category: 'Viewport & Exports', mcpTool: 'piton_import_cad', cliEquiv: 'piton import-cad <file.{step,stl,3mf,glb,obj,ifc}>', purpose: 'Import native OCCT STEP B-rep, supplier mesh, or OpenBIM IFC models with multi-solid splitting & SKU/Price BOM provenance' },
  { category: 'Viewport & Exports', mcpTool: 'piton_export_step', cliEquiv: 'piton export-step --out model.step', purpose: 'Export exact OpenCASCADE STEP AP214 geometry (Part or multi-body Assembly)' },
  { category: 'Viewport & Exports', mcpTool: 'piton_export_stl', cliEquiv: 'piton export-stl --scale 1:20', purpose: 'Export scaled binary STL or auto-oriented BOM kit ZIP grounded flush on Z=0' },
  { category: 'Viewport & Exports', mcpTool: 'piton_export_print_plates', cliEquiv: 'piton export-print-plates', purpose: 'Plan & export bed-packed .3mf Assembly print plates with 45° bar nesting and per_bed_zip packaging' },
  { category: 'Viewport & Exports', mcpTool: 'piton_export_drawing', cliEquiv: 'piton drawing --layout 6-view', purpose: 'Generate ISO A3 Third-Angle 2D orthographic SVG/PDF drawings + unique-part .zip packs' },
];
