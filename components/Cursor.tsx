"use client";

import { useEffect, useState } from "react";

export default function Cursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 });

  useEffect(() => {
    const move = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <>
      <div
        className="pointer-events-none fixed z-[9999] h-8 w-8 rounded-full border border-cyan-400"
        style={{
          left: pos.x - 16,
          top: pos.y - 16,
        }}
      />

      <div
        className="pointer-events-none fixed z-[9999] h-2 w-2 rounded-full bg-cyan-400"
        style={{
          left: pos.x - 4,
          top: pos.y - 4,
        }}
      />
    </>
  );
}