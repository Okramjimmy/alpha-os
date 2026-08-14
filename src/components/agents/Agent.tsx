import { memo, useState } from "react";
import { useAgentStore, type AgentRuntime } from "../../stores/agentStore";
import { useDrag } from "../../hooks/useDrag";

const STATE_COLOR: Record<AgentRuntime["state"], string> = {
  idle: "#4dd9e8",
  active: "#4dd9e8",
  processing: "#e8b34d",
  waiting: "#6f8f94",
  error: "#e85a4d",
};

interface AgentProps {
  agent: AgentRuntime;
  onContextMenu: (e: React.MouseEvent, id: string) => void;
  onOpenTool: (id: string) => void;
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
      setPosition(agent.id, Math.min(98, Math.max(1, nx)), Math.min(96, Math.max(4, ny)));
    },
    onEnd: () => setDragging(false),
  });

  const color = STATE_COLOR[agent.state];
  const processing = agent.state === "processing";

  return (
    <div
      className="absolute select-none"
      style={{
        left: `${agent.x}%`,
        top: `${agent.y}%`,
        transform: "translate(-50%, -50%)",
        zIndex: dragging || agent.selected ? 40 : 20,
        touchAction: "none",
      }}
      onPointerDown={onPointerDown}
      onContextMenu={(e) => {
        e.preventDefault();
        onContextMenu(e, agent.id);
      }}
      onDoubleClick={() => onOpenTool(agent.id)}
    >
      <div className="flex flex-col items-center gap-1 group cursor-grab active:cursor-grabbing">
        <span
          className="text-[10px] tracking-wider uppercase whitespace-nowrap transition-opacity"
          style={{ color: "var(--c-text)", opacity: dragging || agent.selected ? 1 : 0.75 }}
        >
          {agent.name}
        </span>
        <div className="relative flex items-center justify-center" style={{ width: 20, height: 20 }}>
          {processing && (
            <span
              className="absolute inline-block rounded-full animate-ping"
              style={{ width: 20, height: 20, background: color, opacity: 0.35 }}
            />
          )}
          <span
            className="relative inline-block rounded-full transition-transform"
            style={{
              width: agent.selected || dragging ? 10 : 8,
              height: agent.selected || dragging ? 10 : 8,
              background: color,
              boxShadow: `0 0 ${processing ? 16 : 8}px ${color}`,
            }}
          />
        </div>
        <span
          className="text-[8px] uppercase tracking-widest opacity-0 group-hover:opacity-60 transition-opacity whitespace-nowrap"
          style={{ color: "var(--c-text-dim)" }}
        >
          {agent.role}
        </span>
      </div>
    </div>
  );
}

export default memo(AgentImpl);
