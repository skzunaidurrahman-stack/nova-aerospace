"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

import Logo from "./Logo";
import NavLink from "./ui/NavLink";
import Button from "./ui/Button";
import { Menu } from "lucide-react";
import MobileMenu from "./MobileMenu";
export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };

    window.addEventListener("scroll", handleScroll);

    return () =>
      window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.header
      initial={{
        y: -80,
        opacity: 0,
      }}
      animate={{
        y: 0,
        opacity: 1,
      }}
      transition={{
        duration: 0.8,
      }}
      className="
        fixed
        left-0
        top-0
        z-50
        w-full
        px-6
        py-5
      "
    >
      <div
        className={`
          mx-auto
          flex
          max-w-7xl
          items-center
          justify-between
          rounded-full
          border
          px-8
          transition-all
          duration-500

          ${
            scrolled
              ? "border-white/10 bg-black/40 py-4 shadow-2xl backdrop-blur-2xl"
              : "border-transparent bg-transparent py-5"
          }
        `}
      >
        <Logo />

        <nav className="hidden items-center gap-10 lg:flex">
          <NavLink href="#hero">Home</NavLink>

          <NavLink href="#technology">
            Technology
          </NavLink>

          <NavLink href="#fleet">
            Fleet
          </NavLink>

          <NavLink href="#stats">
            Stats
          </NavLink>

          <NavLink href="#timeline">
            Timeline
          </NavLink>
        </nav>

        <div className="hidden lg:block">
          <button
  onClick={() => setMobileOpen(true)}
  className="
    lg:hidden
    text-white
  "
>
  <Menu size={30} />
</button>
          <Button>
            Launch Mission
          </Button>
        </div>
      </div>
      <MobileMenu
  open={mobileOpen}
  onClose={() => setMobileOpen(false)}
/>
    </motion.header>
  );
}