"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

const STRAWBERRY = "var(--color-accent, hsl(355, 35%, 65%))";

const SCENARIOS = [
  {
    id: "01",
    title: "Automated Revenue Pipelines",
    description: "Eliminate latency in your sales cycle. We engineer high-speed customer acquisition systems that capture, qualify, and secure high-intent leads instantly—operating silently in the background.",
    tag: "Capital Flow",
    impact: "94% Speed-to-Lead",
    image: "/images/use-cases/revenue-pipeline.png",
    specs: ["Instant SLA Qualified", "Asynchronous Delivery", "CRM Pipeline Sync"],
    link: "/solutions/lead-capture"
  },
  {
    id: "02",
    title: "Bespoke Delivery Portals",
    description: "Retain high-value accounts through absolute delivery transparency. We build secure, custom project portals that organize resources, automate progression logs, and eliminate email overhead completely.",
    tag: "Client Retention",
    impact: "80% Retention Lift",
    image: "/images/use-cases/delivery-portal.png",
    specs: ["Secure Client Vault", "Automated Deliveries", "Zero Email Friction"],
    link: "/blog/client-portals"
  },
  {
    id: "03",
    title: "Unified Commerce Engines",
    description: "Connect physical retail channels with high-performance digital stores. We integrate inventory frameworks and secure transactional checkouts that synchronize online volume with in-store operations seamlessly.",
    tag: "Retail Synergy",
    impact: "Zero Inventory Friction",
    image: "/images/use-cases/commerce-engine.png",
    specs: ["Real-time Inventory Sync", "Sub-Second Checkout", "Multi-Warehouse Routing"],
    link: "/blog/online-selling"
  },
];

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
      data-atmosphere="usecases"
      className="relative w-full bg-[#09090B] min-h-[86vh] lg:h-[86vh] lg:max-h-[86vh] flex flex-col items-center justify-center py-12 lg:py-0 overflow-hidden border-b border-white/[0.04]"
    >
      {/* ── Dynamic Reactive Background Glow (Lightweight & Eye-Relaxing Strawberry Rose) ── */}
      <div className="absolute inset-0 pointer-events-none z-0 transition-all duration-1000">
        <div 
          className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[700px] h-[700px] rounded-full blur-[160px] transition-all duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)]" 
          style={{
            backgroundImage: `radial-gradient(circle, var(--color-accent, hsl(355, 35%, 65%)) 0%, transparent 70%)`,
            opacity: activeIdx === 0 ? 0.015 : activeIdx === 1 ? 0.012 : 0.01
          }}
        />
      </div>

      <div className="relative z-10 w-full max-w-[1600px] mx-auto px-6 md:px-12 lg:px-20 h-full flex flex-col justify-center">
        
        {/* Header Block: Scaled & Tight */}
        <header className="mb-8 lg:mb-12 border-b border-white/[0.04] pb-6 lg:pb-8 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div className="space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="w-1.5 h-1.5 rounded-full" style={{ background: STRAWBERRY }} />
              <span className="font-sans text-[10px] uppercase tracking-[0.25em] font-semibold" style={{ color: STRAWBERRY }}>STRATEGIC SCENARIOS</span>
            </div>
            <h2 className="font-serif text-5xl md:text-7xl text-[#EDEDEB] tracking-tighter leading-none font-light">
              Strategic <span className="italic text-[#EDEDEB]/30 font-extralight">Impact.</span>
            </h2>
          </div>
          <p className="font-sans text-xs md:text-sm text-[#EDEDEB]/45 max-w-xs leading-relaxed font-light">
            Realized integrations mapping modern operational logic directly to measurable business performance.
          </p>
        </header>

        {/* Main Content: High-Scale 50/50 Split */}
        <div className="flex flex-col lg:flex-row items-stretch gap-12 lg:gap-16">
          
          {/* Left: The Ledger (50%) */}
          <div className="w-full lg:w-[50%] flex flex-col justify-center gap-2">
            {SCENARIOS.map((item, idx) => {
              const isActive = activeIdx === idx;
              
              return (
                <div key={item.id} className="flex flex-col">
                  <div
                    onMouseEnter={() => !isMobile && setActiveIdx(idx)}
                    onClick={() => isMobile && setActiveIdx(idx)}
                    className={cn(
                      "group relative py-6 lg:py-7 border-b border-white/[0.04] transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] cursor-pointer",
                      isActive ? "opacity-100" : "opacity-25"
                    )}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-6">
                        {/* Elegant leading index in Muted Strawberry */}
                        <span
                          className="font-mono text-xs tracking-wider transition-colors duration-500 font-semibold"
                          style={{ color: isActive ? STRAWBERRY : "rgba(255, 255, 255, 0.2)" }}
                        >
                          {item.id}
                        </span>
                        
                        <h3
                          className="font-serif text-xl md:text-3xl text-[#EDEDEB] tracking-tight transition-all duration-700 font-light"
                          style={{
                            color: isActive ? STRAWBERRY : "#EDEDEB",
                            transform: isActive ? "translateX(12px) scale(1.01)" : "translateX(0px)"
                          }}
                        >
                          {isActive ? <span className="italic font-normal">{item.title}</span> : item.title}
                        </h3>
                      </div>
                      
                      <Link
                        href={item.link}
                        className="transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] p-3 rounded-full border bg-white/[0.005] hover:bg-white/[0.015]"
                        style={{
                          borderColor: isActive ? "var(--color-border-accent-strong, rgba(212, 142, 146, 0.3))" : "rgba(255, 255, 255, 0.04)",
                          color: isActive ? STRAWBERRY : "rgba(255, 255, 255, 0.3)"
                        }}
                      >
                        <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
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
                          <div className="pt-6 flex flex-col gap-6 pl-12">
                            {/* Mobile Image Reveal */}
                            {isMobile && (
                              <div className="relative w-full aspect-[16/9] rounded-2xl overflow-hidden border border-white/[0.05]">
                                <Image src={item.image} alt={item.title} fill className="object-cover" />
                                <div className="absolute inset-0 bg-black/40" />
                              </div>
                            )}

                            <p className="text-[#EDEDEB]/50 text-sm md:text-base leading-relaxed max-w-xl font-sans font-light">
                              {item.description}
                            </p>

                            <div className="flex flex-wrap items-center gap-8 lg:gap-12">
                              <div className="flex flex-col">
                                <span className="font-sans text-[9px] uppercase tracking-[0.2em] font-bold mb-1" style={{ color: STRAWBERRY }}>Impact</span>
                                <span className="font-serif text-lg md:text-xl text-[#EDEDEB]/80 font-light italic">{item.impact}</span>
                              </div>
                              <div className="flex flex-col">
                                <span className="font-sans text-[9px] uppercase tracking-[0.2em] font-bold mb-1" style={{ color: STRAWBERRY }}>Infrastructure</span>
                                <div className="flex flex-wrap gap-x-4 gap-y-1">
                                  {item.specs.map((spec) => (
                                    <span key={spec} className="font-sans text-[10px] text-white/40 tracking-wide uppercase font-medium">{spec}</span>
                                  ))}
                                </div>
                              </div>
                            </div>

                            {/* Link transition indicator in Strawberry */}
                            <Link
                              href={item.link}
                              className="flex items-center gap-2 font-mono text-[9px] tracking-[0.25em] transition-colors uppercase pt-2 font-semibold"
                              style={{ color: STRAWBERRY }}
                            >
                              Explore System Framework →
                            </Link>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right: The Scaled Projection (50%) with premium double-walled frame */}
          <div className="hidden lg:flex flex-1 relative items-center justify-center h-full max-h-[55vh]">
             <div className="relative w-full h-full p-2.5 bg-white/[0.003] border border-white/[0.05] rounded-[32px] overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
                <div className="relative w-full h-full rounded-[24px] overflow-hidden border border-white/[0.04]">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeIdx}
                      initial={{ opacity: 0, scale: 1.04 }}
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
                        priority
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#09090B]/40 via-transparent to-transparent opacity-60" />
                    </motion.div>
                  </AnimatePresence>

                  {/* Subtle Indicator Trace in Strawberry Red */}
                  <div className="absolute bottom-6 left-6 right-6 flex items-center gap-4">
                     <div className="h-px flex-1 bg-white/10 overflow-hidden">
                        <motion.div 
                          initial={false}
                          animate={{ width: `${((activeIdx + 1) / SCENARIOS.length) * 100}%` }}
                          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                          className="h-full"
                          style={{ background: STRAWBERRY }}
                        />
                     </div>
                  </div>
                </div>
              </div>
          </div>

        </div>

      </div>
    </section>
  );
};
