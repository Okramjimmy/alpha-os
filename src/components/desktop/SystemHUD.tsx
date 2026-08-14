import { useEffect, useState } from "react";
import { useSystemStore } from "../../stores/systemStore";
import { WEATHER, USER_NAME, TICKER_LINES } from "../../data/mockData";
import { rgba } from "../../styles/palette";

function useClock() {
  const [now, setNow] = useState(new Date());
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000 * 15);
    return () => clearInterval(t);
  }, []);
  return now;
}

function greeting(hour: number) {
  if (hour < 5) return "Good Night";
  if (hour < 12) return "Good Morning";
  if (hour < 18) return "Good Afternoon";
  return "Good Evening";
}

function useTicker() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % TICKER_LINES.length), 7000);
    return () => clearInterval(t);
  }, []);
  return TICKER_LINES[i];
}

export default function SystemHUD() {
  const now = useClock();
  const m = useSystemStore((s) => s.metrics);
  const ticker = useTicker();
  const time = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  const date = now.toLocaleDateString([], { weekday: "long", day: "2-digit", month: "long" });

  return (
    <>
      <div
        className="absolute top-0 left-0 right-0 h-px hud-fade-in"
        style={{
          background: "linear-gradient(90deg, rgba(77,217,232,0.7), rgba(232,179,77,0.5) 40%, transparent 70%)",
        }}
      />

      {/* solid dark backdrop, not a fade — the bright ground needs a firm
          panel behind text or contrast collapses well before the edge */}
      <div
        className="absolute top-6 left-6 hud-fade-in flex flex-col gap-1 pointer-events-none max-w-xs px-3.5 py-3 rounded-xl border"
        style={{ background: rgba("panel", 0.62), borderColor: rgba("cyan", 0.12) }}
      >
        <div className="flex items-baseline gap-2">
          <span className="text-2xl font-semibold" style={{ color: "#eef6f7" }}>{WEATHER.temp}°C</span>
          <span className="text-[10px] uppercase tracking-widest" style={{ color: "var(--c-text-dim)" }}>
            {WEATHER.condition}
          </span>
        </div>
        <span className="text-[11px]" style={{ color: "var(--c-text-dim)" }}>
          {greeting(now.getHours())}, <span style={{ color: "var(--c-cyan)" }}>{USER_NAME}</span>
        </span>
        <span className="text-[10px] leading-snug mt-1 opacity-70" style={{ color: "var(--c-text-dim)", maxWidth: 280 }}>
          {ticker}
        </span>
        <div className="flex items-center gap-1.5 mt-1.5">
          <span
            className="inline-block rounded-full"
            style={{ width: 5, height: 5, background: "var(--c-amber)", boxShadow: "0 0 6px var(--c-amber)" }}
          />
          <span className="text-[9px] uppercase tracking-widest" style={{ color: "var(--c-amber)" }}>Voice</span>
        </div>
      </div>

      <div className="absolute top-6 right-6 hud-fade-in flex items-start gap-3 pointer-events-none">
        <div
          className="flex flex-col items-end gap-0.5 px-3.5 py-3 rounded-xl border"
          style={{ background: rgba("panel", 0.62), borderColor: rgba("cyan", 0.12) }}
        >
          <span className="text-xl font-semibold" style={{ color: "#eef6f7" }}>{time}</span>
          <span className="text-[10px] uppercase tracking-widest" style={{ color: "var(--c-text-dim)" }}>{date}</span>
          <div className="flex items-center gap-1.5 mt-1">
            <span
              className="inline-block rounded-full"
              style={{ width: 5, height: 5, background: "var(--c-cyan)", boxShadow: "0 0 6px var(--c-cyan)" }}
            />
            <span className="text-[9px] uppercase tracking-widest" style={{ color: "var(--c-cyan)" }}>
              System Online
            </span>
          </div>
          <span className="text-[9px] tracking-widest mt-1 opacity-70" style={{ color: "var(--c-text-dim)" }}>
            CPU {m.cpu}% · MEM {m.mem}GB · NET {m.net}Mbps
          </span>
        </div>
        <div
          className="flex items-center justify-center gap-0.5 h-6 w-9 rounded-full border pointer-events-auto"
          style={{ borderColor: rgba("cyan", 0.12), background: rgba("panel", 0.62) }}
        >
          <span className="rounded-full" style={{ width: 3, height: 3, background: "var(--c-text-dim)" }} />
          <span className="rounded-full" style={{ width: 3, height: 3, background: "var(--c-text-dim)" }} />
        </div>
      </div>
    </>
  );
}
