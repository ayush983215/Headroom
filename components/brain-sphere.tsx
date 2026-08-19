"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, MeshDistortMaterial } from "@react-three/drei";
import * as THREE from "three";

function Particles({ count = 200 }: { count?: number }) {
  const mesh = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(Math.random() * 2 - 1);
      const r = 2.5 + Math.random() * 1.5;
      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = r * Math.cos(phi);
    }
    return pos;
  }, [count]);

  useFrame((state) => {
    if (mesh.current) {
      mesh.current.rotation.y = state.clock.elapsedTime * 0.05;
      mesh.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.03) * 0.1;
    }
  });

  return (
    <points ref={mesh}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.03}
        color="#00d4ff"
        transparent
        opacity={0.6}
        sizeAttenuation
      />
    </points>
  );
}

function OrbitingParticle({
  radius,
  speed,
  color,
  size,
  offset,
}: {
  radius: number;
  speed: number;
  color: string;
  size: number;
  offset: number;
}) {
  const ref = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (ref.current) {
      const t = state.clock.elapsedTime * speed + offset;
      ref.current.position.x = Math.cos(t) * radius;
      ref.current.position.y = Math.sin(t * 0.7) * radius * 0.5;
      ref.current.position.z = Math.sin(t) * radius;
    }
  });

  return (
    <mesh ref={ref}>
      <sphereGeometry args={[size, 16, 16]} />
      <meshBasicMaterial color={color} />
    </mesh>
  );
}

function BrainMesh({ cognitiveLoad = 0.5 }: { cognitiveLoad?: number }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const { pointer } = useThree();

  // Interpolate color based on cognitive load (green -> yellow -> red)
  const color = useMemo(() => {
    if (cognitiveLoad < 0.5) {
      // Green to yellow
      return new THREE.Color().lerpColors(
        new THREE.Color("#00ff88"),
        new THREE.Color("#ffff00"),
        cognitiveLoad * 2
      );
    } else {
      // Yellow to red
      return new THREE.Color().lerpColors(
        new THREE.Color("#ffff00"),
        new THREE.Color("#ff0055"),
        (cognitiveLoad - 0.5) * 2
      );
    }
  }, [cognitiveLoad]);

  useFrame((state) => {
    if (meshRef.current) {
      // Gentle breathing pulse
      const scale = 1 + Math.sin(state.clock.elapsedTime * 0.8) * 0.03;
      meshRef.current.scale.setScalar(scale);

      // Subtle mouse interaction
      meshRef.current.rotation.y +=
        (pointer.x * 0.2 - meshRef.current.rotation.y) * 0.02;
      meshRef.current.rotation.x +=
        (-pointer.y * 0.2 - meshRef.current.rotation.x) * 0.02;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.2} floatIntensity={0.3}>
      <mesh ref={meshRef}>
        <icosahedronGeometry args={[1.5, 20]} />
        <MeshDistortMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.3}
          roughness={0.2}
          metalness={0.8}
          distort={0.4}
          speed={2}
          transparent
          opacity={0.9}
        />
      </mesh>
      {/* Inner glow sphere */}
      <mesh scale={1.2}>
        <icosahedronGeometry args={[1.5, 8]} />
        <meshBasicMaterial
          color={color}
          transparent
          opacity={0.1}
          wireframe
        />
      </mesh>
    </Float>
  );
}

function Scene({ cognitiveLoad }: { cognitiveLoad: number }) {
  return (
    <>
      <ambientLight intensity={0.2} />
      <pointLight position={[10, 10, 10]} intensity={1} color="#00d4ff" />
      <pointLight position={[-10, -10, -10]} intensity={0.5} color="#ff0055" />
      <pointLight position={[0, 10, 0]} intensity={0.5} color="#00ff88" />

      <BrainMesh cognitiveLoad={cognitiveLoad} />
      <Particles count={300} />

      {/* Orbiting thought particles */}
      <OrbitingParticle
        radius={2.8}
        speed={0.5}
        color="#00d4ff"
        size={0.08}
        offset={0}
      />
      <OrbitingParticle
        radius={3.2}
        speed={0.3}
        color="#00ff88"
        size={0.06}
        offset={2}
      />
      <OrbitingParticle
        radius={2.5}
        speed={0.7}
        color="#ff6b35"
        size={0.05}
        offset={4}
      />
      <OrbitingParticle
        radius={3.5}
        speed={0.4}
        color="#a855f7"
        size={0.07}
        offset={1}
      />
      <OrbitingParticle
        radius={2.2}
        speed={0.6}
        color="#00d4ff"
        size={0.04}
        offset={3}
      />
    </>
  );
}

interface BrainSphereProps {
  cognitiveLoad?: number;
  className?: string;
}

export function BrainSphere({
  cognitiveLoad = 0.67,
  className = "",
}: BrainSphereProps) {
  return (
    <div className={`w-full h-full ${className}`}>
      <Canvas
        camera={{ position: [0, 0, 6], fov: 50 }}
        gl={{ antialias: true, alpha: true }}
        style={{ background: "transparent" }}
      >
        <Scene cognitiveLoad={cognitiveLoad} />
      </Canvas>
    </div>
  );
}
