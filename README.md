# alpha-os

A futuristic, spatial AI operating-system desktop UI — frontend only (React + TypeScript + Vite + Tailwind + Zustand + Framer Motion). No backend, no real AI, everything runs on mocked local state.

## Run

```bash
npm install
npm run dev
```

## What's here

- **Desktop canvas** — a WebGL fragment-shader background: warped plasma ribbons in cyan/amber/magenta over a deep-teal ground, brightening with system activity, plus a Canvas ambient particle field.
- **AI Core** — a Canvas-rendered dotted-globe core (fibonacci lattice, depth shading) with idle/listening/thinking/processing/speaking/error states.
- **Agent network** — draggable agent nodes connected by an organic SVG neural network with traveling signal pulses.
- **Floating TUI tools** — terminal-styled application windows (Terminal, Weather, Memory, System Monitor, Research, Files, Browser, Notes, Calendar, Email, Code, Network) with a full window manager: drag, resize, minimize, maximize, focus/z-order, and edge tiling.
- **Bottom dock** — quick launchers + animated waveform.

- **Agent network** — every agent runs a taut, bowed trunk back to the core's rim, with cross-links wiring neighbours into local clusters; signals travel the links as glowing pulses.

## Palette

`src/styles/palette.ts` is the single source of truth for colour. The background shader generates its GLSL constants from that module, canvas code pulls `rgb`/`rgba` strings from it, and `src/index.css` mirrors the same hex values as CSS custom properties for DOM components — so the ribbons, links, core and TUI chrome can't drift apart. Change a colour there and it propagates everywhere.

See `src/components`, `src/applications`, and `src/stores` for the component/state breakdown.
