import { useState } from "react";
import { useAgentStore } from "../../stores/agentStore";
import { useWindowStore } from "../../stores/windowStore";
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

export default function AgentNetwork() {
  const agents = useAgentStore((s) => s.agents);
  const order = useAgentStore((s) => s.order);
  const links = useAgentStore((s) => s.links);
  const activeLinks = useAgentStore((s) => s.activeLinks);
  const select = useAgentStore((s) => s.select);
  const setState = useAgentStore((s) => s.setState);
  const openWindow = useWindowStore((s) => s.openWindow);
  const [menu, setMenu] = useState<ContextMenuState | null>(null);

  const core = { x: 50, y: 50 };

  const handleOpenTool = (agentId: string) => {
    const tool = AGENT_TOOL_MAP[agentId] ?? "terminal";
    openWindow(tool);
    setState(agentId, "processing");
    setTimeout(() => setState(agentId, "idle"), 1600);
  };

  return (
    <div className="absolute inset-0" onClick={() => select(null)}>
      <svg
        className="absolute inset-0 w-full h-full"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
      >
        {links.map(([a, b]) => {
          const pa = a === "core" ? core : agents[a] ? { x: agents[a].x, y: agents[a].y } : null;
          const pb = b === "core" ? core : agents[b] ? { x: agents[b].x, y: agents[b].y } : null;
          if (!pa || !pb) return null;
          const key = `${a}-${b}`;
          const active = activeLinks.has(`${a}->${b}`) || activeLinks.has(`${b}->${a}`);
          return <NeuralLink key={key} id={key} a={pa} b={pb} active={active} />;
        })}
      </svg>

      {order.map((id) => (
        <Agent
          key={id}
          agent={agents[id]}
          onOpenTool={handleOpenTool}
          onContextMenu={(e, agentId) =>
            setMenu({ x: e.clientX, y: e.clientY, agentId })
          }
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
