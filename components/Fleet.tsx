"use client";

import { motion } from "framer-motion";
import Section from "@/components/ui/Section";
import SectionTitle from "@/components/ui/SectionTitle";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import RocketShowcase from "@/components/RocketShowcase";

const specs = [
  { label: "Payload", value: "28,000 kg" },
  { label: "Height", value: "71 m" },
  { label: "Stages", value: "2" },
  { label: "Recovery", value: "100%" },
];

export default function Fleet() {
  return (
    <Section id="fleet" className="bg-[#010611]">

      <SectionTitle
        eyebrow="Fleet"
        title="Built for"
        highlight="Every Mission"
        description="Our next-generation launch vehicles combine autonomous flight, reusable systems, and high-efficiency propulsion to enable the future of orbital transportation."
      />

      <div className="grid items-center gap-20 lg:grid-cols-2">

        {/* Rocket Preview */}

        <motion.div
          initial={{ opacity: 0, x: -80 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: .8 }}
          className="flex justify-center"
        >

          <Card className="relative flex h-[620px] w-full max-w-md items-center justify-center overflow-hidden">

            <div className="absolute h-[420px] w-[220px] rounded-full bg-cyan-400/20 blur-[120px]" />

            <div className="relative text-center">

              <RocketShowcase />

            </div>

          </Card>

        </motion.div>

        {/* Details */}

        <motion.div
          initial={{ opacity: 0, x: 80 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: .8 }}
        >

          <p className="uppercase tracking-[0.35em] text-cyan-400 text-sm">
            Nova One
          </p>

          <h3 className="mt-4 text-5xl font-black text-white">
            Reusable
            <span className="block text-cyan-400">
              Orbital Vehicle
            </span>
          </h3>

          <p className="mt-8 text-lg leading-8 text-slate-400">
            Designed for rapid turnaround, autonomous landing,
            and precision orbital deployment while minimizing
            operational costs.
          </p>

          <div className="mt-12 grid grid-cols-2 gap-6">

            {specs.map((item) => (

              <Card
                key={item.label}
                className="p-6"
              >
                <p className="text-sm uppercase tracking-widest text-slate-500">
                  {item.label}
                </p>

                <h4 className="mt-3 text-3xl font-bold text-white">
                  {item.value}
                </h4>

              </Card>

            ))}

          </div>

          <div className="mt-12">

            <Button>
              Explore Vehicle 
            </Button>

          </div>

        </motion.div>

      </div>

    </Section>
  );
}