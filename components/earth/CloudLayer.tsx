"use client";

import { useRef } from "react";
import { Mesh } from "three";
import { useFrame } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";

export default function CloudLayer() {
  const cloudsRef = useRef<Mesh>(null);

  const cloudMap = useTexture(
    "/textures/earth/earth_clouds.jpg"
  );

  useFrame((_, delta) => {
    if (!cloudsRef.current) return;

    // Clouds move slightly faster than Earth
    cloudsRef.current.rotation.y += delta * 0.06;
  });

  return (
    <mesh ref={cloudsRef} scale={1.015}>
      <sphereGeometry args={[1, 128, 128]} />

      <meshStandardMaterial
        map={cloudMap}
        transparent
        opacity={0.35}
        depthWrite={false}
      />
    </mesh>
  );
}