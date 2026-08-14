import TUIWindow from "../components/tui/TUIWindow";
import TUIHeader from "../components/tui/TUIHeader";
import { NOTES } from "../data/mockData";

export default function NotesApp() {
  return (
    <>
      <TUIHeader>
        <span>NOTES</span>
        <span style={{ color: "var(--c-text-dim)" }}>{NOTES.length}</span>
      </TUIHeader>
      <TUIWindow>
        {NOTES.map((n, i) => (
          <div key={i} className="flex gap-1.5">
            <span style={{ color: "var(--c-text-dim)" }}>{String(i + 1).padStart(2, "0")}</span>
            <span>{n}</span>
          </div>
        ))}
      </TUIWindow>
    </>
  );
}
