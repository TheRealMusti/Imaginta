"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const SILKY_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const fadeIn = (delay: number) => ({
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.8, ease: SILKY_EASE, delay },
  },
});

export default function Hero() {
  return (
    <section
      id="home"
      className="relative w-full min-h-screen bg-transparent overflow-hidden flex items-center pt-24 md:pt-0"
    >
      <div className="relative z-10 w-full px-6 md:px-12 lg:px-20 mx-auto max-w-[1600px] flex flex-col justify-center h-full">

        {/* Hero Typography */}
        <motion.div
          variants={fadeIn(0.2)}
          initial="hidden"
          animate="visible"
          className="max-w-[95vw] md:max-w-7xl"
        >
          <h1
            className="font-serif leading-[0.82] tracking-[-0.03em] text-[#EDEDEB]"
            style={{ fontSize: "clamp(3.5rem, 9.5vw, 13rem)" }}
          >
            <span className="block pb-4 md:pb-6">
              The New
            </span>
            <span className="block pb-4 md:pb-6 flex flex-wrap items-center gap-x-4 md:gap-x-10">
              <em className="text-[#7A00D6] font-light not-italic">Architecture</em>
              <span className="font-light">.</span>
            </span>
          </h1>
        </motion.div>

        {/* Footer Content */}
        <motion.div
          variants={fadeIn(0.4)}
          initial="hidden"
          animate="visible"
          className="mt-20 md:mt-32 grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16 items-end border-t border-[color:var(--color-border-hairline)] pt-10 md:pt-16"
        >
          {/* Subheadline */}
          <div className="md:col-span-6 lg:col-span-5">
            <p className="text-lg md:text-2xl text-[color:var(--color-text-tertiary)] leading-relaxed font-light">
              Designing products, powering ecosystems — building premium infrastructure for brands that shape culture.
            </p>
          </div>

          {/* Call to Action */}
          <div className="md:col-span-6 lg:col-span-7 flex md:justify-end">
            <a
              href="#contact"
              className="group flex items-center gap-8 text-[color:var(--color-text-secondary)] hover:text-[color:var(--color-text-primary)] transition-colors duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
            >
              <div className="flex flex-col items-end">
                <span className="font-sans uppercase tracking-[0.2em] text-xs md:text-sm relative font-bold">
                  Start a Project
                  <span className="absolute -bottom-2 left-0 w-0 h-[1px] bg-[#7A00D6] transition-all duration-500 group-hover:w-full" />
                </span>
              </div>
              <div className="w-16 h-16 md:w-20 md:h-20 rounded-full border border-[color:var(--color-border-accent-strong)] flex items-center justify-center group-hover:border-[color:var(--color-accent)] group-hover:bg-[color:var(--color-accent-dim)] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]" style={{ boxShadow: "var(--shadow-surface-bevel)" }}>
                <ArrowUpRight size={24} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
              </div>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
