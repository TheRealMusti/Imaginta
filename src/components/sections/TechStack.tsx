"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

import { EASE as SILKY_EASE } from "@/lib/motion";
// TODO: migrate remaining EASE references to @/lib/motion
const WARM_VIOLET = "var(--color-accent, hsl(228, 62%, 67%))";

const INFRASTRUCTURE = [
  {
    id: "01",
    category: "Online Stores",
    tools: ["Shopify Plus", "Custom WordPress", "Fast Checkout", "Stock Sync"],
    status: "Sales Focused",
  },
  {
    id: "02",
    category: "Hosting & Speed",
    tools: ["AWS Enterprise", "Vercel Edge", "Daily Backups", "Global CDN"],
    status: "Always Online",
  },
  {
    id: "03",
    category: "Workflows",
    tools: ["n8n Automation", "Zapier Sync", "CRM Bridge", "Auto-Replies"],
    status: "Time Saving",
  },
  {
    id: "04",
    category: "Smart Tech",
    tools: ["Claude AI", "Gemini Pro", "Custom Bots", "Data Insights"],
    status: "Smart Tools",
  },
];

const getCategoryIcon = (id: string) => {
  switch (id) {
    case "01":
      return (
        <svg
          className="w-5 h-5 stroke-current text-[#EDEDEB]/40 group-hover:text-[color:var(--color-accent)] transition-colors duration-500"
          viewBox="0 0 24 24"
          fill="none"
          strokeWidth="1.25"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="9" cy="21" r="1" />
          <circle cx="20" cy="21" r="1" />
          <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
        </svg>
      );
    case "02":
      return (
        <svg
          className="w-5 h-5 stroke-current text-[#EDEDEB]/40 group-hover:text-[color:var(--color-accent)] transition-colors duration-500"
          viewBox="0 0 24 24"
          fill="none"
          strokeWidth="1.25"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="2" y="2" width="20" height="8" rx="1.5" />
          <rect x="2" y="14" width="20" height="8" rx="1.5" />
          <line x1="6" y1="6" x2="6.01" y2="6" strokeWidth="2" strokeLinecap="round" />
          <line x1="6" y1="18" x2="6.01" y2="18" strokeWidth="2" strokeLinecap="round" />
          <line x1="10" y1="6" x2="18" y2="6" />
          <line x1="10" y1="18" x2="18" y2="18" />
        </svg>
      );
    case "03":
      return (
        <svg
          className="w-5 h-5 stroke-current text-[#EDEDEB]/40 group-hover:text-[color:var(--color-accent)] transition-colors duration-500"
          viewBox="0 0 24 24"
          fill="none"
          strokeWidth="1.25"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="12" cy="5" r="2.5" />
          <circle cx="5" cy="19" r="2.5" />
          <circle cx="19" cy="19" r="2.5" />
          <path d="M5 16.5V9.5A3.5 3.5 0 0 1 8.5 6h7a3.5 3.5 0 0 1 3.5 3.5v7" />
          <line x1="12" y1="7.5" x2="12" y2="16.5" />
        </svg>
      );
    case "04":
    default:
      return (
        <svg
          className="w-5 h-5 stroke-current text-[#EDEDEB]/40 group-hover:text-[color:var(--color-accent)] transition-colors duration-500"
          viewBox="0 0 24 24"
          fill="none"
          strokeWidth="1.25"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm0 4a6 6 0 1 1-6 6 6 6 0 0 1 6-6z" />
          <circle cx="12" cy="12" r="2" />
          <path d="M12 2v4M12 18v4M2 12h4M18 12h4" />
        </svg>
      );
  }
};

/**
 * TechStack - The Infrastructure Matrix
 */
export const TechStack = () => {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [hoveredToolIdx, setHoveredToolIdx] = useState<string | null>(null);

  return (
    <section
      id="technology"
      className="relative w-full bg-[var(--color-void)] min-h-[86vh] lg:h-[86vh] lg:max-h-[86vh] py-16 lg:py-0 overflow-hidden flex flex-col justify-center border-b border-white/[0.04]"
    >
      {/* ── Background Atmosphere (Dotted Grid + Dynamic Light Wash) ── */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div 
          className="absolute inset-0 opacity-[0.015]" 
          style={{ 
            backgroundImage: "radial-gradient(circle at 2px 2px, white 1px, transparent 0)", 
            backgroundSize: "40px 40px" 
          }} 
        />
        {/* Dynamic Background Glow following the hovered column */}
        <motion.div 
          animate={{
            left: hoveredIdx !== null 
              ? `${12.5 + hoveredIdx * 25}%` 
              : "50%",
            opacity: hoveredIdx !== null ? 0.025 : 0.012
          }}
          transition={{ duration: 0.8, ease: SILKY_EASE }}
          className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] blur-[130px] rounded-full pointer-events-none"
          style={{
            backgroundImage: `radial-gradient(circle, var(--color-accent) 0%, transparent 70%)`,
          }}
        />
      </div>

      <div className="relative z-10 max-w-[1600px] w-full mx-auto px-6 md:px-12 lg:px-20 flex flex-col justify-center">
        
        {/* Header Block */}
        <header className="mb-12 lg:mb-16 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div className="flex flex-col gap-3">
            {/* Tech tag */}
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[color:var(--color-accent)] animate-pulse" />
              <span className="font-sans text-[10px] tracking-[0.25em] uppercase font-bold text-[color:var(--color-accent)]">
                Our approach
              </span>
            </div>
            <h2 className="font-serif text-5xl md:text-7xl text-[#EDEDEB] tracking-tighter leading-none">
              Our <span className="italic text-[#EDEDEB]/30">approach.</span>
            </h2>
          </div>
          <p className="max-w-md font-sans text-xs md:text-sm text-[color:var(--color-text-secondary)] leading-relaxed md:pb-1">
            The tools and platforms we use to build fast, secure, and scalable digital products for your business.
          </p>
        </header>

        {/* Matrix Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[color:var(--color-border-hairline)] border border-[color:var(--color-border-hairline)] relative">
          {INFRASTRUCTURE.map((item, idx) => {
            const isHovered = hoveredIdx === idx;
            
            return (
              <div
                key={item.id}
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
                className="relative bg-[var(--color-void)] p-8 lg:p-10 group transition-all duration-700 ease-[0.16,1,0.3,1] overflow-hidden flex flex-col min-h-[340px] select-none"
              >
                {/* Precision Corner Brackets (Framer Motion) */}
                <AnimatePresence>
                  {isHovered && (
                    <>
                      <motion.div
                        initial={{ top: 0, left: 0, opacity: 0 }}
                        animate={{ top: 8, left: 8, opacity: 0.5 }}
                        exit={{ top: 0, left: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: SILKY_EASE }}
                        className="absolute w-3.5 h-3.5 border-t border-l border-[color:var(--color-accent)] pointer-events-none z-20"
                      />
                      <motion.div
                        initial={{ top: 0, right: 0, opacity: 0 }}
                        animate={{ top: 8, right: 8, opacity: 0.5 }}
                        exit={{ top: 0, right: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: SILKY_EASE }}
                        className="absolute w-3.5 h-3.5 border-t border-r border-[color:var(--color-accent)] pointer-events-none z-20"
                      />
                      <motion.div
                        initial={{ bottom: 0, left: 0, opacity: 0 }}
                        animate={{ bottom: 8, left: 8, opacity: 0.5 }}
                        exit={{ bottom: 0, left: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: SILKY_EASE }}
                        className="absolute w-3.5 h-3.5 border-b border-l border-[color:var(--color-accent)] pointer-events-none z-20"
                      />
                      <motion.div
                        initial={{ bottom: 0, right: 0, opacity: 0 }}
                        animate={{ bottom: 8, right: 8, opacity: 0.5 }}
                        exit={{ bottom: 0, right: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: SILKY_EASE }}
                        className="absolute w-3.5 h-3.5 border-b border-r border-[color:var(--color-accent)] pointer-events-none z-20"
                      />
                    </>
                  )}
                </AnimatePresence>

                {/* Hover Accent Line */}
                <motion.div 
                  initial={false}
                  animate={{ 
                    height: isHovered ? "100%" : "0%",
                    opacity: isHovered ? 1 : 0 
                  }}
                  className="absolute left-0 top-0 w-[2px] z-20"
                  style={{ background: WARM_VIOLET }}
                  transition={{ duration: 0.6, ease: SILKY_EASE }}
                />

                {/* Delicate internal light wash on hover */}
                <div 
                  className={cn(
                     "absolute inset-0 opacity-0 transition-opacity duration-700 pointer-events-none z-0",
                     isHovered ? "opacity-100" : "opacity-0"
                  )} 
                  style={{ 
                    backgroundImage: "radial-gradient(circle at 50% 50%, var(--color-accent-tint) 0%, transparent 100%)",
                    backgroundColor: "var(--color-accent-glow, hsl(var(--hue-accent) var(--sat-accent) var(--l-accent) / 0.012))"
                  }}
                />

                {/* Large display index in background */}
                <div 
                  className={cn(
                    "absolute right-6 bottom-4 font-serif text-[6.5rem] font-bold leading-none select-none pointer-events-none transition-all duration-700 ease-[0.16,1,0.3,1] z-0",
                    isHovered 
                      ? "text-[color:var(--color-accent)]/8 opacity-[0.08] translate-y-1" 
                      : "text-white/3 opacity-[0.03] translate-y-0"
                  )}
                >
                  {item.id}
                </div>

                <div className="relative z-10 h-full flex flex-col grow justify-between">
                  {/* Top Bar (Status Badge + Category Icon) */}
                  <div className="flex items-center justify-between mb-6">
                    {/* Tech Status Pill */}
                    <div 
                      className={cn(
                        "flex items-center gap-2 px-3 py-1 rounded-full border transition-all duration-500",
                        isHovered 
                          ? "border-[color:var(--color-accent)]/20 bg-[color:var(--color-accent-tint)]" 
                          : "border-white/[0.03] bg-white/[0.01]"
                      )}
                    >
                      {/* Pulser active LED dot */}
                      <span className="relative flex h-1.5 w-1.5">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#10b981] opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-[#10b981]"></span>
                      </span>
                      <span className="font-sans text-[8px] uppercase tracking-[0.18em] text-[#EDEDEB]/60 font-bold">
                        {item.status}
                      </span>
                    </div>

                    {/* Thin category-specific tech icon */}
                    <div className="opacity-40 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500">
                      {getCategoryIcon(item.id)}
                    </div>
                  </div>

                  {/* Category Title */}
                  <h3 className={cn(
                    "font-serif text-2xl md:text-3xl text-[#EDEDEB] tracking-tight mb-8 transition-transform duration-700",
                    isHovered ? "translate-x-1.5 italic text-[color:var(--color-accent)]" : "translate-x-0"
                  )}>
                    {item.category}
                  </h3>

                  {/* Interactive Tools List */}
                  <ul className="flex flex-col gap-3.5 mt-auto">
                    {item.tools.map((tool, tIdx) => {
                      const toolId = `${idx}-${tIdx}`;
                      const isThisToolHovered = hoveredToolIdx === toolId;
                      const isAnyToolHoveredInThisCard = hoveredToolIdx !== null && hoveredToolIdx.startsWith(`${idx}-`);
                      const isOtherToolInThisCardHovered = isAnyToolHoveredInThisCard && !isThisToolHovered;

                      return (
                        <li 
                          key={tIdx} 
                          onMouseEnter={() => setHoveredToolIdx(toolId)}
                          onMouseLeave={() => setHoveredToolIdx(null)}
                          className={cn(
                            "flex items-center gap-3.5 transition-all duration-500 cursor-pointer",
                            isHovered 
                              ? isOtherToolInThisCardHovered 
                                ? "opacity-[0.25] translate-x-0" 
                                : "opacity-100 translate-x-0"
                              : "opacity-[0.45] translate-x-0"
                          )}
                          style={{ 
                            transitionDelay: isHovered ? "0ms" : `${tIdx * 40}ms`,
                          }}
                        >
                          {/* Bullet dot that transforms into a micro-arrow */}
                          <div className="relative w-3.5 h-3.5 flex items-center justify-center">
                            <motion.div 
                              animate={{
                                scale: isThisToolHovered ? 0 : 1,
                                backgroundColor: isHovered ? "var(--color-accent)" : "rgba(255, 255, 255, 0.2)"
                              }}
                              transition={{ duration: 0.2 }}
                              className="w-1 h-1 rounded-full absolute"
                            />
                            <motion.span
                              initial={{ opacity: 0, x: -4, scale: 0.7 }}
                              animate={{
                                opacity: isThisToolHovered ? 1 : 0,
                                x: isThisToolHovered ? 0 : -4,
                                scale: isThisToolHovered ? 1 : 0.7
                              }}
                              transition={{ duration: 0.25, ease: SILKY_EASE }}
                              className="absolute font-sans text-xs text-[color:var(--color-accent)] font-bold"
                            >
                              →
                            </motion.span>
                          </div>

                          <span className={cn(
                            "font-sans text-[11px] uppercase tracking-widest transition-colors duration-300",
                            isThisToolHovered ? "text-white font-medium" : "text-[#EDEDEB]/80"
                          )}>
                            {tool}
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
