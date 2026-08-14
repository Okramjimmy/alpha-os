import { useCallback, useRef } from "react";

interface UseDragOptions {
  onStart?: () => void;
  onMove: (dx: number, dy: number, e: PointerEvent) => void;
  onEnd?: (e: PointerEvent) => void;
}

/** generic pointer-drag primitive; delivers raw pixel deltas, callers decide coordinate space */
export function useDrag({ onStart, onMove, onEnd }: UseDragOptions) {
  const last = useRef<{ x: number; y: number } | null>(null);

  const onPointerDown = useCallback(
    (e: React.PointerEvent) => {
      e.stopPropagation();
      (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
      last.current = { x: e.clientX, y: e.clientY };
      onStart?.();

      const move = (ev: PointerEvent) => {
        if (!last.current) return;
        const dx = ev.clientX - last.current.x;
        const dy = ev.clientY - last.current.y;
        last.current = { x: ev.clientX, y: ev.clientY };
        onMove(dx, dy, ev);
      };
      const up = (ev: PointerEvent) => {
        last.current = null;
        window.removeEventListener("pointermove", move);
        window.removeEventListener("pointerup", up);
        onEnd?.(ev);
      };
      window.addEventListener("pointermove", move);
      window.addEventListener("pointerup", up);
    },
    [onStart, onMove, onEnd]
  );

  return { onPointerDown };
}
