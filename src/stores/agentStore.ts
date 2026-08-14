import { create } from "zustand";
import { AGENTS, NEURAL_LINKS, type AgentState, type NeuralLinkDef } from "../data/agents";

export interface AgentRuntime {
  id: string;
  name: string;
  role: string;
  x: number; // percentage
  y: number; // percentage
  state: AgentState;
  selected: boolean;
}

interface AgentStoreState {
  agents: Record<string, AgentRuntime>;
  order: string[];
  links: NeuralLinkDef[];
  activeLinks: Set<string>;
  setPosition: (id: string, x: number, y: number) => void;
  setState: (id: string, state: AgentState) => void;
  select: (id: string | null) => void;
  pulseLink: (a: string, b: string, duration?: number) => void;
  runActivityChain: (chain: string[]) => void;
}

const INITIAL_STATES: Partial<Record<string, AgentState>> = {
  sales: "processing",
  crm: "processing",
  engineering: "processing",
  design: "processing",
  email: "error",
  developer: "waiting",
  ops: "waiting",
  analytics: "waiting",
  social: "waiting",
};

const initialAgents: Record<string, AgentRuntime> = {};
for (const a of AGENTS) {
  initialAgents[a.id] = { ...a, state: INITIAL_STATES[a.id] ?? "idle", selected: false };
}

export const useAgentStore = create<AgentStoreState>((set, get) => ({
  agents: initialAgents,
  order: AGENTS.map((a) => a.id),
  links: NEURAL_LINKS,
  activeLinks: new Set(),

  setPosition: (id, x, y) =>
    set((s) => ({
      agents: { ...s.agents, [id]: { ...s.agents[id], x, y } },
    })),

  setState: (id, state) =>
    set((s) => ({
      agents: { ...s.agents, [id]: { ...s.agents[id], state } },
    })),

  select: (id) =>
    set((s) => {
      const agents = { ...s.agents };
      for (const key of Object.keys(agents)) {
        agents[key] = { ...agents[key], selected: key === id };
      }
      return { agents };
    }),

  pulseLink: (a, b, duration = 1400) => {
    const key = `${a}->${b}`;
    set((s) => {
      const next = new Set(s.activeLinks);
      next.add(key);
      return { activeLinks: next };
    });
    setTimeout(() => {
      set((s) => {
        const next = new Set(s.activeLinks);
        next.delete(key);
        return { activeLinks: next };
      });
    }, duration);
  },

  runActivityChain: (chain) => {
    const { setState, pulseLink } = get();
    chain.forEach((id, i) => {
      setTimeout(() => {
        setState(id, "processing");
        if (i > 0) pulseLink(chain[i - 1], id);
        setTimeout(() => setState(id, "idle"), 1800);
      }, i * 750);
    });
  },
}));
