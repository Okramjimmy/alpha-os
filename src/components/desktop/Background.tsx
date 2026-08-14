import WaveLayer from "./WaveLayer";
import AmbientParticles from "./AmbientParticles";

export default function Background() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 45%, #061a24 0%, #04121a 45%, #02070b 100%)",
        }}
      />
      <div
        className="absolute inset-0 opacity-60"
        style={{
          background:
            "radial-gradient(circle at 50% 52%, rgba(77,217,232,0.06), transparent 38%)",
        }}
      />
      <WaveLayer />
      <AmbientParticles />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 120% 90% at 50% 50%, transparent 55%, rgba(2,7,11,0.9) 100%)",
        }}
      />
    </div>
  );
}
