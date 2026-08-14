import { useEffect, useRef } from "react";

interface WaveSpec {
  baseY: number; // 0..1 of viewport height
  amplitude: number;
  frequency: number;
  speed: number;
  phase: number;
  color: string;
  lineWidth: number;
  glow: number;
  drift: number; // secondary irregular drift frequency
}

const WAVES: WaveSpec[] = [
  { baseY: 0.32, amplitude: 46, frequency: 0.55, speed: 0.012, phase: 0, color: "rgba(77,217,232,0.16)", lineWidth: 1.4, glow: 10, drift: 0.31 },
  { baseY: 0.5, amplitude: 70, frequency: 0.36, speed: 0.02, phase: 2.1, color: "rgba(77,217,232,0.10)", lineWidth: 1.1, glow: 14, drift: 0.19 },
  { baseY: 0.68, amplitude: 34, frequency: 0.8, speed: 0.03, phase: 4.4, color: "rgba(232,179,77,0.07)", lineWidth: 1, glow: 8, drift: 0.44 },
  { baseY: 0.82, amplitude: 90, frequency: 0.18, speed: 0.006, phase: 1.2, color: "rgba(77,217,232,0.05)", lineWidth: 2, glow: 20, drift: 0.09 },
  // bold sweeping ribbons — the vivid multicolor bands
  { baseY: 0.22, amplitude: 130, frequency: 0.14, speed: 0.009, phase: 3.4, color: "rgba(77,217,232,0.22)", lineWidth: 2.2, glow: 22, drift: 0.06 },
  { baseY: 0.58, amplitude: 150, frequency: 0.11, speed: 0.007, phase: 5.6, color: "rgba(232,179,77,0.16)", lineWidth: 2, glow: 24, drift: 0.05 },
  { baseY: 0.44, amplitude: 110, frequency: 0.16, speed: 0.011, phase: 0.7, color: "rgba(232,90,158,0.12)", lineWidth: 1.6, glow: 20, drift: 0.08 },
];

export default function WaveLayer() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rafRef = useRef<number | undefined>(undefined);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = window.innerWidth;
    let height = window.innerHeight;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    let t = 0;
    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      for (const w of WAVES) {
        ctx.beginPath();
        const y0 = h(w, 0, t, width);
        ctx.moveTo(0, y0);
        const step = Math.max(6, Math.floor(width / 220));
        for (let x = 0; x <= width; x += step) {
          ctx.lineTo(x, h(w, x, t, width));
        }
        ctx.strokeStyle = w.color;
        ctx.lineWidth = w.lineWidth;
        ctx.shadowColor = w.color;
        ctx.shadowBlur = w.glow;
        ctx.stroke();
      }
      t += 1;
      rafRef.current = requestAnimationFrame(draw);
    };

    function h(w: WaveSpec, x: number, time: number, w0: number) {
      const nx = x / w0;
      const primary = Math.sin(nx * Math.PI * 2 * w.frequency + time * w.speed + w.phase);
      const secondary = Math.sin(nx * Math.PI * 2 * w.drift + time * w.speed * 0.6 + w.phase * 1.7) * 0.4;
      const tertiary = Math.cos(nx * Math.PI * 6 + time * w.speed * 1.3) * 0.08;
      return w.baseY * height + (primary + secondary + tertiary) * w.amplitude;
    }

    rafRef.current = requestAnimationFrame(draw);
    return () => {
      window.removeEventListener("resize", resize);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none" />;
}
