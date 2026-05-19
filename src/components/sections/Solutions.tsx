"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ShoppingBag, Monitor, Cpu, Cloud, BarChart3, TrendingUp, ArrowUpRight } from "lucide-react";

interface SolutionItem {
  id: string;
  isSpacer?: boolean;
  icon?: React.ComponentType<any>;
  eyebrow: string;
  title: string;
  description: string;
  metric: string;
  metricLabel: string;
  details?: string[];
}

// Dynamic active atmosphere color (morphic accent)
const ACTIVE_ACCENT = "var(--color-accent, hsl(325, 55%, 61%))";
// Authentic Imaginta Vintage Gold for tactical luxury highlights
const VINTAGE_GOLD = "#D48C5B";

const SOLUTIONS_DATA: SolutionItem[] = [
  {
    id: "system-start",
    isSpacer: true,
    eyebrow: "PROLOGUE",
    title: "System Entry",
    description: "An architectural showcase of our digital capabilities. Scroll down to scan the solutions grid.",
    metric: "00",
    metricLabel: "Ingestion Scan",
  },
  {
    id: "commerce",
    icon: ShoppingBag,
    eyebrow: "01 / TRANSACTION",
    title: "Payments",
    description: "We build clean, high-speed transactional infrastructure. To process payments and secure revenue.",
    metric: "40%+",
    metricLabel: "Payment Velocity",
    details: ["Seamless online checkouts", "PCI-compliant billing", "Automated payment channels", "Global multi-currency support"]
  },
  {
    id: "interface",
    icon: Monitor,
    eyebrow: "02 / INTERFACE",
    title: "Websites",
    description: "We design and code beautiful, high-speed web platforms. Built to establish immediate authority.",
    metric: "100%",
    metricLabel: "Core Web Vitals",
    details: ["Tailored semantic code", "SEO & metadata mastery", "Ultra-fast loading speed", "Responsive mobile layouts"]
  },
  {
    id: "growth",
    icon: Cpu,
    eyebrow: "03 / FLOW",
    title: "Systems",
    description: "We engineer quiet capture pipelines that qualify and route customer inquiries. Without manual friction.",
    metric: "65%",
    metricLabel: "Manual Reduction",
    details: ["Automated lead qualification", "Direct CRM integration", "Instant customer routing", "Clean pipeline delivery"]
  },
  {
    id: "hosting",
    icon: Cloud,
    eyebrow: "04 / STABILITY",
    title: "Hosting",
    description: "We manage fast, secure cloud infrastructure. To keep your platforms online and responsive.",
    metric: "99.99%",
    metricLabel: "Server Uptime",
    details: ["Global edge networks", "DDoS secure firewalls", "Automated daily backups", "Serverless edge routing"]
  },
  {
    id: "data",
    icon: BarChart3,
    eyebrow: "05 / METRICS",
    title: "Data",
    description: "We set up clean, real-time analytics dashboards. To track performance and guide decisions.",
    metric: "100%",
    metricLabel: "Tracking Accuracy",
    details: ["Real-time event capture", "Conversion funnel tracking", "Custom business reporting", "API-first data models"]
  },
  {
    id: "marketing",
    icon: TrendingUp,
    eyebrow: "06 / POSITION",
    title: "Growth",
    description: "We craft organic SEO and visibility architectures. To capture inbound traffic without ads.",
    metric: "3.5x",
    metricLabel: "Inbound Volume",
    details: ["Semantic search optimization", "Speed-optimized blogs", "Local discovery grids", "Custom copy systems"]
  },
  {
    id: "system-end",
    isSpacer: true,
    eyebrow: "EPILOGUE",
    title: "System Exit",
    description: "Core capabilities scanned. Resume vertical scroll to explore our client case studies and deep impact scenarios.",
    metric: "07",
    metricLabel: "Release Scan",
  }
];

export const Solutions = () => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const [translationLimit, setTranslationLimit] = useState("-64%");



  // Responsive hook to dynamically adjust the horizontal scroll limit depending on screen width
  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth;
      if (width < 640) {
        setTranslationLimit("-87%");
      } else if (width < 1024) {
        setTranslationLimit("-76%");
      } else if (width < 1440) {
        setTranslationLimit("-71%");
      } else {
        setTranslationLimit("-64%");
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Monitor the vertical scroll progress of the taller track container in the viewport
  const { scrollYProgress } = useScroll({
    target: sectionRef,
  });

  // Map vertical scroll progress to horizontal translation.
  const x = useTransform(scrollYProgress, [0, 0.82], ["0%", translationLimit]);

  return (
    /* Tall Track Container that dictates pinning scroll distance */
    <div ref={sectionRef} className="relative h-[300vh] bg-[#09090B]">
      
      {/* Sticky Fullscreen Wrapper that pins the content in place */}
      <div className="sticky top-[10vh] md:top-0 h-[80vh] md:h-screen w-full flex items-center overflow-hidden">
        
        <section
          id="solutions"
          className="relative w-full bg-transparent text-[#EDEDEB] px-6 md:px-12 lg:px-20 overflow-hidden flex items-center transition-colors duration-700"
        >
          {/* Subtle Cosmic Ambient Backlight (Morphic and Gold Harmony) */}
          <div className="absolute inset-0 pointer-events-none z-0 opacity-40">
            <div 
              className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] rounded-full blur-[130px]" 
              style={{ backgroundImage: `radial-gradient(circle, hsl(var(--hue-accent) var(--sat-accent) var(--l-accent) / 0.15) 0%, transparent 70%)` }}
            />
            <div 
              className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] rounded-full blur-[130px]" 
              style={{ backgroundImage: `radial-gradient(circle, ${VINTAGE_GOLD}12 0%, transparent 70%)` }}
            />
          </div>

          {/* Minimal Solid Divide Lines */}
          <div className="absolute inset-0 pointer-events-none z-0">
            <div className="w-full h-full max-w-[1800px] mx-auto relative border-x border-white/[0.02]">
              <div className="absolute left-1/4 top-0 bottom-0 w-px bg-white/[0.01] hidden lg:block" />
              <div className="absolute left-2/4 top-0 bottom-0 w-px bg-white/[0.01] hidden lg:block" />
              <div className="absolute left-3/4 top-0 bottom-0 w-px bg-white/[0.01] hidden lg:block" />
            </div>
          </div>

          <div className="relative z-10 w-full max-w-[1600px] mx-auto flex flex-col gap-6 md:gap-16">
            
            {/* Refined B2B Header */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 md:gap-8 items-end border-b border-white/[0.04] pb-4 md:pb-8">
              <div className="lg:col-span-8 space-y-2 md:space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: ACTIVE_ACCENT, boxShadow: `0 0 8px ${ACTIVE_ACCENT}` }} />
                  <span className="text-[9px] uppercase tracking-[0.4em] font-mono font-semibold text-white/45">
                    STUDIO CAPABILITIES
                  </span>
                </div>
                <h2 className="font-serif text-[clamp(2.2rem,5.5vw,5rem)] leading-[0.95] tracking-tight text-[#EDEDEB] font-light">
                  We build <br className="lg:hidden" />
                  what moves <em className="italic font-extralight transition-colors duration-700" style={{ color: ACTIVE_ACCENT }}>the metric.</em>
                </h2>
              </div>
              <div className="lg:col-span-4 lg:text-right">
                <p className="font-sans text-sm md:text-base text-[#EDEDEB]/45 leading-relaxed max-w-sm lg:ml-auto font-light">
                  Highly deliberate digital solutions engineered behind high-ticket operations. <span className="text-white/60">Silent. Scalable. Authoritative.</span>
                </p>
              </div>
            </div>

            {/* Scroll-Driven Horizontal Sliding Grid */}
            <div className="relative w-screen left-1/2 right-1/2 -ml-[50vw] px-6 md:px-12 lg:px-20 overflow-hidden py-4">
              
              {/* Elegant Vignette Edge-Fades */}
              <div className="absolute inset-y-0 left-0 w-16 md:w-28 bg-gradient-to-r from-[#09090B] to-transparent pointer-events-none z-20" />
              <div className="absolute inset-y-0 right-0 w-16 md:w-28 bg-gradient-to-l from-[#09090B] to-transparent pointer-events-none z-20" />

              {/* Sliding Marquee Track */}
              <motion.div 
                className="flex gap-7 w-max"
                style={{ x }}
              >
                {SOLUTIONS_DATA.map((sol, index) => {
                  
                  // REFINED EDITORIAL BOOKENDS (PROLOGUE & EPILOGUE) WITH ACCENT GOLD TONING
                  if (sol.isSpacer) {
                    const isStart = sol.id === "system-start";
                    return (
                      <motion.div
                        key={sol.id}
                        onMouseEnter={() => setHoveredIndex(index)}
                        onMouseLeave={() => setHoveredIndex(null)}
                        className="relative group flex flex-col justify-between bg-white/[0.008] backdrop-blur-md border rounded-[24px] p-6 md:p-10 w-[310px] md:w-[370px] shrink-0 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] overflow-hidden"
                        style={{
                          borderColor: hoveredIndex === index 
                            ? `${VINTAGE_GOLD}35` 
                            : "rgba(255, 255, 255, 0.04)",
                          boxShadow: hoveredIndex === index 
                            ? "inset 0 1px 0 0 rgba(255, 255, 255, 0.06)"
                            : "inset 0 1px 0 0 rgba(255, 255, 255, 0.02)",
                          background: hoveredIndex === index
                            ? "linear-gradient(to bottom, rgba(255, 255, 255, 0.015), rgba(255, 255, 255, 0.003))"
                            : "linear-gradient(to bottom, rgba(255, 255, 255, 0.008), rgba(255, 255, 255, 0.001))"
                        }}
                        whileHover={{ y: -4 }}
                      >
                        {/* Technical Dot Grid overlay */}
                        <div 
                          className="absolute inset-0 opacity-[0.01] group-hover:opacity-[0.02] transition-opacity duration-700 pointer-events-none z-0" 
                          style={{
                            backgroundImage: `radial-gradient(circle, #EDEDEB 1px, transparent 1px)`,
                            backgroundSize: "16px 16px"
                          }}
                        />
...
                        <div className="relative z-10 space-y-6 md:space-y-12">
                          {/* Elegant Gold Numeral */}
                          <span 
                            className="block font-serif text-5.5xl md:text-7.5xl group-hover:text-opacity-25 transition-all duration-700 font-extralight italic select-none"
                            style={{ 
                              color: hoveredIndex === index 
                                ? `hsl(var(--hue-accent) var(--sat-accent) var(--l-accent) / 0.18)` 
                                : `hsl(var(--hue-accent) var(--sat-accent) var(--l-accent) / 0.06)` 
                            }}
                          >
                            {sol.metric}
                          </span>

                          <div className="space-y-2 md:space-y-4">
                            <span className="block font-mono text-[9px] font-medium tracking-[0.3em] uppercase text-white/35 transition-colors group-hover:text-white/50 duration-500">
                              {sol.eyebrow}
                            </span>
                            <h3 className="font-serif text-3xl md:text-4.5xl text-[#EDEDEB]/85 group-hover:text-white tracking-tight font-light transition-colors duration-500">
                              {sol.title}
                            </h3>
                            <p className="font-sans text-sm md:text-base text-[#EDEDEB]/45 leading-relaxed font-light min-h-[48px] group-hover:text-[#EDEDEB]/55 transition-colors duration-500">
                              {sol.description}
                            </p>
                          </div>
                        </div>

                        {/* Quiet Minimal Footer */}
                        <div 
                          className="mt-6 md:mt-12 pt-4 md:pt-6 border-t border-white/[0.04] flex items-center justify-between text-[9px] font-mono transition-colors duration-500 tracking-[0.25em] uppercase font-semibold relative z-10"
                          style={{ color: hoveredIndex === index ? VINTAGE_GOLD : "rgba(255, 255, 255, 0.35)" }}
                        >
                          <span>{isStart ? "SWIPE TO BEGIN" : "CONTINUE SCROLL"}</span>
                          <motion.span
                            animate={hoveredIndex === index ? (isStart ? { x: [0, 4, 0] } : { y: [0, 4, 0] }) : {}}
                            transition={{ repeat: Infinity, duration: 1.2, ease: "easeInOut" }}
                          >
                            {isStart ? "→" : "↓"}
                          </motion.span>
                        </div>
                      </motion.div>
                    );
                  }

                  const Icon = sol.icon!;

                  // REFINED PREMIUM TWO-TONE ACCENT CAPABILITY CARD
                  return (
                    <motion.div
                      key={sol.id}
                      onMouseEnter={() => setHoveredIndex(index)}
                      onMouseLeave={() => setHoveredIndex(null)}
                      className="relative group flex flex-col justify-between bg-white/[0.008] backdrop-blur-md border rounded-[24px] p-6 md:p-10 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] cursor-pointer w-[310px] md:w-[370px] shrink-0 overflow-hidden"
                      style={{
                        borderColor: hoveredIndex === index 
                          ? "hsl(var(--hue-accent) var(--sat-accent) var(--l-accent) / 0.22)" 
                          : "rgba(255, 255, 255, 0.04)",
                        boxShadow: hoveredIndex === index 
                          ? "inset 0 1px 0 0 rgba(255, 255, 255, 0.06)"
                          : "inset 0 1px 0 0 rgba(255, 255, 255, 0.02)",
                        background: hoveredIndex === index
                          ? "linear-gradient(to bottom, rgba(255, 255, 255, 0.015), rgba(255, 255, 255, 0.003))"
                          : "linear-gradient(to bottom, rgba(255, 255, 255, 0.008), rgba(255, 255, 255, 0.001))"
                      }}
                      whileHover={{ y: -4 }}
                    >
                      {/* Technical Dot Grid overlay */}
                      <div 
                        className="absolute inset-0 opacity-[0.01] group-hover:opacity-[0.02] transition-opacity duration-700 pointer-events-none z-0" 
                        style={{
                          backgroundImage: `radial-gradient(circle, #EDEDEB 1px, transparent 1px)`,
                          backgroundSize: "16px 16px"
                        }}
                      />



                      <div className="relative z-10 space-y-6 md:space-y-10">
                        {/* Card Head */}
                        <div className="flex items-start justify-between">
                          {/* Outline Icon box */}
                          <div 
                            className="p-3.5 rounded-xl bg-gradient-to-br from-white/[0.02] to-transparent border border-white/[0.04] transition-all duration-500 group-hover:scale-105 group-hover:border-[var(--color-border-accent)]"
                            style={{
                              color: hoveredIndex === index ? ACTIVE_ACCENT : "rgba(255, 255, 255, 0.35)",
                              boxShadow: "none"
                            }}
                          >
                            <Icon className="w-5 h-5 stroke-[1.25]" />
                          </div>
                          
                          {/* Gold Metric Headline */}
                          <div className="text-right">
                            <span 
                              className="block font-serif text-4.5xl md:text-5.5xl font-extralight tracking-tighter transition-colors duration-500"
                              style={{ color: hoveredIndex === index ? VINTAGE_GOLD : "rgba(255, 255, 255, 0.55)" }}
                            >
                              {sol.metric}
                            </span>
                            <span className="block text-[8px] font-mono tracking-[0.25em] uppercase text-[#EDEDEB]/30 mt-1.5 transition-colors group-hover:text-white/40">
                              {sol.metricLabel}
                            </span>
                          </div>
                        </div>

                        {/* Card Content */}
                        <div className="space-y-2 md:space-y-4">
                          <span className="block font-mono text-[9px] font-semibold tracking-[0.3em] uppercase transition-colors" style={{ color: hoveredIndex === index ? ACTIVE_ACCENT : "rgba(255, 255, 255, 0.3)" }}>
                            {sol.eyebrow}
                          </span>
                          <h3 className="font-serif text-2xl md:text-3xl text-white/90 group-hover:text-white tracking-tight font-light transition-all duration-500 group-hover:translate-x-0.5">
                            {sol.title}
                          </h3>
                          <p className="font-sans text-sm md:text-base text-[#EDEDEB]/45 group-hover:text-[#EDEDEB]/60 leading-relaxed font-light min-h-[48px] transition-colors duration-500">
                            {sol.description}
                          </p>
                        </div>
                      </div>

                      {/* Details list inside the card */}
                      <div className="relative z-10 mt-6 md:mt-12 pt-4 md:pt-6 border-t border-white/[0.04] space-y-4 md:space-y-6">
                        <div className="flex flex-col gap-2 md:gap-3">
                          {sol.details!.map((detail, dIdx) => {
                            const detailIndex = `0${index}.${dIdx + 1}`;
                            return (
                              <div key={dIdx} className="flex items-baseline gap-2 md:gap-3.5 group/item">
                                <span className="font-mono text-[8.5px] text-white/20 group-hover:text-[#EDEDEB]/40 group-hover/item:text-white/80 transition-colors duration-300 select-none">
                                  {detailIndex}
                                </span>
                                <span className="text-xs font-sans text-[#EDEDEB]/40 tracking-wide font-light group-hover:text-[#EDEDEB]/55 group-hover/item:text-white/85 transition-colors duration-300">
                                  {detail}
                                </span>
                              </div>
                            );
                          })}
                        </div>

                        {/* Tiny clean hover link */}
                        <div 
                          className="pt-2 flex items-center justify-between transition-colors duration-500"
                          style={{ color: hoveredIndex === index ? ACTIVE_ACCENT : "rgba(237, 237, 235, 0.35)" }}
                        >
                          <span className="text-[9px] font-mono font-semibold uppercase tracking-[0.25em] group-hover:tracking-[0.3em] transition-all duration-500">
                            EXPLORE SYSTEM
                          </span>
                          <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-500 ease-[0.16,1,0.3,1]" />
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </motion.div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
