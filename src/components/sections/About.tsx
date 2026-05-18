"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];
const VIEWPORT_ONCE = { once: true, margin: "-12%" } as const;

const GOLD_AMBER = "var(--color-accent, hsl(40, 48%, 62%))";

const fadeIn = (delay: number) => ({
  hidden: { y: 24, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.95, ease: EASE, delay },
  },
});

interface PrincipleItem {
  num: string;
  title: string;
  tagline: string;
  desc: string;
}

const PRINCIPLES: PrincipleItem[] = [
  {
    num: "01",
    title: "Simple & Clear",
    tagline: "Easy for your customers to use",
    desc: "We design clean, modern layouts that guide your visitors exactly where they need to go. No clutter, no confusing menus—just a smooth experience that makes buying or contacting you easy.",
  },
  {
    num: "02",
    title: "Fast & Reliable",
    tagline: "Websites that load in seconds",
    desc: "A slow website loses customers. We write clean, optimized code so your site loads instantly on phones, tablets, and desktops. We handle all the technical details so you never have to worry.",
  },
  {
    num: "03",
    title: "Built to Last",
    tagline: "A digital presence you own",
    desc: "We build websites that look modern and stay professional for years to come. We don't use cheap, slow templates. We build custom solutions that represent your brand perfectly.",
  },
];

interface PrincipleCardProps {
  item: PrincipleItem;
  index: number;
  hoveredIndex: number | null;
  setHoveredIndex: (idx: number | null) => void;
  activeMobileIndex: number | null;
  setActiveMobileIndex: (idx: number | null) => void;
}

const PrincipleCard = ({
  item,
  index,
  hoveredIndex,
  setHoveredIndex,
  activeMobileIndex,
  setActiveMobileIndex,
}: PrincipleCardProps) => {
  const isHovered = hoveredIndex === index;
  const isAnyHovered = hoveredIndex !== null;
  const isMobileActive = activeMobileIndex === index;

  const handleMobileClick = () => {
    setActiveMobileIndex(isMobileActive ? null : index);
  };

  return (
    <>
      {/* ── DESKTOP RENDERING (Flex child) ── */}
      <motion.div
        layout
        onMouseEnter={() => setHoveredIndex(index)}
        onMouseLeave={() => setHoveredIndex(null)}
        className="hidden md:flex relative overflow-hidden cursor-pointer p-8 rounded-xl flex-col justify-between border transition-all duration-500 group"
        style={{
          flex: isHovered ? "1.6 1 0%" : isAnyHovered ? "0.7 1 0%" : "1 1 0%",
          background: "linear-gradient(180deg, var(--color-glass-fill) 0%, rgba(255,255,255,0.002) 100%)",
          borderColor: isHovered
            ? "var(--color-border-accent-strong, hsl(var(--hue-accent, 40) var(--sat-accent, 48%) var(--l-accent, 62%) / 0.22))"
            : "var(--color-border-hairline)",
          boxShadow: isHovered
            ? "inset 0 1px 0 0 rgba(255, 255, 255, 0.05)"
            : "inset 0 1px 0 0 rgba(255, 255, 255, 0.015)",
        }}
      >
        {/* Micro Golden Top-Accent Line */}
        <div
          className="absolute top-0 left-0 h-px bg-gradient-to-r pointer-events-none transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] z-10"
          style={{ 
            width: isHovered ? "100%" : "0%",
            backgroundImage: `linear-gradient(to right, var(--color-accent, hsl(var(--hue-accent, 40) var(--sat-accent, 48%) var(--l-accent, 62%))), transparent)`
          }}
        />

        {/* Card Top */}
        <div className="mb-8 relative z-10">
          <div className="flex justify-between items-start mb-6">
            <span
              className="font-mono text-sm font-semibold tracking-wider animate-fade"
              style={{
                color: isHovered
                  ? "var(--color-accent, hsl(var(--hue-accent, 40) var(--sat-accent, 48%) var(--l-accent, 62%)))"
                  : "var(--color-text-metadata)",
                transition: "color 0.4s ease",
              }}
            >
              {item.num}
            </span>
            <ArrowUpRight
              className="w-4 h-4 transition-all duration-500"
              style={{
                opacity: isHovered ? 1 : 0.22,
                transform: isHovered
                  ? "translate(1px, -1px) scale(1.05)"
                  : "translate(0px, 0px) scale(1)",
                color: isHovered
                  ? "var(--color-accent, hsl(var(--hue-accent, 40) var(--sat-accent, 48%) var(--l-accent, 62%)))"
                  : "var(--color-text-primary)",
              }}
            />
          </div>

          <h3
            className="text-2xl font-semibold tracking-tight mb-2"
            style={{
              color: isHovered ? "var(--color-text-primary)" : "var(--color-text-secondary)",
              transition: "color 0.4s ease",
            }}
          >
            {item.title}
          </h3>

          <p
            className="text-xs font-semibold tracking-widest uppercase"
            style={{
              color: isHovered
                ? "hsl(var(--hue-accent, 40) var(--sat-accent, 48%) var(--l-accent, 62%) / 0.85)"
                : "var(--color-text-ghost)",
              transition: "color 0.4s ease",
            }}
          >
            {item.tagline}
          </p>
        </div>

        {/* Card Bottom Description */}
        <p
          className="text-[14px] md:text-[15px] leading-relaxed transition-opacity duration-500 relative z-10"
          style={{
            color: isHovered ? "var(--color-text-secondary)" : "var(--color-text-tertiary)",
            opacity: !isHovered && isAnyHovered ? 0.45 : 1,
          }}
        >
          {item.desc}
        </p>
      </motion.div>

      {/* ── MOBILE / TABLET RENDERING (Accordion List) ── */}
      <div
        onClick={handleMobileClick}
        className="flex md:hidden relative overflow-hidden cursor-pointer p-6 rounded-xl flex-col border transition-all duration-500"
        style={{
          background: isMobileActive
            ? "var(--color-glass-fill-hover)"
            : "linear-gradient(180deg, var(--color-glass-fill) 0%, rgba(255,255,255,0.002) 100%)",
          borderColor: isMobileActive
            ? "var(--color-border-accent-strong, hsl(var(--hue-accent, 40) var(--sat-accent, 48%) var(--l-accent, 62%) / 0.22))"
            : "var(--color-border-hairline)",
          boxShadow: isMobileActive
            ? "inset 0 1px 0 0 rgba(255, 255, 255, 0.04)"
            : "inset 0 1px 0 0 rgba(255, 255, 255, 0.015)",
        }}
      >
        <div className="flex justify-between items-center w-full">
          <div className="flex items-center gap-4">
            <span
              className="font-mono text-sm font-semibold tracking-wider font-sans"
              style={{
                color: isMobileActive
                  ? "var(--color-accent, hsl(var(--hue-accent, 40) var(--sat-accent, 48%) var(--l-accent, 62%)))"
                  : "var(--color-text-metadata)",
              }}
            >
              {item.num}
            </span>
            <div className="flex flex-col">
              <h3
                className="text-lg font-semibold tracking-tight"
                style={{
                  color: isMobileActive ? "var(--color-text-primary)" : "var(--color-text-secondary)",
                }}
              >
                {item.title}
              </h3>
              <p
                className="text-xs font-semibold tracking-widest uppercase mt-0.5"
                style={{
                  color: isMobileActive
                    ? "hsl(var(--hue-accent, 40) var(--sat-accent, 48%) var(--l-accent, 62%) / 0.85)"
                    : "var(--color-text-ghost)",
                }}
              >
                {item.tagline}
              </p>
            </div>
          </div>

          {/* Collapsible indicator arrow (rotates down on active) */}
          <ArrowUpRight
            className="w-4 h-4 transition-transform duration-500"
            style={{
              transform: isMobileActive ? "rotate(90deg) scale(1.1)" : "rotate(45deg) scale(1)",
              color: isMobileActive
                ? "var(--color-accent, hsl(var(--hue-accent, 40) var(--sat-accent, 48%) var(--l-accent, 62%)))"
                : "var(--color-text-metadata)",
            }}
          />
        </div>

        {/* Smooth expanding description wrapper */}
        <motion.div
          initial={false}
          animate={{
            height: isMobileActive ? "auto" : 0,
            opacity: isMobileActive ? 1 : 0,
            marginTop: isMobileActive ? 16 : 0,
          }}
          transition={{ duration: 0.4, ease: EASE }}
          className="overflow-hidden"
        >
          <p
            className="text-sm leading-relaxed"
            style={{ color: "var(--color-text-secondary)" }}
          >
            {item.desc}
          </p>
        </motion.div>
      </div>
    </>
  );
};

export const About = () => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [activeMobileIndex, setActiveMobileIndex] = useState<number | null>(0);

  return (
    <section
      id="about"
      data-atmosphere="metrics"
      className="relative w-full min-h-[86vh] flex flex-col justify-between py-24 md:py-36 overflow-hidden"
      style={{ background: "var(--color-void)" }}
      aria-label="About Imaginta"
    >


      <div className="relative z-10 w-full max-w-[1400px] mx-auto px-6 md:px-12 flex-1 flex flex-col justify-between">
        
        {/* ── HEADER BLOCK ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start mb-20">
          {/* Eyebrow Label */}
          <div className="lg:col-span-3">
            <motion.div
              variants={fadeIn(0.1)}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_ONCE}
              className="flex items-center"
            >
              <span
                className="text-[10px] uppercase tracking-[0.25em] font-semibold"
                style={{ color: "hsl(var(--hue-accent, 40) var(--sat-accent, 48%) var(--l-accent, 62%) / 0.85)" }}
              >
                Philosophy
              </span>
            </motion.div>
          </div>

          {/* Editorial Headline */}
          <div className="lg:col-span-9">
            <motion.h2
              variants={fadeIn(0.25)}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_ONCE}
              className="font-serif leading-[1.05] tracking-[-0.03em] text-[#EDEDEB] mb-8"
              style={{ fontSize: "clamp(32px, 4.8vw, 62px)" }}
            >
              We build premium websites <br />
              that help your business <br />
              grow <span className="italic" style={{ color: GOLD_AMBER }}>online.</span>
            </motion.h2>

            <motion.p
              variants={fadeIn(0.4)}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_ONCE}
              className="max-w-2xl text-base md:text-lg leading-relaxed"
              style={{ color: "var(--color-text-secondary)" }}
            >
              We are a Brussels-based digital agency building custom websites for businesses worldwide. We believe a website should load instantly and look beautiful. We handle all the design and code, so you can focus on running your business.
            </motion.p>
          </div>
        </div>

        {/* ── INTERACTIVE PRINCIPLES EXPANDING GRID (Desktop and Mobile Optimized) ── */}
        <motion.div
          variants={fadeIn(0.55)}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="flex flex-col md:flex-row gap-4 items-stretch w-full mb-16 md:mb-24 min-h-[300px]"
        >
          {PRINCIPLES.map((item, i) => (
            <PrincipleCard
              key={item.num}
              item={item}
              index={i}
              hoveredIndex={hoveredIndex}
              setHoveredIndex={setHoveredIndex}
              activeMobileIndex={activeMobileIndex}
              setActiveMobileIndex={setActiveMobileIndex}
            />
          ))}
        </motion.div>

        {/* ── SIGNATURE FOOTER ── */}
        <motion.div
          variants={fadeIn(0.7)}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="pt-8 border-t border-[color:var(--color-border-hairline)] flex flex-col sm:flex-row gap-4 items-center justify-between"
        >
          <div className="flex items-center gap-4 text-[10px] tracking-[0.16em] uppercase font-medium">
            <span style={{ color: "var(--color-text-metadata)" }}>Imaginta Studio</span>
          </div>

          <div className="flex items-center gap-4 text-[10px] tracking-[0.16em] uppercase font-medium">
            <span style={{ color: "var(--color-text-metadata)" }}>© 2026 All Rights Reserved</span>
          </div>
        </motion.div>

      </div>
    </section>
  );
};
