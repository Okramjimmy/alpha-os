import { memo } from "react";
import type { LinkAccent } from "../../data/agents";
import { hex, rgba } from "../../styles/palette";

interface Point {
  x: number;
  y: number;
}

interface NeuralLinkProps {
  a: Point;
  b: Point;
  accent: LinkAccent;
  bow: number;
  active: boolean;
  /** trunk links back to the core read stronger than cluster cross-links */
  trunk: boolean;
}

const IDLE_ALPHA: Record<LinkAccent, number> = {
  amber: 0.42,
  cyan: 0.3,
  magenta: 0.26,
};

/**
 * A single connection, drawn as a quadratic curve bowed perpendicular to the
 * chord. Bowing off the chord (rather than jittering the midpoint freely)
 * keeps every link taut and readable while still avoiding straight spokes.
 */
function NeuralLinkImpl({ a, b, accent, bow, active, trunk }: NeuralLinkProps) {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const len = Math.hypot(dx, dy) || 1;
  // unit normal to the chord, scaled by the link's own bow
  const nx = -dy / len;
  const ny = dx / len;
  const cx = (a.x + b.x) / 2 + nx * bow;
  const cy = (a.y + b.y) / 2 + ny * bow;
  const path = `M ${a.x.toFixed(1)} ${a.y.toFixed(1)} Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${b.x.toFixed(1)} ${b.y.toFixed(1)}`;

  const color = hex(accent);
  const idleAlpha = IDLE_ALPHA[accent] * (trunk ? 1 : 0.75);

  return (
    <g>
      <path
        d={path}
        fill="none"
        stroke={active ? color : rgba(accent, idleAlpha)}
        strokeWidth={active ? 1.8 : trunk ? 1.1 : 0.8}
        strokeLinecap="round"
        style={{
          transition: "stroke 0.5s ease, stroke-width 0.5s ease",
          filter: active ? `drop-shadow(0 0 4px ${color})` : undefined,
        }}
      />
      {active && (
        <circle r="2.6" fill={color} style={{ filter: `drop-shadow(0 0 6px ${color})` }}>
          <animateMotion dur="1.1s" repeatCount="1" path={path} />
        </circle>
      )}
    </g>
  );
}

export default memo(NeuralLinkImpl);
