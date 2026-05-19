"use client";

import React, { useState, useEffect } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useMotionValueEvent,
} from "framer-motion";
import { cn } from "@/lib/utils";
import { ArrowUpRight, Globe } from "lucide-react";

/* ── Constants ─────────────────────────────────────────────────────── */
const SILKY_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];
const SCROLL_THRESHOLD = 100;

const PRIMARY_LINKS = [
  { name: "Work", href: "#usecases" },
  { name: "Services", href: "#services" },
  { name: "Process", href: "#process" },
  { name: "Contact", href: "#contact" },
];

const SECONDARY_LINKS: { name: string; href: string }[] = [];

const SOCIAL_LINKS = [
  { name: "LinkedIn", href: "https://www.linkedin.com/company/imaginta" },
  { name: "Instagram", href: "https://www.instagram.com/imaginta" },
  { name: "Twitter / X", href: "https://x.com/imaginta" },
];

/* ── Hamburger Toggle ── */
const MenuToggle = ({
  isOpen,
  onClick,
}: {
  isOpen: boolean;
  onClick: () => void;
}) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={cn(
        "group/btn relative z-[110] flex items-center gap-4 py-2.5 px-6 rounded-full bg-white/[0.02] border border-white/[0.08] hover:border-white/[0.15] backdrop-blur-md transition-all duration-500 pointer-events-auto overflow-hidden cursor-pointer",
        isOpen 
          ? "shadow-[0_8px_30px_rgba(37,99,235,0.15)]" 
          : "shadow-[0_8px_24px_rgba(0,0,0,0.3)] hover:shadow-[0_8px_32px_rgba(220,160,60,0.12)]"
      )}
      aria-label={isOpen ? "Close menu" : "Open menu"}
    >
      {/* Micro-reflective border glow on hover */}
      <div className="absolute inset-0 rounded-full p-[1px] bg-white/[0.06] group-hover/btn:bg-gradient-to-r group-hover/btn:from-[#2563EB]/30 group-hover/btn:to-[#DCA03C]/30 transition-all duration-500 pointer-events-none -z-10" />
      
      {/* Reflection Shine Sweep */}
      <div className="absolute inset-0 rounded-full overflow-hidden pointer-events-none -z-10">
        <div className="absolute top-0 bottom-0 w-8 bg-gradient-to-r from-transparent via-white/[0.12] to-transparent skew-x-12 translate-x-[-40px] group-hover/btn:translate-x-[160px] transition-transform duration-700 ease-[0.16,1,0.3,1]" />
      </div>

      {/* Kinetic Micro-LED Indicator Node */}
      <span className="relative flex items-center gap-2.5">
        <span 
          className={cn(
            "w-1.5 h-1.5 rounded-full transition-all duration-500",
            isOpen 
              ? "bg-[#2563EB] shadow-[0_0_8px_rgba(37,99,235,0.8),_0_0_16px_rgba(37,99,235,0.4)] animate-pulse" 
              : isHovered
              ? "bg-[#DCA03C] shadow-[0_0_8px_rgba(220,160,60,0.8)]"
              : "bg-[#2563EB] shadow-[0_0_6px_rgba(37,99,235,0.6)]"
          )}
        />
        
        {/* Cinematic Sliding Text Reveal (Menu -> Explore -> Close) */}
        <div className="h-[12px] overflow-hidden relative flex flex-col items-start select-none">
          <motion.div
            animate={{
              y: isOpen ? "-66.66%" : isHovered ? "-33.33%" : "0%"
            }}
            transition={{ duration: 0.55, ease: SILKY_EASE }}
            className="flex flex-col items-start text-[10px] font-bold uppercase tracking-[0.2em] font-sans"
          >
            <span className="h-[12px] flex items-center text-[#EDEDEB]/70">Menu</span>
            <span className="h-[12px] flex items-center text-[#DCA03C]">Explore</span>
            <span className="h-[12px] flex items-center text-[#2563EB]">Close</span>
          </motion.div>
        </div>
      </span>
      
      {/* Dynamic Morphing Hamburger Icon */}
      <div className="relative w-5 h-3 flex flex-col justify-between items-end">
        {/* Top Bar */}
        <motion.div
          animate={
            isOpen
              ? { rotate: 45, y: 5.5, width: "100%", backgroundColor: "#2563EB" }
              : isHovered
              ? { rotate: 0, y: 0, width: "100%", backgroundColor: "#DCA03C" }
              : { rotate: 0, y: 0, width: "70%", backgroundColor: "#EDEDEB" }
          }
          transition={{ duration: 0.5, ease: SILKY_EASE }}
          className="h-[1.5px] rounded-full origin-center"
        />
        {/* Middle Bar */}
        <motion.div
          animate={
            isOpen 
              ? { opacity: 0, scaleX: 0 } 
              : isHovered
              ? { opacity: 1, scaleX: 1, width: "65%", backgroundColor: "#EDEDEB" }
              : { opacity: 1, scaleX: 1, width: "100%", backgroundColor: "#EDEDEB" }
          }
          transition={{ duration: 0.4, ease: SILKY_EASE }}
          className="h-[1.5px] rounded-full origin-right"
        />
        {/* Bottom Bar */}
        <motion.div
          animate={
            isOpen
              ? { rotate: -45, y: -5, width: "100%", backgroundColor: "#2563EB" }
              : isHovered
              ? { rotate: 0, y: 0, width: "100%", backgroundColor: "#DCA03C" }
              : { rotate: 0, y: 0, width: "55%", backgroundColor: "#EDEDEB" }
          }
          transition={{ duration: 0.5, ease: SILKY_EASE }}
          className="h-[1.5px] rounded-full origin-center"
        />
      </div>
    </button>
  );
};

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
          <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-[#2563EB]/[0.05] blur-[150px] rounded-full translate-x-1/3 -translate-y-1/3" />
          <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-[#2563EB]/[0.03] blur-[120px] rounded-full -translate-x-1/4 translate-y-1/4" />
          
          <div
            className="absolute inset-0 opacity-[0.02]"
            style={{
              backgroundImage: "linear-gradient(white 1px, transparent 1px), linear-gradient(90deg, white 1px, transparent 1px)",
              backgroundSize: "6rem 6rem",
            }}
          />

          {/* LED Laser Scanning Sweep */}
          <div 
            className="absolute left-0 right-0 h-[150px] bg-gradient-to-b from-transparent via-[#2563EB]/[0.06] to-transparent pointer-events-none -z-10 animate-[led-scan_10s_linear_infinite]" 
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
            <div className="lg:col-span-5 flex flex-col justify-between border-l border-white/5 pl-12 lg:pl-20">
              <div className="space-y-16">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 15 }}
                  transition={{ delay: 0.3, duration: 0.7, ease: SILKY_EASE }}
                  className="space-y-6"
                >
                  <span className="font-sans text-[11px] font-bold uppercase tracking-[0.2em] text-[#DCA03C]">About us</span>
                  <div className="space-y-4">
                    <p className="font-serif italic text-2xl text-[#EDEDEB] leading-relaxed">
                      Helping businesses look and work their best online.
                    </p>
                    <p className="font-sans text-sm text-[#EDEDEB]/40 font-light leading-relaxed max-w-sm">
                      We are a Brussels-based studio building brands, websites, and digital tools for businesses that want to grow.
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
                    <span className="font-sans text-[10px] font-bold uppercase tracking-[0.2em] text-white/30">Location</span>
                    <div className="flex items-center gap-3 text-[#EDEDEB]/50">
                      <Globe className="w-4 h-4 text-[#DCA03C]" />
                      <span className="font-sans text-xs tracking-widest">BRUSSELS, BELGIUM</span>
                    </div>
                  </motion.div>
                  <motion.div 
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ delay: 0.45, duration: 0.6, ease: SILKY_EASE }}
                    className="space-y-4"
                  >
                    <span className="font-sans text-[10px] font-bold uppercase tracking-[0.2em] text-white/30">Say hello</span>
                    <a href="mailto:hello@imaginta.com" className="font-sans text-xs tracking-[0.2em] text-[#EDEDEB]/50 hover:text-[#DCA03C] transition-colors">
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
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Follow Imaginta on ${link.name}`}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 5 }}
                      transition={{ delay: 0.5 + idx * 0.05, duration: 0.5, ease: SILKY_EASE }}
                      className="font-sans text-[10px] font-bold uppercase tracking-[0.2em] text-white/30 hover:text-[#DCA03C] transition-all duration-500"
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
  const [isLogoHovered, setIsLogoHovered] = useState(false);

  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (v) =>
    setIsScrolled(v > SCROLL_THRESHOLD)
  );

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  // Dynamic index-based delay letter animation configuration
  const getLogoLetterVariants = (index: number) => ({
    hidden: { y: "40%", opacity: 0, rotate: 4 },
    visible: {
      y: 0,
      opacity: 1,
      rotate: 0,
      transition: {
        delay: index * 0.04,
        duration: 0.8,
        ease: SILKY_EASE
      }
    }
  });

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-[120] flex justify-center pointer-events-none px-4 pt-4 md:pt-6">
        
        {/* Inline CSS Keyframes for slow, linear gold-silver light sweep on hover */}
        <style>{`
          @keyframes text-sweep {
            0% { background-position: -200% center; }
            100% { background-position: 200% center; }
          }
          .animate-text-sweep:hover span {
            animation: text-sweep 2.2s infinite linear;
          }
        `}</style>

        <div
          className={cn(
            "relative pointer-events-auto w-full flex items-center justify-between transition-all duration-700 ease-[0.16,1,0.3,1]",
            isScrolled
              ? "group max-w-4xl bg-[#09090B]/90 backdrop-blur-xl rounded-full px-8 py-3.5 shadow-[0_25px_50px_-15px_rgba(0,0,0,0.95),_0_0_30px_rgba(37, 99, 235,0.18),_0_0_60px_rgba(220,160,60,0.08)]"
              : "max-w-7xl bg-transparent border border-transparent rounded-none px-6 py-6"
          )}
        >
          {/* Premium Static Anodized Frame */}
          {isScrolled && (
            <div className="absolute inset-0 rounded-full p-[1px] bg-gradient-to-r from-white/[0.08] via-[#2563EB]/15 to-[#DCA03C]/20 pointer-events-none -z-10">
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
              className="group/logo flex items-center gap-3.5 animate-text-sweep"
              onClick={() => isOpen && setIsOpen(false)}
              onMouseEnter={() => setIsLogoHovered(true)}
              onMouseLeave={() => setIsLogoHovered(false)}
            >
              {/* Cinematic Letter-by-Letter Entrance with Dynamic Spacing Gap Drift */}
              <motion.span
                className="flex items-center text-xl font-serif italic text-[#EDEDEB] leading-none select-none bg-clip-text"
                style={{
                  backgroundImage: "linear-gradient(120deg, rgba(237,237,235,1) 35%, rgba(220,160,60,1) 50%, rgba(237,237,235,1) 65%)",
                  backgroundSize: "200% auto",
                }}
                animate={{
                  gap: isLogoHovered ? "5px" : "0px"
                }}
                transition={{ duration: 0.6, ease: SILKY_EASE }}
              >
                {Array.from("Imaginta").map((char, index) => (
                  <motion.span
                    key={index}
                    initial="hidden"
                    animate="visible"
                    variants={{
                      hidden: getLogoLetterVariants(index).hidden,
                      visible: getLogoLetterVariants(index).visible
                    }}
                    className="inline-block"
                  >
                    {char}
                  </motion.span>
                ))}
              </motion.span>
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
                  <span className="font-sans text-[11px] font-bold uppercase tracking-[0.2em] text-[#EDEDEB]/50 group-hover/link:text-white transition-all duration-500">
                    {link.name}
                  </span>
                  <div 
                    className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-gradient-to-r from-[#2563EB] via-[#DCA03C] to-[#2563EB] shadow-[0_0_12px_rgba(37, 99, 235,0.8),_0_0_6px_rgba(220,160,60,0.8)] rounded-full group-hover/link:w-full transition-all duration-500 ease-[0.16,1,0.3,1]"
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
