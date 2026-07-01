"use client";

import { motion } from "framer-motion";

const missions = [
  {
    year: "2026",
    title: "Nova One Prototype",
    description:
      "The first reusable launch vehicle built for rapid testing and autonomous flight.",
  },
  {
    year: "2028",
    title: "Orbital Demonstration",
    description:
      "Successful orbital insertion with full booster recovery and AI-guided landing.",
  },
  {
    year: "2032",
    title: "Lunar Cargo Network",
    description:
      "Establishing reliable cargo transport between Earth and the Moon.",
  },
  {
    year: "2038",
    title: "Mars Infrastructure",
    description:
      "Deploying modular habitats and autonomous construction systems on Mars.",
  },
];

export default function MissionTimeline() {
  return (
    <section className="relative bg-[#020817] py-32 px-6">
      <div className="mx-auto max-w-6xl">

        <div className="mb-24 text-center">
          <p className="mb-4 uppercase tracking-[0.4em] text-cyan-400 text-sm">
            Roadmap
          </p>

          <h2 className="text-5xl md:text-6xl font-black text-white">
            Mission Timeline
          </h2>

          <p className="mx-auto mt-8 max-w-3xl text-slate-400 text-lg">
            Every milestone moves humanity one step closer to becoming a
            multi-planetary civilization.
          </p>
        </div>

        <div className="relative">

          <div className="absolute left-1/2 top-0 h-full w-[2px] -translate-x-1/2 bg-cyan-500/30" />

          {missions.map((mission, index) => (

            <motion.div
              key={mission.year}
              initial={{
                opacity: 0,
                x: index % 2 === 0 ? -80 : 80,
              }}
              whileInView={{
                opacity: 1,
                x: 0,
              }}
              viewport={{ once: true }}
              transition={{
                duration: 0.7,
              }}
              className={`mb-20 flex ${
                index % 2 === 0
                  ? "justify-start"
                  : "justify-end"
              }`}
            >

              <div className="w-full md:w-[45%] rounded-3xl border border-cyan-500/20 bg-white/5 backdrop-blur-xl p-8">

                <p className="text-cyan-400 font-bold text-lg">
                  {mission.year}
                </p>

                <h3 className="mt-2 text-3xl font-bold text-white">
                  {mission.title}
                </h3>

                <p className="mt-4 leading-8 text-slate-400">
                  {mission.description}
                </p>

              </div>

            </motion.div>

          ))}

        </div>

      </div>
    </section>
  );
}