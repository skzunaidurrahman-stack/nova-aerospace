"use client";

import { motion } from "framer-motion";

export default function Logo() {
  return (
    <motion.a
      href="#hero"
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.98 }}
      className="group flex items-center gap-3"
    >
      {/* Orbital Mark */}
      <div className="relative flex h-11 w-11 items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{
            duration: 14,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute inset-0 rounded-full border border-cyan-400/40"
        />

        <div className="h-3 w-3 rounded-full bg-cyan-400 shadow-[0_0_18px_#22d3ee]" />

        <motion.div
          animate={{ rotate: -360 }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute h-11 w-11"
        >
          <div className="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 rounded-full bg-white" />
        </motion.div>
      </div>

      {/* Text */}
      <div className="leading-none">
        <h2 className="font-space text-xl font-bold tracking-[0.12em] text-white">
          NOVA
        </h2>

        <p className="mt-1 text-[10px] uppercase tracking-[0.45em] text-slate-400">
          Aerospace
        </p>
      </div>
    </motion.a>
  );
}