import { useEffect, useRef } from "react";
import { useSystemStore, type CoreState } from "../../stores/systemStore";
import { rgbTuple } from "../../styles/palette";

// canvas is oversized relative to the sphere so the ambient glow gradient
// falls off inside its bounds instead of clipping to a visible rectangle
const SIZE = 560;
const DOT_COUNT = 620;
const SPHERE_R = 118;
const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5));

interface LatticePoint {
  x: number;
  y: number;
  z: number;
}

interface OrbitParticle {
  radius: number;
  angle: number;
  speed: number;
  tilt: number;
  size: number;
  amber: boolean;
}

// fibonacci lattice — stable, evenly distributed directions on the unit sphere
function fibonacciSphere(n: number): LatticePoint[] {
  const pts: LatticePoint[] = [];
  for (let i = 0; i < n; i++) {
    const y = 1 - (i / (n - 1)) * 2;
    const r = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = GOLDEN_ANGLE * i;
    pts.push({ x: Math.cos(theta) * r, y, z: Math.sin(theta) * r });
  }
  return pts;
}

const AMBER = rgbTuple("amber");
const CYAN = rgbTuple("cyan");
const MAGENTA = rgbTuple("magenta");

/**
 * The orb reads gold — amber ring, amber halo — with a cyan particle lattice
 * suspended inside it. States drive rotation, halo strength and how many
 * satellites are in orbit; only `error` pulls the whole thing over to magenta.
 */
function stateProfile(state: CoreState) {
  switch (state) {
    case "idle":
      return { yawSpeed: 0.05, glow: 0.55, halo: AMBER, dot: CYAN, orbiters: 0, tiltWobble: 0.02 };
    case "listening":
      return { yawSpeed: 0.09, glow: 0.85, halo: AMBER, dot: CYAN, orbiters: 2, tiltWobble: 0.05 };
    case "thinking":
      return { yawSpeed: 0.2, glow: 0.95, halo: AMBER, dot: CYAN, orbiters: 3, tiltWobble: 0.1 };
    case "processing":
      return { yawSpeed: 0.34, glow: 1.2, halo: AMBER, dot: CYAN, orbiters: 5, tiltWobble: 0.16 };
    case "speaking":
      return { yawSpeed: 0.14, glow: 1.1, halo: AMBER, dot: AMBER, orbiters: 2, tiltWobble: 0.08 };
    case "error":
      return { yawSpeed: 0.26, glow: 1.2, halo: MAGENTA, dot: MAGENTA, orbiters: 1, tiltWobble: 0.22 };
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
    const lattice = fibonacciSphere(DOT_COUNT);
    const light = normalize({ x: -0.45, y: -0.35, z: 0.82 });

    const orbiters: OrbitParticle[] = Array.from({ length: 6 }, (_, i) => ({
      radius: SPHERE_R * (1.28 + (i % 3) * 0.12),
      angle: (i / 6) * Math.PI * 2,
      speed: 0.006 + (i % 3) * 0.003,
      tilt: 0.3 + (i % 4) * 0.12,
      size: 1.1 + (i % 3) * 0.4,
      amber: i % 3 === 0,
    }));

    let yaw = 0;
    let t = 0;

    const draw = () => {
      const profile = stateProfile(stateRef.current);
      ctx.clearRect(0, 0, SIZE, SIZE);
      t += 1;
      yaw += profile.yawSpeed * 0.02;
      const pulse = Math.sin(t * 0.03) * 0.5 + 0.5;
      const tilt = 0.36 + Math.sin(t * 0.01) * profile.tiltWobble;

      // wide ambient bloom spilling past the orb
      const bloomR = SPHERE_R * 2.2;
      const bloom = ctx.createRadialGradient(cx, cy, 0, cx, cy, bloomR);
      bloom.addColorStop(0, `rgba(${profile.halo},${0.30 * profile.glow})`);
      bloom.addColorStop(0.45, `rgba(${profile.halo},${0.10 * profile.glow})`);
      bloom.addColorStop(1, `rgba(${profile.halo},0)`);
      ctx.beginPath();
      ctx.arc(cx, cy, bloomR, 0, Math.PI * 2);
      ctx.fillStyle = bloom;
      ctx.fill();

      // the orb's own body — hot gold at the centre, falling off to the rim,
      // painted before the lattice so the dots read as suspended inside it
      const bodyR = SPHERE_R * 1.12;
      const body = ctx.createRadialGradient(cx, cy, 0, cx, cy, bodyR);
      body.addColorStop(0, `rgba(${profile.halo},${0.95 * profile.glow})`);
      body.addColorStop(0.22, `rgba(${profile.halo},${0.45 * profile.glow})`);
      body.addColorStop(0.62, `rgba(${profile.halo},${0.16 * profile.glow})`);
      body.addColorStop(1, `rgba(${profile.halo},0)`);
      ctx.beginPath();
      ctx.arc(cx, cy, bodyR, 0, Math.PI * 2);
      ctx.fillStyle = body;
      ctx.fill();

      // gold band framing the orb, hugging the lattice
      const ringR = SPHERE_R * 1.16 + pulse * 2;
      ctx.beginPath();
      ctx.arc(cx, cy, ringR, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(${profile.halo},${Math.min(1, (0.75 + pulse * 0.25) * profile.glow)})`;
      ctx.lineWidth = 2.5;
      ctx.shadowColor = `rgba(${profile.halo},0.9)`;
      ctx.shadowBlur = 22;
      ctx.stroke();
      ctx.shadowBlur = 0;

      // orbit rings (only when active) — ghost paths behind the sphere
      if (profile.orbiters > 0) {
        for (const o of orbiters.slice(0, profile.orbiters)) {
          o.angle += o.speed * (1 + profile.yawSpeed * 2);
          const x = cx + Math.cos(o.angle) * o.radius;
          const y = cy + Math.sin(o.angle) * o.radius * o.tilt;
          const depth = (Math.sin(o.angle) * o.tilt + 1) / 2;
          const c = o.amber ? profile.halo : profile.dot;
          ctx.beginPath();
          ctx.arc(x, y, o.size * (0.6 + depth * 0.7), 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${c},${0.3 + depth * 0.55})`;
          ctx.shadowColor = `rgba(${c},0.7)`;
          ctx.shadowBlur = 6;
          ctx.fill();
        }
      }

      // rotate + project the dotted sphere, painter's algorithm back-to-front
      const cosY = Math.cos(yaw);
      const sinY = Math.sin(yaw);
      const cosT = Math.cos(tilt);
      const sinT = Math.sin(tilt);

      const projected = lattice.map((p) => {
        const x1 = p.x * cosY + p.z * sinY;
        const z1 = -p.x * sinY + p.z * cosY;
        const y1 = p.y;
        const y2 = y1 * cosT - z1 * sinT;
        const z2 = y1 * sinT + z1 * cosT;
        const nx = x1;
        const ny = y2;
        const nz = z2;
        const shade = Math.max(0, nx * light.x + ny * light.y + nz * light.z);
        return { x: nx, y: ny, z: nz, shade };
      });
      projected.sort((a, b) => a.z - b.z);

      for (const p of projected) {
        if (p.z < -0.08) continue; // cull back hemisphere for a solid-looking globe
        const depth = (p.z + 1) / 2;
        const px = cx + p.x * SPHERE_R;
        const py = cy + p.y * SPHERE_R;
        const size = (0.7 + depth * 1.0) * (0.6 + profile.glow * 0.4);
        const bright = 0.55 + p.shade * 0.45 + depth * 0.2;
        ctx.beginPath();
        ctx.arc(px, py, size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${profile.dot},${Math.min(1, bright)})`;
        ctx.fill();
      }

      // hot core glint + vertical beam
      const coreR = 8 + pulse * 2.4 * profile.glow;
      const coreGrad = ctx.createRadialGradient(cx, cy, 0, cx, cy, coreR * 4);
      coreGrad.addColorStop(0, `rgba(${profile.halo},${0.95 * profile.glow})`);
      coreGrad.addColorStop(1, `rgba(${profile.halo},0)`);
      ctx.beginPath();
      ctx.arc(cx, cy, coreR * 4, 0, Math.PI * 2);
      ctx.fillStyle = coreGrad;
      ctx.fill();

      const beamGrad = ctx.createLinearGradient(cx, cy - SPHERE_R * 1.5, cx, cy - SPHERE_R * 0.3);
      beamGrad.addColorStop(0, `rgba(${profile.halo},0)`);
      beamGrad.addColorStop(1, `rgba(${profile.halo},${0.55 * profile.glow})`);
      ctx.fillStyle = beamGrad;
      ctx.fillRect(cx - 0.6, cy - SPHERE_R * 1.5, 1.2, SPHERE_R * 1.2);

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

function normalize(v: LatticePoint): LatticePoint {
  const len = Math.sqrt(v.x * v.x + v.y * v.y + v.z * v.z) || 1;
  return { x: v.x / len, y: v.y / len, z: v.z / len };
}
