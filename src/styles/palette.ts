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
export type BackgroundTone =
  | "bgDeepPurple"
  | "bgDarkViolet"
  | "bgRoyalPurple"
  | "bgVibrantViolet"
  | "bgElectricPurple"
  | "bgSoftViolet";
export type LineTone = "lineViolet" | "lineElectric" | "lineMagenta" | "lineSoft";
export type Ink = Accent | BackgroundTone | LineTone | "panel" | "panelRaised" | "text" | "textDim";

const CHANNELS: Record<Ink, readonly [number, number, number]> = {
  // agent / link / core accents — unrelated to the desktop ground, untouched
  cyan: [77, 217, 232],
  amber: [232, 179, 77],
  magenta: [232, 89, 158],

  // deep purple -> electric violet desktop ground — no cyan/aqua/teal
  bgDeepPurple: [0x12, 0x00, 0x2b], // #12002B
  bgDarkViolet: [0x1e, 0x06, 0x45], // #1E0645
  bgRoyalPurple: [0x3b, 0x0a, 0x78], // #3B0A78
  bgVibrantViolet: [0x6d, 0x28, 0xd9], // #6D28D9
  bgElectricPurple: [0x8b, 0x5c, 0xf6], // #8B5CF6
  bgSoftViolet: [0xa7, 0x8b, 0xfa], // #A78BFA

  // shader ribbon lines — luminous violet/purple, with a soft magenta highlight
  lineElectric: [140, 64, 255], // vec4(0.55, 0.25, 1.0, 1.0)
  lineViolet: [0x8b, 0x5c, 0xf6], // electric purple
  lineMagenta: [0xc9, 0x5c, 0xe8], // soft magenta-purple highlight
  lineSoft: [0xa7, 0x8b, 0xfa], // soft violet glint

  // glass panel fills — dark, so DOM chrome stays legible over the ground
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
