"use client";

export default function StarField() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-20 overflow-hidden">

      {[...Array(120)].map((_, i) => (
        <span
          key={i}
          className="absolute h-[2px] w-[2px] rounded-full bg-white animate-pulse"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            opacity: Math.random() * 0.8 + 0.2,
            animationDelay: `${Math.random() * 6}s`,
            animationDuration: `${2 + Math.random() * 4}s`,
          }}
        />
      ))}

    </div>
  );
}