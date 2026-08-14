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

export const MEMORY_INDEX = ["recent_context", "projects", "knowledge", "conversations", "agent_logs"];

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
  { name: "agents.ts", depth: 3, dir: false },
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
];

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
  { from: "researcher@agent", subject: "3 new sources indexed", unread: false },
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
  "connect finance agent to CRM link",
];

export const USER_NAME = "Jimmy";

export const TICKER_LINES = [
  "the first successful trans-atlantic submarine headphone signal entered service",
  "neural-index synced 12,483 embeddings across 6 knowledge domains",
  "signal-relay throughput steady at 94 Mbps across 4 peers",
  "researcher agent indexed 3 new sources in the last cycle",
  "finance agent reconciled quarterly ledgers without anomalies",
];

export const TERMINAL_HELP = [
  "system status",
  "agents",
  "memory search <query>",
  "research <topic>",
  "open <tool>",
  "task list",
  "clear",
];
