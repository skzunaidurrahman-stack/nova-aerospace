"use client";

import { motion } from "framer-motion";

export default function Mission() {
  return (
    <section id="mission" className="py-32">
      <div className="container grid items-center gap-16 lg:grid-cols-2">

        <motion.div
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <p className="uppercase tracking-[0.4em] text-cyan-400">
            Our Mission
          </p>

          <h2 className="mt-5 text-5xl font-black">
            Making Humanity
            <span className="text-cyan-400"> Multi-Planetary.</span>
          </h2>

          <p className="mt-8 leading-9 text-gray-400">
            Nova Aerospace develops reusable launch systems,
            orbital habitats, autonomous spacecraft, and advanced
            propulsion technologies that make deep-space exploration
            affordable and sustainable.
          </p>

          <button className="mt-10 rounded-full bg-cyan-400 px-8 py-4 font-semibold text-black hover:scale-105 transition">
            Discover Our Vision
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="rounded-[40px] border border-white/10 bg-gradient-to-br from-cyan-500/10 to-transparent p-16 backdrop-blur-xl"
        >
          <div className="space-y-8">
            <div>
              <h3 className="text-4xl font-black text-cyan-400">2026</h3>
              <p className="text-gray-400">Company Founded</p>
            </div>

            <div>
              <h3 className="text-4xl font-black text-cyan-400">2030</h3>
              <p className="text-gray-400">Reusable Rocket Fleet</p>
            </div>

            <div>
              <h3 className="text-4xl font-black text-cyan-400">2035</h3>
              <p className="text-gray-400">Mars Demonstration Mission</p>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}