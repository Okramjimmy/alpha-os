import { memo } from "react";
import { useViewport } from "../../hooks/useViewport";
import { hex, rgba } from "../../styles/palette";

/** y as a fraction of viewport height, run length in px, and the jog offset */
const TRACES: { y: number; run: number; jog: number }[] = [
  { y: 0.22, run: 300, jog: -34 },
  { y: 0.35, run: 210, jog: 28 },
  { y: 0.46, run: 340, jog: -22 },
  { y: 0.55, run: 190, jog: 30 },
  { y: 0.64, run: 280, jog: -26 },
  { y: 0.74, run: 230, jog: 24 },
];

/**
 * Orthogonal circuit traces running in from the left and right edges — the
 * quiet HUD substrate the spatial layer sits on. Purely decorative and
 * static, so they cost nothing per frame.
 */
function CircuitTracesImpl() {
  const { width, height } = useViewport();
  const stroke = rgba("lineViolet", 0.2);
  const dot = hex("lineViolet");

  const trace = (side: "left" | "right", y: number, run: number, jog: number, key: string) => {
    const dir = side === "left" ? 1 : -1;
    const x0 = side === "left" ? 0 : width;
    const bend = x0 + dir * run * 0.55;
    const end = x0 + dir * run;
    const y2 = y + jog;
    // in from the edge, one orthogonal jog, then on to a terminal node
    const d = `M ${x0} ${y} H ${bend} V ${y2} H ${end}`;
    return (
      <g key={key}>
        <path d={d} fill="none" stroke={stroke} strokeWidth={1} />
        <circle cx={end} cy={y2} r={2.5} fill={dot} opacity={0.5} />
        <circle cx={end} cy={y2} r={5} fill="none" stroke={dot} strokeWidth={0.8} opacity={0.2} />
      </g>
    );
  };

  return (
    <svg className="absolute inset-0 pointer-events-none" width={width} height={height}>
      {TRACES.map((t, i) => trace("left", t.y * height, t.run, t.jog, `l${i}`))}
      {TRACES.map((t, i) => trace("right", (t.y + 0.04) * height, t.run * 0.9, -t.jog, `r${i}`))}
    </svg>
  );
}

export default memo(CircuitTracesImpl);
