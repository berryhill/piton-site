export const SITE_META = {
  brand: 'Piton Studio',
  shortName: 'Piton',
  tagline: 'Open-source browser-local parametric CAD, LiDAR terrain, and AI-agent engineering workbench.',
  githubRepo: 'https://github.com/berryhill/piton',
  siteRepo: 'https://github.com/berryhill/piton-site',
  siteUrl: 'https://pitonstudio.com',
};

export interface WorkbenchSlide {
  id: string;
  tabLabel: string;
  chromeTitle: string;
  badge: string;
  image: string;
  alt: string;
  captionTitle: string;
  captionBody: string;
}

export const WORKBENCH_SLIDES: readonly WorkbenchSlide[] = [
  {
    id: 'modular-frame',
    tabLabel: 'Modular Steel Frame',
    chromeTitle: 'PITON / 20-ft Modular Steel Frame · fx Parameters (21)',
    badge: 'OCCT SE(3) · 20 instances · 30 mates',
    image: '/images/workbench-modular-frame.webp',
    alt: 'Piton Studio Workbench showing the 20-ft Modular Steel Frame 3D assembly alongside 21 live Global Parameters and Equations',
    captionTitle: '100m-Scale Global Parameter Engine',
    captionBody: 'Edit frame_X, tube_W, or clearance once and atomically regenerate every bound Part, connector, and mated Assembly in OpenCASCADE WASM.',
  },
  {
    id: 'pier-foundation',
    tabLabel: 'Rebar X-Ray Foundation',
    chromeTitle: 'PITON / Reinforced Pier & I-Beam Foundation · Rebar X-Ray',
    badge: '6 piers · 179 solids · 0 clashes',
    image: '/images/template-pier-foundation.webp',
    alt: 'Piton Studio Workbench displaying a 2x3 reinforced concrete pier foundation with translucent Rebar X-Ray, #4 mats, #5 L-dowels, stirrups, and W8x18 I-beams',
    captionTitle: 'Concrete, Bent Rebar & Embedment Checks',
    captionBody: 'Model spread footings, #4/#5/#3 OCCT bentBar cages, J-anchor base plates, and steel girders with non-destructive Rebar X-Ray and exact clash/cover validation.',
  },
  {
    id: 'azuero-terrain',
    tabLabel: 'LiDAR Terrain & Siting',
    chromeTitle: 'PITON / Azuero Coastal Ridge · WebGL2 Terrain & Drainage',
    badge: 'EPSG:32617 · 10.80 ha · Section A→B',
    image: '/images/template-azuero-terrain.webp',
    alt: 'Piton Studio WebGL2 LiDAR Terrain viewport showing draped orthophoto hillshade, GPU contour lines, parcel boundaries, A to B elevation profile, and steepest-descent drainage trace',
    captionTitle: 'WebGL2 Bare-Earth DTM, Orthophoto & Runoff',
    captionBody: 'Drop GeoTIFF DTMs, georeferenced orthos, and WGS84 GeoJSON parcels directly into the browser to inspect slope buckets, A→B profiles, drainage traces, and 1:1 Assembly siting.',
  },
  {
    id: 'flange-coupling',
    tabLabel: 'Exploded Flange Coupling',
    chromeTitle: 'PITON / Bolted Flange Coupling · Exploded View (75%)',
    badge: '16 solids · 4 BOM items · STEP AP214',
    image: '/images/template-flange-coupling.webp',
    alt: 'Piton Studio Workbench showing an exploded Bolted Flange Coupling assembly with 6 hex bolts, 6 hex nuts, flanges, and yellow explosion trail lines',
    captionTitle: 'Circular Patterns, Explode Trails & BOM',
    captionBody: 'Drive sequential explode interpolation with dashed assembly trails, inspect BOM & Tube Cut Lists, and export multi-body STEP AP214 or bed-packed .3mf print plates.',
  },
  {
    id: 'iso-drawing',
    tabLabel: 'ISO A3 2D Drawing',
    chromeTitle: 'PITON / 2D Engineering Drawing · ISO A3 Third-Angle',
    badge: 'Scale 1:50 · HLR Views · BOM & Cut List',
    image: '/images/drawing-iso-a3.webp',
    alt: 'Piton Studio ISO A3 Third-Angle 2D orthographic engineering drawing showing Top, Front, Right, and Isometric views with dimensions and Bill of Materials table',
    captionTitle: 'Automated ISO A3 Drawings & Unique Part Packs',
    captionBody: 'Generate 4-view or 6-view third-angle orthographic SVG/PDF drawings with dimensions, untruncated BOM/Cut List tables, and full .zip unique-part drawing packs.',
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
✓ committed revision rev_14 · review_state=needs_human_review`,
    outcomes: [
      'Exact OCCT B-Rep solid',
      'Zero invented face/edge IDs',
      'Immutable browser-typescript/v1 revision',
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
    prompt: '“Analyze the Azuero ridge DTM, place our 20-ft modular frame on the west bench at true 1:1 scale, and report corner pier heights and slope runoff.”',
    steps: [
      'Inspect live UTM 17N GeoTIFF DTM metrics, slope buildability buckets, and parcel boundaries.',
      'Place the cross-project Assembly directly on the terrain mesh at 1:1 scale with zero part duplication.',
      'Cut an A→B cross-section profile and steepest-descent drainage trace to verify foundation pier drops.',
    ],
    code: `$ piton-mcp -> piton_place_assembly_on_terrain({
    sourceProjectId: "proj_modular_frame",
    assemblyDocumentId: "asm_20ft_iso",
    eastingM: 584171.0, northingM: 824629.0, yawDeg: 18
  })
✓ sited at 1:1 · piers SW=0.42m SE=1.18m NE=1.64m NW=0.89m
  crossSlopeDrop=1.22 m · cutFillEstimate=+4.8 m³ fill
$ piton-mcp -> piton_analyze_terrain({ action: "drainage", ... })
✓ traced 198 m runoff path · ΔZ=-71.3 m`,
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
  href: string;
}

export const CORE_DOMAINS: readonly DomainOverview[] = [
  {
    index: '01 / B-REP KERNEL',
    accent: 'orange',
    title: 'Parametric B-Rep Parts',
    summary: 'Exact OpenCASCADE (OCCT) WASM solid modeling inside a dedicated browser Web Worker—no Python backend, no cloud server, no mesh approximations.',
    highlights: [
      '2D Sketcher with constraints, arcs, splines & polygons',
      'Extrude, Cut, Revolve, Hole Wizard, Shell, Rib & Mirror',
      'Selective Edge Fillet/Chamfer, bentBar sweep & exact mass/CoM',
    ],
    href: '/capabilities#parts',
  },
  {
    index: '02 / SE(3) ASSEMBLIES',
    accent: 'cyan',
    title: 'Assemblies & Kinematics',
    summary: 'Closed-loop 3D SE(3) mate solver with sparse Jacobian and chirality pre-check supporting nested rigid & flexible sub-assemblies.',
    highlights: [
      '14 mate types including Gear, Screw, Hinge, Slot & Limits',
      'Exact OCCT Interference Detection & BRepExtrema Clearance',
      'Exploded views, Motion Driver, BOM, Cut List & Strict Catalogs',
    ],
    href: '/capabilities#assemblies',
  },
  {
    index: '03 / LIDAR TERRAIN',
    accent: 'emerald',
    title: 'Terrain & Site Engineering',
    summary: 'WebGL2 heightfield viewport with GLSL engineering & realistic PBR shaders, whole-folder GeoTIFF + GeoJSON ingest, and 1:1 Assembly siting.',
    highlights: [
      'Bare-earth DTM + EPSG:3857/4326 → UTM orthophoto drape & surfaceZones (dirt/gravel/asphalt)',
      'Slope buildability buckets, GPU contours, real shadows & A→B cross-sections',
      'Steepest-descent runoff tracing & 4-corner pier siting readouts',
    ],
    href: '/capabilities#terrain',
  },
  {
    index: '04 / STRUCTURAL, OPENINGS & MEP',
    accent: 'orange',
    title: 'Foundations, Openings & MEP',
    summary: 'Smart builders for reinforced concrete foundations, architectural doors/windows, and full Plumbing, Electrical & Fuel Gas MEP systems.',
    highlights: [
      'OCCT bentBar #3/#4/#5 rebar cages, Rebar X-Ray & concrete/anchor takeoffs',
      'Doors, Windows & Hinges with wall framing, schedules & 2D plan swing arcs',
      'First-class Plumbing, Electrical & Fuel Gas (IFGC / NFPA 54 / 58) routing',
    ],
    href: '/capabilities#foundations',
  },
  {
    index: '05 / CAD IMPORT & DELIVERABLES',
    accent: 'cyan',
    title: 'STEP / IFC Import, Drawings & Plates',
    summary: 'Native OCCT STEP & OpenBIM IFC import alongside standards-compliant 2D/3D exports—always stamped as review-only drafts.',
    highlights: [
      'Native OCCT STEP B-rep, mesh & OpenBIM IFC import with multi-solid splitting',
      'ISO A3 Third-Angle 4-view & 6-view SVG/PDF + unique-part .zip packs',
      'Multi-body STEP AP214, scaled STL & bed-packed .3mf Print Plates',
    ],
    href: '/capabilities#deliverables',
  },
  {
    index: '06 / AGENT HARNESSES',
    accent: 'amber',
    title: 'Native MCP, CLI & Multimodal AI',
    summary: 'Connect Claude Code, Codex CLI, OpenCode, Antigravity, Hermes, or OpenClaw to your live browser workbench over a loopback relay.',
    highlights: [
      '36+ typed piton_* MCP tools mirrored by the piton CLI',
      'Spatial Voice overlay & Tailscale QR phone capture (video/photo)',
      'Zero-compute inline diagrams, annotated options & durable rules',
    ],
    href: '/ai-mcp',
  },
];

export interface MateCategory {
  group: string;
  mates: readonly { name: string; detail: string }[];
}

export const MATE_CATEGORIES: readonly MateCategory[] = [
  {
    group: 'Standard Geometric Mates (7)',
    mates: [
      { name: 'Coincident', detail: 'Flush or anti-aligned planar faces, axes, and points' },
      { name: 'Concentric', detail: 'Coaxial cylindrical bores, shafts, pins, and fasteners' },
      { name: 'Distance', detail: 'Exact signed offset between planes or axes (paramExpr-bound)' },
      { name: 'Angle', detail: 'Exact angular alignment between planar faces or directions' },
      { name: 'Parallel', detail: 'Maintain parallel face normals across components' },
      { name: 'Perpendicular', detail: 'Enforce 90° orthogonal framing and bracket joints' },
      { name: 'Width', detail: 'Auto-center a tab or block symmetrically between two faces' },
    ],
  },
  {
    group: 'Kinematic & Limit Mates (4)',
    mates: [
      { name: 'Limit Distance', detail: 'Bounded linear travel stops for slides, jaws, and pistons' },
      { name: 'Limit Angle', detail: 'Bounded rotational swing stops (minDeg / maxDeg)' },
      { name: 'Tangent', detail: 'Cylindrical cam-follower and rolling surface contact' },
      { name: 'Slot', detail: 'Pin-in-slot constrained linear guidance along a slot axis' },
    ],
  },
  {
    group: 'Mechanical Coupling Mates (3)',
    mates: [
      { name: 'Screw', detail: 'Coupled rotation + axial advance (pitchMmPerRev, reverse)' },
      { name: 'Gear', detail: 'Coupled shaft rotation ratios for gear trains (ratio, reverse)' },
      { name: 'Hinge', detail: 'Coaxial cylinder + axial plane lock with optional angular limits' },
    ],
  },
];

export interface HarnessEntry {
  id: string;
  name: string;
  cli: string;
  mode: 'mcp-enabled' | 'gateway' | 'conversation-only';
  liveCad: string;
  sessionResume: string;
  dynamicModels: string;
  notes: string;
  installCmd: string;
  configTitle: string;
  configSnippet: string;
}

export const HARNESS_ENTRIES: readonly HarnessEntry[] = [
  {
    id: 'claude',
    name: 'Claude Code',
    cli: 'claude',
    mode: 'mcp-enabled',
    liveCad: 'Yes (live MCP)',
    sessionResume: 'Warm --resume',
    dynamicModels: 'Static',
    notes: 'Scoped via --mcp-config + --strict-mcp-config + --allowedTools with streaming parity.',
    installCmd: 'mkdir -p ~/.claude/skills && ln -sfn /path/to/piton/skills/piton ~/.claude/skills/piton',
    configTitle: '.mcp.json (Claude Code)',
    configSnippet: `{
  "mcpServers": {
    "piton": {
      "command": "piton-mcp",
      "args": [],
      "env": {
        "PITON_RELAY_URL": "http://127.0.0.1:14445",
        "PITON_CHAT_STATE": "/path/to/piton/state"
      }
    }
  }
}`,
  },
  {
    id: 'codex',
    name: 'Codex CLI',
    cli: 'codex',
    mode: 'mcp-enabled',
    liveCad: 'Yes (live MCP)',
    sessionResume: 'Warm exec resume',
    dynamicModels: 'Static',
    notes: 'Zero-mutation -c mcp_servers.piton.* scoping with --ignore-user-config and --skip-git-repo-check.',
    installCmd: 'mkdir -p ~/.agents/skills && ln -sfn /path/to/piton/skills/piton ~/.agents/skills/piton',
    configTitle: '~/.codex/config.toml (Codex CLI)',
    configSnippet: `[mcp_servers.piton]
command = "piton-mcp"
args = []

[mcp_servers.piton.env]
PITON_RELAY_URL = "http://127.0.0.1:14445"
PITON_CHAT_STATE = "/path/to/piton/state"`,
  },
  {
    id: 'opencode',
    name: 'OpenCode CLI',
    cli: 'opencode',
    mode: 'mcp-enabled',
    liveCad: 'Yes (live MCP)',
    sessionResume: 'Per adapter',
    dynamicModels: 'Dynamic',
    notes: 'Runs via opencode run --format json with ephemeral OPENCODE_CONFIG_CONTENT scoped to piton-mcp.',
    installCmd: 'mkdir -p ~/.agents/skills && ln -sfn /path/to/piton/skills/piton ~/.agents/skills/piton',
    configTitle: 'opencode.json (OpenCode CLI)',
    configSnippet: `{
  "mcp": {
    "piton": {
      "type": "local",
      "command": ["piton-mcp"],
      "environment": {
        "PITON_RELAY_URL": "http://127.0.0.1:14445",
        "PITON_CHAT_STATE": "/path/to/piton/state"
      }
    }
  }
}`,
  },
  {
    id: 'antigravity',
    name: 'Antigravity',
    cli: 'agy',
    mode: 'mcp-enabled',
    liveCad: 'Yes (live MCP)',
    sessionResume: 'Warm --conversation',
    dynamicModels: 'Dynamic (agy models)',
    notes: 'Native portable skillset discovery via ~/.agents/skills/piton and dynamic model catalog.',
    installCmd: 'mkdir -p ~/.agents/skills && ln -sfn /path/to/piton/skills/piton ~/.agents/skills/piton',
    configTitle: '~/.gemini/config/mcp_config.json (Antigravity)',
    configSnippet: `{
  "mcpServers": {
    "piton": {
      "command": "piton-mcp",
      "args": [],
      "env": {
        "PITON_RELAY_URL": "http://127.0.0.1:14445",
        "PITON_CHAT_STATE": "/path/to/piton/state"
      }
    }
  }
}`,
  },
  {
    id: 'hermes',
    name: 'Hermes',
    cli: 'hermes',
    mode: 'mcp-enabled',
    liveCad: 'External MCP / In-app conversation-only',
    sessionResume: 'External session',
    dynamicModels: 'Static',
    notes: 'Attach piton-mcp externally for live CAD tools; built-in restricted Hermes ACP stays conversation-only.',
    installCmd: 'mkdir -p ~/.agents/skills && ln -sfn /path/to/piton/skills/piton ~/.agents/skills/piton',
    configTitle: 'Hermes MCP config (external session)',
    configSnippet: `{
  "mcpServers": {
    "piton": {
      "command": "piton-mcp",
      "args": [],
      "env": {
        "PITON_RELAY_URL": "http://127.0.0.1:14445",
        "PITON_CHAT_STATE": "/path/to/piton/state"
      }
    }
  }
}`,
  },
  {
    id: 'openclaw',
    name: 'OpenClaw',
    cli: 'openclaw',
    mode: 'gateway',
    liveCad: 'Yes (via gateway MCP)',
    sessionResume: 'Per adapter',
    dynamicModels: 'Per adapter',
    notes: 'Connects via openclaw acp using server-side PITON_OPENCLAW_* environment configuration.',
    installCmd: 'mkdir -p ~/.agents/skills && ln -sfn /path/to/piton/skills/piton ~/.agents/skills/piton',
    configTitle: 'OpenClaw MCP Server Config',
    configSnippet: `{
  "mcpServers": {
    "piton": {
      "command": "piton-mcp",
      "args": [],
      "env": {
        "PITON_RELAY_URL": "http://127.0.0.1:14445",
        "PITON_CHAT_STATE": "/path/to/piton/state"
      }
    }
  }
}`,
  },
];

export interface McpToolRow {
  category: 'Parts' | 'Assemblies' | 'Verification' | 'Library & Rules' | 'Terrain' | 'Viewport & Exports';
  mcpTool: string;
  cliEquiv: string;
  purpose: string;
}

export const MCP_TOOLS: readonly McpToolRow[] = [
  { category: 'Parts', mcpTool: 'piton_list_sessions', cliEquiv: 'piton sessions', purpose: 'Discover connected live Piton browser tabs on the loopback relay' },
  { category: 'Parts', mcpTool: 'piton_inspect_part', cliEquiv: 'piton inspect', purpose: 'Read active or tab-free Part(s), B-rep volume/mass/bounds, and live brepFaces / brepEdges' },
  { category: 'Parts', mcpTool: 'piton_create_part', cliEquiv: 'piton create-part <name>', purpose: 'Create and open a new parametric B-rep Part in the active project' },
  { category: 'Parts', mcpTool: 'piton_propose_features', cliEquiv: 'piton preview --file action.json', purpose: 'Evaluate & stage OpenCASCADE features (supports paramExprs up to 100,000 mm)' },
  { category: 'Parts', mcpTool: 'piton_get_parameters', cliEquiv: 'piton params list', purpose: 'Read Project Global Parameters & Equations with resolved values' },
  { category: 'Parts', mcpTool: 'piton_set_parameters', cliEquiv: 'piton params set --file p.json', purpose: 'Update Global Parameters and atomically regenerate all bound Parts & Assemblies' },
  { category: 'Parts', mcpTool: 'piton_open_document', cliEquiv: 'piton open <documentId>', purpose: 'Switch active browser tab to any Part, Assembly, or Terrain UUID' },
  { category: 'Parts', mcpTool: 'piton_archive_documents', cliEquiv: 'piton archive / restore <id...>', purpose: 'Non-destructively archive or restore obsolete documents while preserving immutable revisions' },
  { category: 'Parts', mcpTool: 'piton_commit_preview', cliEquiv: 'piton commit <proposalKey>', purpose: 'Commit a verified staged Part or Assembly preview (needs_human_review)' },
  { category: 'Parts', mcpTool: 'piton_cancel_preview', cliEquiv: 'piton cancel [proposalKey]', purpose: 'Discard an uncommitted staged preview cleanly' },

  { category: 'Assemblies', mcpTool: 'piton_create_assembly', cliEquiv: 'piton create-assembly <name>', purpose: 'Create and open a new parametric multi-component Assembly' },
  { category: 'Assemblies', mcpTool: 'piton_inspect_assembly', cliEquiv: 'piton inspect-assembly', purpose: 'Read solved SE(3) poses, DOFs, faces, mates, conflicts, BOM & Cut List' },
  { category: 'Assemblies', mcpTool: 'piton_propose_assembly', cliEquiv: 'piton propose-assembly --file a.json', purpose: 'Stage Assembly operations (insert, 14 mate types, patterns, explodeStep)' },
  { category: 'Assemblies', mcpTool: 'piton_patch_assembly', cliEquiv: 'MCP incremental patch', purpose: 'Incrementally add, update, or remove Assembly operations by operation ID' },
  { category: 'Assemblies', mcpTool: 'piton_drive_motion', cliEquiv: 'piton drive <rotate|translate|reset>', purpose: 'Drive live SE(3) kinematics (screw, gear, hinge, limits) without mutating revisions' },
  { category: 'Assemblies', mcpTool: 'piton_set_exploded_view', cliEquiv: 'piton explode <0..1>', purpose: 'Interpolate sequential Exploded View with dashed trail lines' },
  { category: 'Assemblies', mcpTool: 'piton_set_assembly_visibility', cliEquiv: 'piton visibility --action <...>', purpose: 'Non-destructive hide/show/isolate/transparent overrides (e.g., Rebar X-Ray) with zero rebuild' },
  { category: 'Assemblies', mcpTool: 'piton_import_assembly', cliEquiv: 'piton import-assembly', purpose: 'Import a cross-project Assembly + transitive Sub-Assemblies, Parts & Global Parameters' },

  { category: 'Verification', mcpTool: 'piton_check_interference', cliEquiv: 'piton interference', purpose: 'Exact pairwise OpenCASCADE BRepAlgoAPI_Common solid-overlap detection' },
  { category: 'Verification', mcpTool: 'piton_measure_clearance', cliEquiv: 'piton clearance <occA> <occB>', purpose: 'Exact OCCT BRepExtrema minimum 3D surface clearance + witness segment' },
  { category: 'Verification', mcpTool: 'piton_assembly_report', cliEquiv: 'piton assembly-report', purpose: 'Dimensional, interference, connectivity, BOM, Tube Cut List, Supplier Cut List & Catalog Compliance' },
  { category: 'Verification', mcpTool: 'piton_verify_acceptance', cliEquiv: 'MCP acceptance gate', purpose: 'Deterministic pass/fail gate on envelope, 0 clashes, 0 disconnected members, required profiles & strict catalog' },

  { category: 'Library & Rules', mcpTool: 'piton_list_library', cliEquiv: 'MCP library query', purpose: 'Query Workspace Part Library (1D linear stock, 2D sheet goods, static parts) and project policy' },
  { category: 'Library & Rules', mcpTool: 'piton_instantiate_library_part', cliEquiv: 'MCP stock drop-in', purpose: 'Instantiate catalog stock/parts as committed OCCT Parts stamped with catalogOrigin' },
  { category: 'Library & Rules', mcpTool: 'piton_set_project_rules', cliEquiv: 'MCP durable rules', purpose: 'Persist standing designRules and catalogPolicy (unrestricted / prefer_catalog / strict_catalog) in SQLite' },
  { category: 'Library & Rules', mcpTool: 'piton_save_to_library', cliEquiv: 'MCP opt-in promotion', purpose: 'Promote a committed Feature Part into the Workspace Part Library on explicit request' },

  { category: 'Terrain', mcpTool: 'piton_create_terrain', cliEquiv: 'piton create-terrain <name> [--sample]', purpose: 'Create a WebGL2 LiDAR Terrain document (optionally seeded with Azuero Coastal Ridge)' },
  { category: 'Terrain', mcpTool: 'piton_inspect_terrain', cliEquiv: 'piton inspect-terrain', purpose: 'Read CRS/EPSG, UTM bounds, area, relief, slope buildability buckets, parcels & overlays' },
  { category: 'Terrain', mcpTool: 'piton_set_terrain_display', cliEquiv: 'piton terrain-display', purpose: 'Update shader mode (ortho-hillshade/hillshade/slope/elevation), exaggeration, contours & sun' },
  { category: 'Terrain', mcpTool: 'piton_analyze_terrain', cliEquiv: 'piton analyze-terrain', purpose: 'Sample point elevation/slope/aspect, cut live A→B section profiles, or trace steepest-descent drainage' },
  { category: 'Terrain', mcpTool: 'piton_place_assembly_on_terrain', cliEquiv: 'piton place-assembly', purpose: 'Site any cross-project Assembly on the Terrain at 1:1 scale with live 4-corner pier heights & cut/fill' },

  { category: 'Viewport & Exports', mcpTool: 'piton_capture_viewport', cliEquiv: 'piton screenshot --preset <...>', purpose: 'Capture live WebGL renders (isometric, ortho presets, current view, or 6-view orthographic_sheet)' },
  { category: 'Viewport & Exports', mcpTool: 'piton_set_section_view', cliEquiv: 'piton section --enable --plane XZ', purpose: 'Toggle stencil-capped 3D cross-section cutaway (Part or multi-color Assembly)' },
  { category: 'Viewport & Exports', mcpTool: 'piton_set_display_units', cliEquiv: 'piton units <mm|in>', purpose: 'Toggle viewport display between MMGS and IPS while keeping canonical mm source' },
  { category: 'Viewport & Exports', mcpTool: 'piton_export_step', cliEquiv: 'piton export-step --out model.step', purpose: 'Export exact OpenCASCADE STEP AP214 geometry (Part or multi-body Assembly, unreleased draft)' },
  { category: 'Viewport & Exports', mcpTool: 'piton_export_stl', cliEquiv: 'piton export-stl --scale 1:20', purpose: 'Export scaled binary STL or auto-oriented BOM kit ZIP grounded flush on Z=0' },
  { category: 'Viewport & Exports', mcpTool: 'piton_export_print_plates', cliEquiv: 'piton export-print-plates', purpose: 'Plan & export bed-packed .3mf Assembly print plates with 45° bar nesting and per_bed_zip packaging' },
  { category: 'Viewport & Exports', mcpTool: 'piton_export_drawing', cliEquiv: 'piton drawing --layout 6-view', purpose: 'Generate ISO A3 Third-Angle 2D orthographic SVG/PDF drawings + unique-part .zip packs' },
];

export interface StarterTemplateItem {
  id: string;
  tag: string;
  title: string;
  metric: string;
  image: string;
  alt: string;
  description: string;
  highlights: readonly string[];
}

export const STARTER_TEMPLATES_DATA: readonly StarterTemplateItem[] = [
  {
    id: 'modular-frame',
    tag: '100m Engine · Global Params',
    title: '20-ft Modular Steel Frame',
    metric: '20 solids · 21 params · 30 mates',
    image: '/images/workbench-modular-frame.webp',
    alt: '20-ft Modular Steel Frame assembly with 21 global equations in Piton Studio',
    description: 'Equation-driven ISO 20-ft steel structural frame built from 8 rotated 3-way corner connectors and 12 hollow square tubes.',
    highlights: [
      '21 live Global Parameters (frame_X, tube_W, clearance, cut_X/Y/Z) regenerating all bound Parts and Assemblies atomically',
      '100m-scale OCCT coordinate precision with Tube Cut List, BOM, and 1-click ISO A3 2D Engineering Drawing',
      'Ready for 1:1 siting onto any LiDAR Terrain document across workspace projects',
    ],
  },
  {
    id: 'pier-foundation',
    tag: 'Concrete · Rebar · Anchors · I-Beams',
    title: 'Reinforced Pier & I-Beam Foundation',
    metric: '6 piers · 179 solids · 0 clashes',
    image: '/images/template-pier-foundation.webp',
    alt: 'Reinforced concrete pier and W8x18 I-beam foundation in Rebar X-Ray mode inside Piton Studio',
    description: '2×3 spread footings and concrete pedestals with OCCT bentBar rebar cages, non-shrink grout pads, J-anchor base plates, and W8×18 steel girders.',
    highlights: [
      'Full 3D #4 footing mats, #5 pedestal L-dowels, and #3 stirrups swept in OpenCASCADE',
      'Instant Rebar X-Ray, Cage-Only, and Concrete-Only display presets with zero geometry rebuild',
      'Embedment-aware clash & concrete cover validation plus Concrete, Rebar, and Anchor takeoffs',
    ],
  },
  {
    id: 'azuero-terrain',
    tag: 'LiDAR · DTM + Ortho + Parcels',
    title: 'Azuero Coastal Ridge (LiDAR Terrain)',
    metric: 'EPSG:32617 · 10.80 ha · 78.3 m relief',
    image: '/images/template-azuero-terrain.webp',
    alt: 'Azuero Coastal Ridge UTM 17N LiDAR terrain with draped orthophoto, GPU contours, section profile, and drainage trace',
    description: 'UTM Zone 17N bare-earth GeoTIFF heightfield draped with georeferenced orthophoto, WGS84 parcel polygons, interactive A→B elevation section, and drainage trace.',
    highlights: [
      'Live WebGL2 GLSL shader switching: Ortho + Relief, Bare Earth Hillshade, Slope % Heat-Map, and Elevation MSL',
      'Interactive A→B cross-section profile chart (distance, ΔZ, avg/max grade) and CSV export',
      'One-click steepest-descent water-drop runoff tracing and 1:1 cross-project Assembly siting',
    ],
  },
  {
    id: 'flange-coupling',
    tag: 'Patterns · 16 Solids · Hex Hardware',
    title: 'Bolted Flange Coupling',
    metric: '16 solids · 4 BOM items · STEP AP214',
    image: '/images/template-flange-coupling.webp',
    alt: 'Exploded Bolted Flange Coupling assembly with 6 hex bolts, 6 hex nuts, and explosion trail lines',
    description: 'Two 6-hole coupling flanges joined to a drive shaft with circularly patterned M10 hex bolts and nuts, sequential explode steps, and BOM.',
    highlights: [
      '6× circular component patterns for hex fasteners driven by a single parametric pattern op',
      'Smooth 0–100% Exploded View interpolation with animated dashed assembly trail lines',
      'Zero-flash OCCT Interference Detection, Exact Min Clearance, BOM, and multi-body STEP AP214 export',
    ],
  },
  {
    id: 'bench-vise',
    tag: 'Kinematics · Screw Mate',
    title: 'Nested Bench Vise',
    metric: '9 solids · 13 mates · 4 mm/rev lead screw',
    image: '/images/template-bench-vise.webp',
    alt: 'Nested Bench Vise assembly showing copper lead screw, movable jaw sub-assembly, guide rods, and vise base',
    description: 'Multi-level mechanical assembly combining a rigid Movable Jaw Sub-Assembly, dual guide rods, jaw plates, and a 4 mm/rev kinematic lead screw.',
    highlights: [
      'Nested rigid sub-assembly composition with live SE(3) Screw Mate and Limit Distance travel stops',
      'Interactive Motion Driver & 3D drag testing without mutating immutable revision history',
      'Multi-color stencil cross-section cutaway and exact BRepExtrema surface clearance checks',
    ],
  },
];
