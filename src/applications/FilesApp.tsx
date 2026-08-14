import TUIWindow from "../components/tui/TUIWindow";
import TUIHeader from "../components/tui/TUIHeader";
import { FILE_TREE } from "../data/mockData";

export default function FilesApp() {
  return (
    <>
      <TUIHeader>
        <span>FILES</span>
        <span style={{ color: "var(--c-cyan)" }}>/projects</span>
      </TUIHeader>
      <TUIWindow>
        {FILE_TREE.map((f, i) => (
          <div key={i} style={{ paddingLeft: f.depth * 12, color: f.dir ? "var(--c-cyan)" : "var(--c-text)" }}>
            {f.dir ? "▸ " : "· "}
            {f.name}
          </div>
        ))}
      </TUIWindow>
    </>
  );
}
