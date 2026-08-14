import TUIWindow from "../components/tui/TUIWindow";
import TUIHeader from "../components/tui/TUIHeader";
import { EMAIL_INBOX } from "../data/mockData";

export default function EmailApp() {
  const unread = EMAIL_INBOX.filter((e) => e.unread).length;
  return (
    <>
      <TUIHeader>
        <span>INBOX</span>
        <span style={{ color: "var(--c-amber)" }}>{unread} UNREAD</span>
      </TUIHeader>
      <TUIWindow>
        {EMAIL_INBOX.map((e, i) => (
          <div key={i} className="flex flex-col gap-0.5">
            <div className="flex justify-between text-[10px]" style={{ color: "var(--c-text-dim)" }}>
              <span>{e.from}</span>
              {e.unread && <span style={{ color: "var(--c-amber)" }}>●</span>}
            </div>
            <span style={{ color: e.unread ? "var(--c-text)" : "var(--c-text-dim)" }}>{e.subject}</span>
          </div>
        ))}
      </TUIWindow>
    </>
  );
}
