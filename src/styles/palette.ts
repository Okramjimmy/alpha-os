/**
 * Single source of truth for the desktop palette.
 *
 * These are the exact values the background shader runs on — the shader
 * generates its GLSL constants from this module rather than hardcoding its
 * own — so the plasma ribbons, neural links, AI core, agent nodes and TUI
 * chrome can never drift out of sync. `src/index.css` mirrors the same hex
 * values as CSS custom properties for DOM components.
 */

export type Accent = "cyan" | "amber" | "magenta";
export type Ink = Accent | "bgEdge" | "bgCenter" | "panel" | "panelRaised" | "text" | "textDim";

const CHANNELS: Record<Ink, readonly [number, number, number]> = {
  cyan: [77, 217, 232],
  amber: [232, 179, 77],
  magenta: [232, 89, 158],
  bgEdge: [4, 22, 26],
  bgCenter: [11, 52, 60],
  panel: [4, 22, 28],
  panelRaised: [5, 26, 33],
  text: [207, 233, 236],
  textDim: [111, 143, 148],
};

/** "77,217,232" — for interpolating into rgba() strings in canvas code */
export const rgbTuple = (ink: Ink): string => CHANNELS[ink].join(",");

/** "rgba(77,217,232,0.5)" */
export const rgba = (ink: Ink, alpha: number): string => `rgba(${rgbTuple(ink)},${alpha})`;

/** "#4dd9e8" */
export const hex = (ink: Ink): string =>
  `#${CHANNELS[ink].map((c) => c.toString(16).padStart(2, "0")).join("")}`;

/** "vec3(0.302, 0.851, 0.910)" — for building GLSL sources from this palette */
export const glsl = (ink: Ink): string =>
  `vec3(${CHANNELS[ink].map((c) => (c / 255).toFixed(4)).join(", ")})`;

export const ACCENTS: Accent[] = ["cyan", "amber", "magenta"];
