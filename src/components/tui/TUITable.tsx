interface Row {
  label: string;
  value: string;
  accent?: "amber" | "cyan" | "dim";
}

export default function TUITable({ rows }: { rows: Row[] }) {
  return (
    <div className="flex flex-col gap-1">
      {rows.map((r) => (
        <div key={r.label} className="flex items-baseline justify-between text-[11px]">
          <span style={{ color: "var(--c-text-dim)" }}>{r.label}</span>
          <span
            style={{
              color:
                r.accent === "amber" ? "var(--c-amber)" : r.accent === "dim" ? "var(--c-text-dim)" : "var(--c-cyan)",
            }}
          >
            {r.value}
          </span>
        </div>
      ))}
    </div>
  );
}
