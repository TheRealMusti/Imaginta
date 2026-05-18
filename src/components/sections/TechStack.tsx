"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const WARM_VIOLET = "var(--color-accent, hsl(270, 22%, 62%))";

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

/**
 * TechStack - The Infrastructure Matrix
 */
export const TechStack = () => {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  return (
    <section
      id="technology"
      className="relative w-full bg-[#09090B] min-h-[86vh] lg:h-[86vh] lg:max-h-[86vh] py-16 lg:py-0 overflow-hidden flex flex-col justify-center border-b border-white/[0.04]"
    >
      {/* ── Background Atmosphere (Lightweight Warm Violet Glow) ── */}
      <div className="absolute inset-0 pointer-events-none">
        <div 
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] blur-[150px] rounded-full" 
          style={{
            backgroundImage: `radial-gradient(circle, var(--color-accent, hsl(270, 22%, 62%)) 0%, transparent 70%)`,
            opacity: 0.012
          }}
        />
      </div>

      <div className="relative z-10 max-w-[1600px] w-full mx-auto px-6 md:px-12 lg:px-20 flex flex-col justify-center">
        
        {/* Header Block */}
        <header className="mb-12 lg:mb-16">
          <h2 className="font-serif text-5xl md:text-7xl text-[#EDEDEB] tracking-tighter leading-none">
            Strategic <span className="italic text-[#EDEDEB]/30">Systems.</span>
          </h2>
        </header>

        {/* Matrix Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[color:var(--color-border-hairline)] border border-[color:var(--color-border-hairline)]">
          {INFRASTRUCTURE.map((item, idx) => {
            const isHovered = hoveredIdx === idx;
            
            return (
              <div
                key={item.id}
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
                className="relative bg-[#09090B] p-8 lg:p-10 group transition-all duration-700 ease-[0.16,1,0.3,1] overflow-hidden"
              >
                {/* Hover Accent Line */}
                <motion.div 
                  initial={false}
                  animate={{ 
                    height: isHovered ? "100%" : "0%",
                    opacity: isHovered ? 1 : 0 
                  }}
                  className="absolute left-0 top-0 w-[2px] z-20"
                  style={{ background: WARM_VIOLET }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                />

                <div className="relative z-10 h-full flex flex-col pt-4">
                   <h3 className={cn(
                     "font-serif text-2xl md:text-3xl text-[#EDEDEB] tracking-tight mb-8 transition-transform duration-700",
                     isHovered ? "translate-x-2 italic" : "translate-x-0"
                   )}>
                     {item.category}
                   </h3>

                   <ul className="flex flex-col gap-4 mt-auto">
                     {item.tools.map((tool, tIdx) => (
                       <li 
                        key={tIdx} 
                        className={cn(
                          "flex items-center gap-4 transition-all duration-500",
                          isHovered ? "opacity-100 translate-x-0" : "opacity-[0.45]"
                        )}
                        style={{ transitionDelay: `${tIdx * 50}ms` }}
                       >
                         <div 
                           className="w-1 h-1 rounded-full transition-colors duration-500" 
                           style={{ background: isHovered ? WARM_VIOLET : "rgba(255, 255, 255, 0.2)" }}
                         />
                         <span className="font-sans text-[11px] uppercase tracking-widest text-[#EDEDEB]/80">
                           {tool}
                         </span>
                       </li>
                     ))}
                   </ul>
                </div>

                {/* Subtle Hover Glow */}
                <div 
                  className={cn(
                     "absolute inset-0 opacity-0 transition-opacity duration-700 pointer-events-none",
                     isHovered ? "opacity-100" : "opacity-0"
                  )} 
                  style={{ backgroundColor: "var(--color-accent-glow, hsl(var(--hue-accent) var(--sat-accent) var(--l-accent) / 0.015))" }}
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
