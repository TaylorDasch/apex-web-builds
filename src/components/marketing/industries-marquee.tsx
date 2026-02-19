"use client";

import { motion } from "framer-motion";

const industries = [
  "Tree Services",
  "Plumbing",
  "Concrete & Masonry",
  "Roofing",
  "HVAC",
  "Pool Services",
  "Landscaping",
  "Electrical",
  "Painting",
  "Fencing",
  "Pressure Washing",
  "Pest Control",
  "Auto Detailing",
  "Beauty & Wellness",
  "General Contractors",
];

export function IndustriesMarquee() {
  return (
    <section className="overflow-hidden border-y border-border-subtle py-5">
      <div className="relative">
        {/* Left fade */}
        <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-20 bg-gradient-to-r from-bg-primary to-transparent" />
        {/* Right fade */}
        <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-20 bg-gradient-to-l from-bg-primary to-transparent" />

        <motion.div
          className="flex w-max gap-8"
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            x: {
              duration: 30,
              repeat: Infinity,
              ease: "linear",
            },
          }}
        >
          {/* Double the items for seamless loop */}
          {[...industries, ...industries].map((industry, i) => (
            <span
              key={`${industry}-${i}`}
              className="whitespace-nowrap text-sm text-text-dim"
            >
              {industry}
              <span className="ml-8 text-accent-emerald/30">/</span>
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
