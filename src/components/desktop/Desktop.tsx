import Background from "./Background";
import CircuitTraces from "./CircuitTraces";
import SystemHUD from "./SystemHUD";
import Tool from "./Tool";
import AICore from "../core/AICore";
import WindowManager from "../windows/WindowManager";
import Dock from "../dock/Dock";
import { TOOLS } from "../../data/tools";
import { useSystemActivity } from "../../hooks/useSystemActivity";

export default function Desktop() {
  useSystemActivity();

  return (
    <div className="relative w-screen h-screen overflow-hidden">
      <Background />

      <CircuitTraces />

      <AICore />

      {TOOLS.map((tool) => (
        <Tool key={tool.id} tool={tool} />
      ))}

      <WindowManager />

      <SystemHUD />

      <Dock />
    </div>
  );
}
