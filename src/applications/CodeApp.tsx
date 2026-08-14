import TUIWindow from "../components/tui/TUIWindow";
import TUIHeader from "../components/tui/TUIHeader";
import { CODE_SNIPPET } from "../data/mockData";

export default function CodeApp() {
  return (
    <>
      <TUIHeader>
        <span>orbit.ts</span>
        <span style={{ color: "var(--c-amber)" }}>MODIFIED</span>
      </TUIHeader>
      <TUIWindow>
        <pre className="text-[10px] leading-relaxed whitespace-pre-wrap" style={{ color: "var(--c-text)" }}>
          {CODE_SNIPPET}
        </pre>
      </TUIWindow>
    </>
  );
}
