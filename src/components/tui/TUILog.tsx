export interface LogLine {
  idx?: string;
  text: string;
  tone?: "cyan" | "amber" | "dim";
}

export default function TUILog({ lines }: { lines: LogLine[] }) {
  return (
    <div className="flex flex-col gap-0.5 text-[11px]">
      {lines.map((l, i) => (
        <div key={i} className="flex gap-2">
          {l.idx && <span style={{ color: "var(--c-text-dim)" }}>{l.idx}</span>}
          <span
            style={{
              color: l.tone === "amber" ? "var(--c-amber)" : l.tone === "dim" ? "var(--c-text-dim)" : "var(--c-text)",
            }}
          >
            {l.text}
          </span>
        </div>
      ))}
    </div>
  );
}
