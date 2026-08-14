import { useWindowStore, type TileZone } from "../../stores/windowStore";

function zoneRect(zone: TileZone) {
  const vw = window.innerWidth;
  const vh = window.innerHeight - 100;
  switch (zone) {
    case "left":
      return { x: 0, y: 0, width: vw / 2, height: vh };
    case "right":
      return { x: vw / 2, y: 0, width: vw / 2, height: vh };
    case "top":
      return { x: 24, y: 24, width: vw - 48, height: vh };
    case "tl":
      return { x: 0, y: 0, width: vw / 2, height: vh / 2 };
    case "tr":
      return { x: vw / 2, y: 0, width: vw / 2, height: vh / 2 };
    case "bl":
      return { x: 0, y: vh / 2, width: vw / 2, height: vh / 2 };
    case "br":
      return { x: vw / 2, y: vh / 2, width: vw / 2, height: vh / 2 };
    default:
      return null;
  }
}

export default function TilingManager() {
  const zone = useWindowStore((s) => s.previewZone);
  const rect = zoneRect(zone);
  if (!rect) return null;
  return (
    <div
      className="absolute pointer-events-none transition-all duration-150"
      style={{
        left: rect.x,
        top: rect.y,
        width: rect.width,
        height: rect.height,
        background: "rgba(77,217,232,0.08)",
        border: "1px solid var(--c-cyan)",
        boxShadow: "0 0 30px rgba(77,217,232,0.25) inset",
        zIndex: 998,
      }}
    />
  );
}
