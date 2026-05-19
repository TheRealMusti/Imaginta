"use client";

import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const WARM_VIOLET = "var(--color-accent, hsl(270, 22%, 62%))";

const PILLARS = [
  {
    label: "100% Reliability",
    description: "Your business never sleeps. We ensure your website is always online and ready to serve your customers."
  },
  {
    label: "Safe & Secure",
    description: "Every day, we take a full snapshot of your data. If anything ever goes wrong, we can restore it in minutes."
  },
  {
    label: "Global Speed",
    description: "We use high-performance servers around the world to make sure your site loads instantly for everyone."
  }
];

/**
 * Hosting - The Engine Room
 */
export const Hosting = () => {
  return (
    <section 
      id="hosting"
      className="relative w-full bg-[var(--color-void)] min-h-[86vh] lg:h-[86vh] lg:max-h-[86vh] flex flex-col items-center justify-center py-24 lg:py-0 overflow-hidden border-b border-white/[0.04]"
    >
      {/* ── Background Detail ── */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/[0.03] to-transparent" />
      </div>

      <div className="relative z-10 w-full max-w-[1600px] mx-auto px-6 md:px-12 lg:px-20 h-full flex flex-col lg:flex-row items-center gap-20">
        
        {/* Left Column: The "Engine Core" Visual (50%) */}
        <div className="w-full lg:w-[50%] relative flex flex-col justify-center">
           <h2 className="font-serif text-6xl md:text-8xl text-[#EDEDEB] tracking-tighter leading-none mb-12 lg:mb-16">
             Always Online. <br />
             <span className="italic text-[#EDEDEB]/30">Always Ready.</span>
           </h2>

           {/* The Visual Engine */}
           <div className="relative w-full h-[300px] flex items-center justify-start">
              <div 
                className="absolute left-0 w-[400px] h-[400px] blur-[100px] rounded-full pointer-events-none" 
                style={{
                  backgroundImage: `radial-gradient(circle, var(--color-accent, hsl(270, 22%, 62%)) 0%, transparent 70%)`,
                  opacity: 0.012
                }}
              />
              
              <div className="relative flex flex-col gap-12 w-full">
                {[...Array(3)].map((_, i) => (
                  <div key={i} className="relative flex items-center gap-6">
                    <div className="w-2 h-2 rounded-full border" style={{ borderColor: "var(--color-border-accent, hsl(var(--hue-accent) var(--sat-accent) var(--l-accent) / 0.3))" }} />
                    <div className="h-px flex-1" style={{ backgroundImage: `linear-gradient(to right, var(--color-accent-mid, hsl(var(--hue-accent) var(--sat-accent) var(--l-accent) / 0.15)), transparent)` }} />
                    <motion.div 
                      animate={{ 
                        opacity: [0.1, 0.5, 0.1],
                        x: [0, 100, 200]
                      }}
                      transition={{ 
                        duration: 3, 
                        repeat: Infinity, 
                        delay: i * 0.8,
                        ease: "linear"
                      }}
                      className="absolute left-8 w-12 h-px"
                      style={{ backgroundColor: WARM_VIOLET }}
                    />
                  </div>
                ))}
              </div>
           </div>
        </div>

        {/* Right Column: The Strategic Pillars (50%) */}
        <div className="w-full lg:w-[50%] flex flex-col gap-6 lg:gap-8">
           {PILLARS.map((pillar, idx) => (
             <motion.div
                key={pillar.label}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="group relative p-8 lg:p-10 bg-white/[0.005] backdrop-blur-xl border border-white/[0.04] transition-all duration-700 overflow-hidden rounded-2xl"
                style={{
                  boxShadow: "inset 0 1px 0 0 rgba(255, 255, 255, 0.015)"
                }}
             >
                <div className="relative z-10 flex flex-col gap-4">
                  <span className="font-sans text-[11px] font-bold tracking-widest" style={{ color: WARM_VIOLET }}>
                    {pillar.label}
                  </span>
                  <p className="text-[color:var(--color-text-tertiary)] text-lg leading-relaxed font-light max-w-md font-sans">
                    {pillar.description}
                  </p>
                </div>

                {/* Subtle Hover Glow */}
                <div 
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" 
                  style={{ backgroundColor: "var(--color-accent-glow, hsl(var(--hue-accent) var(--sat-accent) var(--l-accent) / 0.015))" }}
                />
             </motion.div>
           ))}
        </div>

      </div>
    </section>
  );
};
