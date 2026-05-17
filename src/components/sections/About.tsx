"use client";

import React from "react";
import { motion } from "framer-motion";

const SILKY_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const fadeIn = (delay: number) => ({
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.8, ease: SILKY_EASE, delay },
  },
});

const VIEWPORT_ONCE = { once: true, margin: "-15%" } as const;

export const About = () => {
  return (
    <section
      id="about"
      className="relative w-full min-h-[86vh] bg-[#09090B] flex items-center py-20 md:py-32 px-6 md:px-12 lg:px-20 overflow-hidden"
    >
      {/* ── EDITORIAL GRID ─��� */}
      <div className="relative z-10 w-full max-w-[1600px] mx-auto grid grid-cols-4 md:grid-cols-12 gap-8 md:gap-12 items-start">

        {/* Left Column: Eyebrow & Metadata */}
        <div className="col-span-4 md:col-span-4 flex flex-col justify-between h-full">
          <motion.div
            variants={fadeIn(0.1)}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            className="flex flex-col gap-6"
          >
            <div className="flex items-center gap-3">
              <div className="w-1.5 h-1.5 rounded-full bg-[#7A00D6]" />
              <span className="text-[10px] uppercase tracking-[0.2em] text-[#7A00D6] font-sans font-bold">
                Our Approach
              </span>
            </div>
          </motion.div>
        </div>

        {/* Right Column: Manifesto Text */}
        <div className="col-span-4 md:col-span-8 pt-8 md:pt-0">
          <motion.h2
            variants={fadeIn(0.2)}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            className="font-serif text-[clamp(2.5rem,6vw,6rem)] leading-[0.92] tracking-[-0.02em] text-[#EDEDEB] mb-12"
          >
            We build digital <br className="hidden lg:block" />
            architecture that <i className="text-[color:var(--color-text-tertiary)] italic">works.</i>
          </motion.h2>

          <motion.div
            variants={fadeIn(0.4)}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 max-w-4xl"
          >
            <p className="font-sans text-base md:text-lg leading-relaxed text-[color:var(--color-text-tertiary)]">
              We focus on the essentials. By removing unnecessary complexity, we build digital products that are clear, fast, and easy to navigate.
            </p>
            <p className="font-sans text-base md:text-lg leading-relaxed text-[color:var(--color-text-tertiary)]">
              Our studio combines <span className="text-[#7A00D6] font-medium">precision engineering</span> with functional design. We don't follow trends; we create experiences that are reliable and built to last.
            </p>
          </motion.div>

          {/* Footer Signature */}
          <motion.div
            variants={fadeIn(0.6)}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            className="mt-20 md:mt-32 pt-8 border-t border-[color:var(--color-border-hairline)] flex items-center justify-between"
          >
            <span className="text-[10px] uppercase tracking-[0.2em] text-[color:var(--color-text-metadata)]">
              Est. 2026
            </span>
            <div className="flex gap-2">
              <div className="w-1 h-1 bg-white/[0.1] rounded-full" />
              <div className="w-1 h-1 bg-white/[0.1] rounded-full" />
              <div className="w-1 h-1 bg-[#7A00D6] rounded-full" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
