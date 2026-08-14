import { useEffect } from "react";
import { useSystemStore } from "../stores/systemStore";

const PULSE_STATES = ["thinking", "processing", "speaking"] as const;

/** drives mocked system activity: metrics ticking + an occasional core-state pulse */
export function useSystemActivity() {
  const tickMetrics = useSystemStore((s) => s.tickMetrics);
  const setCoreState = useSystemStore((s) => s.setCoreState);

  useEffect(() => {
    const metricsTimer = setInterval(tickMetrics, 2200);

    const pulseTimer = setInterval(() => {
      const state = PULSE_STATES[Math.floor(Math.random() * PULSE_STATES.length)];
      setCoreState(state);
      setTimeout(() => setCoreState("idle"), 1800);
    }, 6000);

    return () => {
      clearInterval(metricsTimer);
      clearInterval(pulseTimer);
    };
  }, [tickMetrics, setCoreState]);
}
