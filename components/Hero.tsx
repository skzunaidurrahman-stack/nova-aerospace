"use client";

import Earth from "./earth/earth";
import { motion } from "framer-motion";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import Glow from "@/components/ui/Glow";
export default function Hero() {
  return (
    <section
  id="hero"
  className="relative flex min-h-screen items-center overflow-hidden bg-[#020617] pt-24"
>
      {/* Background Glow */}
      {/* Background Layers */}

<div className="absolute inset-0 -z-20 bg-[#020617]" />

<div
  className="
    absolute
    inset-0
    -z-10
    bg-[radial-gradient(circle_at_75%_40%,rgba(34,211,238,.18),transparent_35%)]
  "
/>

<Glow className="-right-40 top-1/2 h-[800px] w-[800px] -translate-y-1/2 opacity-80" />

<Glow className="-left-40 bottom-0 h-[700px] w-[700px] bg-blue-500/15 opacity-60" />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-16 px-6 lg:grid-cols-2 lg:px-8">
        {/* Left Side */}
        <div>
          <Badge>
  Next Generation Aerospace
</Badge>

          <h1
  className="
    font-space
    text-[3.6rem]
    font-bold
    leading-[0.9]
    tracking-[-0.05em]
    text-white
    md:text-[5rem]
    lg:text-[6.8rem]
  "
>
  Engineering

  <span className="block bg-gradient-to-r from-cyan-300 via-cyan-400 to-blue-500 bg-clip-text text-transparent">
    Tomorrow
  </span>

  <span className="block">
    Beyond Earth
  </span>
</h1>
<motion.h1
  initial={{ opacity: 0, y: 40 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{
    duration: 0.9,
    ease: "easeOut",
  }}
  className="
    font-space
    text-[3.6rem]
    font-bold
    leading-[0.9]
    tracking-[-0.05em]
    text-white
    md:text-[5rem]
    lg:text-[6.8rem]
  "
>

</motion.h1>

          <p
  className="
    mt-10
    max-w-2xl
    text-xl
    leading-9
    text-slate-300
  "
>
            Building reusable launch systems, orbital stations, autonomous
            spacecraft, and deep-space exploration technologies for humanity's
            future.
          </p>
          <motion.p
  initial={{ opacity: 0, y: 30 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{
    delay: 0.25,
    duration: 0.8,
  }}
   className="
    mt-10
    max-w-2xl
    text-xl
    leading-9
    text-slate-300
  "
>

</motion.p>
          <div className="mt-12 flex flex-wrap items-center gap-6">
            <Button>
              Explore Missions
            </Button>

            <Button variant="secondary">
              Learn More
            </Button>
          </div>
        </div>

        {/* Right Side */}
        <div className="relative flex h-[650px] items-center justify-center">

  <div
    className="
      absolute
      h-[700px]
      w-[700px]
      rounded-full
      bg-cyan-500/10
      blur-[140px]
    "
  />

  <Earth />

</div>
      </div>
    </section>
  );
}