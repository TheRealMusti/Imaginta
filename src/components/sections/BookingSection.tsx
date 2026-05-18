"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";

const SILKY_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const BookingSection = () => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <section 
      id="booking-section"
      className="relative w-full min-h-[70vh] bg-[var(--color-void)] flex flex-col items-center justify-center text-center overflow-hidden py-24 px-6 selection:bg-white/10 selection:text-white border-b border-white/[0.01]"
    >
      {/* ── Magnetic Radial Glow Area ── */}
      <div className="absolute inset-0 pointer-events-none z-0 flex items-center justify-center">
        <div 
          className="w-[1000px] h-[1000px] rounded-full blur-[180px] opacity-[0.05] transition-all duration-[1200ms]"
          style={{ 
            background: "radial-gradient(circle, var(--color-accent) 0%, transparent 70%)",
            transform: isHovered ? "scale(1.08)" : "scale(1)"
          }}
        />
      </div>

      {/* ── Abyssal Grid lines for structural alignment ── */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="w-full h-full max-w-[1800px] mx-auto relative border-x border-white/[0.005]">
          <div className="absolute left-1/3 top-0 bottom-0 w-px bg-white/[0.003] hidden lg:block" />
          <div className="absolute left-2/3 top-0 bottom-0 w-px bg-white/[0.003] hidden lg:block" />
        </div>
      </div>

      {/* ── Main Conversion Card Content ── */}
      <div className="relative z-10 max-w-4xl mx-auto space-y-8 flex flex-col items-center justify-center">
        
        {/* The Kicker */}
        <motion.span 
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: SILKY_EASE }}
          className="block font-sans text-[10px] font-bold tracking-[0.2em] text-[var(--color-text-tertiary)] uppercase"
        >
          NEXT STEPS
        </motion.span>

        {/* The Hook (Headline) */}
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.0, ease: SILKY_EASE, delay: 0.1 }}
          className="font-serif text-5xl md:text-7xl lg:text-[5.5rem] text-white tracking-tighter leading-[1.05] font-light max-w-3xl"
        >
          Less friction. <br />
          <span className="italic font-normal text-white/90">More momentum.</span>
        </motion.h2>

        {/* The Rhythm (Subtext Simplified) */}
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: SILKY_EASE, delay: 0.2 }}
          className="font-sans text-base md:text-lg lg:text-xl text-[var(--color-text-secondary)] leading-relaxed font-light max-w-2xl mx-auto"
        >
          We build websites and digital systems that actually work. Book a free 30-minute consultation call with us to discuss your project. No pressure, no sales pitch—just a friendly chat about your next steps.
        </motion.p>

        {/* ── Booking Portal Button ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, ease: SILKY_EASE, delay: 0.3 }}
          className="pt-6 w-full flex justify-center"
        >
          <Link href="/booking" className="inline-block w-full sm:w-auto">
            <motion.button
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
              animate={{
                scale: isHovered ? 1.02 : 1,
                borderColor: isHovered 
                  ? "var(--color-accent)" 
                  : "color-mix(in srgb, var(--color-accent) 40%, transparent)",
                backgroundColor: isHovered 
                  ? "color-mix(in srgb, var(--color-accent) 8%, transparent)" 
                  : "color-mix(in srgb, var(--color-accent) 5%, transparent)",
                boxShadow: isHovered 
                  ? "inset 0 0 25px color-mix(in srgb, var(--color-accent) 20%, transparent), 0 10px 40px color-mix(in srgb, var(--color-accent) 12%, transparent)"
                  : "inset 0 0 0px transparent, 0 0 0px transparent"
              }}
              transition={{ duration: 0.8, ease: SILKY_EASE }}
              className="w-full sm:w-auto rounded-full py-6 px-12 text-center text-xl font-light text-white tracking-wide border cursor-pointer select-none font-sans"
            >
              Book Your Free Consultation Call
            </motion.button>
          </Link>
        </motion.div>

      </div>
    </section>
  );
};
