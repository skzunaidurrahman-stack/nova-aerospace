"use client";

export default function BackgroundEffects() {
  return (
    <>
      {/* Top Glow */}
      <div className="pointer-events-none fixed left-1/2 top-0 -z-10 h-[700px] w-[700px] -translate-x-1/2 rounded-full bg-cyan-500/10 blur-[180px]" />

      {/* Bottom Glow */}
      <div className="pointer-events-none fixed bottom-0 right-0 -z-10 h-[600px] w-[600px] rounded-full bg-blue-500/10 blur-[160px]" />

      {/* Left Glow */}
      <div className="pointer-events-none fixed left-0 top-1/2 -z-10 h-[500px] w-[500px] -translate-y-1/2 rounded-full bg-cyan-400/5 blur-[140px]" />
    </>
  );
}