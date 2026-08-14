import TUIWindow from "../components/tui/TUIWindow";
import TUIHeader from "../components/tui/TUIHeader";
import { CALENDAR_EVENTS } from "../data/mockData";

export default function CalendarApp() {
  return (
    <>
      <TUIHeader>
        <span>CALENDAR</span>
        <span style={{ color: "var(--c-cyan)" }}>TODAY</span>
      </TUIHeader>
      <TUIWindow>
        {CALENDAR_EVENTS.map((e) => (
          <div key={e.time} className="flex gap-3 text-[11px]">
            <span style={{ color: "var(--c-amber)" }}>{e.time}</span>
            <span>{e.label}</span>
          </div>
        ))}
      </TUIWindow>
    </>
  );
}
