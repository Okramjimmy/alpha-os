import ShaderBackground from "./ShaderBackground";
import AmbientParticles from "./AmbientParticles";

export default function Background() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* fallback ground, visible only if WebGL is unavailable */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 45%, #0a3a44 0%, #062730 45%, #03171d 100%)",
        }}
      />
      <ShaderBackground />
      <AmbientParticles />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 120% 90% at 50% 50%, transparent 62%, rgba(3,18,23,0.55) 100%)",
        }}
      />
    </div>
  );
}
