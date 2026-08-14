import TUIWindow from "../components/tui/TUIWindow";
import TUIHeader from "../components/tui/TUIHeader";
import { PROJECTS } from "../data/mockData";

export default function ProjectsApp() {
  return (
    <>
      <TUIHeader>
        <span>PROJECTS</span>
        <span style={{ color: "var(--c-cyan)" }}>{PROJECTS.length} ACTIVE</span>
      </TUIHeader>
      <TUIWindow>
        {PROJECTS.map((p) => (
          <div key={p.name} className="flex flex-col gap-1">
            <div className="flex justify-between text-[11px]">
              <span>{p.name}</span>
              <span style={{ color: "var(--c-cyan)" }}>{p.progress}%</span>
            </div>
            <div className="h-1" style={{ background: "rgba(77,217,232,0.12)" }}>
              <div className="h-full" style={{ width: `${p.progress}%`, background: "var(--c-amber)" }} />
            </div>
          </div>
        ))}
      </TUIWindow>
    </>
  );
}
