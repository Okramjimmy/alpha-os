import { useEffect, useRef } from "react";
import { useSystemStore, type CoreState } from "../../stores/systemStore";

interface OrbitParticle {
  radius: number;
  angle: number;
  speed: number;
  tilt: number; // ellipse squash for pseudo-3d
  size: number;
  hue: "cyan" | "amber";
  wobble: number;
}

const SIZE = 380;
const PARTICLE_COUNT = 260;

function stateProfile(state: CoreState) {
  switch (state) {
    case "idle":
      return { speedMul: 0.35, glow: 0.55, coreColor: "77,217,232", spread: 1 };
    case "listening":
      return { speedMul: 0.7, glow: 0.85, coreColor: "77,217,232", spread: 0.82 };
    case "thinking":
      return { speedMul: 1.3, glow: 0.9, coreColor: "120,230,235", spread: 0.7 };
    case "processing":
      return { speedMul: 2, glow: 1.15, coreColor: "160,235,220", spread: 0.6 };
    case "speaking":
      return { speedMul: 1.1, glow: 1.05, coreColor: "232,179,77", spread: 0.95 };
    case "error":
      return { speedMul: 1.6, glow: 1.2, coreColor: "232,90,77", spread: 1.3 };
  }
}

export default function AICore() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rafRef = useRef<number | undefined>(undefined);
  const stateRef = useRef<CoreState>("idle");

  useEffect(() => {
    const unsub = useSystemStore.subscribe((s) => {
      stateRef.current = s.coreState;
    });
    stateRef.current = useSystemStore.getState().coreState;
    return unsub;
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = SIZE * dpr;
    canvas.height = SIZE * dpr;
    canvas.style.width = `${SIZE}px`;
    canvas.style.height = `${SIZE}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const cx = SIZE / 2;
    const cy = SIZE / 2;

    const particles: OrbitParticle[] = Array.from({ length: PARTICLE_COUNT }, () => ({
      radius: 40 + Math.random() * 120,
      angle: Math.random() * Math.PI * 2,
      speed: (0.002 + Math.random() * 0.01) * (Math.random() < 0.5 ? 1 : -1),
      tilt: 0.35 + Math.random() * 0.5,
      size: Math.random() * 1.6 + 0.4,
      hue: Math.random() < 0.88 ? "cyan" : "amber",
      wobble: Math.random() * Math.PI * 2,
    }));

    let t = 0;
    let pulse = 0;

    const draw = () => {
      const profile = stateProfile(stateRef.current);
      ctx.clearRect(0, 0, SIZE, SIZE);

      t += 1;
      pulse = Math.sin(t * 0.03) * 0.5 + 0.5;

      // outer amber ring
      const ringR = 150 + pulse * 3 * (stateRef.current === "processing" ? 2 : 1);
      ctx.beginPath();
      ctx.arc(cx, cy, ringR, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(232,179,77,${0.35 + pulse * 0.15})`;
      ctx.lineWidth = 1.2;
      ctx.shadowColor = "rgba(232,179,77,0.6)";
      ctx.shadowBlur = 14;
      ctx.stroke();

      // core glow
      const coreR = 26 + pulse * 6 * profile.glow;
      const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, coreR * 3.2);
      grad.addColorStop(0, `rgba(${profile.coreColor},${0.9 * profile.glow})`);
      grad.addColorStop(0.4, `rgba(${profile.coreColor},${0.25 * profile.glow})`);
      grad.addColorStop(1, "rgba(4,18,26,0)");
      ctx.beginPath();
      ctx.arc(cx, cy, coreR * 3.2, 0, Math.PI * 2);
      ctx.fillStyle = grad;
      ctx.fill();

      ctx.beginPath();
      ctx.arc(cx, cy, coreR, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${profile.coreColor},0.95)`;
      ctx.shadowColor = `rgba(${profile.coreColor},0.9)`;
      ctx.shadowBlur = 22;
      ctx.fill();

      // orbiting particles
      for (const p of particles) {
        p.angle += p.speed * profile.speedMul;
        p.wobble += 0.01;
        const r = p.radius * profile.spread + Math.sin(p.wobble) * 4;
        const x = cx + Math.cos(p.angle) * r;
        const y = cy + Math.sin(p.angle) * r * p.tilt;
        const depth = (Math.sin(p.angle) * p.tilt + 1) / 2; // pseudo z for fading
        const color = p.hue === "cyan" ? profile.coreColor : "232,179,77";
        ctx.beginPath();
        ctx.arc(x, y, p.size * (0.6 + depth * 0.8), 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${color},${0.25 + depth * 0.6})`;
        ctx.shadowColor = `rgba(${color},0.7)`;
        ctx.shadowBlur = 6;
        ctx.fill();
      }

      rafRef.current = requestAnimationFrame(draw);
    };
    rafRef.current = requestAnimationFrame(draw);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <div
      className="absolute pointer-events-none"
      style={{ left: "50%", top: "50%", transform: `translate(-50%, -50%)`, width: SIZE, height: SIZE }}
    >
      <canvas ref={canvasRef} />
    </div>
  );
}
