"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Suspense, useMemo, useRef } from "react";
import { Text3D } from "@react-three/drei";
import * as THREE from "three";

import { techIcons } from "@/lib/siteData";

type HangingIconProps = {
  label: string;
  color: string;
  index: number;
  position: [number, number, number];
  hangLength: number;
  size: number;
};

function rand01(seed: number) {
  // Deterministic pseudo-random number generator in [0, 1).
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
}

function hashString(input: string) {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function HangingIcon({ label, color, index, position, hangLength, size }: HangingIconProps) {
  const groupRef = useRef<THREE.Group | null>(null);
  const textMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color,
        emissive: color,
        emissiveIntensity: 0.12,
        metalness: 0.4,
        roughness: 0.25,
      }),
    [color]
  );

  useFrame(({ clock }) => {
    const g = groupRef.current;
    if (!g) return;

    const t = clock.getElapsedTime();
    const swaySpeed = 0.6 + rand01(index * 13.7 + 1.23) * 0.9;
    const sway = Math.sin(t * swaySpeed + index) * (0.18 + hangLength * 0.02);
    const tiltX = Math.cos(t * (swaySpeed * 0.9) + index * 0.7) * sway * 0.45;

    g.rotation.z = sway;
    g.rotation.x = tiltX;
    g.position.y = position[1] + Math.sin(t * 0.9 + index) * 0.06;
  });

  return (
    <group ref={groupRef} position={position}>
      {/* Rope / thread */}
      <mesh position={[0, -hangLength / 2, 0]}>
        <cylinderGeometry args={[0.018, 0.018, hangLength, 14]} />
        <meshStandardMaterial
          color="#c7d2fe"
          metalness={0.75}
          roughness={0.25}
          emissive={color}
          emissiveIntensity={0.05}
        />
      </mesh>

      {/* Tech label */}
      <group position={[0, -hangLength, 0]}>
        <Text3D
          font="/fonts/helvetiker_bold.typeface.json"
          size={size}
          height={0.12}
          curveSegments={8}
          bevelEnabled
          bevelThickness={0.03}
          bevelSize={0.01}
          bevelSegments={10}
          position={[0, 0.02, 0]}
          material={textMaterial}
        >
          {label}
        </Text3D>
        {/* Subtle glow halo */}
        <mesh scale={1.15}>
          <sphereGeometry args={[0.22, 16, 16]} />
          <meshStandardMaterial
            color={color}
            transparent
            opacity={0.18}
            emissive={color}
            emissiveIntensity={0.25}
            roughness={0.45}
          />
        </mesh>
      </group>
    </group>
  );
}

function Stars() {
  const pointsRef = useRef<THREE.Points | null>(null);
  const starPositions = useMemo(() => {
    const count = 140;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const s = i * 19.17;
      const x = (rand01(s + 1) * 2 - 1) * 9;
      const y = (rand01(s + 2) * 2 - 1) * 5.5;
      const z = -rand01(s + 3) * 14;
      positions[i * 3 + 0] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;
    }
    return positions;
  }, []);

  useFrame(({ clock }) => {
    const p = pointsRef.current;
    if (!p) return;
    const t = clock.getElapsedTime();
    p.rotation.y = t * 0.03;
    p.rotation.x = Math.sin(t * 0.17) * 0.03;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[starPositions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial size={0.035} color="#a5b4fc" transparent opacity={0.55} />
    </points>
  );
}

function TechHangers() {
  const positioned = useMemo(() => {
    // Place labels in a curved “halo” around the hero, so it looks intentional.
    const anchorY = 3.2;
    const radiusBase = 4.2;

    return techIcons.map((tech, i) => {
      const h = hashString(tech.label);
      const a = rand01(h + 1) * Math.PI * 2;
      const r = radiusBase * (0.55 + rand01(h + 2) * 0.55);

      const x = Math.cos(a) * r;
      const z = Math.sin(a) * r * 0.75;
      const hangLength = 1.25 + rand01(h + 3) * 2.25;
      const size = 0.55 + rand01(h + 4) * 0.38;

      return {
        label: tech.label,
        color: tech.color,
        index: i,
        position: [x, anchorY, z] as [number, number, number],
        hangLength,
        size,
      };
    });
  }, []);

  return (
    <>
      {positioned.map((t) => (
        <HangingIcon key={t.label} {...t} />
      ))}
    </>
  );
}

export default function HangingTechScene({ className }: { className?: string }) {
  return (
    <Canvas
      className={className}
      camera={{ position: [0, 1.4, 11], fov: 45 }}
      dpr={[1, 2]}
      gl={{ alpha: true, antialias: true }}
    >
      <color attach="background" args={["#00000000"]} />
      <ambientLight intensity={0.85} />
      <directionalLight position={[6, 8, 5]} intensity={1.35} />
      <Suspense fallback={null}>
        <Stars />
        <TechHangers />
      </Suspense>
    </Canvas>
  );
}

