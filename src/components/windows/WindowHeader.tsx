interface WindowHeaderProps {
  title: string;
  focused: boolean;
  onPointerDown: (e: React.PointerEvent) => void;
  onMinimize: () => void;
  onMaximize: () => void;
  onClose: () => void;
}

export default function WindowHeader({ title, focused, onPointerDown, onMinimize, onMaximize, onClose }: WindowHeaderProps) {
  return (
    <div
      className="flex items-center justify-between px-2 h-6 select-none cursor-grab active:cursor-grabbing"
      style={{
        borderBottom: `1px solid ${focused ? "var(--c-cyan)" : "var(--c-cyan-dim)"}`,
        background: "rgba(5,26,33,0.7)",
      }}
      onPointerDown={onPointerDown}
      onDoubleClick={onMaximize}
    >
      <span
        className="text-[10px] tracking-[0.15em] uppercase"
        style={{ color: focused ? "var(--c-cyan)" : "var(--c-text-dim)" }}
      >
        ─ {title}
      </span>
      <div className="flex items-center gap-2">
        <button
          aria-label="minimize"
          className="w-2.5 h-2.5 rounded-full border hover:brightness-125"
          style={{ borderColor: "var(--c-amber)", background: "transparent" }}
          onPointerDown={(e) => e.stopPropagation()}
          onClick={onMinimize}
        />
        <button
          aria-label="maximize"
          className="w-2.5 h-2.5 rounded-full border hover:brightness-125"
          style={{ borderColor: "var(--c-cyan)", background: "transparent" }}
          onPointerDown={(e) => e.stopPropagation()}
          onClick={onMaximize}
        />
        <button
          aria-label="close"
          className="w-2.5 h-2.5 rounded-full border hover:brightness-125"
          style={{ borderColor: "var(--c-magenta)", background: "transparent" }}
          onPointerDown={(e) => e.stopPropagation()}
          onClick={onClose}
        />
      </div>
    </div>
  );
}
