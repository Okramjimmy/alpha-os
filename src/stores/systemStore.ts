import { create } from "zustand";

export type CoreState = "idle" | "listening" | "thinking" | "processing" | "speaking" | "error";

interface Metrics {
  cpu: number;
  mem: number;
  gpu: number;
  disk: number;
  net: number;
  agentsOnline: number;
  tasksActive: number;
}

interface SystemStoreState {
  coreState: CoreState;
  metrics: Metrics;
  setCoreState: (s: CoreState) => void;
  tickMetrics: () => void;
}

export const useSystemStore = create<SystemStoreState>((set) => ({
  coreState: "idle",
  metrics: {
    cpu: 18,
    mem: 42.8,
    gpu: 61,
    disk: 73,
    net: 94,
    agentsOnline: 16,
    tasksActive: 4,
  },
  setCoreState: (s) => set({ coreState: s }),
  tickMetrics: () =>
    set((state) => {
      const jitter = (v: number, amt: number, min: number, max: number) =>
        Math.min(max, Math.max(min, v + (Math.random() - 0.5) * amt));
      return {
        metrics: {
          ...state.metrics,
          cpu: Math.round(jitter(state.metrics.cpu, 8, 6, 92)),
          mem: Math.round(jitter(state.metrics.mem, 3, 20, 64) * 10) / 10,
          gpu: Math.round(jitter(state.metrics.gpu, 10, 10, 96)),
          disk: Math.round(jitter(state.metrics.disk, 1, 40, 90)),
          net: Math.round(jitter(state.metrics.net, 15, 20, 260)),
        },
      };
    }),
}));
