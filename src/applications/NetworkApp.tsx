import TUIWindow from "../components/tui/TUIWindow";
import TUIHeader from "../components/tui/TUIHeader";
import { NETWORK_PEERS } from "../data/mockData";
import { useSystemStore } from "../stores/systemStore";

export default function NetworkApp() {
  const net = useSystemStore((s) => s.metrics.net);
  return (
    <>
      <TUIHeader>
        <span>NETWORK</span>
        <span style={{ color: "var(--c-amber)" }}>{net} Mbps</span>
      </TUIHeader>
      <TUIWindow>
        {NETWORK_PEERS.map((p) => (
          <div key={p.id} className="flex justify-between text-[11px]">
            <span style={{ color: "var(--c-text-dim)" }}>{p.id}</span>
            <span className="flex gap-3">
              <span style={{ color: "var(--c-cyan)" }}>{p.latency}ms</span>
              <span style={{ color: p.status === "OK" ? "var(--c-cyan)" : "var(--c-amber)" }}>{p.status}</span>
            </span>
          </div>
        ))}
      </TUIWindow>
    </>
  );
}
