import ShaderBackground from "./ShaderBackground";
import AmbientParticles from "./AmbientParticles";

export default function Background() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* fallback ground, visible only if WebGL is unavailable */}
      <div
        className="absolute inset-0"
        style={{
          background: "linear-gradient(135deg, #12002B 0%, #1E0645 30%, #3B0A78 60%, #6D28D9 100%)",
        }}
      />
      <ShaderBackground />
      <AmbientParticles />
      {/* corner falloff — darker edges, brighter violet centre */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse 130% 95% at 50% 50%, transparent 60%, rgba(18,0,43,0.55) 100%)",
        }}
      />
    </div>
  );
}
