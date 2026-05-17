"use client";

import React, { useRef, useCallback, useState, useEffect } from "react";
import { motion, useSpring, useMotionValue, AnimatePresence } from "framer-motion";
import { ArrowUpRight, ArrowUp, Globe, Clock } from "lucide-react";
import { cn } from "@/lib/utils";

/* ── Constants ── */
const SILKY_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

/* ── Magnetic Interaction ── */
const MagneticElement = ({
  children,
  strength = 0.2,
  className,
}: {
  children: React.ReactNode;
  strength?: number;
  className?: string;
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const smoothX = useSpring(x, { stiffness: 200, damping: 20, mass: 0.5 });
  const smoothY = useSpring(y, { stiffness: 200, damping: 20, mass: 0.5 });

  const handleMouseMove = useCallback(
    (e: React.MouseEvent) => {
      if (!ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      x.set((e.clientX - cx) * strength);
      y.set((e.clientY - cy) * strength);
    },
    [x, y, strength]
  );

  const handleMouseLeave = useCallback(() => {
    x.set(0);
    y.set(0);
  }, [x, y]);

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ x: smoothX, y: smoothY }}
      className={cn("relative", className)}
    >
      {children}
    </motion.div>
  );
};

/* ── Data ── */
const NAV_LINKS = [
  { name: "Solutions", href: "#use-cases" },
  { name: "Methodology", href: "#process" },
  { name: "Infrastructure", href: "#hosting" },
  { name: "Vision", href: "#vision" },
];

const SOCIAL_LINKS = [
  { name: "Instagram", href: "#" },
  { name: "LinkedIn", href: "#" },
  { name: "Twitter / X", href: "#" },
  { name: "Dribbble", href: "#" },
];

const LEGAL_LINKS = [
  { name: "Privacy Policy", href: "#" },
  { name: "Terms of Service", href: "#" },
];

export const Footer = () => {
  const [time, setTime] = useState("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString("en-US", { 
        hour12: false, 
        hour: "2-digit", 
        minute: "2-digit",
        second: "2-digit"
      }));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative w-full bg-[#09090B] pt-32 pb-12 overflow-hidden selection:bg-[#7A00D6]/40 selection:text-white">
      {/* ── Atmospheric Depth ── */}
      <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-[#7A00D6]/[0.03] blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[800px] h-[800px] bg-[#7A00D6]/[0.04] blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/[0.05] to-transparent" />

      <div className="relative z-10 max-w-[1800px] mx-auto px-6 md:px-12 lg:px-20">
        
        {/* ── Top Section: Call to Growth ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-end mb-32 md:mb-48">
          <div className="lg:col-span-8 space-y-12">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-4"
            >
              <div className="w-1.5 h-1.5 rounded-full bg-[#7A00D6] shadow-[0_0_10px_#7A00D6]" />
              <span className="font-sans text-[11px] font-bold uppercase tracking-[0.2em] text-[#7A00D6]">Digital_Laboratory_Archive</span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: SILKY_EASE }}
              className="font-serif text-6xl md:text-8xl lg:text-9xl text-[#EDEDEB] leading-[0.9] tracking-tighter max-w-4xl"
            >
              Architecting the <br />
              <span className="italic text-[#7A00D6]/30">future of business.</span>
            </motion.h2>
          </div>

          <div className="lg:col-span-4 flex flex-col items-start lg:items-end gap-12">
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="font-sans text-lg text-[color:var(--color-text-metadata)] font-light max-w-xs lg:text-right leading-relaxed"
            >
              We transform complex commercial ambitions into high-performance digital reality.
            </motion.p>

            <MagneticElement strength={0.15}>
              <a
                href="mailto:hello@imaginta.com"
                className="group/cta relative flex items-center gap-6 px-10 py-5 bg-transparent border border-[color:var(--color-border-accent-strong)] rounded-full text-[color:var(--color-accent)] hover:bg-[color:var(--color-accent-dim)] hover:text-[color:var(--color-text-primary)] hover:border-[color:var(--color-accent)] transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] overflow-hidden"
                style={{ boxShadow: "var(--shadow-surface-bevel)" }}
              >
                <span className="absolute inset-0 -translate-x-full bg-[color:var(--color-accent-dim)] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/cta:translate-x-0 pointer-events-none" />
                <span className="relative z-10 font-sans text-[11px] font-bold uppercase tracking-[0.2em]">Start the Partnership</span>
                <ArrowUpRight className="relative z-10 w-4 h-4 transition-all duration-500" />
              </a>
            </MagneticElement>
          </div>
        </div>

        {/* ── Main Footer Grid ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-16 py-20 border-t border-[color:var(--color-border-hairline)]">
          
          {/* Column 1: Links */}
          <div className="lg:col-span-3 space-y-10">
            <span className="font-sans text-[10px] font-bold uppercase tracking-[0.2em] text-[color:var(--color-text-ghost)]">Navigation</span>
            <nav className="flex flex-col gap-4">
              {NAV_LINKS.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href}
                  className="group flex items-center gap-3 w-fit"
                >
                  <span className="font-serif text-2xl text-[color:var(--color-text-metadata)] group-hover:text-[color:var(--color-text-primary)] transition-colors duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] italic">{link.name}</span>
                  <span className="w-0 h-px bg-[color:var(--color-accent)] group-hover:w-8 transition-[width] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]" />
                </a>
              ))}
            </nav>
          </div>

          {/* Column 2: Social */}
          <div className="lg:col-span-3 space-y-10">
            <span className="font-sans text-[10px] font-bold uppercase tracking-[0.2em] text-[color:var(--color-text-ghost)]">Connect</span>
            <nav className="flex flex-col gap-4">
              {SOCIAL_LINKS.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href}
                  className="group/social relative font-sans text-sm text-[color:var(--color-text-metadata)] hover:text-[color:var(--color-text-primary)] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] uppercase tracking-[0.2em]"
                >
                  {link.name}
                </a>
              ))}
            </nav>
          </div>

          {/* Column 3: Global Presence */}
          <div className="lg:col-span-3 space-y-10">
            <span className="font-sans text-[10px] font-bold uppercase tracking-[0.2em] text-[color:var(--color-text-ghost)]">Operations</span>
            <div className="space-y-6">
              <div className="flex items-center gap-4 text-[color:var(--color-text-metadata)]">
                <Globe className="w-4 h-4 text-[#7A00D6]" />
                <span className="font-sans text-sm font-light tracking-wide">Remote First / Global</span>
              </div>
              <div className="flex items-center gap-4 text-[color:var(--color-text-metadata)]">
                <Clock className="w-4 h-4 text-[#7A00D6]" />
                <span className="font-mono text-sm tracking-tighter">{time} UTC</span>
              </div>
            </div>
          </div>

          {/* Column 4: Top Anchor */}
          <div className="lg:col-span-3 flex justify-start lg:justify-end items-start">
            <MagneticElement strength={0.3}>
              <button 
                onClick={scrollToTop}
                className="group w-20 h-20 rounded-full border border-[color:var(--color-border-accent-strong)] flex items-center justify-center hover:border-[color:var(--color-accent)] hover:bg-[color:var(--color-accent-dim)] transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
                style={{ boxShadow: "var(--shadow-surface-bevel)" }}
              >
                <ArrowUp className="w-6 h-6 text-[color:var(--color-accent)] group-hover:text-[color:var(--color-text-primary)] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]" />
              </button>
            </MagneticElement>
          </div>
        </div>

        {/* ── Bottom Section: High-End Editorial Registry ── */}
        <div className="mt-20 pb-20 border-t border-[color:var(--color-border-hairline)] flex flex-col md:flex-row justify-between items-start md:items-center gap-10 pt-12">
          
          {/* Left: Studio Branding */}
          <div className="space-y-2">
            <p className="font-sans text-[11px] font-bold uppercase tracking-[0.2em] text-[color:var(--color-text-primary)]">
              Imaginta <span className="font-serif italic normal-case tracking-normal text-[color:var(--color-text-metadata)] ml-2">Studio Archive</span>
            </p>
            <p className="font-sans text-[9px] uppercase tracking-[0.2em] text-[color:var(--color-text-ghost)]">
              © 2026 All Rights Reserved
            </p>
          </div>

          {/* Center: Strategic Focus */}
          <div className="hidden lg:block text-center space-y-2">
            <p className="font-serif italic text-lg text-[color:var(--color-text-metadata)]">
              Global Partnerships & Digital Architecture
            </p>
          </div>

          {/* Right: Commercial Promise */}
          <div className="text-left md:text-right space-y-2">
            <p className="font-sans text-[11px] font-bold uppercase tracking-[0.4em] text-[#7A00D6]">
              Commercial Dominance
            </p>
            <p className="font-sans text-[9px] uppercase tracking-[0.2em] text-[color:var(--color-text-ghost)]">
              Established Globally
            </p>
          </div>

        </div>

      </div>

      {/* ── Cinematic Watermark: The Studio Signature ── */}
      <div className="absolute bottom-0 inset-x-0 pointer-events-none select-none overflow-hidden h-[25vh] flex items-end justify-center">
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, ease: SILKY_EASE }}
          className="translate-y-[-5%]"
        >
          <span className="block text-center font-serif italic text-[14vw] leading-none tracking-tighter text-[#EDEDEB]/[0.05] whitespace-nowrap">
            IMAGINTA
          </span>
          {/* Soft mask for depth */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#09090B] via-transparent to-transparent" />
        </motion.div>
      </div>
    </footer>
  );
};
