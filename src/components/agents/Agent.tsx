import { memo, useState } from "react";
import { useAgentStore, type AgentRuntime } from "../../stores/agentStore";
import { useDrag } from "../../hooks/useDrag";
import { hex, rgba } from "../../styles/palette";

const STATE_STYLE: Record<
  AgentRuntime["state"],
  { color: string; dashed: boolean; core: boolean }
> = {
  idle: { color: hex("cyan"), dashed: false, core: true },
  active: { color: hex("cyan"), dashed: false, core: true },
  processing: { color: hex("amber"), dashed: false, core: true },
  waiting: { color: hex("cyan"), dashed: true, core: false },
  error: { color: hex("magenta"), dashed: true, core: false },
};

interface AgentProps {
  agent: AgentRuntime;
  onContextMenu: (e: React.MouseEvent, id: string) => void;
  onOpenTool: (id: string) => void;
}

/** labels sit outboard of the node, so they never fall across the core */
function labelSide(x: number, y: number): "left" | "right" | "top" {
  if (y < 22) return "top";
  return x < 50 ? "left" : "right";
}

function AgentImpl({ agent, onContextMenu, onOpenTool }: AgentProps) {
  const setPosition = useAgentStore((s) => s.setPosition);
  const select = useAgentStore((s) => s.select);
  const [dragging, setDragging] = useState(false);

  const { onPointerDown } = useDrag({
    onStart: () => {
      setDragging(true);
      select(agent.id);
    },
    onMove: (dx, dy) => {
      const nx = agent.x + (dx / window.innerWidth) * 100;
      const ny = agent.y + (dy / window.innerHeight) * 100;
      setPosition(agent.id, Math.min(97, Math.max(2, nx)), Math.min(94, Math.max(4, ny)));
    },
    onEnd: () => setDragging(false),
  });

  const style = STATE_STYLE[agent.state];
  const processing = agent.state === "processing";
  const active = dragging || agent.selected;
  const side = labelSide(agent.x, agent.y);
  const ring = active ? 24 : 20;

  const label = (
    <span
      className="text-[13px] font-semibold whitespace-nowrap transition-opacity"
      style={{
        color: "#eef6f7",
        opacity: active ? 1 : 0.9,
        textShadow: "0 1px 8px rgba(0,0,0,0.75)",
      }}
    >
      {agent.name}
    </span>
  );

  return (
    <div
      className="absolute select-none"
      style={{
        left: `${agent.x}%`,
        top: `${agent.y}%`,
        transform: "translate(-50%, -50%)",
        zIndex: active ? 40 : 20,
        touchAction: "none",
      }}
      onPointerDown={onPointerDown}
      onContextMenu={(e) => {
        e.preventDefault();
        onContextMenu(e, agent.id);
      }}
      onDoubleClick={() => onOpenTool(agent.id)}
    >
      <div
        className={`flex items-center gap-2.5 cursor-grab active:cursor-grabbing ${
          side === "top" ? "flex-col-reverse" : side === "left" ? "flex-row" : "flex-row-reverse"
        }`}
      >
        {label}
        <div className="relative flex items-center justify-center shrink-0" style={{ width: 30, height: 30 }}>
          {processing && (
            <span
              className="absolute inline-block rounded-full animate-ping"
              style={{ width: ring + 6, height: ring + 6, background: style.color, opacity: 0.25 }}
            />
          )}
          {/* dark backdrop disc so the ring reads on the bright ground
              regardless of how close its hue sits to the background */}
          <span
            className="absolute inline-block rounded-full"
            style={{ width: ring + 4, height: ring + 4, background: rgba("panel", 0.72) }}
          />
          {/* outer ring */}
          <span
            className="absolute inline-block rounded-full transition-all"
            style={{
              width: ring,
              height: ring,
              border: `2px ${style.dashed ? "dashed" : "solid"} ${style.color}`,
              boxShadow: `0 0 ${processing ? 20 : active ? 14 : 8}px ${style.color}aa`,
            }}
          />
          {/* inner nucleus */}
          {style.core && (
            <span
              className="relative inline-block rounded-full transition-all"
              style={{
                width: active ? 8 : 6,
                height: active ? 8 : 6,
                background: style.color,
                boxShadow: `0 0 8px ${style.color}`,
              }}
            />
          )}
        </div>
      </div>
    </div>
  );
}

export default memo(AgentImpl);
