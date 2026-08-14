import { memo, useState } from "react";
import { useAgentStore, type AgentRuntime } from "../../stores/agentStore";
import { useDrag } from "../../hooks/useDrag";

const STATE_STYLE: Record<AgentRuntime["state"], { color: string; dashed: boolean; filled: boolean }> = {
  idle: { color: "#4dd9e8", dashed: false, filled: false },
  active: { color: "#4dd9e8", dashed: false, filled: true },
  processing: { color: "#e8b34d", dashed: false, filled: true },
  waiting: { color: "#7fa3a8", dashed: true, filled: false },
  error: { color: "#e85a9e", dashed: true, filled: false },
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

  const style = STATE_STYLE[agent.state];
  const processing = agent.state === "processing";
  const active = dragging || agent.selected;
  const nodeSize = active ? 22 : 18;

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
      <div className="flex flex-col items-center gap-2 group cursor-grab active:cursor-grabbing">
        <div className="relative flex items-center justify-center" style={{ width: 28, height: 28 }}>
          {processing && (
            <span
              className="absolute inline-block rounded-full animate-ping"
              style={{ width: 26, height: 26, background: style.color, opacity: 0.3 }}
            />
          )}
          <span
            className="relative inline-block rounded-full transition-all"
            style={{
              width: nodeSize,
              height: nodeSize,
              border: `2px ${style.dashed ? "dashed" : "solid"} ${style.color}`,
              background: style.filled ? `${style.color}33` : "rgba(4,22,28,0.5)",
              boxShadow: `0 0 ${processing ? 18 : active ? 12 : 6}px ${style.color}88`,
            }}
          />
        </div>
        <span
          className="text-[13px] font-semibold whitespace-nowrap transition-opacity"
          style={{ color: "#eef6f7", opacity: active ? 1 : 0.88, textShadow: "0 1px 6px rgba(0,0,0,0.6)" }}
        >
          {agent.name}
        </span>
      </div>
    </div>
  );
}

export default memo(AgentImpl);
