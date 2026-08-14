import { useDrag } from "../../hooks/useDrag";
import { useState } from "react";
import type { ToolDef } from "../../data/tools";
import { useWindowStore } from "../../stores/windowStore";

export default function Tool({ tool }: { tool: ToolDef }) {
  const [pos, setPos] = useState({ x: tool.x, y: tool.y });
  const [dragged, setDragged] = useState(false);
  const openWindow = useWindowStore((s) => s.openWindow);

  const { onPointerDown } = useDrag({
    onMove: (dx, dy) => {
      setDragged(true);
      setPos((p) => ({ x: p.x + dx, y: p.y + dy }));
    },
  });

  return (
    <div
      className="absolute select-none cursor-pointer group"
      style={{ left: pos.x, top: pos.y, zIndex: 15, touchAction: "none" }}
      onPointerDown={onPointerDown}
      onClick={() => {
        if (dragged) {
          setDragged(false);
          return;
        }
        openWindow(tool.id, { x: pos.x, y: pos.y + 30, width: tool.width, height: tool.height });
      }}
    >
      <div
        className="font-mono flex items-center gap-1.5 px-2 py-1 border text-[9px] uppercase tracking-widest transition-all group-hover:brightness-125"
        style={{
          borderColor: "var(--c-cyan-dim)",
          color: "var(--c-text-dim)",
          background: "rgba(4,22,28,0.55)",
        }}
      >
        <span
          className="inline-block rounded-full"
          style={{ width: 5, height: 5, background: "var(--c-cyan)", boxShadow: "0 0 6px var(--c-cyan)" }}
        />
        {tool.title}
      </div>
    </div>
  );
}
