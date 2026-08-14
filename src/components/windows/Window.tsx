import { memo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useWindowStore, type WindowInstance, type TileZone } from "../../stores/windowStore";
import { useDrag } from "../../hooks/useDrag";
import WindowHeader from "./WindowHeader";
import ResizeHandles from "./ResizeHandles";
import { APP_COMPONENTS } from "../../applications/registry";

const EDGE = 42;

function computeZone(x: number, y: number): TileZone {
  const w = window.innerWidth;
  const h = window.innerHeight;
  const nearLeft = x < EDGE;
  const nearRight = x > w - EDGE;
  const nearTop = y < EDGE;
  const nearBottom = y > h - EDGE;
  if (nearTop && nearLeft) return "tl";
  if (nearTop && nearRight) return "tr";
  if (nearBottom && nearLeft) return "bl";
  if (nearBottom && nearRight) return "br";
  if (nearLeft) return "left";
  if (nearRight) return "right";
  if (nearTop) return "top";
  return null;
}

function WindowImpl({ win }: { win: WindowInstance }) {
  const focusWindow = useWindowStore((s) => s.focusWindow);
  const closeWindow = useWindowStore((s) => s.closeWindow);
  const minimizeWindow = useWindowStore((s) => s.minimizeWindow);
  const maximizeWindow = useWindowStore((s) => s.maximizeWindow);
  const moveWindow = useWindowStore((s) => s.moveWindow);
  const setPreviewZone = useWindowStore((s) => s.setPreviewZone);
  const tileWindow = useWindowStore((s) => s.tileWindow);

  const { onPointerDown } = useDrag({
    onStart: () => focusWindow(win.id),
    onMove: (dx, dy, e) => {
      const current = useWindowStore.getState().windows[win.id];
      if (!current) return;
      moveWindow(win.id, current.x + dx, current.y + dy);
      setPreviewZone(computeZone(e.clientX, e.clientY));
    },
    onEnd: (e) => {
      const zone = computeZone(e.clientX, e.clientY);
      if (zone) tileWindow(win.id, zone);
      setPreviewZone(null);
    },
  });

  const AppComponent = APP_COMPONENTS[win.type];

  if (win.minimized) return null;

  return (
    <AnimatePresence>
      <motion.div
        key={win.id}
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        transition={{ duration: 0.16, ease: "easeOut" }}
        className="absolute flex flex-col overflow-hidden font-mono"
        style={{
          left: win.x,
          top: win.y,
          width: win.width,
          height: win.height,
          zIndex: win.zIndex,
          background: "rgba(3,12,17,0.86)",
          border: `1px solid ${win.focused ? "var(--c-cyan)" : "var(--c-cyan-dim)"}`,
          boxShadow: win.focused ? "0 0 28px rgba(77,217,232,0.18), 0 12px 40px rgba(0,0,0,0.5)" : "0 8px 24px rgba(0,0,0,0.4)",
          backdropFilter: "blur(2px)",
        }}
        onPointerDownCapture={() => focusWindow(win.id)}
      >
        <WindowHeader
          title={win.title}
          focused={win.focused}
          onPointerDown={onPointerDown}
          onMinimize={() => minimizeWindow(win.id)}
          onMaximize={() => maximizeWindow(win.id)}
          onClose={() => closeWindow(win.id)}
        />
        <div className="flex-1 min-h-0 flex flex-col">
          {AppComponent ? <AppComponent /> : null}
        </div>
        {!win.maximized && <ResizeHandles id={win.id} />}
      </motion.div>
    </AnimatePresence>
  );
}

export default memo(WindowImpl);
