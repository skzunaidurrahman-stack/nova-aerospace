"use client";

import { Canvas } from "@react-three/fiber";
import { Stars } from "@react-three/drei";

export default function StarBackground() {
  return (
    <div className="fixed inset-0 -z-10">
      <Canvas camera={{ position: [0, 0, 1] }}>
        <Stars
          radius={250}
          depth={60}
          count={6000}
          factor={5}
          saturation={0}
          fade
          speed={0.5}
        />
      </Canvas>

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(34,211,238,.08),transparent_40%)]" />
    </div>
  );
}