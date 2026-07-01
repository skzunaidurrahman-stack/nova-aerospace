
"use client";

import { useRef } from "react";
import { Mesh } from "three";
import { useFrame } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import * as THREE from "three";

export default function EarthMesh() {
  const earthRef = useRef<Mesh>(null);

 const [
  dayMap,
  nightMap,
  normalMap,
  specularMap,
  cloudMap,
] = useTexture([
  "/textures/earth/earth_daymap.jpg",
  "/textures/earth/earth_nightmap.jpg",
  "/textures/earth/earth_normal_map.jpg",
  "/textures/earth/earth_specular_map.jpg",
  "/textures/earth/earth_clouds.jpg",
]);

  useFrame((_, delta) => {
    if (!earthRef.current) return;

    earthRef.current.rotation.y += delta * 0.05;
  });

  return (
    <mesh ref={earthRef}>
      <sphereGeometry args={[1, 128, 128]} />

      <meshStandardMaterial
  map={dayMap}
  normalMap={normalMap}
  normalScale={new THREE.Vector2(0.8, 0.8)}
  metalnessMap={specularMap}
  metalness={0.25}
  roughness={0.75}
  emissive="#0b1f33"
  emissiveIntensity={0.08}
/>

      {/* Night Lights */}
      {/* Clouds */}

    </mesh>
  );
}

