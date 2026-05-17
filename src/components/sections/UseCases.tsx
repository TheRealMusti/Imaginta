"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

const SCENARIOS = [
  {
    id: "01",
    title: "Smart Lead Booking",
    description: "Stop missing calls and losing customers. We build systems that talk to your leads instantly, qualify them, and book appointments on your calendar automatically.",
    tag: "Save Time",
    impact: "94% Faster Response",
    image: "/images/use-cases/lead-capture.png",
    specs: ["Instant Replies", "Automatic Booking", "Works 24/7"],
    link: "/solutions/lead-capture"
  },
  {
    id: "02",
    title: "Simple Patient Booking",
    description: "Make it easy for patients to book visits without calling your front desk. We set up automatic reminders and digital forms that handle the paperwork for you.",
    tag: "Better Service",
    impact: "Zero Wait Time",
    image: "/images/use-cases/medical-ops.png",
    specs: ["Easy Portals", "Text Reminders", "No Paperwork"],
    link: "/blog/patient-booking"
  },
  {
    id: "03",
    title: "Sell Online Easily",
    description: "Get your local store online fast. We sync your shop with your website so customers can buy online and pick up in-store without any mistakes.",
    tag: "More Sales",
    impact: "Smooth Selling",
    image: "/images/use-cases/retail-sync.png",
    specs: ["Auto-Stock Sync", "Fast Checkout", "Local Pickup"],
    link: "/blog/online-selling"
  },
];

/**
 * UseCases - The Editorial Portfolio
 * 
 * A premium, clean, and highly readable layout focused on 
 * typographic excellence and photographic impact.
 */
export const UseCases = () => {
  const [activeIdx, setActiveIdx] = useState<number>(0);
  const [isMobile, setIsMobile] = useState(false);

  React.useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 1024);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  return (
    <section 
      id="scenarios"
      className="relative w-full bg-[#09090B] min-h-[86vh] lg:h-[86vh] lg:max-h-[86vh] flex flex-col items-center justify-center py-12 lg:py-0 overflow-hidden"
    >
      {/* ── Background Subtle Glow ── */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[600px] h-[600px] bg-[#7A00D6]/[0.02] blur-[180px]" />
      </div>

      <div className="relative z-10 w-full max-w-[1600px] mx-auto px-6 md:px-12 lg:px-20 h-full flex flex-col justify-center">
        
        {/* Header Block: Scaled & Tight */}
        <header className="mb-8 lg:mb-12 border-b border-[color:var(--color-border-hairline)] pb-6 lg:pb-8">
          <h2 className="font-serif text-5xl md:text-8xl text-[#EDEDEB] tracking-tighter leading-none">
            Strategic <span className="italic text-[#EDEDEB]/30">Impact.</span>
          </h2>
        </header>

        {/* Main Content: High-Scale 50/50 Split */}
        <div className="flex flex-col lg:flex-row items-stretch gap-12 lg:gap-16">
          
          {/* Left: The Ledger (50%) */}
          <div className="w-full lg:w-[50%] flex flex-col justify-center">
            {SCENARIOS.map((item, idx) => {
              const isActive = activeIdx === idx;
              
              return (
                <div key={item.id} className="flex flex-col">
                  <div
                    onMouseEnter={() => !isMobile && setActiveIdx(idx)}
                    onClick={() => isMobile && setActiveIdx(idx)}
                    className={cn(
                      "group relative py-6 lg:py-8 border-b border-[color:var(--color-border-hairline)] transition-all duration-700 ease-[0.16,1,0.3,1] cursor-pointer",
                      isActive ? "opacity-100" : "opacity-20"
                    )}
                  >
                    <div className="flex items-center justify-between">
                      <Link href={item.link} className="flex flex-col gap-2">
                        <h3 className={cn(
                          "font-serif text-2xl md:text-4xl text-[#EDEDEB] tracking-tight transition-all duration-700",
                          isActive ? "translate-x-4 italic text-[#7A00D6]" : "translate-x-0"
                        )}>
                          {item.title}
                        </h3>
                      </Link>
                      
                      <Link
                        href={item.link}
                        className={cn(
                          "transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] p-3 rounded-full border",
                          isActive
                            ? "bg-[color:var(--color-accent-dim)] border-[color:var(--color-accent)] scale-110"
                            : "border-[color:var(--color-border-hairline)] scale-100"
                        )}
                        style={{ boxShadow: "var(--shadow-surface-bevel)" }}
                      >
                        <ArrowUpRight size={18} className="text-[color:var(--color-text-secondary)]" />
                      </Link>
                    </div>

                    {/* Expanded Content Reveal */}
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
                            {/* Mobile Image Reveal */}
                            {isMobile && (
                              <div className="relative w-full aspect-[16/9] rounded-sm overflow-hidden">
                                <Image src={item.image} alt={item.title} fill className="object-cover" />
                                <div className="absolute inset-0 bg-black/40" />
                              </div>
                            )}

                            <p className="text-[color:var(--color-text-secondary)] text-sm md:text-base leading-relaxed max-w-xl font-sans">
                              {item.description}
                            </p>

                            <div className="flex flex-wrap items-center gap-8 lg:gap-12">
                              <div className="flex flex-col">
                                <span className="font-sans text-[9px] uppercase tracking-[0.2em] text-[#7A00D6] font-black mb-1">Impact</span>
                                <span className="font-serif text-xl md:text-2xl text-[#EDEDEB] italic">{item.impact}</span>
                              </div>
                              <div className="flex flex-col">
                                <span className="font-sans text-[9px] uppercase tracking-[0.2em] text-[#7A00D6] font-black mb-1">Infrastructure</span>
                                <div className="flex flex-wrap gap-x-4 gap-y-1">
                                  {item.specs.map((spec) => (
                                    <span key={spec} className="font-sans text-[10px] text-white/40 tracking-wide uppercase">{spec}</span>
                                  ))}
                                </div>
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right: The Scaled Projection (50%) */}
          <div className="hidden lg:flex flex-1 relative items-center justify-center h-full max-h-[55vh]">
             <div className="relative w-full h-full rounded-sm overflow-hidden border border-[color:var(--color-border-hairline)]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeIdx}
                    initial={{ opacity: 0, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={SCENARIOS[activeIdx].image}
                      alt={SCENARIOS[activeIdx].title}
                      fill
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#09090B]/40 via-transparent to-transparent" />
                  </motion.div>
                </AnimatePresence>

                {/* Subtle Indicator Trace */}
                <div className="absolute bottom-6 left-6 right-6 flex items-center gap-4">
                   <div className="h-px flex-1 bg-white/10 overflow-hidden">
                      <motion.div 
                        initial={false}
                        animate={{ width: `${((activeIdx + 1) / SCENARIOS.length) * 100}%` }}
                        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                        className="h-full bg-[#7A00D6]"
                      />
                   </div>
                </div>
             </div>
          </div>

        </div>

      </div>
    </section>
  );
};
