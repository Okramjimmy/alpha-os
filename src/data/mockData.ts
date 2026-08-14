export const WEATHER = {
  temp: 25,
  condition: "PARTLY CLOUDY",
  location: "KOLKATA, IN",
  humidity: 72,
  wind: 12,
  visibility: 8.2,
  forecast: [
    { hour: "09", icon: "☁" },
    { hour: "10", icon: "☀" },
    { hour: "11", icon: "☀" },
    { hour: "12", icon: "☁" },
    { hour: "13", icon: "☁" },
    { hour: "14", icon: "☀" },
  ],
};

export const MEMORY_INDEX = ["recent_context", "projects", "knowledge", "conversations", "system_logs"];

export const RESEARCH_RESULTS = [
  { idx: "01", text: "source discovered — arxiv.org/abs/24xx.xxxxx" },
  { idx: "02", text: "parsing document structure" },
  { idx: "03", text: "embedding document chunks" },
  { idx: "04", text: "cross-referencing knowledge base" },
  { idx: "05", text: "synthesizing summary" },
];

export const FILE_TREE = [
  { name: "projects/", depth: 0, dir: true },
  { name: "alpha-os/", depth: 1, dir: true },
  { name: "src/", depth: 2, dir: true },
  { name: "windowManager.ts", depth: 3, dir: false },
  { name: "windowStore.ts", depth: 3, dir: false },
  { name: "notes/", depth: 1, dir: true },
  { name: "roadmap.md", depth: 2, dir: false },
  { name: "memory/", depth: 1, dir: true },
  { name: "embeddings.db", depth: 2, dir: false },
];

export const BROWSER_HISTORY = [
  "https://arxiv.org/list/cs.AI/recent",
  "https://github.com/trending",
  "https://news.ycombinator.com",
  "https://openreview.net",
  "https://www.youtube.com/watch?v=jNQXAC9IVRw",
];

export interface BrowserPage {
  title: string;
  lines: string[];
}

export const BROWSER_PAGES: Record<string, BrowserPage> = {
  "https://arxiv.org/list/cs.AI/recent": {
    title: "arXiv — cs.AI — recent submissions",
    lines: [
      "[2408.01142] Emergent planning in tool-using agents",
      "[2408.01098] Scaling laws for retrieval-augmented models",
      "[2408.00974] Spatial reasoning benchmarks for embodied AI",
      "[2408.00921] Sparse attention for long-context inference",
    ],
  },
  "https://github.com/trending": {
    title: "GitHub — Trending",
    lines: [
      "1. vercel/next.js               ★ 128k  TypeScript",
      "2. anthropics/claude-agent-sdk  ★  41k  TypeScript",
      "3. tauri-apps/tauri             ★  89k  Rust",
      "4. ollama/ollama                ★ 102k  Go",
    ],
  },
  "https://news.ycombinator.com": {
    title: "Hacker News — Front Page",
    lines: [
      "1. Show HN: a spatial OS shell built in React (612 pts)",
      "2. WebGL shaders without a framework (301 pts)",
      "3. The case for local-first software, revisited (204 pts)",
      "4. Zustand internals, explained (98 pts)",
    ],
  },
  "https://openreview.net": {
    title: "OpenReview — Recent Submissions",
    lines: [
      "Orbital particle systems for UI micro-interactions",
      "Neural link topology for agent-to-core signalling",
      "Fibonacci-lattice sphere sampling, revisited",
    ],
  },
  "https://www.youtube.com/watch?v=jNQXAC9IVRw": {
    title: "YouTube — Me at the zoo",
    lines: ["the embedded player renders below if playback is unavailable"],
  },
};

export const DEFAULT_BROWSER_PAGE: BrowserPage = {
  title: "connection",
  lines: ["resolving host…", "no cached snapshot for this address"],
};

export const CODE_SNIPPET = `function orbit(p, dt) {
  p.angle += p.speed * dt;
  const r = p.radius * spread;
  return {
    x: cx + Math.cos(p.angle) * r,
    y: cy + Math.sin(p.angle) * r,
  };
}`;

export const CALENDAR_EVENTS = [
  { time: "09:00", label: "sync — engineering" },
  { time: "11:30", label: "research review" },
  { time: "14:00", label: "design critique" },
  { time: "16:15", label: "investor update" },
];

export const EMAIL_INBOX = [
  { from: "ops@system", subject: "deployment complete", unread: true },
  { from: "finance@system", subject: "quarterly report ready", unread: true },
  { from: "research@system", subject: "3 new sources indexed", unread: false },
  { from: "sales@system", subject: "pipeline update", unread: false },
];

export const NETWORK_PEERS = [
  { id: "core", latency: 2, status: "OK" },
  { id: "memory-store", latency: 8, status: "OK" },
  { id: "vector-db", latency: 14, status: "OK" },
  { id: "browser-relay", latency: 41, status: "DEGRADED" },
];

export const PROJECTS = [
  { name: "alpha-os", progress: 62 },
  { name: "neural-index", progress: 88 },
  { name: "signal-relay", progress: 34 },
];

export const NOTES = [
  "review orbital particle jitter for AI core",
  "add tiling snap indicators",
  "connect finance module to CRM link",
];

export const USER_NAME = "Jimmy";

export const TICKER_LINES = [
  "the first successful trans-atlantic submarine headphone signal entered service",
  "neural-index synced 12,483 embeddings across 6 knowledge domains",
  "signal-relay throughput steady at 94 Mbps across 4 peers",
  "research pipeline indexed 3 new sources in the last cycle",
  "finance module reconciled quarterly ledgers without anomalies",
];

export const TERMINAL_HELP = [
  "system status",
  "memory search <query>",
  "research <topic>",
  "open <tool>",
  "task list",
  "clear",
];
