import TUIWindow, { TUIDivider } from "../components/tui/TUIWindow";
import TUIHeader from "../components/tui/TUIHeader";
import TUITable from "../components/tui/TUITable";
import { MEMORY_INDEX } from "../data/mockData";

export default function MemoryApp() {
  return (
    <>
      <TUIHeader>
        <span>MEMORY INDEX</span>
        <span style={{ color: "var(--c-cyan)" }}>ONLINE</span>
      </TUIHeader>
      <TUIWindow>
        {MEMORY_INDEX.map((m) => (
          <div key={m} className="flex gap-1.5">
            <span style={{ color: "var(--c-amber)" }}>&gt;</span>
            <span>{m}</span>
          </div>
        ))}
        <TUIDivider />
        <TUITable
          rows={[
            { label: "VECTOR STORE", value: "ONLINE", accent: "cyan" },
            { label: "EMBEDDINGS", value: "12,483" },
            { label: "RETRIEVAL", value: "READY", accent: "cyan" },
          ]}
        />
      </TUIWindow>
    </>
  );
}
