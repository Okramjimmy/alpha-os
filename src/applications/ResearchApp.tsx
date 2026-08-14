import { useEffect, useState } from "react";
import TUIWindow, { TUIDivider, TUIPrompt } from "../components/tui/TUIWindow";
import TUIHeader from "../components/tui/TUIHeader";
import TUILog from "../components/tui/TUILog";
import TUICursor from "../components/tui/TUICursor";
import { RESEARCH_RESULTS } from "../data/mockData";

export default function ResearchApp() {
  const [visible, setVisible] = useState(0);

  useEffect(() => {
    const t = setInterval(() => {
      setVisible((v) => (v < RESEARCH_RESULTS.length ? v + 1 : 0));
    }, 1400);
    return () => clearInterval(t);
  }, []);

  return (
    <>
      <TUIHeader>
        <span>STATUS: ACTIVE</span>
        <span style={{ color: "var(--c-amber)" }}>3 TASKS</span>
      </TUIHeader>
      <TUIWindow>
        <TUIPrompt text={'search "neural network architecture"'} />
        <div className="flex gap-3 text-[10px]" style={{ color: "var(--c-text-dim)" }}>
          <span>[01] browser</span>
          <span>[02] research</span>
          <span>[03] memory</span>
        </div>
        <TUIDivider />
        <div className="text-[9px] uppercase tracking-widest" style={{ color: "var(--c-text-dim)" }}>
          Result Stream
        </div>
        <TUILog lines={RESEARCH_RESULTS.slice(0, visible).map((r) => ({ idx: r.idx, text: r.text }))} />
        <div className="flex gap-1.5">
          <span style={{ color: "var(--c-amber)" }}>&gt;</span>
          <TUICursor />
        </div>
      </TUIWindow>
    </>
  );
}
