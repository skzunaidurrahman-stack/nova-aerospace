
"use client";

import { Canvas } from "@react-three/fiber";
import { Environment, OrbitControls } from "@react-three/drei";
import RocketModel from "./RocketModel";
import Effects from "@/components/earth/Effects";

export default function RocketShowcase() {
  return (
    <div className="h-[520px] w-full overflow-hidden rounded-[40px] border border-cyan-500/20 bg-[radial-gradient(circle_at_top,rgba(34,211,238,0.18),transparent_65%),linear-gradient(to_bottom,#081322,#020617)]">

      <Canvas
        camera={{
          position: [0, 0.8, 5],
          fov: 32,
        }}
      >
        <ambientLight intensity={0.35} />

        <directionalLight
          position={[8, 8, 8]}
          intensity={3}
          color="#ffffff"
        />

        <directionalLight
          position={[-8, 3, 5]}
          intensity={1.2}
          color="#22d3ee"
        />

        <spotLight
          position={[0, 10, 10]}
          angle={0.35}
          penumbra={1}
          intensity={3}
          color="#ffffff"
        />

        <pointLight
          position={[0, -2, 3]}
          intensity={1}
          color="#22d3ee"
        />

        <Environment preset="studio" />

        <RocketModel />

        <Effects />

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          minPolarAngle={Math.PI / 2.2}
          maxPolarAngle={Math.PI / 1.8}
          rotateSpeed={0.6}
        />
      </Canvas>

    </div>
  );
}

