import { useEffect } from "react";
import { useAgentStore } from "../stores/agentStore";
import { useSystemStore } from "../stores/systemStore";

const CHAINS = [
  ["researcher", "browser", "memory"],
  ["strategist", "chief-of-staff", "sales"],
  ["developer", "ops", "analytics"],
  ["finance", "drive", "memory"],
  ["engineering", "design", "editor"],
];

/** drives mocked cross-system activity: metrics ticking + agent processing chains that pulse the core */
export function useSystemActivity() {
  const runActivityChain = useAgentStore((s) => s.runActivityChain);
  const tickMetrics = useSystemStore((s) => s.tickMetrics);
  const setCoreState = useSystemStore((s) => s.setCoreState);

  useEffect(() => {
    const metricsTimer = setInterval(tickMetrics, 2200);

    const chainTimer = setInterval(() => {
      const chain = CHAINS[Math.floor(Math.random() * CHAINS.length)];
      runActivityChain(chain);
      setCoreState("processing");
      setTimeout(() => setCoreState("idle"), chain.length * 750 + 1200);
    }, 6000);

    return () => {
      clearInterval(metricsTimer);
      clearInterval(chainTimer);
    };
  }, [runActivityChain, tickMetrics, setCoreState]);
}
