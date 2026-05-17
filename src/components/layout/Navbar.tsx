"use client";

import React, { useState, useEffect } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useMotionValueEvent,
} from "framer-motion";
import { cn } from "@/lib/utils";
import { ArrowUpRight, Globe, ShieldCheck, Zap } from "lucide-react";

/* ── Constants ─────────────────────────────────────────────────────── */
const SILKY_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];
const SCROLL_THRESHOLD = 100;

const PRIMARY_LINKS = [
  { name: "Solutions", href: "#use-cases" },
  { name: "Process", href: "#process" },
  { name: "Vision", href: "#vision" },
  { name: "Hosting", href: "#hosting" },
];

const SECONDARY_LINKS = [
  { name: "Tech Stack", href: "#tech-stack" },
  { name: "Contact", href: "#contact" },
];

const SOCIAL_LINKS = [
  { name: "LinkedIn", href: "#" },
  { name: "Instagram", href: "#" },
  { name: "Twitter / X", href: "#" },
];

/* ── Hamburger Toggle ── */
const MenuToggle = ({
  isOpen,
  onClick,
}: {
  isOpen: boolean;
  onClick: () => void;
}) => (
  <button
    onClick={onClick}
    className="group/btn relative z-[110] flex items-center gap-4 py-2.5 px-6 rounded-full bg-white/[0.03] border border-white/[0.08] hover:bg-white/[0.05] transition-all duration-500 pointer-events-auto overflow-hidden cursor-pointer"
    aria-label={isOpen ? "Close menu" : "Open menu"}
  >
    {/* Micro-reflective border glow on hover */}
    <div className="absolute inset-0 rounded-full p-[1px] bg-white/[0.08] group-hover/btn:bg-gradient-to-r group-hover/btn:from-[#7A00D6]/40 group-hover/btn:to-[#DCA03C]/40 transition-all duration-500 pointer-events-none -z-10" />
    
    {/* Reflection Shine Sweep */}
    <div className="absolute inset-0 rounded-full overflow-hidden pointer-events-none -z-10">
      <div className="absolute top-0 bottom-0 w-8 bg-gradient-to-r from-transparent via-white/[0.15] to-transparent skew-x-12 translate-x-[-40px] group-hover/btn:translate-x-[160px] transition-transform duration-700 ease-[0.16,1,0.3,1]" />
    </div>

    {/* Micro-LED Indicator Node */}
    <span className="relative flex items-center gap-2">
      <span 
        className={cn(
          "w-1.5 h-1.5 rounded-full transition-all duration-500",
          isOpen 
            ? "bg-[#DCA03C] shadow-[0_0_8px_rgba(220,160,60,0.8),_0_0_16px_rgba(220,160,60,0.4)]" 
            : "bg-[#7A00D6] shadow-[0_0_8px_rgba(122,0,214,0.8)] animate-pulse"
        )}
      />
      <span className="relative text-[10px] font-bold uppercase tracking-[0.2em] text-[color:var(--color-text-tertiary)] group-hover/btn:text-[#DCA03C] transition-colors duration-300 font-sans">
        {isOpen ? "Close" : "Menu"}
      </span>
    </span>
    
    <div className="relative w-5 h-3 flex flex-col justify-between items-end">
      <motion.div
        animate={
          isOpen
            ? { rotate: 45, y: 6, width: "100%", backgroundColor: "#DCA03C" }
            : { rotate: 0, y: 0, width: "100%", backgroundColor: "#EDEDEB" }
        }
        transition={{ duration: 0.4, ease: SILKY_EASE }}
        className="h-[1px] origin-center"
      />
      <motion.div
        animate={
          isOpen ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }
        }
        transition={{ duration: 0.3 }}
        className="w-3/5 h-[1px] bg-[#EDEDEB] origin-right"
      />
      <motion.div
        animate={
          isOpen
            ? { rotate: -45, y: -5, width: "100%", backgroundColor: "#DCA03C" }
            : { rotate: 0, y: 0, width: "100%", backgroundColor: "#EDEDEB" }
        }
        transition={{ duration: 0.4, ease: SILKY_EASE }}
        className="h-[1px] origin-center"
      />
    </div>
  </button>
);

/* ── Nav Overlay ── */
const NavOverlay = ({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) => (
  <AnimatePresence>
    {isOpen && (
      <motion.div
        key="nav-overlay"
        initial={{ clipPath: "circle(0% at 88% 6%)", opacity: 0 }}
        animate={{ clipPath: "circle(150% at 88% 6%)", opacity: 1 }}
        exit={{ clipPath: "circle(0% at 88% 6%)", opacity: 0 }}
        transition={{ duration: 0.95, ease: SILKY_EASE }}
        className="fixed inset-0 z-[100] bg-[#09090B] overflow-hidden flex flex-col"
      >
        {/* Background Depth */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-[#7A00D6]/[0.05] blur-[150px] rounded-full translate-x-1/3 -translate-y-1/3" />
          <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-[#7A00D6]/[0.03] blur-[120px] rounded-full -translate-x-1/4 translate-y-1/4" />
          
          <div
            className="absolute inset-0 opacity-[0.02]"
            style={{
              backgroundImage: "linear-gradient(white 1px, transparent 1px), linear-gradient(90deg, white 1px, transparent 1px)",
              backgroundSize: "6rem 6rem",
            }}
          />

          {/* LED Laser Scanning Sweep */}
          <div 
            className="absolute left-0 right-0 h-[150px] bg-gradient-to-b from-transparent via-[#7A00D6]/[0.06] to-transparent pointer-events-none -z-10 animate-[led-scan_10s_linear_infinite]" 
          />
        </div>

        <div className="relative flex-grow flex items-center px-6 md:px-12 lg:px-24 pt-32 pb-20">
          <div className="max-w-[1800px] mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-20">
            
            {/* Links Section */}
            <nav className="lg:col-span-7 flex flex-col gap-2">
              {[...PRIMARY_LINKS, ...SECONDARY_LINKS].map((link, idx) => (
                <div 
                  key={link.name} 
                  className="overflow-hidden group relative"
                >
                  <motion.div
                    initial={{ y: "110%", rotate: 2 }}
                    animate={{ y: 0, rotate: 0 }}
                    exit={{ y: "110%", rotate: 2 }}
                    transition={{ 
                      delay: 0.05 + idx * 0.04, 
                      duration: 0.9, 
                      ease: SILKY_EASE 
                    }}
                  >
                    <a
                      href={link.href}
                      onClick={onClose}
                      className="flex items-baseline gap-6 py-2.5 transition-transform duration-700 ease-[var(--ease-smooth)] group-hover:translate-x-6 cursor-pointer"
                    >
                      <span className="font-serif text-5xl md:text-7xl lg:text-8xl text-[#EDEDEB] group-hover:text-white transition-colors duration-500 italic font-light tracking-tight">
                        {link.name}
                      </span>
                      <ArrowUpRight className="w-8 h-8 text-[#DCA03C] opacity-0 group-hover:opacity-100 group-hover:translate-x-2 group-hover:-translate-y-2 transition-all duration-700" />
                    </a>
                  </motion.div>
                </div>
              ))}
            </nav>

            {/* Context Section */}
            <div className="lg:col-span-5 flex flex-col justify-between border-l border-[color:var(--color-border-hairline)] pl-12 lg:pl-20">
              <div className="space-y-16">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 15 }}
                  transition={{ delay: 0.3, duration: 0.7, ease: SILKY_EASE }}
                  className="space-y-6"
                >
                  <span className="font-sans text-[11px] font-bold uppercase tracking-[0.2em] text-[#DCA03C]">Studio Registry</span>
                  <div className="space-y-4">
                    <p className="font-serif italic text-2xl text-[#EDEDEB] leading-relaxed">
                      Transforming commercial ambitions into digital dominance.
                    </p>
                    <p className="font-sans text-sm text-[color:var(--color-text-metadata)] font-light leading-relaxed max-w-sm">
                      Our laboratory synthesizes elite design and strategic engineering to architect the future of global enterprise.
                    </p>
                  </div>
                </motion.div>

                <div className="grid grid-cols-2 gap-10">
                  <motion.div 
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ delay: 0.4, duration: 0.6, ease: SILKY_EASE }}
                    className="space-y-4"
                  >
                    <span className="font-sans text-[10px] font-bold uppercase tracking-[0.2em] text-[color:var(--color-text-ghost)]">Location</span>
                    <div className="flex items-center gap-3 text-[color:var(--color-text-metadata)]">
                      <Globe className="w-4 h-4 text-[#DCA03C]" />
                      <span className="font-sans text-xs tracking-widest">GLOBAL / REMOTE</span>
                    </div>
                  </motion.div>
                  <motion.div 
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ delay: 0.45, duration: 0.6, ease: SILKY_EASE }}
                    className="space-y-4"
                  >
                    <span className="font-sans text-[10px] font-bold uppercase tracking-[0.2em] text-[color:var(--color-text-ghost)]">Inquiry</span>
                    <a href="mailto:hello@imaginta.com" className="font-sans text-xs tracking-[0.2em] text-[color:var(--color-text-metadata)] hover:text-[#DCA03C] transition-colors">
                      HELLO@IMAGINTA.COM
                    </a>
                  </motion.div>
                </div>
              </div>

              <div className="space-y-8 mt-16 lg:mt-0">
                <div className="flex gap-10">
                  {SOCIAL_LINKS.map((link, idx) => (
                    <motion.a 
                      key={link.name} 
                      href={link.href} 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 5 }}
                      transition={{ delay: 0.5 + idx * 0.05, duration: 0.5, ease: SILKY_EASE }}
                      className="font-sans text-[10px] font-bold uppercase tracking-[0.2em] text-[color:var(--color-text-ghost)] hover:text-[#DCA03C] transition-all duration-500"
                    >
                      {link.name}
                    </motion.a>
                  ))}
                </div>
              </div>
            </div>

          </div>
        </div>
      </motion.div>
    )}
  </AnimatePresence>
);

/* ── NAVBAR ── */
export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (v) =>
    setIsScrolled(v > SCROLL_THRESHOLD)
  );

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-[120] flex justify-center pointer-events-none px-4 pt-4 md:pt-6">
        <div
          className={cn(
            "relative pointer-events-auto w-full flex items-center justify-between transition-all duration-700 ease-[0.16,1,0.3,1]",
            isScrolled
              ? "group max-w-4xl bg-[#09090B]/90 backdrop-blur-xl rounded-full px-8 py-3.5 shadow-[0_25px_50px_-15px_rgba(0,0,0,0.95),_0_0_30px_rgba(122,0,214,0.18),_0_0_60px_rgba(220,160,60,0.08)]"
              : "max-w-7xl bg-transparent border border-transparent rounded-none px-6 py-6"
          )}
        >
          {/* Premium Static Anodized Frame */}
          {isScrolled && (
            <div className="absolute inset-0 rounded-full p-[1px] bg-gradient-to-r from-white/[0.08] via-[#7A00D6]/15 to-[#DCA03C]/20 pointer-events-none -z-10">
              <div className="absolute inset-[1px] rounded-full bg-[#09090B]/95" />
            </div>
          )}

          {/* Hover Glass Reflection Shine Sweep */}
          {isScrolled && (
            <div className="absolute inset-0 rounded-full overflow-hidden pointer-events-none -z-10">
              <div className="absolute top-0 bottom-0 w-[180px] bg-gradient-to-r from-transparent via-white/[0.1] to-transparent skew-x-12 translate-x-[-200px] group-hover:translate-x-[1100px] transition-transform duration-1000 ease-[0.16,1,0.3,1]" />
            </div>
          )}

          {/* Left: Logo and Active Node */}
          <div className="flex items-center select-none z-[125]">
            <a
              href="#home"
              className="group/logo flex items-center gap-3.5"
              onClick={() => isOpen && setIsOpen(false)}
            >
              <span className="text-xl font-serif italic tracking-tighter text-[#EDEDEB] leading-none transition-all duration-500 group-hover/logo:text-white group-hover/logo:drop-shadow-[0_0_10px_rgba(220,160,60,0.5)]">
                Imaginta
              </span>
            </a>
          </div>

          {/* Center: Desktop Links (Visible only when not open and on desktop) */}
          {!isOpen && (
            <nav className="hidden lg:flex items-center gap-12">
              {PRIMARY_LINKS.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="group/link relative py-2"
                >
                  <span className="font-sans text-[11px] font-bold uppercase tracking-[0.2em] text-[color:var(--color-text-metadata)] group-hover/link:text-[color:var(--color-text-primary)] transition-all duration-500">
                    {link.name}
                  </span>
                  <div 
                    className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-gradient-to-r from-[#7A00D6] via-[#DCA03C] to-[#7A00D6] shadow-[0_0_12px_rgba(122,0,214,0.8),_0_0_6px_rgba(220,160,60,0.8)] rounded-full group-hover/link:w-full transition-all duration-500 ease-[0.16,1,0.3,1]"
                  />
                  {/* Projected amber backlighting on hover */}
                  <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-4 bg-[#DCA03C]/5 blur-md rounded-full group-hover/link:w-3/4 transition-all duration-500 ease-[0.16,1,0.3,1] -z-10" />
                </a>
              ))}
            </nav>
          )}

          {/* Right: Menu toggle */}
          <div className="flex items-center z-[125]">
            <MenuToggle isOpen={isOpen} onClick={() => setIsOpen(!isOpen)} />
          </div>
        </div>
      </header>

      <NavOverlay isOpen={isOpen} onClose={() => setIsOpen(false)} />
    </>
  );
};

