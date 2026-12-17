import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

const COLS = 92;
const ROWS = 62;
const PARTICLE_COUNT = COLS * ROWS;
const CYCLE_MS = 4000;

const vertexShader = /* glsl */ `
  uniform float uCycle;
  uniform float uVisibility;
  uniform float uPixelRatio;

  attribute float aRandom;
  attribute float aSize;

  varying float vStrength;
  varying float vRandom;

  void main() {
    vRandom = aRandom;
    vec3 pos = position;

    // Smooth 4-second seamless envelope: 0 at start & end, peaks in middle
    float pi = 3.14159265;
    float envelope = pow(sin(pi * uCycle), 2.0);
    float easeInOut = 0.5 - 0.5 * cos(pi * uCycle);

    // Wave center starts near center, expands outward, and drifts left while fading
    vec2 waveCenter = vec2(-3.6 * easeInOut, 0.25 * sin(pi * uCycle));
    float dist = length(pos.xz - waveCenter);

    // Expanding Gaussian falloff + concentric ripple rings
    float sigma = 1.15 + 1.45 * easeInOut;
    float gaussian = exp(-(dist * dist) / (2.0 * sigma * sigma));
    float frequency = 4.2;
    float speedPhase = uCycle * 2.0 * pi * 2.0;

    float hill = 0.72 * gaussian;
    float ripple = 0.38 * sin(dist * frequency - speedPhase) * gaussian;
    float amplitude = 1.35;
    float displacement = amplitude * envelope * (hill + ripple);

    pos.y += displacement;

    float strength = clamp(abs(displacement) / (amplitude * 0.85), 0.0, 1.0);
    vStrength = strength;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;
    gl_PointSize =
      aSize *
      (1.0 + strength * 1.15) *
      uPixelRatio *
      (16.0 / -mvPosition.z) *
      (0.35 + 0.65 * uVisibility);
  }
`;

const fragmentShader = /* glsl */ `
  uniform float uVisibility;
  varying float vStrength;
  varying float vRandom;

  void main() {
    vec2 uv = gl_PointCoord - vec2(0.5);
    float d = length(uv);
    if (d > 0.5) discard;

    float alpha = smoothstep(0.5, 0.05, d);
    vec3 baseWhite = vec3(0.95, 0.94, 1.0);
    vec3 violetGlow = vec3(0.545, 0.361, 0.965);
    vec3 lavenderGlow = vec3(0.769, 0.71, 0.992);

    vec3 color = mix(
      baseWhite,
      mix(violetGlow, lavenderGlow, vRandom),
      clamp(vStrength * 1.25 + vRandom * 0.16, 0.0, 1.0)
    );
    float brightness = 0.18 + vStrength * 0.78;
    gl_FragColor = vec4(color, alpha * brightness * uVisibility);
  }
`;

export default function ParticleSphere({ scrollStateRef }) {
  const pointsRef = useRef(null);
  const materialRef = useRef(null);
  const elapsedRef = useRef(0);
  const lastFrameRef = useRef(null);
  const hiddenRef = useRef(false);

  useEffect(() => {
    const onVisibilityChange = () => {
      hiddenRef.current = document.hidden;
      if (!document.hidden) {
        lastFrameRef.current = performance.now();
      }
    };
    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => document.removeEventListener("visibilitychange", onVisibilityChange);
  }, []);

  const { geometry, uniforms } = useMemo(() => {
    const positions = new Float32Array(PARTICLE_COUNT * 3);
    const randoms = new Float32Array(PARTICLE_COUNT);
    const sizes = new Float32Array(PARTICLE_COUNT);

    const width = 16.5;
    const depth = 11.5;

    let idx = 0;
    for (let r = 0; r < ROWS; r++) {
      const z = (r / (ROWS - 1) - 0.5) * depth;
      for (let c = 0; c < COLS; c++) {
        const x = (c / (COLS - 1) - 0.5) * width;
        positions[idx * 3] = x;
        positions[idx * 3 + 1] = 0;
        positions[idx * 3 + 2] = z;

        randoms[idx] = Math.random();
        sizes[idx] = 0.85 + Math.random() * 0.45;
        idx++;
      }
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geo.setAttribute("aRandom", new THREE.BufferAttribute(randoms, 1));
    geo.setAttribute("aSize", new THREE.BufferAttribute(sizes, 1));

    const uni = {
      uCycle: { value: 0 },
      uVisibility: { value: 1 },
      uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 2) }
    };

    return { geometry: geo, uniforms: uni };
  }, []);

  useFrame((_, delta) => {
    const mat = materialRef.current;
    const pts = pointsRef.current;
    if (!mat || !pts) return;

    const heroVis = scrollStateRef.current.heroVisibility;
    pts.visible = heroVis > 0.01;
    if (!pts.visible || hiddenRef.current) return;

    const now = performance.now();
    if (lastFrameRef.current === null) {
      lastFrameRef.current = now;
    }
    const frameDelta = Math.min(now - lastFrameRef.current, 50);
    lastFrameRef.current = now;
    elapsedRef.current += frameDelta;

    const t = (elapsedRef.current % CYCLE_MS) / CYCLE_MS;
    mat.uniforms.uCycle.value = t;

    const dt = Math.min(delta, 0.05);
    const smooth10 = 1 - Math.exp(-10 * dt);
    mat.uniforms.uVisibility.value = THREE.MathUtils.lerp(
      mat.uniforms.uVisibility.value,
      heroVis,
      smooth10
    );
  });

  return (
    <points
      ref={pointsRef}
      geometry={geometry}
      position={[0, -0.65, 0]}
      rotation={[0.42, 0, 0]}
      frustumCulled={false}
    >
      <shaderMaterial
        ref={materialRef}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}
