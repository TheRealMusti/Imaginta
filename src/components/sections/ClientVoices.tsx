"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { ArrowUpRight, TrendingUp } from "lucide-react";

/* ── Constants ─────────────────────────────────────────────────────── */
const SILKY_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const TESTIMONIALS = [
  {
    quote: "Imaginta made our website work as hard as we do. Our sales tripled in just a few months.",
    metric: "3x More Sales",
    author: "Marcus T.",
    company: "Apex Climate Control",
    tag: "SALES_GROWTH"
  },
  {
    quote: "They fixed our booking system and saved us hours of work every week. The results were immediate.",
    metric: "Hours Saved",
    author: "Dr. Elena R.",
    company: "Lumina Aesthetics",
    tag: "EFFICIENCY"
  },
  {
    quote: "They helped us sell online while keeping our brand's personality. Our business grew 400% in one year.",
    metric: "4x Growth",
    author: "Sarah J.",
    company: "The Ironwood Mercantile",
    tag: "ONLINE_SALES"
  }
];

/**
 * ClientVoices - The 3D Perspective Stack
 * Simplified language for direct impact.
 */
export const ClientVoices = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((current) => (current + 1) % TESTIMONIALS.length);
    }, 7000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section 
      id="testimonials"
      className="relative w-full bg-[#09090B] h-[69vh] max-h-[69vh] flex flex-col items-center justify-center overflow-hidden perspective-[2000px]"
    >
      {/* ── Atmospheric Void ── */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#7A00D6]/[0.03] blur-[150px] rounded-full" />
        <div className="absolute inset-0 opacity-[0.02]" 
             style={{ backgroundImage: "radial-gradient(circle at 2px 2px, white 1px, transparent 0)", backgroundSize: "40px 40px" }} />
      </div>

      <div className="max-w-7xl mx-auto w-full px-6 md:px-12 relative z-10">
        
        {/* ── The 3D Perspective Stack ── */}
        <div className="relative h-[45vh] w-full flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, rotateX: -10, z: -100, filter: "blur(20px)" }}
              animate={{ opacity: 1, rotateX: 0, z: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, rotateX: 10, z: 100, filter: "blur(20px)" }}
              transition={{ duration: 1.2, ease: SILKY_EASE }}
              className="absolute inset-0 flex flex-col items-center justify-center text-center"
            >
              {/* Metric Badge */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.8 }}
                className="mb-6 px-5 py-1.5 rounded-full border border-[color:var(--color-border-accent)] bg-[color:var(--color-glass-fill)] backdrop-blur-xl"
                style={{ boxShadow: "var(--shadow-surface-bevel)" }}
              >
                <span className="font-sans text-xs md:text-sm text-[#7A00D6] tracking-[0.2em] uppercase font-bold">
                  {TESTIMONIALS[activeIndex].metric}
                </span>
              </motion.div>

              {/* Massive Quote */}
              <div className="relative mb-10 max-w-5xl">
                <motion.span 
                  className="absolute -left-12 -top-10 font-serif italic text-[10rem] text-[#7A00D6]/[0.03] select-none pointer-events-none"
                >
                  "
                </motion.span>
                <h2 className="font-serif text-3xl md:text-5xl lg:text-7xl text-[#EDEDEB] leading-[1.05] tracking-tight">
                  {TESTIMONIALS[activeIndex].quote}
                </h2>
              </div>

              {/* Attribution */}
              <div className="flex flex-col items-center gap-3">
                <div className="flex items-center gap-4">
                  <div className="h-px w-6 bg-[#7A00D6]/30" />
                  <span className="font-sans text-[11px] font-bold uppercase tracking-[0.2em] text-[color:var(--color-text-primary)]">
                    {TESTIMONIALS[activeIndex].author}
                  </span>
                  <div className="h-px w-6 bg-[#7A00D6]/30" />
                </div>
                <span className="font-serif italic text-base text-[color:var(--color-text-metadata)]">
                  {TESTIMONIALS[activeIndex].company}
                </span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* ── Vertical Navigation ── */}
        <div className="absolute right-0 top-1/2 -translate-y-1/2 hidden lg:flex flex-col gap-6">
          {TESTIMONIALS.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setActiveIndex(idx)}
              className="group relative flex items-center justify-end"
            >
              <div 
                className={cn(
                  "w-1 h-1 rounded-full transition-all duration-500",
                  idx === activeIndex ? "bg-[#7A00D6] scale-150 shadow-[0_0_10px_#7A00D6]" : "bg-white/10 group-hover:bg-white/30"
                )}
              />
            </button>
          ))}
        </div>

      </div>
    </section>
  );
};
