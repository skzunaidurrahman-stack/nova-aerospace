"use client";

import * as THREE from "three";

export default function Atmosphere() {
  return (
    <mesh scale={1.08}>
      <sphereGeometry args={[1, 128, 128]} />

      <meshPhongMaterial
        color="#4fd8ff"
        transparent
        opacity={0.12}
        side={THREE.BackSide}
        blending={THREE.AdditiveBlending}
      />
    </mesh>
  );
}