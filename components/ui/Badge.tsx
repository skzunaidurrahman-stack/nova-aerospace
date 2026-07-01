"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface BadgeProps {
  children: ReactNode;
  glow?: boolean;
  className?: string;
}

export default function Badge({
  children,
  glow = true,
  className = "",
}: BadgeProps) {
  return (
    <motion.div
      whileHover={{
        scale: 1.04,
      }}
      transition={{
        type: "spring",
        stiffness: 300,
        damping: 18,
      }}
      className={`
        inline-flex
        items-center
        rounded-full
        border
        border-cyan-400/20
        bg-white/5
        px-5
        py-2.5
        backdrop-blur-xl
        ${glow ? "shadow-[0_0_25px_rgba(34,211,238,.15)]" : ""}
        ${className}
      `}
    >
      <span
        className="
          text-[11px]
          font-medium
          uppercase
          tracking-[0.45em]
          text-cyan-300
        "
      >
        {children}
      </span>
    </motion.div>
  );
}