export type ToolId =
  | "terminal"
  | "weather"
  | "research"
  | "memory"
  | "files"
  | "browser"
  | "code"
  | "calendar"
  | "email"
  | "system"
  | "network"
  | "projects"
  | "notes";

export interface ToolDef {
  id: ToolId;
  title: string;
  x: number;
  y: number;
  width: number;
  height: number;
}

/** floating positions — scattered, never a grid */
export const TOOLS: ToolDef[] = [
  { id: "weather", title: "WEATHER", x: 24, y: 200, width: 300, height: 240 },
  { id: "system", title: "SYSTEM", x: 1230, y: 130, width: 320, height: 200 },
  { id: "memory", title: "MEMORY", x: 1200, y: 330, width: 320, height: 200 },
  { id: "terminal", title: "TERMINAL", x: 560, y: 600, width: 460, height: 300 },
  { id: "research", title: "RESEARCH", x: 90, y: 330, width: 340, height: 260 },
  { id: "network", title: "NETWORK", x: 1140, y: 590, width: 320, height: 190 },
  { id: "files", title: "FILES", x: 250, y: 470, width: 360, height: 260 },
  { id: "browser", title: "BROWSER", x: 780, y: 760, width: 420, height: 300 },
  { id: "code", title: "CODE", x: 965, y: 610, width: 460, height: 320 },
  { id: "calendar", title: "CALENDAR", x: 340, y: 690, width: 340, height: 260 },
  { id: "email", title: "EMAIL", x: 520, y: 235, width: 400, height: 300 },
  { id: "notes", title: "NOTES", x: 990, y: 740, width: 320, height: 260 },
  { id: "projects", title: "PROJECTS", x: 160, y: 190, width: 360, height: 260 },
];

export const REGISTRY: Record<ToolId, { title: string; width: number; height: number }> = {
  terminal: { title: "TERMINAL", width: 460, height: 300 },
  weather: { title: "WEATHER", width: 300, height: 240 },
  research: { title: "RESEARCH", width: 340, height: 260 },
  memory: { title: "MEMORY", width: 320, height: 200 },
  files: { title: "FILES", width: 360, height: 260 },
  browser: { title: "BROWSER", width: 420, height: 300 },
  code: { title: "CODE", width: 460, height: 320 },
  calendar: { title: "CALENDAR", width: 340, height: 260 },
  email: { title: "EMAIL", width: 400, height: 300 },
  system: { title: "SYSTEM", width: 320, height: 200 },
  network: { title: "NETWORK", width: 320, height: 190 },
  projects: { title: "PROJECTS", width: 360, height: 260 },
  notes: { title: "NOTES", width: 320, height: 260 },
};
