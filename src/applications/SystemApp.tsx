import TUIWindow, { TUIDivider } from "../components/tui/TUIWindow";
import TUIHeader from "../components/tui/TUIHeader";
import { useSystemStore } from "../stores/systemStore";

function Bar({ label, value, max = 100 }: { label: string; value: number; max?: number }) {
  const pct = Math.min(100, (value / max) * 100);
  return (
    <div className="flex items-center gap-2 text-[11px]">
      <span className="w-14" style={{ color: "var(--c-text-dim)" }}>{label}</span>
      <div className="flex-1 h-1.5" style={{ background: "rgba(77,217,232,0.12)" }}>
        <div className="h-full" style={{ width: `${pct}%`, background: "var(--c-cyan)", boxShadow: "0 0 6px var(--c-cyan)" }} />
      </div>
      <span style={{ color: "var(--c-cyan)" }} className="w-10 text-right">
        {value}{max === 100 ? "%" : ""}
      </span>
    </div>
  );
}

export default function SystemApp() {
  const m = useSystemStore((s) => s.metrics);
  return (
    <>
      <TUIHeader>
        <span>SYSTEM</span>
        <span style={{ color: "var(--c-cyan)" }}>NOMINAL</span>
      </TUIHeader>
      <TUIWindow>
        <Bar label="CPU" value={m.cpu} />
        <Bar label="GPU" value={m.gpu} />
        <Bar label="DISK" value={m.disk} />
        <Bar label="MEM" value={Math.round((m.mem / 64) * 100)} />
        <TUIDivider />
        <div className="flex justify-between text-[11px]">
          <span style={{ color: "var(--c-text-dim)" }}>NETWORK</span>
          <span style={{ color: "var(--c-amber)" }}>{m.net} Mbps</span>
        </div>
        <div className="flex justify-between text-[11px]">
          <span style={{ color: "var(--c-text-dim)" }}>AGENTS</span>
          <span style={{ color: "var(--c-cyan)" }}>{m.agentsOnline} ONLINE</span>
        </div>
        <div className="flex justify-between text-[11px]">
          <span style={{ color: "var(--c-text-dim)" }}>TASKS</span>
          <span style={{ color: "var(--c-cyan)" }}>{m.tasksActive} ACTIVE</span>
        </div>
      </TUIWindow>
    </>
  );
}
