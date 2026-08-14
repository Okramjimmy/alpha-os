export default function TUIWindow({ children }: { children: React.ReactNode }) {
  return (
    <div className="tui-scroll flex-1 overflow-auto px-2.5 py-2 flex flex-col gap-2 text-[11px]" style={{ color: "var(--c-text)" }}>
      {children}
    </div>
  );
}

export function TUIDivider() {
  return <div className="border-t my-0.5" style={{ borderColor: "var(--c-cyan-dim)", opacity: 0.5 }} />;
}

export function TUIPrompt({ text }: { text: string }) {
  return (
    <div className="flex gap-1.5 text-[11px]">
      <span style={{ color: "var(--c-amber)" }}>&gt;</span>
      <span style={{ color: "var(--c-text)" }}>{text}</span>
    </div>
  );
}
