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

function NeuralLinkImpl({ id, a, b, active }: NeuralLinkProps) {
  const h1 = hash(id);
  const h2 = hash(id + "b");
  const mx = (a.x + b.x) / 2 + (h1 - 0.5) * 14;
  const my = (a.y + b.y) / 2 + (h2 - 0.5) * 14;
  const path = `M ${a.x} ${a.y} Q ${mx} ${my} ${b.x} ${b.y}`;
  const pathId = `link-${id}`;

  return (
    <g>
      <path
        id={pathId}
        d={path}
        fill="none"
        stroke={active ? "rgba(232,179,77,0.55)" : "rgba(77,217,232,0.16)"}
        strokeWidth={active ? 0.35 : 0.15}
        style={{ transition: "stroke 0.5s ease, stroke-width 0.5s ease" }}
      />
      {active && (
        <circle r="0.5" fill="#e8b34d" style={{ filter: "drop-shadow(0 0 2px #e8b34d)" }}>
          <animateMotion dur="1.1s" repeatCount="1" path={path} />
        </circle>
      )}
    </g>
  );
}

export default memo(NeuralLinkImpl);
