export type AgentState = "idle" | "active" | "processing" | "waiting" | "error";

export interface AgentDef {
  id: string;
  name: string;
  role: string;
  /** position as % of viewport, intentionally irregular / non-circular */
  x: number;
  y: number;
}

export const AGENTS: AgentDef[] = [
  { id: "strategist", name: "Strategist", role: "Planning & Decision", x: 47, y: 12 },
  { id: "researcher", name: "Researcher", role: "Data & Insights", x: 22, y: 18 },
  { id: "chief-of-staff", name: "Chief of Staff", role: "Operations", x: 10, y: 32 },
  { id: "finance", name: "Finance", role: "Financial Control", x: 71, y: 16 },
  { id: "drive", name: "Drive", role: "Files & Storage", x: 86, y: 22 },
  { id: "editor", name: "Editor", role: "Writing & Content", x: 90, y: 40 },
  { id: "memory", name: "Memory", role: "Recall & Knowledge", x: 92, y: 55 },
  { id: "email", name: "Email", role: "Inbox & Messages", x: 87, y: 68 },
  { id: "design", name: "Design", role: "UI/UX & Creativity", x: 76, y: 79 },
  // bottom-centre is reserved for the dock — agents stay clear of it
  { id: "engineering", name: "Engineering", role: "Build & Scale", x: 69, y: 85 },
  { id: "crm", name: "CRM", role: "Relationships", x: 33, y: 89 },
  { id: "social", name: "Social", role: "Engagement", x: 22, y: 82 },
  { id: "analytics", name: "Analytics", role: "Data & Visuals", x: 12, y: 76 },
  { id: "developer", name: "Developer", role: "Code & Automation", x: 6, y: 58 },
  { id: "sales", name: "Sales", role: "Business & Growth", x: 8, y: 45 },
  { id: "ops", name: "Ops", role: "Systems & Infra", x: 17, y: 66 },
  { id: "vision", name: "Vision", role: "Perception", x: 62, y: 8 },
  { id: "browser", name: "Browser", role: "Web Access", x: 34, y: 6 },
];

export type LinkAccent = "cyan" | "amber" | "magenta";

export interface NeuralLinkDef {
  from: string;
  to: string;
  accent: LinkAccent;
  /** perpendicular bow in px — small, so links stay taut rather than wandering */
  bow: number;
}

/**
 * Topology: every agent runs a taut, gently bowed trunk back to the core, and
 * a smaller set of cross-links wires neighbouring agents into local clusters.
 * Bow amounts and accents are irregular on purpose — the fan is never
 * symmetric, and no link is a straight radial spoke.
 */
export const NEURAL_LINKS: NeuralLinkDef[] = [
  { from: "core", to: "strategist", accent: "amber", bow: 26 },
  { from: "core", to: "researcher", accent: "amber", bow: -34 },
  { from: "core", to: "chief-of-staff", accent: "cyan", bow: 30 },
  { from: "core", to: "finance", accent: "amber", bow: -22 },
  { from: "core", to: "drive", accent: "amber", bow: 38 },
  { from: "core", to: "editor", accent: "cyan", bow: -18 },
  { from: "core", to: "memory", accent: "amber", bow: 24 },
  { from: "core", to: "email", accent: "cyan", bow: -30 },
  { from: "core", to: "design", accent: "amber", bow: 20 },
  { from: "core", to: "engineering", accent: "amber", bow: -26 },
  { from: "core", to: "crm", accent: "cyan", bow: 18 },
  { from: "core", to: "social", accent: "amber", bow: -20 },
  { from: "core", to: "analytics", accent: "cyan", bow: 32 },
  { from: "core", to: "developer", accent: "amber", bow: -36 },
  { from: "core", to: "sales", accent: "amber", bow: 28 },
  { from: "core", to: "ops", accent: "cyan", bow: -24 },
  { from: "core", to: "vision", accent: "cyan", bow: 22 },
  { from: "core", to: "browser", accent: "amber", bow: -28 },

  // local clusters — the cross-wiring that keeps it a network, not a fan
  { from: "researcher", to: "chief-of-staff", accent: "magenta", bow: 14 },
  { from: "strategist", to: "vision", accent: "cyan", bow: -10 },
  { from: "finance", to: "editor", accent: "magenta", bow: 18 },
  { from: "drive", to: "editor", accent: "amber", bow: -12 },
  { from: "memory", to: "email", accent: "magenta", bow: 16 },
  { from: "design", to: "engineering", accent: "amber", bow: -14 },
  { from: "crm", to: "social", accent: "cyan", bow: 12 },
  { from: "analytics", to: "ops", accent: "cyan", bow: -16 },
  { from: "developer", to: "sales", accent: "magenta", bow: 20 },
  { from: "browser", to: "researcher", accent: "cyan", bow: -14 },
];
