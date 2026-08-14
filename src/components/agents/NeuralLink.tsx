import { memo } from "react";

interface Point {
  x: number;
  y: number;
}

interface NeuralLinkProps {
  id: string;
  a: Point;
  b: Point;
  active: boolean;
}

function hash(s: string) {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) % 10000;
  return h / 10000;
}

const PALETTE = [
  { line: "rgba(77,217,232,0.22)", glow: "#4dd9e8", pulse: "#4dd9e8" },
  { line: "rgba(232,179,77,0.2)", glow: "#e8b34d", pulse: "#e8b34d" },
  { line: "rgba(232,90,158,0.16)", glow: "#e85a9e", pulse: "#e85a9e" },
];

function NeuralLinkImpl({ id, a, b, active }: NeuralLinkProps) {
  const h1 = hash(id);
  const h2 = hash(id + "b");
  const mx = (a.x + b.x) / 2 + (h1 - 0.5) * 22;
  const my = (a.y + b.y) / 2 + (h2 - 0.5) * 22;
  const path = `M ${a.x} ${a.y} Q ${mx} ${my} ${b.x} ${b.y}`;
  const palette = PALETTE[Math.floor(h1 * PALETTE.length) % PALETTE.length];
  const pathId = `link-${id}`;

  return (
    <g>
      <path
        id={pathId}
        d={path}
        fill="none"
        stroke={active ? palette.glow : palette.line}
        strokeWidth={active ? 0.45 : 0.22}
        strokeLinecap="round"
        style={{
          transition: "stroke 0.6s ease, stroke-width 0.6s ease",
          filter: active ? `drop-shadow(0 0 1.4px ${palette.glow})` : undefined,
        }}
      />
      {active && (
        <circle r="0.55" fill={palette.pulse} style={{ filter: `drop-shadow(0 0 2.4px ${palette.pulse})` }}>
          <animateMotion dur="1.1s" repeatCount="1" path={path} />
        </circle>
      )}
    </g>
  );
}

export default memo(NeuralLinkImpl);
