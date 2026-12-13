import { Canvas } from "@react-three/fiber";
import ParticleSphere from "./ParticleSphere";
import MorphingParticles from "./MorphingParticles";

export default function SceneCanvas({ scrollStateRef, pointerRef }) {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none" aria-hidden="true">
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 8.5], fov: 45 }}
        gl={{
          antialias: false,
          alpha: true,
          powerPreference: "high-performance"
        }}
      >
        <ambientLight intensity={0.45} color="#a5b4fc" />
        <ParticleSphere scrollStateRef={scrollStateRef} pointerRef={pointerRef} />
        <MorphingParticles scrollStateRef={scrollStateRef} />
      </Canvas>
    </div>
  );
}
