import TUIWindow, { TUIDivider } from "../components/tui/TUIWindow";
import TUIHeader from "../components/tui/TUIHeader";
import { BROWSER_HISTORY } from "../data/mockData";

export default function BrowserApp() {
  return (
    <>
      <TUIHeader>
        <span>BROWSER</span>
        <span style={{ color: "var(--c-cyan)" }}>SESSION ACTIVE</span>
      </TUIHeader>
      <TUIWindow>
        <div className="border px-2 py-1 text-[10px]" style={{ borderColor: "var(--c-cyan-dim)", color: "var(--c-text-dim)" }}>
          {BROWSER_HISTORY[0]}
        </div>
        <TUIDivider />
        <div className="text-[9px] uppercase tracking-widest" style={{ color: "var(--c-text-dim)" }}>
          History
        </div>
        {BROWSER_HISTORY.map((h) => (
          <div key={h} style={{ color: "var(--c-text-dim)" }}>· {h}</div>
        ))}
      </TUIWindow>
    </>
  );
}
