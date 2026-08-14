import { create } from "zustand";
import type { ToolId } from "../data/tools";
import { REGISTRY } from "../data/tools";

export type TileZone = "left" | "right" | "top" | "tl" | "tr" | "bl" | "br" | null;

export interface WindowInstance {
  id: string;
  type: ToolId;
  title: string;
  x: number;
  y: number;
  width: number;
  height: number;
  prevBounds?: { x: number; y: number; width: number; height: number };
  zIndex: number;
  focused: boolean;
  minimized: boolean;
  maximized: boolean;
  tiled: TileZone;
}

interface WindowStoreState {
  windows: Record<string, WindowInstance>;
  order: string[];
  topZ: number;
  previewZone: TileZone;
  openWindow: (type: ToolId, opts?: Partial<Pick<WindowInstance, "x" | "y" | "width" | "height">>) => string;
  closeWindow: (id: string) => void;
  focusWindow: (id: string) => void;
  moveWindow: (id: string, x: number, y: number) => void;
  resizeWindow: (id: string, width: number, height: number, x?: number, y?: number) => void;
  minimizeWindow: (id: string) => void;
  maximizeWindow: (id: string) => void;
  restoreWindow: (id: string) => void;
  setPreviewZone: (zone: TileZone) => void;
  tileWindow: (id: string, zone: TileZone) => void;
}

let idCounter = 0;

export const useWindowStore = create<WindowStoreState>((set, get) => ({
  windows: {},
  order: [],
  topZ: 10,
  previewZone: null,

  openWindow: (type, opts) => {
    const existing = Object.values(get().windows).find((w) => w.type === type && !w.minimized);
    if (existing) {
      get().focusWindow(existing.id);
      return existing.id;
    }
    const reg = REGISTRY[type];
    const id = `win-${type}-${idCounter++}`;
    const z = get().topZ + 1;
    const win: WindowInstance = {
      id,
      type,
      title: reg.title,
      x: opts?.x ?? 400 + Math.random() * 200,
      y: opts?.y ?? 200 + Math.random() * 120,
      width: opts?.width ?? reg.width,
      height: opts?.height ?? reg.height,
      zIndex: z,
      focused: true,
      minimized: false,
      maximized: false,
      tiled: null,
    };
    set((s) => ({
      windows: { ...s.windows, [id]: win },
      order: [...s.order, id],
      topZ: z,
    }));
    get().focusWindow(id);
    return id;
  },

  closeWindow: (id) =>
    set((s) => {
      const windows = { ...s.windows };
      delete windows[id];
      return { windows, order: s.order.filter((w) => w !== id) };
    }),

  focusWindow: (id) =>
    set((s) => {
      const z = s.topZ + 1;
      const windows = { ...s.windows };
      for (const key of Object.keys(windows)) {
        windows[key] = { ...windows[key], focused: key === id };
      }
      if (windows[id]) windows[id] = { ...windows[id], zIndex: z, focused: true };
      return { windows, topZ: z };
    }),

  moveWindow: (id, x, y) =>
    set((s) => ({
      windows: { ...s.windows, [id]: { ...s.windows[id], x, y, tiled: null, maximized: false } },
    })),

  resizeWindow: (id, width, height, x, y) =>
    set((s) => {
      const w = s.windows[id];
      if (!w) return s;
      return {
        windows: {
          ...s.windows,
          [id]: {
            ...w,
            width: Math.max(240, width),
            height: Math.max(160, height),
            x: x ?? w.x,
            y: y ?? w.y,
          },
        },
      };
    }),

  minimizeWindow: (id) =>
    set((s) => ({
      windows: { ...s.windows, [id]: { ...s.windows[id], minimized: true, focused: false } },
    })),

  maximizeWindow: (id) =>
    set((s) => {
      const w = s.windows[id];
      if (!w) return s;
      if (w.maximized) {
        const prev = w.prevBounds ?? { x: w.x, y: w.y, width: w.width, height: w.height };
        return { windows: { ...s.windows, [id]: { ...w, ...prev, maximized: false, tiled: null } } };
      }
      return {
        windows: {
          ...s.windows,
          [id]: {
            ...w,
            prevBounds: { x: w.x, y: w.y, width: w.width, height: w.height },
            x: 24,
            y: 24,
            width: window.innerWidth - 48,
            height: window.innerHeight - 140,
            maximized: true,
            tiled: null,
          },
        },
      };
    }),

  restoreWindow: (id) =>
    set((s) => ({
      windows: { ...s.windows, [id]: { ...s.windows[id], minimized: false } },
    })),

  setPreviewZone: (zone) => set({ previewZone: zone }),

  tileWindow: (id, zone) =>
    set((s) => {
      const w = s.windows[id];
      if (!w || !zone) return s;
      const vw = window.innerWidth;
      const vh = window.innerHeight - 100;
      const half = { width: vw / 2, height: vh };
      const quarter = { width: vw / 2, height: vh / 2 };
      let bounds = { x: 0, y: 0, width: w.width, height: w.height };
      switch (zone) {
        case "left":
          bounds = { x: 0, y: 0, ...half };
          break;
        case "right":
          bounds = { x: vw / 2, y: 0, ...half };
          break;
        case "top":
          bounds = { x: 24, y: 24, width: vw - 48, height: vh };
          break;
        case "tl":
          bounds = { x: 0, y: 0, ...quarter };
          break;
        case "tr":
          bounds = { x: vw / 2, y: 0, ...quarter };
          break;
        case "bl":
          bounds = { x: 0, y: vh / 2, ...quarter };
          break;
        case "br":
          bounds = { x: vw / 2, y: vh / 2, ...quarter };
          break;
      }
      return {
        windows: {
          ...s.windows,
          [id]: {
            ...w,
            prevBounds: w.prevBounds ?? { x: w.x, y: w.y, width: w.width, height: w.height },
            ...bounds,
            tiled: zone,
            maximized: false,
          },
        },
        previewZone: null,
      };
    }),
}));
