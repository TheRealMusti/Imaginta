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
    tagline: "Look as good as you are",
    description:
      "We create the look and feel of your business. Logo, colours, typography, photography direction, and brand guidelines. The things that make someone recognise you instantly.",
    deliverables: ["Visual Identity", "Logo Design", "Brand Guidelines"],
  },
  {
    id: "02",
    title: "Web Development",
    tagline: "Fast, secure, mobile-first",
    description:
      "We build your website or platform from scratch — fast, secure, and mobile-first. Whether you need a simple site, an online booking system, or an e-commerce store, we build it properly.",
    deliverables: ["Websites", "E-commerce", "Booking Systems"],
  },
  {
    id: "03",
    title: "Product Design",
    tagline: "Tested with real users",
    description:
      "We design the digital experiences your customers interact with. Booking flows, app interfaces, dashboards — each tested with real users before a line of code is written.",
    deliverables: ["UX Research", "Interface Design", "Prototyping"],
  },
  {
    id: "04",
    title: "AI & Automation",
    tagline: "Work smarter, not harder",
    description:
      "We connect smart tools that save you time. Automated replies, content generation, and workflow shortcuts — things that used to require a full team, running quietly in the background.",
    deliverables: ["Workflow Automation", "AI Content", "Integrations"],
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
                Our services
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
              Everything your business needs online — <br />
              <span className="italic" style={{ color: JUNGLE_GREEN }}>handled by one team.</span>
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
            No juggling five different freelancers. No explaining the same brief twice. One studio, four disciplines, one connected system.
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
