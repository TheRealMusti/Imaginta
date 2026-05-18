"use client";

import React, { useRef, useCallback } from "react";
import { motion, useSpring, useMotionValue } from "framer-motion";

/* ── Lightweight Magnetic CTA ── */
const MagneticLink = ({
  children,
  href = "#",
  className,
}: {
  children: React.ReactNode;
  href?: string;
  className?: string;
}) => {
  const ref = useRef<HTMLAnchorElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const smoothX = useSpring(x, { stiffness: 300, damping: 25, mass: 0.3 });
  const smoothY = useSpring(y, { stiffness: 300, damping: 25, mass: 0.3 });

  const handleMouseMove = useCallback(
    (e: React.MouseEvent) => {
      if (!ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      x.set((e.clientX - cx) * 0.15);
      y.set((e.clientY - cy) * 0.15);
    },
    [x, y]
  );

  const handleMouseLeave = useCallback(() => {
    x.set(0);
    y.set(0);
  }, [x, y]);

  return (
    <motion.a
      ref={ref}
      href={href}
      className={className}
      style={{ x: smoothX, y: smoothY }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {children}
    </motion.a>
  );
};

const SILKY_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];
const WARM_PINK = "var(--color-accent, hsl(352, 40%, 68%))";

const fadeIn = (delay: number) => ({
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.8, ease: SILKY_EASE, delay },
  },
});

const VIEWPORT_ONCE = { once: true, margin: "-10%" } as const;

export const Vision = () => {
  return (
    <section 
      id="vision"
      className="bg-[#09090B] w-full min-h-[86vh] lg:h-[86vh] flex items-center py-24 lg:py-0 overflow-hidden border-b border-white/[0.04]"
    >
      <div className="max-w-[1800px] w-full mx-auto px-6 md:px-12 lg:px-20">

        <div className="grid grid-cols-1 md:grid-cols-12 gap-x-8 gap-y-16">

          {/* ── 1. The Label (Column 1-2) ── */}
          <motion.div
            variants={fadeIn(0)}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            className="col-span-1 md:col-span-2"
          >
            <span className="font-sans text-[10px] md:text-[11px] font-bold uppercase tracking-[0.2em]" style={{ color: WARM_PINK }}>
              OUR VISION
            </span>
          </motion.div>

          {/* ── 2. The Headline (Column 3-11) ── */}
          <div className="col-span-1 md:col-span-9 md:col-start-3">
            <motion.h2
              variants={fadeIn(0.1)}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_ONCE}
              className="font-serif text-[clamp(2.5rem,7.5vw,7.5rem)] leading-[0.9] tracking-tighter text-[#EDEDEB] mb-12 lg:mb-20"
            >
              We Build <br className="hidden lg:block" />
              Absolute <span className="italic" style={{ color: WARM_PINK }}>Leverage</span>.
            </motion.h2>

            {/* ── 3. The Narrative (Column 6-10) ── */}
            <div className="grid grid-cols-1 md:grid-cols-9 gap-x-8">
              <div className="col-span-1 md:col-span-5 md:col-start-4 space-y-10">
                <motion.p
                  variants={fadeIn(0.2)}
                  initial="hidden"
                  whileInView="visible"
                  viewport={VIEWPORT_ONCE}
                  className="font-sans text-xl md:text-2xl text-[#EDEDEB] leading-relaxed font-light font-sans"
                >
                  We build digital engines that put you years ahead of your market. We simplify your operations, accelerate your growth, and secure your dominance.
                </motion.p>

                <motion.p
                  variants={fadeIn(0.3)}
                  initial="hidden"
                  whileInView="visible"
                  viewport={VIEWPORT_ONCE}
                  className="font-sans text-lg md:text-xl text-[#EDEDEB]/70 leading-relaxed font-light font-sans"
                >
                  We act as your long-term technical force. We handle all the complexity so you can focus completely on what you do best: <span className="italic font-semibold" style={{ color: WARM_PINK }}>winning.</span>
                </motion.p>

                {/* ── 4. The Magnetic CTA ── */}
                <motion.div
                  variants={fadeIn(0.4)}
                  initial="hidden"
                  whileInView="visible"
                  viewport={VIEWPORT_ONCE}
                  className="pt-8 lg:pt-12"
                >
                  <MagneticLink
                    href="#contact"
                    className="inline-flex items-center gap-6 group/cta"
                  >
                    <div className="w-12 h-px group-hover/cta:w-20 transition-all duration-500 ease-[0.16,1,0.3,1]" style={{ backgroundColor: "var(--color-border-accent-strong, hsl(var(--hue-accent) var(--sat-accent) var(--l-accent) / 0.3))" }} />
                    <span className="font-sans text-xs font-bold uppercase tracking-[0.2em]" style={{ color: WARM_PINK }}>
                      Scale Now
                    </span>
                  </MagneticLink>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
