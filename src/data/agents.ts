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
  { id: "engineering", name: "Engineering", role: "Build & Scale", x: 60, y: 87 },
  { id: "crm", name: "CRM", role: "Relationships", x: 43, y: 90 },
  { id: "social", name: "Social", role: "Engagement", x: 27, y: 86 },
  { id: "analytics", name: "Analytics", role: "Data & Visuals", x: 12, y: 76 },
  { id: "developer", name: "Developer", role: "Code & Automation", x: 6, y: 58 },
  { id: "sales", name: "Sales", role: "Business & Growth", x: 8, y: 45 },
  { id: "ops", name: "Ops", role: "Systems & Infra", x: 17, y: 66 },
  { id: "vision", name: "Vision", role: "Perception", x: 62, y: 8 },
  { id: "browser", name: "Browser", role: "Web Access", x: 34, y: 6 },
];

/** irregular, organic connections — deliberately not radial/symmetric */
export const NEURAL_LINKS: [string, string][] = [
  ["core", "strategist"],
  ["core", "researcher"],
  ["core", "finance"],
  ["core", "memory"],
  ["core", "engineering"],
  ["core", "developer"],
  ["strategist", "vision"],
  ["strategist", "chief-of-staff"],
  ["researcher", "browser"],
  ["researcher", "chief-of-staff"],
  ["chief-of-staff", "sales"],
  ["sales", "ops"],
  ["ops", "analytics"],
  ["analytics", "social"],
  ["social", "crm"],
  ["crm", "engineering"],
  ["engineering", "design"],
  ["design", "editor"],
  ["editor", "email"],
  ["email", "memory"],
  ["memory", "drive"],
  ["drive", "finance"],
  ["finance", "vision"],
  ["developer", "ops"],
  ["developer", "sales"],
  ["browser", "vision"],
];
