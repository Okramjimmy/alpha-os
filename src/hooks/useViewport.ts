import { useEffect, useState } from "react";

/**
 * Viewport size in CSS pixels. The neural network renders in pixel space
 * rather than a stretched 0–100 viewBox so curves, bows and stroke widths
 * stay uniform instead of being squashed by the aspect ratio.
 */
export function useViewport() {
  const [size, setSize] = useState(() => ({
    width: typeof window === "undefined" ? 1600 : window.innerWidth,
    height: typeof window === "undefined" ? 900 : window.innerHeight,
  }));

  useEffect(() => {
    let frame = 0;
    const onResize = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() =>
        setSize({ width: window.innerWidth, height: window.innerHeight })
      );
    };
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return size;
}
