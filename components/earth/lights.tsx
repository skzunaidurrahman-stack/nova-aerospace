"use client";

export default function Lights() {
  return (
    <>
      <ambientLight intensity={0.18} />

      {/* Main Sun */}
      <directionalLight
        position={[6, 2, 5]}
        intensity={3.5}
        color="#ffffff"
      />

      {/* Blue fill light */}
      <directionalLight
        position={[-5, -2, -5]}
        intensity={0.8}
        color="#4fd8ff"
      />

      {/* Rim light */}
      <pointLight
        position={[0, 0, -5]}
        intensity={1.2}
        color="#22d3ee"
      />
    </>
  );
}