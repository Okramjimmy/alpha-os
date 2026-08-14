import { useEffect, useState } from "react";
import { useSystemStore } from "../../stores/systemStore";
import { WEATHER } from "../../data/mockData";

function useClock() {
  const [now, setNow] = useState(new Date());
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000 * 15);
    return () => clearInterval(t);
  }, []);
  return now;
}

export default function SystemHUD() {
  const now = useClock();
  const m = useSystemStore((s) => s.metrics);
  const time = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  const date = now.toLocaleDateString([], { weekday: "long", day: "2-digit", month: "long" });

  return (
    <>
      <div className="absolute top-6 left-6 hud-fade-in flex flex-col gap-0.5 pointer-events-none">
        <div className="flex items-baseline gap-2">
          <span className="text-xl" style={{ color: "var(--c-text)" }}>{WEATHER.temp}°C</span>
        </div>
        <span className="text-[10px] uppercase tracking-widest" style={{ color: "var(--c-text-dim)" }}>
          {WEATHER.condition}
        </span>
        <span className="text-[9px] uppercase tracking-widest mt-1" style={{ color: "var(--c-text-dim)" }}>
          {WEATHER.location}
        </span>
      </div>

      <div className="absolute top-6 right-6 hud-fade-in flex flex-col items-end gap-0.5 pointer-events-none">
        <span className="text-xl" style={{ color: "var(--c-text)" }}>{time}</span>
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
        <span className="text-[9px] tracking-widest mt-1" style={{ color: "var(--c-text-dim)" }}>
          CPU {m.cpu}% · MEM {m.mem}GB · NET {m.net}Mbps
        </span>
      </div>
    </>
  );
}
