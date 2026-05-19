"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

const TURQUOISE_BLUSH = "var(--color-accent, hsl(172, 22%, 60%))";

const STEPS = [
  {
    id: "01",
    title: "We listen first",
    subtitle: "Your goals, your customers, your market",
    description: "Before anything else we learn about your business, your customers, and what success actually looks like for you. One honest conversation usually tells us everything we need.",
    tags: ["Your goals", "Your customers", "Your market"]
  },
  {
    id: "02",
    title: "We show you the vision",
    subtitle: "Brand concepts, design mockups, your feedback",
    description: "We design what your brand or website could look like and present it clearly. You give feedback, we refine. Nothing gets built until you are genuinely excited about what you see.",
    tags: ["Brand concepts", "Design mockups", "Your feedback"]
  },
  {
    id: "03",
    title: "We build it properly",
    subtitle: "Weekly updates, quality testing, full build",
    description: "We turn approved designs into a real, working product. You see progress every week — not a big reveal after months of silence. We handle all the technical complexity.",
    tags: ["Weekly updates", "Quality testing", "Full build"]
  },
  {
    id: "04",
    title: "We launch together — and stay",
    subtitle: "Full deployment, ongoing support, growth planning",
    description: "Launch day is handled end to end. And then we stay. Unlike agencies that disappear after the invoice, we check in regularly, improve what is working, and plan what comes next.",
    tags: ["Full deployment", "Ongoing support", "Growth planning"]
  },
];

/**
 * Process - The Strategic Axis
 * 
 * A high-fidelity, vertical timeline section focused on architectural 
 * typography and frictionless interaction.
 */
export const Process = () => {
  const [activeIdx, setActiveIdx] = useState<number>(0);

  return (
    <section 
      id="process"
      data-atmosphere="process"
      className="relative w-full bg-[var(--color-void)] min-h-[86vh] lg:h-[86vh] lg:max-h-[86vh] flex flex-col items-center justify-center py-16 lg:py-0 overflow-hidden border-b border-white/[0.04]"
    >
      {/* ── Background Elements ── */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-full bg-gradient-to-b from-transparent via-white/[0.03] to-transparent" />
        <div className="absolute top-1/2 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/[0.02] to-transparent" />
      </div>

      <div className="relative z-10 w-full max-w-[1600px] mx-auto px-6 md:px-12 lg:px-20 h-full flex flex-col lg:flex-row items-center justify-center gap-12 lg:gap-24">
        
        {/* Left Column: Vertical Label & Header (40%) */}
        <div className="w-full lg:w-[40%] flex flex-col items-start gap-8 lg:gap-12">
          <header className="flex flex-col gap-4 lg:gap-6">
            <div className="flex items-center gap-3">
              <div className="w-1.5 h-1.5 rounded-full" style={{ background: TURQUOISE_BLUSH }} />
              <span className="font-sans text-[10px] uppercase tracking-[0.2em] font-semibold" style={{ color: TURQUOISE_BLUSH }}>How it works</span>
            </div>
            <h2 className="font-serif text-5xl md:text-7xl lg:text-8xl text-[#EDEDEB] tracking-tighter leading-none">
              Here&rsquo;s exactly what happens <br /> <span className="italic text-[#EDEDEB]/30">when you work with us.</span>
            </h2>
          </header>

          {/* Large Vertical Watermark */}
          <div className="hidden lg:block select-none pointer-events-none">
             <span className="font-serif text-[10rem] text-white/[0.015] leading-none [writing-mode:vertical-lr] rotate-180 uppercase tracking-tighter">
                Process
             </span>
          </div>
        </div>

        {/* Right Column: The Axis (60%) */}
        <div className="w-full lg:w-[60%] flex flex-col gap-2 lg:gap-4 relative">
          {STEPS.map((step, idx) => {
            const isActive = activeIdx === idx;
            
            return (
              <div 
                key={step.id}
                onMouseEnter={() => setActiveIdx(idx)}
                onClick={() => setActiveIdx(idx)}
                className="group relative flex flex-col cursor-pointer"
              >
                {/* Step Row */}
                <div className={cn(
                  "relative py-6 lg:py-8 border-b border-[color:var(--color-border-hairline)] transition-all duration-700 ease-[0.16,1,0.3,1]",
                  isActive ? "opacity-100" : "opacity-15"
                )}>
                  <div className="flex items-center gap-8 lg:gap-12">
                     <h3 
                       className={cn(
                         "font-serif text-2xl md:text-4xl lg:text-5xl tracking-tight transition-all duration-700",
                         isActive ? "translate-x-4 italic font-normal" : "translate-x-0"
                       )}
                       style={{ color: isActive ? TURQUOISE_BLUSH : "#EDEDEB" }}
                     >
                       {step.title}
                     </h3>
                  </div>

                  {/* Expanded Reveal */}
                  <AnimatePresence>
                    {isActive && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="pt-6 flex flex-col gap-6">
                           <p className="text-[color:var(--color-text-tertiary)] text-sm md:text-base font-light leading-relaxed max-w-lg">
                             {step.description}
                           </p>
                           
                           <div className="flex flex-wrap gap-3">
                             {step.tags.map((tag) => (
                               <span
                                 key={tag}
                                 className="px-3 py-1 border border-white/[0.06] bg-white/[0.005] text-[color:var(--color-text-metadata)] font-sans text-[8px] uppercase tracking-[0.2em]"
                                 style={{ boxShadow: "inset 0 1px 0 0 rgba(255, 255, 255, 0.01)" }}
                               >
                                 {tag}
                               </span>
                             ))}
                           </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Animated Axis Line (Vertical) */}
                {idx < STEPS.length - 1 && (
                  <div className="absolute left-[12px] top-[100%] h-4 w-px bg-white/[0.05] z-0" />
                )}
              </div>
            );
          })}

          {/* Background Highlight Shadow */}
          <div 
            className="absolute -left-10 lg:-left-20 top-0 bottom-0 w-px pointer-events-none" 
            style={{ backgroundImage: `linear-gradient(to bottom, transparent, var(--color-accent-glow, hsl(var(--hue-accent) var(--sat-accent) var(--l-accent) / 0.08)), transparent)` }}
          />
        </div>

      </div>
    </section>
  );
};
