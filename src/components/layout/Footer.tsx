"use client";

import React, { useRef, useCallback, useState, useEffect } from "react";
import { motion, useSpring, useMotionValue } from "framer-motion";
import { ArrowUpRight, ArrowUp, Globe, Clock } from "lucide-react";
import { cn } from "@/lib/utils";

/* ── Constants ── */
import { EASE as SILKY_EASE } from "@/lib/motion";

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
  { name: "Work", href: "#usecases" },
  { name: "Services", href: "#services" },
  { name: "Process", href: "#process" },
  { name: "Contact", href: "#contact" },
];

const SOCIAL_LINKS = [
  { name: "LinkedIn", href: "https://www.linkedin.com/company/imaginta" },
  { name: "Instagram", href: "https://www.instagram.com/imaginta" },
  { name: "Twitter / X", href: "https://x.com/imaginta" },
  { name: "Dribbble", href: "https://dribbble.com/imaginta" },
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

  // Cinematic Title stagger variants
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.18,
      }
    }
  };

  const childVariants = {
    hidden: { y: "100%", opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 1.2,
        ease: SILKY_EASE
      }
    }
  };

  return (
    <footer className="relative w-full bg-[var(--color-void)] text-[#EDEDEB] pt-40 pb-12 overflow-hidden selection:bg-[#DCA03C]/40 selection:text-white">
      
      {/* Cinematic Inline CSS Keyframes for Light Shimmer on Parabolic Curve */}
      <style>{`
        @keyframes shimmer-grad {
          0% { x1: 0%; x2: 100%; }
          50% { x1: 25%; x2: 125%; }
          100% { x1: 0%; x2: 100%; }
        }
        .animate-shimmer-grad {
          animation: shimmer-grad 10s infinite ease-in-out;
        }
      `}</style>

      {/* ── Creative Horizon: Soft Curved Parabolic Arc Divider ── */}
      <div className="absolute top-0 inset-x-0 h-[80px] -translate-y-1/2 pointer-events-none overflow-hidden z-20">
        <svg 
          viewBox="0 0 1440 80" 
          preserveAspectRatio="none" 
          className="absolute bottom-0 w-full h-[80px] text-[var(--color-void)]"
        >
          {/* Solid base curve blending into background */}
          <path 
            d="M0,80 Q720,0 1440,80" 
            fill="currentColor" 
          />
          {/* Luminous breathing linear gradient horizon (Blue to Gold to Orange Sunset) */}
          <path 
            d="M0,80 Q720,0 1440,80" 
            fill="none" 
            stroke="url(#arc-gradient)" 
            strokeWidth="1.5" 
            className="opacity-70"
          />
          <defs>
            <linearGradient 
              id="arc-gradient" 
              x1="0%" 
              y1="100%" 
              x2="100%" 
              y2="100%"
              className="animate-shimmer-grad"
            >
              <stop offset="0%" stopColor="#2563EB" stopOpacity="0.1" />
              <stop offset="35%" stopColor="#DCA03C" stopOpacity="0.8" />
              <stop offset="65%" stopColor="#EA580C" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#8A10E6" stopOpacity="0.1" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* ── Breathing Cinematic Dual-Tone Cosmic Glows (B2B Blue & Sunset Gold) ── */}
      <motion.div 
        animate={{
          scale: [1, 1.05, 0.95, 1],
          x: [0, 15, -10, 0],
          y: [0, -10, 15, 0],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute top-[5%] left-1/4 w-[600px] h-[600px] bg-[#2563EB]/[0.015] blur-[130px] rounded-full pointer-events-none" 
      />
      
      <motion.div 
        animate={{
          scale: [1, 0.95, 1.07, 1],
          x: [0, -15, 10, 0],
          y: [0, 15, -10, 0],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute bottom-[-10%] right-1/4 w-[800px] h-[800px] bg-[#DCA03C]/[0.02] blur-[150px] rounded-full pointer-events-none" 
      />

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
              <div className="w-1.5 h-1.5 rounded-full bg-[#DCA03C] shadow-[0_0_12px_rgba(220,160,60,0.6)]" />
              <span className="font-sans text-[11px] font-bold uppercase tracking-[0.2em] text-[#DCA03C]">Ready when you are</span>
            </motion.div>

            {/* Cinematic Staggered Mask Title Reveal */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-10%" }}
              className="flex flex-col gap-2"
            >
              <div className="overflow-hidden py-1">
                <motion.h2 
                  variants={childVariants}
                  className="font-serif text-5xl md:text-7xl lg:text-8xl text-[#EDEDEB] leading-[0.9] tracking-tighter max-w-4xl font-light"
                >
                  Ready to stop leaving your digital presence to chance?
                </motion.h2>
              </div>
              
              <div className="overflow-hidden py-1">
                <motion.h2 
                  variants={childVariants}
                  className="font-serif text-5xl md:text-7xl lg:text-8xl leading-[0.9] tracking-tighter max-w-4xl font-light italic text-[#DCA03C]/35 select-none"
                >
                  Tell us what you are building.
                </motion.h2>
              </div>
            </motion.div>
          </div>

          <div className="lg:col-span-4 flex flex-col items-start lg:items-end gap-12">
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="font-sans text-lg text-[#EDEDEB]/50 font-light max-w-sm lg:text-right leading-relaxed"
            >
              We will tell you honestly whether we are the right fit — no commitment, no pitch deck.
            </motion.p>

            <MagneticElement strength={0.15}>
              <a
                href="mailto:hello@imaginta.com"
                className="group/cta relative flex items-center gap-6 px-10 py-5 bg-white/[0.005] hover:bg-white/[0.015] border border-white/[0.08] hover:border-[#DCA03C]/30 rounded-full text-[#EDEDEB]/80 hover:text-white transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] overflow-hidden shadow-[0_4px_24px_rgba(0,0,0,0.2)] hover:shadow-[0_12px_30px_rgba(220,160,60,0.15)]"
              >
                <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-[#2563EB]/[0.04] to-[#DCA03C]/[0.04] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/cta:translate-x-0 pointer-events-none" />
                <span className="relative z-10 font-sans text-[11px] font-bold uppercase tracking-[0.2em]">hello@imaginta.com</span>
                <ArrowUpRight className="relative z-10 w-4 h-4 text-[#DCA03C] group-hover:text-white transition-colors duration-500 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </MagneticElement>
          </div>
        </div>

        {/* ── Main Footer Grid ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-16 py-20 border-t border-white/[0.05]">
          
          {/* Column 1: Links */}
          <div className="lg:col-span-3 space-y-10">
            <span className="font-sans text-[10px] font-bold uppercase tracking-[0.2em] text-[#EDEDEB]/30">Navigation</span>
            <nav className="flex flex-col gap-4">
              {NAV_LINKS.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href}
                  className="group flex items-center gap-3 w-fit"
                >
                  <span className="font-serif text-2xl text-[#EDEDEB]/60 group-hover:text-white transition-colors duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] italic font-light">{link.name}</span>
                  <span className="w-0 h-px bg-[#DCA03C] group-hover:w-8 transition-[width] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]" />
                </a>
              ))}
            </nav>
          </div>

          {/* Column 2: Social */}
          <div className="lg:col-span-3 space-y-10">
            <span className="font-sans text-[10px] font-bold uppercase tracking-[0.2em] text-[#EDEDEB]/30">Connect</span>
            <nav className="flex flex-col gap-4">
              {SOCIAL_LINKS.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Follow Imaginta on ${link.name}`}
                  className="group/social relative font-sans text-sm text-[#EDEDEB]/50 hover:text-[#DCA03C] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] uppercase tracking-[0.2em]"
                >
                  {link.name}
                </a>
              ))}
            </nav>
          </div>

          {/* Column 3: Global Presence */}
          <div className="lg:col-span-3 space-y-10">
            <span className="font-sans text-[10px] font-bold uppercase tracking-[0.2em] text-[#EDEDEB]/30">Studio</span>
            <div className="space-y-6">
              <div className="flex items-center gap-4 text-[#EDEDEB]/60">
                <Globe className="w-4 h-4 text-[#DCA03C]" />
                <span className="font-sans text-sm font-light tracking-wide">Brussels, Belgium</span>
              </div>
              <div className="flex items-center gap-4 text-[#EDEDEB]/60">
                <Clock className="w-4 h-4 text-[#2563EB]" />
                <span className="font-sans text-sm font-light tracking-wide">Mon&ndash;Fri, 9:00&ndash;18:00 CET</span>
              </div>
              <div className="flex items-center gap-4 text-[#EDEDEB]/60">
                <span className="font-sans text-sm font-light tracking-wide">EN &middot; FR &middot; AR</span>
              </div>
            </div>
          </div>

          {/* Column 4: Top Anchor */}
          <div className="lg:col-span-3 flex justify-start lg:justify-end items-start">
            <MagneticElement strength={0.3}>
              <button 
                onClick={scrollToTop}
                className="group w-20 h-20 rounded-full border border-white/[0.08] hover:border-[#DCA03C]/30 hover:bg-[#DCA03C]/[0.02] flex items-center justify-center transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] shadow-[0_4px_24px_rgba(0,0,0,0.2)]"
              >
                <ArrowUp className="w-6 h-6 text-[#2563EB] group-hover:text-white transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]" />
              </button>
            </MagneticElement>
          </div>
        </div>

        {/* ── Bottom Section: High-End Editorial Registry ── */}
        <div className="mt-20 pb-20 border-t border-white/[0.05] flex flex-col md:flex-row justify-between items-start md:items-center gap-10 pt-12">
          
          {/* Left: Studio Branding */}
          <div className="space-y-2">
            <p className="font-sans text-[11px] font-bold uppercase tracking-[0.2em] text-white">
              Imaginta <span className="font-serif italic normal-case tracking-normal text-[#EDEDEB]/40 ml-2">Your digital partner — not just your agency.</span>
            </p>
            <p className="font-sans text-[9px] uppercase tracking-[0.2em] text-[#EDEDEB]/20">
              &copy; 2026 Imaginta
            </p>
          </div>

          {/* Center: Signature */}
          <div className="hidden lg:block text-center space-y-2">
            <p className="font-serif italic text-lg text-[#EDEDEB]/40">
              Built in Brussels, working worldwide.
            </p>
          </div>

          {/* Right: Booking CTA */}
          <div className="text-left md:text-right space-y-2">
            <a
              href="/booking"
              className="font-sans text-[11px] font-bold uppercase tracking-[0.2em] text-[#DCA03C] hover:text-white transition-colors duration-500"
            >
              Book a 30-minute call
            </a>
          </div>

        </div>

      </div>

      {/* ── Cinematic Watermark: The Studio Signature with Gold/Silver Shimmer Sweep ── */}
      <div className="absolute bottom-0 inset-x-0 pointer-events-none select-none overflow-hidden h-[25vh] flex items-end justify-center">
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, ease: SILKY_EASE }}
          className="translate-y-[-5%] relative"
        >
          {/* Shimmering Text Mask (Gold/Silver Shimmer) */}
          <motion.span 
            className="block text-center font-serif italic text-[14vw] leading-none tracking-tighter text-[#EDEDEB]/[0.025] whitespace-nowrap bg-clip-text select-none"
            style={{
              backgroundImage: "linear-gradient(120deg, rgba(237,237,235,0.02) 25%, rgba(220,160,60,0.08) 50%, rgba(237,237,235,0.02) 75%)",
              backgroundSize: "200% auto",
            }}
            animate={{
              backgroundPosition: ["0% center", "200% center"],
            }}
            transition={{
              duration: 12,
              repeat: Infinity,
              ease: "linear"
            }}
          >
            IMAGINTA
          </motion.span>
          
          {/* Soft mask for depth */}
          <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-void)] via-transparent to-transparent" />
        </motion.div>
      </div>
    </footer>
  );
};
