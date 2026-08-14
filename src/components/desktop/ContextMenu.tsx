import { useEffect, useRef } from "react";

export interface ContextMenuState {
  x: number;
  y: number;
  agentId: string;
}

interface ContextMenuProps {
  state: ContextMenuState;
  onClose: () => void;
  onOpen: () => void;
  onInspect: () => void;
  onStartTask: () => void;
  onDisable: () => void;
}

export default function ContextMenu({ state, onClose, onOpen, onInspect, onStartTask, onDisable }: ContextMenuProps) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) onClose();
    };
    const esc = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("mousedown", handler);
    window.addEventListener("keydown", esc);
    return () => {
      window.removeEventListener("mousedown", handler);
      window.removeEventListener("keydown", esc);
    };
  }, [onClose]);

  const item = (label: string, onClick: () => void) => (
    <button
      className="block w-full text-left px-3 py-1.5 text-[10px] tracking-wider uppercase hover:bg-cyan-400/10 hover:text-cyan-200 transition-colors"
      style={{ color: "var(--c-text)" }}
      onClick={onClick}
    >
      {label}
    </button>
  );

  return (
    <div
      ref={ref}
      className="fixed z-[999] w-44 border backdrop-blur-sm py-1 font-mono"
      style={{
        left: state.x,
        top: state.y,
        background: "rgba(5,26,33,0.94)",
        borderColor: "var(--c-cyan-dim)",
        boxShadow: "0 0 24px rgba(0,0,0,0.5)",
      }}
    >
      {item("Open", onOpen)}
      {item("Inspect", onInspect)}
      {item("Start Task", onStartTask)}
      {item("Connect", onClose)}
      {item("View Memory", onOpen)}
      {item("Open Terminal", onClose)}
      <div className="my-1 border-t" style={{ borderColor: "var(--c-cyan-dim)" }} />
      {item("Disable", onDisable)}
    </div>
  );
}
