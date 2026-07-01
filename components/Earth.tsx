"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Stars } from "@react-three/drei";
import { useRef } from "react";
import * as THREE from "three";

function Planet() {
  const earthRef = useRef<THREE.Mesh>(null);
  const cloudsRef = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (earthRef.current) {
      earthRef.current.rotation.y += delta * 0.12;
    }

    if (cloudsRef.current) {
      cloudsRef.current.rotation.y += delta * 0.16;
    }
  });

  return (
    <group>
      {/* Atmosphere */}
      <mesh scale={1.15}>
        <sphereGeometry args={[1.22, 64, 64]} />
        <meshBasicMaterial
          color="#38bdf8"
          transparent
          opacity={0.15}
          side={THREE.BackSide}
        />
      </mesh>

      {/* Earth */}
      <mesh ref={earthRef}>
        <sphereGeometry args={[1.15, 128, 128]} />

        <meshStandardMaterial
          color="#57d7ff"
          metalness={0.15}
          roughness={0.55}
          emissive="#0ea5e9"
          emissiveIntensity={0.25}
        />
      </mesh>

      {/* Cloud layer */}
      <mesh ref={cloudsRef} scale={1.03}>
        <sphereGeometry args={[1.16, 64, 64]} />

        <meshStandardMaterial
          color="white"
          transparent
          opacity={0.08}
        />
      </mesh>

      {/* Orbit Ring */}
      <mesh rotation={[1.2, 0.3, 0]}>
        <torusGeometry args={[1.7, 0.03, 32, 250]} />
        <meshBasicMaterial color="#bffcff" />
      </mesh>

      {/* Second Ring */}
      <mesh rotation={[0.9, -0.6, 0]}>
        <torusGeometry args={[1.95, 0.02, 32, 250]} />
        <meshBasicMaterial color="#77f3ff" />
      </mesh>
    </group>
  );
}

export default function Earth() {
  return (
    <div className="relativew-[320px]
h-[320px]
md:w-[450px]
md:h-[450px]
lg:w-[520px]
lg:h-[520px]
xl:w-[580px]
xl:h-[580px]">

      {/* Huge Glow */}
      <div className="absolute inset-0 rounded-full bg-cyan-400/20 blur-[150px]" />

      <Canvas
        camera={{
          position: [0, 0, 4],
          fov: 45,
        }}
      >
        <color attach="background" args={["transparent"]} />

        <ambientLight intensity={1.8} />

        <directionalLight
          intensity={4}
          position={[5, 3, 5]}
        />

        <pointLight
          intensity={5}
          color="#5eefff"
          position={[3, 3, 3]}
        />

        <Stars
          radius={100}
          depth={50}
          count={2000}
          factor={4}
          fade
        />

        <Float
          speed={2}
          rotationIntensity={0.5}
          floatIntensity={0.6}
        >
          <Planet />
        </Float>

      </Canvas>

    </div>
  );
}