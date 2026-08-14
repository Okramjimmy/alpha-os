import { useState } from "react";
import { useAgentStore } from "../../stores/agentStore";
import { useWindowStore } from "../../stores/windowStore";
import { useViewport } from "../../hooks/useViewport";
import Agent from "./Agent";
import NeuralLink from "./NeuralLink";
import type { ToolId } from "../../data/tools";
import ContextMenu, { type ContextMenuState } from "../desktop/ContextMenu";

const AGENT_TOOL_MAP: Record<string, ToolId> = {
  researcher: "research",
  memory: "memory",
  drive: "files",
  browser: "browser",
  developer: "code",
  finance: "system",
  email: "email",
  analytics: "network",
};

/** radius of the AI core's outer ring — trunk links start at its rim, not its centre */
const CORE_RIM = 140;

export default function AgentNetwork() {
  const agents = useAgentStore((s) => s.agents);
  const order = useAgentStore((s) => s.order);
  const links = useAgentStore((s) => s.links);
  const activeLinks = useAgentStore((s) => s.activeLinks);
  const select = useAgentStore((s) => s.select);
  const setState = useAgentStore((s) => s.setState);
  const openWindow = useWindowStore((s) => s.openWindow);
  const [menu, setMenu] = useState<ContextMenuState | null>(null);
  const { width, height } = useViewport();

  const core = { x: width / 2, y: height / 2 };
  const toPx = (id: string) =>
    agents[id] ? { x: (agents[id].x / 100) * width, y: (agents[id].y / 100) * height } : null;

  const handleOpenTool = (agentId: string) => {
    const tool = AGENT_TOOL_MAP[agentId] ?? "terminal";
    openWindow(tool);
    setState(agentId, "processing");
    setTimeout(() => setState(agentId, "idle"), 1600);
  };

  return (
    <div className="absolute inset-0" onClick={() => select(null)}>
      <svg className="absolute inset-0 pointer-events-none" width={width} height={height}>
        {links.map((link) => {
          const isTrunk = link.from === "core" || link.to === "core";
          let a = link.from === "core" ? core : toPx(link.from);
          const b = link.to === "core" ? core : toPx(link.to);
          if (!a || !b) return null;

          // pull the core end out to the ring's edge so links emanate from the
          // rim of the orb rather than piling into its centre
          if (link.from === "core") {
            const dx = b.x - core.x;
            const dy = b.y - core.y;
            const len = Math.hypot(dx, dy) || 1;
            a = { x: core.x + (dx / len) * CORE_RIM, y: core.y + (dy / len) * CORE_RIM };
          }

          const key = `${link.from}-${link.to}`;
          const active =
            activeLinks.has(`${link.from}->${link.to}`) || activeLinks.has(`${link.to}->${link.from}`);
          return (
            <NeuralLink
              key={key}
              a={a}
              b={b}
              accent={link.accent}
              bow={link.bow}
              active={active}
              trunk={isTrunk}
            />
          );
        })}
      </svg>

      {order.map((id) => (
        <Agent
          key={id}
          agent={agents[id]}
          onOpenTool={handleOpenTool}
          onContextMenu={(e, agentId) => setMenu({ x: e.clientX, y: e.clientY, agentId })}
        />
      ))}

      {menu && (
        <ContextMenu
          state={menu}
          onClose={() => setMenu(null)}
          onOpen={() => {
            handleOpenTool(menu.agentId);
            setMenu(null);
          }}
          onInspect={() => {
            select(menu.agentId);
            setMenu(null);
          }}
          onStartTask={() => {
            setState(menu.agentId, "processing");
            setTimeout(() => setState(menu.agentId, "idle"), 2200);
            setMenu(null);
          }}
          onDisable={() => {
            setState(menu.agentId, "waiting");
            setMenu(null);
          }}
        />
      )}
    </div>
  );
}
