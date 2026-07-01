"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { ReactNode } from "react";

interface ButtonProps {
  children: ReactNode;
  variant?: "primary" | "secondary";
  className?: string;
}

export default function Button({
  children,
  variant = "primary",
  className = "",
}: ButtonProps) {
  const primary =
    "bg-cyan-400 text-slate-950 hover:bg-cyan-300";

  const secondary =
    "border border-white/15 bg-white/5 text-white hover:bg-white/10";

  return (
    <motion.button
      whileHover={{
        scale: 1.04,
        y: -2,
      }}
      whileTap={{
        scale: 0.98,
      }}
      transition={{
        type: "spring",
        stiffness: 260,
        damping: 18,
      }}
      className={`
        group
        inline-flex
        items-center
        gap-3
        rounded-full
        px-8
        py-4
        font-semibold
        tracking-wide
        backdrop-blur-xl
        transition-all
        duration-300
        shadow-[0_0_30px_rgba(34,211,238,.12)]
        ${variant === "primary" ? primary : secondary}
        ${className}
      `}
    >
      {children}

      <ArrowRight
        size={18}
        className="
          transition-transform
          duration-300
          group-hover:translate-x-1
        "
      />
    </motion.button>
  );
}