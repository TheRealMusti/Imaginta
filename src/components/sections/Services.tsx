"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];
const VIEWPORT_CFG = { once: true, margin: "-12%" } as const;

interface Service {
  id: string;
  title: string;
  tagline: string;
  description: string;
  deliverables: string[];
}

const SERVICES: Service[] = [
  {
    id: "01",
    title: "Brand Identity",
    tagline: "Valuable form & system",
    description:
      "We design memorable brand systems that assert instant authority, translating your company's core intelligence into a flawless, classical design system.",
    deliverables: ["Guidelines", "Typography", "Logo Systems"],
  },
  {
    id: "02",
    title: "Digital Architecture",
    tagline: "Flawless engineering",
    description:
      "We build ultra-fast, perfectly secure, and scalable modern web applications. By utilizing headless engines, we achieve 100/100 Core Web Vitals.",
    deliverables: ["Next.js", "Headless APIs", "Performance Tuning"],
  },
  {
    id: "03",
    title: "Product Design",
    tagline: "Effortless interaction",
    description:
      "We create digital interfaces that are completely effortless to navigate, reducing friction and translating complex workflows into crystal-clear product journeys.",
    deliverables: ["User Research", "UX Prototyping", "Design Systems"],
  },
  {
    id: "04",
    title: "Creative Strategy",
    tagline: "Strategic scaling",
    description:
      "We align your business objectives with technological reality, designing the strategic blueprints and roadmaps required to scale your digital presence.",
    deliverables: ["Market Analysis", "Growth Funnels", "Product Audits"],
  },
];

export const Services = () => {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const JUNGLE_GREEN = "var(--color-accent, hsl(125, 24%, 58%))";

  return (
    <section
      id="services"
      data-atmosphere="services"
      className="relative w-full py-24 md:py-32 overflow-hidden border-b border-white/[0.04]"
      style={{ background: "var(--color-void)" }}
      aria-label="Imaginta Capabilities"
    >
      <div className="relative z-10 w-full max-w-[1400px] mx-auto px-6 md:px-12">
        
        {/* ── TOP SECTION: Editorial Header ── */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16 md:mb-24">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_CFG}
              transition={{ duration: 0.6, ease: EASE }}
              className="flex items-center gap-2 mb-4"
            >
              <span
                className="text-[10px] uppercase tracking-[0.25em] font-semibold"
                style={{ color: JUNGLE_GREEN }}
              >
                Capabilities
              </span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_CFG}
              transition={{ duration: 0.8, ease: EASE, delay: 0.1 }}
              className="font-serif leading-[1.15] tracking-[-0.03em] text-[#EDEDEB] mb-6 animate-fade"
              style={{ fontSize: "clamp(32px, 4vw, 54px)" }}
            >
              Crafts engineered <br />
              to compound your digital <span className="italic" style={{ color: JUNGLE_GREEN }}>authority.</span>
            </motion.h2>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_CFG}
            transition={{ duration: 0.8, ease: EASE, delay: 0.2 }}
            className="text-sm md:text-base leading-relaxed max-w-sm"
            style={{ color: "rgba(237, 237, 235, 0.7)" }}
          >
            We do not deliver cosmetic touchups. We build deep-infrastructure solutions, structuring brands and engineering products that perform under absolute load.
          </motion.p>
        </div>

        {/* ── THE GRID: 4-Column Minimal Grid Layout ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
          {SERVICES.map((service, index) => {
            const isHovered = hoveredIdx === index;

            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_CFG}
                transition={{ duration: 0.75, ease: EASE, delay: index * 0.08 }}
                onMouseEnter={() => setHoveredIdx(index)}
                onMouseLeave={() => setHoveredIdx(null)}
                className="group relative flex flex-col justify-between pt-8 pb-10 border-t border-white/[0.04] transition-all duration-500 cursor-pointer"
              >
                {/* Slim dynamic top border overlay */}
                <motion.div
                  className="absolute top-0 left-0 right-0 h-[1.5px] pointer-events-none"
                  style={{ background: JUNGLE_GREEN }}
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: isHovered ? 1 : 0 }}
                  transition={{ duration: 0.4, ease: EASE }}
                />

                <div className="flex flex-col mb-8">
                  {/* Leading number & small arrow icon */}
                  <div className="flex justify-between items-center mb-6">
                    <span
                      className="font-mono text-xs tracking-wider transition-colors duration-400 font-semibold"
                      style={{ color: isHovered ? JUNGLE_GREEN : "rgba(237, 237, 235, 0.4)" }}
                    >
                      {service.id}
                    </span>
                    <ArrowUpRight
                      className="w-4 h-4 transition-all duration-400"
                      style={{
                        opacity: isHovered ? 1 : 0.25,
                        color: isHovered ? JUNGLE_GREEN : "rgba(237, 237, 235, 0.8)",
                        transform: isHovered ? "translate(1.5px, -1.5px) scale(1.05)" : "none"
                      }}
                    />
                  </div>

                  {/* Title & Tagline */}
                  <h3
                    className="font-serif text-2xl tracking-tight mb-2 text-[#EDEDEB] transition-colors duration-400 group-hover:text-white"
                  >
                    {service.title}
                  </h3>
                  
                  <span
                    className="text-[10px] font-semibold tracking-[0.16em] uppercase mb-4 block transition-colors duration-400"
                    style={{ color: isHovered ? JUNGLE_GREEN : "rgba(237, 237, 235, 0.35)" }}
                  >
                    {service.tagline}
                  </span>

                  {/* Description */}
                  <p
                    className="text-[14px] leading-relaxed transition-colors duration-400 font-sans"
                    style={{
                      color: isHovered ? "rgba(237, 237, 235, 0.95)" : "rgba(237, 237, 235, 0.65)",
                    }}
                  >
                    {service.description}
                  </p>
                </div>

                {/* Sub-deliverables Badges */}
                <div className="flex flex-wrap gap-2">
                  {service.deliverables.map((item) => (
                    <span
                      key={item}
                      className="text-[9px] font-medium tracking-wider uppercase px-2.5 py-1 rounded-[var(--radius-pill)] border border-white/[0.06] text-white/50 transition-colors duration-400 group-hover:text-white/80 group-hover:border-white/15"
                      style={{ background: "rgba(255, 255, 255, 0.01)" }}
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>

      </div>
    </section>
  );
};
