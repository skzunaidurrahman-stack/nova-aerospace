"use client";

import { motion } from "framer-motion";

const links = [
  "Technology",
  "Fleet",
  "Timeline",
  "Mission",
  "Contact",
];

export default function NavLinks() {
  return (
    <div className="hidden items-center gap-10 lg:flex">
      {links.map((link) => (
        <motion.a
          key={link}
          href={`#${link.toLowerCase()}`}
          whileHover={{ y: -2 }}
          className="group relative text-sm font-medium text-slate-300 transition-colors hover:text-white"
        >
          {link}

          <span className="absolute -bottom-2 left-0 h-[2px] w-0 bg-cyan-400 transition-all duration-300 group-hover:w-full" />
        </motion.a>
      ))}
    </div>
  );
}