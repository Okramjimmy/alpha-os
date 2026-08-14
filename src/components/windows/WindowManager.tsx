import { useWindowStore } from "../../stores/windowStore";
import Window from "./Window";
import TilingManager from "./TilingManager";

export default function WindowManager() {
  const windows = useWindowStore((s) => s.windows);
  const order = useWindowStore((s) => s.order);

  return (
    <div className="absolute inset-0">
      <TilingManager />
      {order.map((id) => (windows[id] ? <Window key={id} win={windows[id]} /> : null))}
    </div>
  );
}
