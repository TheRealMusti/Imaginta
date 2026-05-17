"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

/* ── Constants ─────────────────────────────────────────────────────── */

const SILKY_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const fadeIn = (delay: number) => ({
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.8, ease: SILKY_EASE, delay },
  },
});

const VIEWPORT_CFG = { once: true, margin: "-10%" } as const;

/* ── Service Data ──────────────────────────────────────────────────── */

interface Service {
  id: string;
  title: string;
  description: string;
}

const SERVICES: Service[] = [
  {
    id: "01",
    title: "Brand Identity",
    description:
      "We build memorable brand systems. We translate your vision into a clear and effective visual identity that stands out.",
  },
  {
    id: "02",
    title: "Digital Architecture",
    description:
      "We engineer fast and scalable digital systems. We focus on clean code and elegant design that performs perfectly on any device.",
  },
  {
    id: "03",
    title: "Product Design",
    description:
      "We create digital products people love to use. We simplify complex tasks into natural, intuitive experiences for your customers.",
  },
  {
    id: "04",
    title: "Creative Strategy",
    description:
      "We guide your brand through research and planning. We build the roadmap you need to reach your business goals and grow.",
  },
];

export const Services = () => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const hasFocus = hoveredIndex !== null;

  return (
    <section
      className="relative bg-[#09090B] w-full min-h-[86vh] flex flex-col border-b border-[color:var(--color-border-hairline)] overflow-hidden py-12 md:py-20"
    >
      <div className="relative z-10 max-w-[1600px] w-full mx-auto px-6 md:px-12 lg:px-20 flex flex-col justify-between flex-1">

        {/* ── Section Header ── */}
        <motion.header
          variants={fadeIn(0)}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CFG}
          className="mb-6 md:mb-10"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-1.5 h-1.5 rounded-full bg-[#7A00D6]" />
            <span className="text-[10px] uppercase tracking-[0.2em] text-[#7A00D6] font-sans font-bold">
              Our Expertise
            </span>
          </div>
          <h2 className="font-serif text-3xl md:text-5xl lg:text-6xl text-[#EDEDEB] tracking-tighter leading-none">
            Our <span className="italic text-[#EDEDEB]/60">Services</span>
            <span className="text-[#7A00D6] ml-2">.</span>
          </h2>
        </motion.header>

        {/* ── Service Rows ── */}
        <div
          className="flex flex-col border-t border-[color:var(--color-border-hairline)]"
          onMouseLeave={() => setHoveredIndex(null)}
        >
          {SERVICES.map((service, index) => {
            const isHovered = hoveredIndex === index;

            return (
              <motion.div
                key={service.id}
                variants={fadeIn(0.1 + index * 0.1)}
                initial="hidden"
                whileInView="visible"
                viewport={VIEWPORT_CFG}
                className="group relative border-b border-[color:var(--color-border-hairline)] overflow-hidden"
              >
                {/* Clean background reveal on hover */}
                <motion.div
                  className="absolute inset-0 bg-white/[0.02] -translate-x-full pointer-events-none"
                  animate={{ translateX: isHovered ? "0%" : "-100%" }}
                  transition={{ duration: 0.4, ease: SILKY_EASE }}
                />

                <article
                  onMouseEnter={() => setHoveredIndex(index)}
                  className={cn(
                    "relative py-4 md:py-8 grid grid-cols-1 lg:grid-cols-12 gap-y-4 lg:gap-x-12 items-center cursor-pointer transition-opacity duration-500",
                    hasFocus && !isHovered && "opacity-30"
                  )}
                >
                  {/* Col 1-7: Title */}
                  <div className="lg:col-span-7">
                    <h3
                      className={cn(
                        "font-serif text-xl md:text-2xl lg:text-4xl tracking-tight transition-all duration-300",
                        isHovered ? "text-[#EDEDEB] translate-x-2" : "text-[#EDEDEB]/80 translate-x-0"
                      )}
                    >
                      {service.title}
                    </h3>
                  </div>

                  {/* Col 8-12: Description */}
                  <div className="lg:col-span-5">
                    <p className={cn(
                       "font-sans text-xs md:text-sm leading-relaxed text-[color:var(--color-text-tertiary)] transition-all duration-300",
                       isHovered ? "translate-x-0 opacity-100" : "translate-x-2 opacity-60"
                     )}>
                      {service.description}
                    </p>
                  </div>
                </article>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
