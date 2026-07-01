"use client";

import { useGLTF } from "@react-three/drei";
import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export default function RocketModel() {
  const model = useGLTF("/models/nova-one.glb");
  const ref = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!ref.current) return;

    ref.current.rotation.y += 0.003;

    ref.current.position.y =
      Math.sin(state.clock.elapsedTime * 1.5) * 0.08;

    ref.current.rotation.z =
      Math.sin(state.clock.elapsedTime * 0.7) * 0.03;
  });

  return (
    <primitive
      ref={ref}
      object={model.scene}
      scale={2}
      position={[0, -1, 0]}
    />
  );
}

useGLTF.preload("/models/nova-one.glb");