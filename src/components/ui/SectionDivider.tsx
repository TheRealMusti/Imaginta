"use client";

import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface SectionDividerProps {
  label?: string;
  className?: string;
  index?: string;
}

const GRAIN_BG = `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`;

export const SectionDivider = ({ 
  label = "Transitional Space", 
  className,
}: SectionDividerProps) => {
  return (
    <div
      className={cn(
        "relative w-full py-20 md:py-32 bg-background flex items-center overflow-hidden",
        className
      )}
    >
      {/* ── Layer 0: Background Texture ── */}
      <div
        className="absolute inset-0 opacity-[0.012] mix-blend-overlay pointer-events-none"
        style={{ backgroundImage: GRAIN_BG, backgroundSize: "128px 128px" }}
      />

      <div className="relative z-10 w-full max-w-[1600px] mx-auto px-6 md:px-12 lg:px-20">
        <div className="flex flex-col md:flex-row items-end gap-12 md:gap-24">
          
          {/* Left Side: Architectural Anchor */}
          <div className="flex flex-col gap-6 shrink-0">
            <motion.div 
              initial={{ height: 0 }}
              whileInView={{ height: 60 }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
              className="w-px bg-gradient-to-b from-vintage-gold to-transparent"
            />
            
            <div className="flex flex-col">
              <motion.span 
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.5 }}
                className="text-[10px] uppercase tracking-[0.6em] text-vintage-gold font-sans font-bold mb-2"
              >
                Transition
              </motion.span>
              <motion.h3 
                initial={{ opacity: 0, filter: "blur(8px)", x: -20 }}
                whileInView={{ opacity: 1, filter: "blur(0px)", x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="font-serif italic text-4xl md:text-5xl lg:text-6xl text-vintage-bone tracking-tighter"
              >
                {label}
              </motion.h3>
            </div>
          </div>

          {/* Right Side: The Horizon Pulse */}
          <div className="flex-1 flex flex-col gap-4 mb-2">
            <div className="relative w-full h-px overflow-hidden bg-surface/10">
              <motion.div 
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 2, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
                className="absolute inset-0 origin-left bg-gradient-to-r from-vintage-gold/40 via-surface to-transparent"
              />
              <motion.div 
                animate={{ x: ["-100%", "200%"] }}
                transition={{ repeat: Infinity, duration: 8, ease: "linear" }}
                className="absolute inset-0 w-1/4 bg-gradient-to-r from-transparent via-vintage-gold/20 to-transparent"
              />
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};