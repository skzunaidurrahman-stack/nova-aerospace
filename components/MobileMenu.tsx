"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import NavLink from "./ui/NavLink";

interface Props {
  open: boolean;
  onClose: () => void;
}

export default function MobileMenu({
  open,
  onClose,
}: Props) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="
            fixed
            inset-0
            z-[100]
            bg-[#020617]/90
            backdrop-blur-2xl
          "
        >
          <button
            onClick={onClose}
            className="absolute right-8 top-8 text-white"
          >
            <X size={34} />
          </button>

          <motion.div
            initial={{ y: 40 }}
            animate={{ y: 0 }}
            exit={{ y: 40 }}
            transition={{ duration: .4 }}
            className="
              flex
              h-full
              flex-col
              items-center
              justify-center
              gap-10
            "
          >
            <NavLink href="#hero">Home</NavLink>
            <NavLink href="#technology">Technology</NavLink>
            <NavLink href="#fleet">Fleet</NavLink>
            <NavLink href="#stats">Stats</NavLink>
            <NavLink href="#timeline">Timeline</NavLink>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}