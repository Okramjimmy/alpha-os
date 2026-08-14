import { useMemo, useState } from "react";
import { useSystemStore, type CoreState } from "../../stores/systemStore";
import { useWindowStore } from "../../stores/windowStore";

const CORE_STATES: CoreState[] = ["idle", "listening", "thinking", "processing", "speaking", "error"];

function Waveform({ active }: { active: boolean }) {
  const bars = useMemo(() => Array.from({ length: 42 }, () => Math.random()), []);
  return (
    <div className="flex items-center gap-[2px] h-6">
      {bars.map((b, i) => {
        const h = 4 + b * (active ? 20 : 10);
        const amber = i % 5 === 0;
        return (
          <span
            key={i}
            className="w-[2px] rounded-full"
            style={{
              height: h,
              background: amber ? "var(--c-amber)" : "var(--c-cyan)",
              opacity: active ? 0.8 : 0.35,
              animation: `wave-bar 1.${(i % 6) + 1}s ease-in-out infinite`,
              animationDelay: `${i * 0.03}s`,
            }}
          />
        );
      })}
      <style>{`
        @keyframes wave-bar {
          0%, 100% { transform: scaleY(0.5); }
          50% { transform: scaleY(1.15); }
        }
      `}</style>
    </div>
  );
}

export default function Dock() {
  const coreState = useSystemStore((s) => s.coreState);
  const setCoreState = useSystemStore((s) => s.setCoreState);
  const openWindow = useWindowStore((s) => s.openWindow);
  const [listening, setListening] = useState(true);

  return (
    <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
      <div
        className="flex items-center gap-4 px-5 py-2.5 border backdrop-blur-sm"
        style={{ borderColor: "var(--c-cyan-dim)", background: "rgba(3,12,17,0.7)" }}
      >
        <button
          className="text-[9px] uppercase tracking-widest hover:text-cyan-200 transition-colors"
          style={{ color: "var(--c-text-dim)" }}
          onClick={() => openWindow("terminal")}
        >
          Chat
        </button>
        <button
          className="relative w-9 h-9 rounded-full border flex items-center justify-center"
          style={{
            borderColor: listening ? "var(--c-cyan)" : "var(--c-cyan-dim)",
            boxShadow: listening ? "0 0 16px rgba(77,217,232,0.4)" : "none",
          }}
          onClick={() => {
            setListening((l) => !l);
            setCoreState(listening ? "idle" : "listening");
          }}
        >
          <span style={{ color: "var(--c-cyan)" }}>●</span>
        </button>
        <button
          className="text-[9px] uppercase tracking-widest hover:text-cyan-200 transition-colors"
          style={{ color: "var(--c-text-dim)" }}
          onClick={() => openWindow("system")}
        >
          System
        </button>
      </div>

      <Waveform active={listening || coreState !== "idle"} />

      <span className="text-[9px] uppercase tracking-widest" style={{ color: "var(--c-cyan)" }}>
        {listening ? "Listening…" : "Idle"}
      </span>

      <div className="flex gap-1.5 mt-1">
        {CORE_STATES.map((s) => (
          <button
            key={s}
            onClick={() => setCoreState(s)}
            className="text-[8px] uppercase tracking-widest px-1.5 py-0.5 border transition-colors"
            style={{
              borderColor: coreState === s ? "var(--c-amber)" : "var(--c-cyan-dim)",
              color: coreState === s ? "var(--c-amber)" : "var(--c-text-dim)",
            }}
          >
            {s}
          </button>
        ))}
      </div>
    </div>
  );
}
