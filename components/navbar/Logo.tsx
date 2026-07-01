"use client";

import { motion } from "framer-motion";

export default function Logo() {
  return (
    <motion.div
      whileHover={{ scale: 1.04 }}
      className="flex cursor-pointer items-center gap-3"
    >
      <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-400/10 backdrop-blur-xl">
        <span className="text-xl font-bold text-cyan-400">N</span>
      </div>

      <div>
        <h1 className="font-[var(--font-space)] text-lg font-bold tracking-tight text-white">
          Nova
        </h1>

        <p className="-mt-1 text-xs uppercase tracking-[0.35em] text-slate-400">
          Aerospace
        </p>
      </div>
    </motion.div>
  );
}