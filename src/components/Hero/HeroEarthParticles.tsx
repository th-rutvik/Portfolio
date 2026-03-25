"use client";

import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { motion } from "framer-motion";

function smoothstep(edge0: number, edge1: number, x: number) {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

function hashTo01(x: number, y: number, z: number) {
  // Deterministic pseudo-random in [0,1)
  const s = Math.sin(x * 12.9898 + y * 78.233 + z * 37.719) * 43758.5453;
  return s - Math.floor(s);
}

export default function HeroEarthParticles() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const rafRef = useRef<number | null>(null);

  // Stable-ish defaults (tune for performance)
  const cfg = useMemo(
    () => ({
      particlesCount: 1600,
      rotationSpeed: 0.18, // radians/sec-ish multiplier
      scaleMultiplier: 1.0, // overall sphere size
      particleSize: 0.014, // world size of each particle
      cursorRadius: 0.22, // fraction of min(w,h)
      cursorStrength: 0.95,
      clickStrength: 1.45,
    }),
    []
  );

  useEffect(() => {
    if (!containerRef.current) return;

    const container = containerRef.current;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 1000);
    camera.position.z = 3.2;

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    // Keep the canvas background transparent (so page gradients show).
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;

    container.appendChild(renderer.domElement);

    const particlesGroup = new THREE.Group();
    scene.add(particlesGroup);

    const particleSphereGeo = new THREE.SphereGeometry(cfg.particleSize, 8, 8);
    const material = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.95,
      blending: THREE.AdditiveBlending,
      vertexColors: true,
      depthTest: false,
    });

    const sphereRadius = cfg.scaleMultiplier;
    const count = cfg.particlesCount;

    // Even distribution using Fibonacci sphere (golden angle)
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    const basePositions = new Float32Array(count * 3);
    const displacement = new Float32Array(count * 3);
    const velocity = new Float32Array(count * 3);

    const colors = new Float32Array(count * 3);
    // Light green + light blue palette (pastel dots, no dark/black tones).
    const sea = new THREE.Color("#93c5fd"); // light blue
    const sea2 = new THREE.Color("#7dd3fc"); // sky cyan
    const land = new THREE.Color("#34d399"); // mint green
    const rock = new THREE.Color("#16a34a"); // green rock (still fairly light)
    const ice = new THREE.Color("#a7f3d0"); // pale mint glint
    const hot = new THREE.Color("#bfdbfe"); // pale blue highlight

    for (let i = 0; i < count; i++) {
      const t = i / Math.max(1, count - 1);
      const y = 1 - t * 2; // 1 -> -1
      const radius = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = goldenAngle * i;
      const x = Math.cos(theta) * radius;
      const z = Math.sin(theta) * radius;

      const vx = x * sphereRadius;
      const vy = y * sphereRadius;
      const vz = z * sphereRadius;
      basePositions[i * 3 + 0] = vx;
      basePositions[i * 3 + 1] = vy;
      basePositions[i * 3 + 2] = vz;

      // Earth-like coloring: continents mostly determined by pseudo-noise + latitude
      const lat = (vy / sphereRadius + 1) / 2; // 0..1
      const n = hashTo01(vx, vy, vz);
      const continental = smoothstep(0.52, 0.74, n + (lat - 0.5) * 0.15);
      const rocky = smoothstep(0.66, 0.9, n);

      const waterMix = smoothstep(0.35, 0.65, 1 - Math.abs(lat - 0.5) * 2);
      const waterColor = sea.clone().lerp(sea2, waterMix);

      const landColor = land.clone().lerp(rock, rocky);
      let final = waterColor.lerp(landColor, continental);

      // Add sparse glints so dots are obviously "different colors" (still pastel).
      const glint = hashTo01(vx * 3.2, vy * 3.7, vz * 3.9);
      if (glint > 0.985) {
        final = final.lerp(ice, 0.85);
      } else if (glint > 0.975) {
        final = final.lerp(hot, 0.7);
      }

      // Brightness lift (additive look).
      final = final.multiplyScalar(1.22);

      colors[i * 3 + 0] = final.r;
      colors[i * 3 + 1] = final.g;
      colors[i * 3 + 2] = final.b;
    }

    const instanced = new THREE.InstancedMesh(particleSphereGeo, material, count);
    instanced.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    instanced.instanceColor = new THREE.InstancedBufferAttribute(colors, 3);

    const dummy = new THREE.Object3D();
    for (let i = 0; i < count; i++) {
      dummy.position.set(
        basePositions[i * 3 + 0],
        basePositions[i * 3 + 1],
        basePositions[i * 3 + 2]
      );
      dummy.updateMatrix();
      instanced.setMatrixAt(i, dummy.matrix);
    }
    instanced.instanceMatrix.needsUpdate = true;
    instanced.instanceColor!.needsUpdate = true;

    particlesGroup.add(instanced);

    const mouse = {
      x: 0,
      y: 0,
      inside: false,
      down: false,
    };

    const resize = () => {
      if (!containerRef.current) return;
      const w = container.clientWidth || 1;
      const h = container.clientHeight || 1;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };

    resize();
    const ro = new ResizeObserver(() => resize());
    ro.observe(container);

    // Reused math temporaries to avoid per-frame allocations.
    const cameraRight = new THREE.Vector3();
    const cameraUp = new THREE.Vector3();
    const inverseGroupMatrix = new THREE.Matrix4();
    const localPos = new THREE.Vector3();
    const worldPos = new THREE.Vector3();
    const projected = new THREE.Vector3();
    const worldRepulsion = new THREE.Vector3();
    const localRepulsion = new THREE.Vector3();

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      mouse.inside =
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom;
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };

    const onPointerDown = () => {
      mouse.down = true;
      // Ensure interaction starts even if the first move came before down.
      if (!mouse.inside) {
        const rect = container.getBoundingClientRect();
        mouse.x = rect.width / 2;
        mouse.y = rect.height / 2;
      }
    };

    const onPointerUp = () => {
      mouse.down = false;
    };

    const onPointerLeave = () => {
      mouse.inside = false;
      mouse.down = false;
    };

    renderer.domElement.addEventListener("pointermove", onPointerMove);
    renderer.domElement.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointerup", onPointerUp);
    renderer.domElement.addEventListener("pointerleave", onPointerLeave);

    let last = performance.now();
    const animate = () => {
      const now = performance.now();
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;

      // Smooth spin (earth illusion)
      particlesGroup.rotation.y += cfg.rotationSpeed * dt;
      particlesGroup.rotation.x += cfg.rotationSpeed * dt * 0.13;
      particlesGroup.updateMatrixWorld(true);

      const w = container.clientWidth || 1;
      const h = container.clientHeight || 1;

      const cursorRadius = Math.min(w, h) * cfg.cursorRadius;
      const cursorRadiusSquared = cursorRadius * cursorRadius;

      const damping = Math.pow(0.94, dt * 60); // ~stable across framerate
      const returnFactor = 0.015 * dt * 60;

      // Cache camera basis vectors for projecting repulsion direction.
      cameraRight.setFromMatrixColumn(camera.matrixWorld, 0).normalize();
      cameraUp.setFromMatrixColumn(camera.matrixWorld, 1).normalize();
      inverseGroupMatrix.copy(particlesGroup.matrixWorld).invert();

      // Apply cursor repulsion by comparing mouse vs projected particle screen positions.
      if (mouse.inside || mouse.down) {
        const strength = (mouse.down ? cfg.clickStrength : 1) * cfg.cursorStrength;

        for (let i = 0; i < count; i++) {
          const idx = i * 3;
          localPos.set(
            basePositions[idx + 0] + displacement[idx + 0],
            basePositions[idx + 1] + displacement[idx + 1],
            basePositions[idx + 2] + displacement[idx + 2]
          );

          worldPos.copy(localPos);
          worldPos.applyMatrix4(particlesGroup.matrixWorld);

          projected.copy(worldPos).project(camera);
          const screenX = (projected.x * 0.5 + 0.5) * w;
          const screenY = (-projected.y * 0.5 + 0.5) * h;

          const dx = mouse.x - screenX;
          const dy = mouse.y - screenY;
          const distSq = dx * dx + dy * dy;
          if (distSq > 0 && distSq < cursorRadiusSquared) {
            const d = Math.sqrt(distSq);
            const force = (cursorRadius - d) / cursorRadius;
            const angle = Math.atan2(dy, dx);

            // Repulsion direction in camera screen space, converted to world.
            const repulsion2D = force * strength;
            const repulsionX = -Math.cos(angle) * repulsion2D * 0.01;
            const repulsionY = Math.sin(angle) * repulsion2D * 0.01;

            worldRepulsion
              .addScaledVector(cameraRight, repulsionX)
              .addScaledVector(cameraUp, repulsionY);

            // Convert world repulsion back to local space for displacement.
            localRepulsion.copy(worldRepulsion).applyMatrix4(inverseGroupMatrix);

            velocity[idx + 0] += localRepulsion.x * dt * 60;
            velocity[idx + 1] += localRepulsion.y * dt * 60;
            velocity[idx + 2] += localRepulsion.z * dt * 60;
          }
        }
      }

      // Integrate displacement (spring back).
      for (let i = 0; i < count; i++) {
        const idx = i * 3;
        displacement[idx + 0] += velocity[idx + 0] * dt * 60;
        displacement[idx + 1] += velocity[idx + 1] * dt * 60;
        displacement[idx + 2] += velocity[idx + 2] * dt * 60;

        velocity[idx + 0] *= damping;
        velocity[idx + 1] *= damping;
        velocity[idx + 2] *= damping;

        // Return toward the base sphere.
        displacement[idx + 0] *= 1 - returnFactor;
        displacement[idx + 1] *= 1 - returnFactor;
        displacement[idx + 2] *= 1 - returnFactor;

        dummy.position.set(
          basePositions[idx + 0] + displacement[idx + 0],
          basePositions[idx + 1] + displacement[idx + 1],
          basePositions[idx + 2] + displacement[idx + 2]
        );
        dummy.updateMatrix();
        instanced.setMatrixAt(i, dummy.matrix);
      }

      instanced.instanceMatrix.needsUpdate = true;
      renderer.render(scene, camera);
      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      ro.disconnect();
      renderer.domElement.removeEventListener("pointermove", onPointerMove);
      renderer.domElement.removeEventListener("pointerdown", onPointerDown);
      renderer.domElement.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("pointerup", onPointerUp);
      renderer.dispose();
      scene.clear();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [cfg.particlesCount, cfg.particleSize, cfg.rotationSpeed, cfg.scaleMultiplier, cfg.cursorRadius, cfg.cursorStrength, cfg.clickStrength]);

  return (
    <motion.div
      className="relative h-[520px] w-full"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      <div ref={containerRef} className="absolute inset-0" />
    </motion.div>
  );
}

