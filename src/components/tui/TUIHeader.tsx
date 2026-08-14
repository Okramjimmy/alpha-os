export default function TUIHeader({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="flex items-center justify-between px-2 py-1 text-[10px] uppercase tracking-widest"
      style={{ borderBottom: "1px solid var(--c-cyan-dim)", color: "var(--c-text-dim)" }}
    >
      {children}
    </div>
  );
}
