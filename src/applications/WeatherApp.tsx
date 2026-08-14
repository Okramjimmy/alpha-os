import TUIWindow, { TUIDivider } from "../components/tui/TUIWindow";
import TUIHeader from "../components/tui/TUIHeader";
import TUITable from "../components/tui/TUITable";
import { WEATHER } from "../data/mockData";

export default function WeatherApp() {
  return (
    <>
      <TUIHeader>
        <span>{WEATHER.location}</span>
        <span style={{ color: "var(--c-amber)" }}>LIVE</span>
      </TUIHeader>
      <TUIWindow>
        <div className="flex items-baseline gap-2">
          <span className="text-2xl" style={{ color: "var(--c-cyan)" }}>{WEATHER.temp}°C</span>
          <span className="text-[10px] uppercase tracking-widest" style={{ color: "var(--c-text-dim)" }}>
            {WEATHER.condition}
          </span>
        </div>
        <TUIDivider />
        <TUITable
          rows={[
            { label: "HUMIDITY", value: `${WEATHER.humidity}%` },
            { label: "WIND", value: `${WEATHER.wind} km/h` },
            { label: "VISIBILITY", value: `${WEATHER.visibility} km` },
          ]}
        />
        <TUIDivider />
        <div className="text-[9px] uppercase tracking-widest mb-1" style={{ color: "var(--c-text-dim)" }}>
          Forecast
        </div>
        <div className="flex justify-between">
          {WEATHER.forecast.map((f) => (
            <div key={f.hour} className="flex flex-col items-center gap-1">
              <span style={{ color: "var(--c-text-dim)" }} className="text-[10px]">{f.hour}</span>
              <span style={{ color: "var(--c-cyan)" }}>{f.icon}</span>
            </div>
          ))}
        </div>
      </TUIWindow>
    </>
  );
}
