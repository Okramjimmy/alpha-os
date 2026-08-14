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
              background: amber ? "var(--c-amber)" : "var(--c-bg-electric-purple)",
              opacity: active ? 0.85 : 0.35,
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

const STATE_LABEL: Record<CoreState, string> = {
  idle: "Idle",
  listening: "Listening…",
  thinking: "Thinking…",
  processing: "Processing…",
  speaking: "Speaking",
  error: "Error",
};

export default function Dock() {
  const coreState = useSystemStore((s) => s.coreState);
  const setCoreState = useSystemStore((s) => s.setCoreState);
  const openWindow = useWindowStore((s) => s.openWindow);
  const [listening, setListening] = useState(true);
  const [showStates, setShowStates] = useState(false);

  return (
    <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2.5">
      <div
        className="flex items-center gap-1 pl-1 pr-1.5 py-1 rounded-full border backdrop-blur-sm"
        style={{ borderColor: "var(--c-cyan-dim)", background: "rgba(5,26,33,0.78)" }}
      >
        <button
          className="flex items-center gap-1.5 text-[12px] font-medium px-3 py-1.5 rounded-full transition-colors hover:bg-white/5"
          style={{ color: "var(--c-text-dim)" }}
          onClick={() => openWindow("terminal")}
        >
          <span aria-hidden>💬</span> Chat
        </button>

        <button
          className="relative w-11 h-11 rounded-full border flex items-center justify-center mx-1 transition-all"
          style={{
            borderColor: listening ? "var(--c-amber)" : "var(--c-cyan-dim)",
            background: listening ? "rgba(232,179,77,0.12)" : "rgba(4,22,28,0.5)",
            boxShadow: listening ? "0 0 20px rgba(232,179,77,0.35)" : "none",
          }}
          onClick={() => {
            setListening((l) => !l);
            setCoreState(listening ? "idle" : "listening");
          }}
          onContextMenu={(e) => {
            e.preventDefault();
            setShowStates((s) => !s);
          }}
          title="click to toggle · right-click for core states"
        >
          <span style={{ color: listening ? "var(--c-amber)" : "var(--c-cyan)" }}>🎙</span>
        </button>

        <button
          className="flex items-center gap-1.5 text-[12px] font-medium px-3 py-1.5 rounded-full transition-colors hover:bg-white/5"
          style={{ color: "var(--c-text-dim)" }}
          onClick={() => openWindow("system")}
        >
          System
        </button>

        <div className="w-px h-4 mx-0.5" style={{ background: "var(--c-cyan-dim)" }} />

        <button
          className="text-[11px] font-medium px-2.5 py-1.5 rounded-full transition-colors hover:bg-white/5"
          style={{ color: "var(--c-text-dim)" }}
          onClick={() => setShowStates((s) => !s)}
        >
          EN
        </button>
      </div>

      <Waveform active={listening || coreState !== "idle"} />

      <span className="text-[10px] uppercase tracking-[0.2em]" style={{ color: "var(--c-cyan)" }}>
        {STATE_LABEL[coreState]}
      </span>

      <div className="flex gap-1">
        {CORE_STATES.map((s) => (
          <span
            key={s}
            className="rounded-full transition-all"
            style={{
              width: coreState === s ? 14 : 4,
              height: 4,
              background: coreState === s ? "var(--c-amber)" : "var(--c-cyan-dim)",
            }}
          />
        ))}
      </div>

      {showStates && (
        <div
          className="absolute bottom-full mb-3 flex gap-1.5 px-2 py-1.5 rounded-full border backdrop-blur-sm"
          style={{ borderColor: "var(--c-cyan-dim)", background: "rgba(5,26,33,0.88)" }}
        >
          {CORE_STATES.map((s) => (
            <button
              key={s}
              onClick={() => {
                setCoreState(s);
                setShowStates(false);
              }}
              className="text-[9px] uppercase tracking-widest px-2 py-0.5 rounded-full transition-colors"
              style={{
                color: coreState === s ? "var(--c-amber)" : "var(--c-text-dim)",
                background: coreState === s ? "rgba(232,179,77,0.12)" : "transparent",
              }}
            >
              {s}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
