import { useDrag } from "../../hooks/useDrag";
import { useWindowStore } from "../../stores/windowStore";

type Edge = "e" | "w" | "s" | "n" | "se" | "sw" | "ne" | "nw";

const CURSORS: Record<Edge, string> = {
  e: "ew-resize",
  w: "ew-resize",
  n: "ns-resize",
  s: "ns-resize",
  se: "nwse-resize",
  nw: "nwse-resize",
  ne: "nesw-resize",
  sw: "nesw-resize",
};

function Handle({ id, edge }: { id: string; edge: Edge }) {
  const resizeWindow = useWindowStore((s) => s.resizeWindow);
  const win = useWindowStore((s) => s.windows[id]);

  const { onPointerDown } = useDrag({
    onMove: (dx, dy) => {
      if (!win) return;
      let { x, y, width, height } = win;
      if (edge.includes("e")) width += dx;
      if (edge.includes("s")) height += dy;
      if (edge.includes("w")) {
        width -= dx;
        x += dx;
      }
      if (edge.includes("n")) {
        height -= dy;
        y += dy;
      }
      resizeWindow(id, width, height, x, y);
    },
  });

  const base = "absolute";
  const size = 8;
  const style: React.CSSProperties = { cursor: CURSORS[edge], zIndex: 5 };

  if (edge === "e") Object.assign(style, { right: -size / 2, top: size, bottom: size, width: size });
  if (edge === "w") Object.assign(style, { left: -size / 2, top: size, bottom: size, width: size });
  if (edge === "n") Object.assign(style, { top: -size / 2, left: size, right: size, height: size });
  if (edge === "s") Object.assign(style, { bottom: -size / 2, left: size, right: size, height: size });
  if (edge === "se") Object.assign(style, { right: -size / 2, bottom: -size / 2, width: size * 2, height: size * 2 });
  if (edge === "sw") Object.assign(style, { left: -size / 2, bottom: -size / 2, width: size * 2, height: size * 2 });
  if (edge === "ne") Object.assign(style, { right: -size / 2, top: -size / 2, width: size * 2, height: size * 2 });
  if (edge === "nw") Object.assign(style, { left: -size / 2, top: -size / 2, width: size * 2, height: size * 2 });

  return <div className={base} style={style} onPointerDown={onPointerDown} />;
}

export default function ResizeHandles({ id }: { id: string }) {
  return (
    <>
      {(["e", "w", "n", "s", "se", "sw", "ne", "nw"] as Edge[]).map((edge) => (
        <Handle key={edge} id={id} edge={edge} />
      ))}
    </>
  );
}
