"use client";

import { Points, PointMaterial } from "@react-three/drei";
import { useMemo } from "react";

export default function Stars() {
  const positions = useMemo(() => {
    const count = 10000;
    const array = new Float32Array(count * 3);

    for (let i = 0; i < count * 3; i++) {
      array[i] = (Math.random() - 0.5) * 120;
    }

    return array;
  }, []);

  return (
    <Points
      positions={positions}
      stride={3}
      frustumCulled
    >
      <PointMaterial
        transparent
        color="#ffffff"
        size={0.035}
        sizeAttenuation
        depthWrite={false}
      />
    </Points>
   
  );
}