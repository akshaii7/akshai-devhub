import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

const COUNT = 2800;

const vertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uMorph;
  uniform float uVisibility;
  uniform float uPixelRatio;

  attribute vec3 aShape1;
  attribute vec3 aShape2;
  attribute vec3 aShape3;
  attribute float aRandom;

  varying float vMix;
  varying float vRandom;

  vec3 getShapePos(float m) {
    if (m <= 1.0) {
      return mix(position, aShape1, smoothstep(0.0, 1.0, m));
    } else if (m <= 2.0) {
      return mix(aShape1, aShape2, smoothstep(1.0, 2.0, m));
    }
    return mix(aShape2, aShape3, smoothstep(2.0, 3.0, m));
  }

  void main() {
    vRandom = aRandom;
    vMix = uMorph;

    vec3 morphed = getShapePos(clamp(uMorph, 0.0, 3.0));
    morphed.x += sin(uTime * 1.4 + aRandom * 6.28) * 0.035;
    morphed.y += cos(uTime * 1.1 + aRandom * 6.28) * 0.035;

    vec4 mvPosition = modelViewMatrix * vec4(morphed, 1.0);
    gl_Position = projectionMatrix * mvPosition;
    gl_PointSize = (1.75 + aRandom * 1.4) * uPixelRatio * (18.0 / -mvPosition.z) * uVisibility;
  }
`;

const fragmentShader = /* glsl */ `
  uniform float uVisibility;
  varying float vMix;
  varying float vRandom;

  void main() {
    vec2 uv = gl_PointCoord - vec2(0.5);
    if (length(uv) > 0.5) discard;

    float alpha = smoothstep(0.5, 0.08, length(uv));
    vec3 indigo = vec3(0.545, 0.361, 0.965);
    vec3 violet = vec3(0.655, 0.545, 0.98);
    vec3 iceWhite = vec3(0.95, 0.94, 1.0);

    vec3 tint = mix(indigo, violet, sin(vMix * 1.04) * 0.5 + 0.5);
    vec3 col = mix(tint, iceWhite, 0.35 + vRandom * 0.45);
    gl_FragColor = vec4(col, alpha * 0.95 * uVisibility);
  }
`;

function generateShapes() {
  const cube = new Float32Array(COUNT * 3);
  const arrow = new Float32Array(COUNT * 3);
  const dna = new Float32Array(COUNT * 3);
  const brain = new Float32Array(COUNT * 3);
  const randoms = new Float32Array(COUNT);

  for (let i = 0; i < COUNT; i++) {
    const i3 = i * 3;
    randoms[i] = Math.random();

    // 0: Hollow Cube / Architectural Box
    const face = i % 6;
    const u = (Math.random() - 0.5) * 2.7;
    const v = (Math.random() - 0.5) * 2.7;
    const half = 1.35;
    if (face === 0) { cube[i3] = half; cube[i3 + 1] = u; cube[i3 + 2] = v; }
    else if (face === 1) { cube[i3] = -half; cube[i3 + 1] = u; cube[i3 + 2] = v; }
    else if (face === 2) { cube[i3] = u; cube[i3 + 1] = half; cube[i3 + 2] = v; }
    else if (face === 3) { cube[i3] = u; cube[i3 + 1] = -half; cube[i3 + 2] = v; }
    else if (face === 4) { cube[i3] = u; cube[i3 + 1] = v; cube[i3 + 2] = half; }
    else { cube[i3] = u; cube[i3 + 1] = v; cube[i3 + 2] = -half; }

    // 1: Abstract Forward Vector Arrow
    const part = Math.random();
    if (part < 0.48) {
      // Shaft
      arrow[i3] = -1.7 + Math.random() * 2.1;
      arrow[i3 + 1] = (Math.random() - 0.5) * 0.58;
      arrow[i3 + 2] = (Math.random() - 0.5) * 0.58;
    } else {
      // Head cone/chevron
      const t = Math.random();
      const spread = (1 - t) * 1.45;
      const ang = Math.random() * Math.PI * 2;
      arrow[i3] = 0.25 + t * 1.65;
      arrow[i3 + 1] = Math.cos(ang) * spread;
      arrow[i3 + 2] = Math.sin(ang) * spread;
    }

    // 2: DNA Double Helix
    const strand = i % 2 === 0 ? 0 : Math.PI;
    const h = (i / COUNT - 0.5) * 4.0;
    const angle = h * 2.5 + strand;
    const rHelix = 1.05 + (Math.random() - 0.5) * 0.14;
    if (i % 14 === 0) {
      // Base-pair rung
      const bridge = (Math.random() - 0.5) * 2.0;
      dna[i3] = Math.cos(angle) * bridge;
      dna[i3 + 1] = h;
      dna[i3 + 2] = Math.sin(angle) * bridge;
    } else {
      dna[i3] = Math.cos(angle) * rHelix;
      dna[i3 + 1] = h;
      dna[i3 + 2] = Math.sin(angle) * rHelix;
    }

    // 3: Neural / Brain-like folded dual-hemisphere mesh
    const hemi = i % 2 === 0 ? 1 : -1;
    const phi = Math.acos(2 * Math.random() - 1);
    const theta = Math.random() * Math.PI * 2;
    const fold = 1.0 + 0.18 * Math.sin(phi * 6.0) * Math.cos(theta * 5.0);
    const br = 1.55 * fold;
    brain[i3] = Math.sin(phi) * Math.cos(theta) * br * 0.72 + hemi * 0.34;
    brain[i3 + 1] = Math.cos(phi) * br * 0.85;
    brain[i3 + 2] = Math.sin(phi) * Math.sin(theta) * br * 0.95;
  }

  return { cube, arrow, dna, brain, randoms };
}

export default function MorphingParticles({ scrollStateRef }) {
  const pointsRef = useRef(null);
  const materialRef = useRef(null);

  const { geometry, uniforms } = useMemo(() => {
    const { cube, arrow, dna, brain, randoms } = generateShapes();
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(cube, 3));
    geo.setAttribute("aShape1", new THREE.BufferAttribute(arrow, 3));
    geo.setAttribute("aShape2", new THREE.BufferAttribute(dna, 3));
    geo.setAttribute("aShape3", new THREE.BufferAttribute(brain, 3));
    geo.setAttribute("aRandom", new THREE.BufferAttribute(randoms, 1));

    const uni = {
      uTime: { value: 0 },
      uMorph: { value: 0 },
      uVisibility: { value: 0 },
      uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 1.5) }
    };

    return { geometry: geo, uniforms: uni };
  }, []);

  useFrame((_, delta) => {
    const pts = pointsRef.current;
    const mat = materialRef.current;
    if (!pts || !mat) return;

    const dt = Math.min(delta, 0.05);
    const vis = scrollStateRef.current.servicesVisibility;
    const targetMorph = scrollStateRef.current.servicesMorph; // 0..3

    pts.visible = vis > 0.01;
    if (!pts.visible) return;

    const smooth8 = 1 - Math.exp(-8 * dt);
    mat.uniforms.uTime.value += dt;
    mat.uniforms.uVisibility.value = THREE.MathUtils.lerp(
      mat.uniforms.uVisibility.value,
      vis,
      smooth8
    );
    mat.uniforms.uMorph.value = THREE.MathUtils.lerp(
      mat.uniforms.uMorph.value,
      targetMorph,
      smooth8
    );

    pts.rotation.y += dt * 0.26;
    pts.rotation.x = Math.sin(mat.uniforms.uTime.value * 0.4) * 0.16;
  });

  return (
    <points
      ref={pointsRef}
      geometry={geometry}
      position={[-2.5, -0.25, 0]}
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

