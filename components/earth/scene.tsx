"use client";

import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";

import EarthMesh from "./earthmesh";
import Lights from "./lights";
import Stars from "./stars";
import Atmosphere from "./atmosphere";
import Effects from "./Effects";
import CloudLayer from "./CloudLayer";

export default function Scene() {
  return (
    <Canvas
  shadows
  camera={{
    position: [0, 0, 4],
    fov: 45,
  }}
  gl={{
    alpha: true,
    antialias: true,
    powerPreference: "high-performance",
  }}
  dpr={[1, 2]}
  style={{
    background: "transparent",
  }}
>
      

      <Suspense fallback={null}>

        <Lights />

<Stars />

<Atmosphere />

<EarthMesh />

<CloudLayer />

      </Suspense>
      <Effects />
    </Canvas>
  );
}