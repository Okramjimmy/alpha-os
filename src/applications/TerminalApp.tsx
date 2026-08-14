import { useRef, useState } from "react";
import TUICursor from "../components/tui/TUICursor";
import { TERMINAL_HELP } from "../data/mockData";
import { useAgentStore } from "../stores/agentStore";
import { useSystemStore } from "../stores/systemStore";
import { useWindowStore } from "../stores/windowStore";
import type { ToolId } from "../data/tools";

interface Line {
  text: string;
  tone?: "cyan" | "amber" | "dim";
  prompt?: boolean;
}

function runCommand(raw: string): Line[] {
  const cmd = raw.trim().toLowerCase();
  if (!cmd) return [];
  if (cmd === "clear") return [{ text: "__clear__" }];
  if (cmd === "help") return TERMINAL_HELP.map((h) => ({ text: h, tone: "dim" as const }));
  if (cmd === "system status" || cmd === "status") {
    const m = useSystemStore.getState().metrics;
    return [
      { text: `cpu ${m.cpu}%  mem ${m.mem}gb  gpu ${m.gpu}%`, tone: "cyan" },
      { text: `agents ${m.agentsOnline} online  tasks ${m.tasksActive} active`, tone: "cyan" },
    ];
  }
  if (cmd === "agents") {
    const agents = Object.values(useAgentStore.getState().agents);
    return agents.map((a) => ({ text: `${a.name.padEnd(16, " ")} ${a.state.toUpperCase()}`, tone: "cyan" as const }));
  }
  if (cmd.startsWith("memory search")) {
    const q = cmd.replace("memory search", "").trim() || "*";
    return [
      { text: `querying vector store for "${q}"`, tone: "dim" },
      { text: "3 matches found", tone: "amber" },
    ];
  }
  if (cmd.startsWith("research")) {
    const topic = cmd.replace("research", "").trim() || "unspecified";
    return [
      { text: `dispatching research agent: "${topic}"`, tone: "dim" },
      { text: "browser -> research -> memory chain initiated", tone: "amber" },
    ];
  }
  if (cmd.startsWith("open")) {
    const target = cmd.replace("open", "").trim() as ToolId;
    if (target) {
      useWindowStore.getState().openWindow(target);
      return [{ text: `opening ${target}`, tone: "cyan" }];
    }
    return [{ text: "usage: open <tool>", tone: "dim" }];
  }
  if (cmd === "task list" || cmd === "tasks") {
    return [
      { text: "01  research synthesis        RUNNING", tone: "cyan" },
      { text: "02  memory indexing           RUNNING", tone: "cyan" },
      { text: "03  finance reconciliation    QUEUED", tone: "dim" },
    ];
  }
  return [{ text: `command not recognized: ${raw}`, tone: "dim" }, { text: "type 'help' for commands", tone: "dim" }];
}

export default function TerminalApp() {
  const [history, setHistory] = useState<Line[]>([
    { text: "alpha-os terminal v0.1.0 — type 'help'", tone: "dim" },
  ]);
  const [input, setInput] = useState("");
  const scrollRef = useRef<HTMLDivElement | null>(null);

  const submit = () => {
    if (!input.trim()) return;
    const result = runCommand(input);
    if (result.length === 1 && result[0].text === "__clear__") {
      setHistory([]);
    } else {
      setHistory((h) => [...h, { text: input, prompt: true }, ...result]);
    }
    setInput("");
    requestAnimationFrame(() => {
      scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight });
    });
  };

  return (
    <div
      className="tui-scroll flex-1 min-h-0 overflow-auto px-2.5 py-2 flex flex-col gap-1 text-[11px]"
      ref={scrollRef}
      onClick={() => document.getElementById("terminal-input")?.focus()}
    >
      {history.map((l, i) => (
        <div key={i} className="flex gap-1.5">
          {l.prompt && <span style={{ color: "var(--c-amber)" }}>&gt;</span>}
          <span
            style={{
              color: l.prompt
                ? "var(--c-text)"
                : l.tone === "amber"
                ? "var(--c-amber)"
                : l.tone === "dim"
                ? "var(--c-text-dim)"
                : "var(--c-cyan)",
            }}
          >
            {l.text}
          </span>
        </div>
      ))}
      <div className="flex gap-1.5 items-center">
        <span style={{ color: "var(--c-amber)" }}>&gt;</span>
        <input
          id="terminal-input"
          autoFocus
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && submit()}
          className="flex-1 bg-transparent outline-none"
          style={{ color: "var(--c-text)", caretColor: "transparent" }}
          spellCheck={false}
        />
        {!input && <TUICursor />}
      </div>
    </div>
  );
}
