"use client";

import React, { useRef, useEffect, useMemo } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionValue,
  type MotionValue,
} from "framer-motion";
import { cn } from "@/lib/utils";

interface BrandMarkProps {
  text?: string;
  className?: string;
}

// ── Ambient floating particle ──────────────────────────────────────────
const AmbientParticle = ({
  delay,
  duration,
  x,
  y,
}: {
  delay: number;
  duration: number;
  x: string;
  y: string;
}) => (
  <motion.div
    className="absolute w-px h-px rounded-full bg-vintage-gold/50"
    style={{ left: x, top: y }}
    animate={{
      opacity: [0, 0.6, 0],
      scale: [0, 2, 0],
      y: [0, -40],
    }}
    transition={{
      duration,
      delay,
      repeat: Infinity,
      ease: "easeOut",
    }}
  />
);

// ── Decorative corner bracket ──────────────────────────────────────────
const CornerMark = ({
  position,
}: {
  position: "tl" | "tr" | "bl" | "br";
}) => {
  const styles: Record<string, string> = {
    tl: "top-0 left-0",
    tr: "top-0 right-0 rotate-90",
    bl: "bottom-0 left-0 -rotate-90",
    br: "bottom-0 right-0 rotate-180",
  };

  return (
    <motion.div
      className={cn("absolute w-6 h-6 md:w-8 md:h-8", styles[position])}
      initial={{ opacity: 0, scale: 0.5 }}
      animate={{ opacity: 0.15, scale: 1 }}
      transition={{ duration: 2.5, delay: 2 }}
    >
      <div className="absolute top-0 left-0 w-full h-px bg-vintage-gold" />
      <div className="absolute top-0 left-0 h-full w-px bg-vintage-gold" />
    </motion.div>
  );
};

// ── Individual letter with mouse-driven parallax depth ─────────────────
const ParallaxLetter = ({
  letter,
  index,
  total,
  mouseX,
  mouseY,
}: {
  letter: string;
  index: number;
  total: number;
  mouseX: MotionValue<number>;
  mouseY: MotionValue<number>;
}) => {
  const depth = (index - (total - 1) / 2) * 0.6;
  const x = useTransform(mouseX, (v) => v * depth * 6);
  const y = useTransform(mouseY, (v) => v * depth * 3);

  const variants = {
    hidden: {
      opacity: 0,
      filter: "blur(16px)",
      scale: 0.85,
    },
    visible: {
      opacity: [0.15, 0.95, 0.15],
      filter: ["blur(2px)", "blur(0px)", "blur(2px)"],
      scale: [0.985, 1, 0.985],
      transition: {
        duration: 8 + (index % 3) * 0.6,
        repeat: Infinity,
        ease: "easeInOut" as const,
        delay: index * 0.5,
      },
    },
  };

  const ghostVariants = {
    hidden: {
      opacity: 0,
      filter: "blur(20px)",
      scale: 0.8,
    },
    visible: {
      opacity: [0.03, 0.12, 0.03],
      filter: ["blur(8px)", "blur(4px)", "blur(8px)"],
      scale: [0.97, 1.02, 0.97],
      transition: {
        duration: 7 + (index % 3) * 0.8,
        repeat: Infinity,
        ease: "easeInOut" as const,
        delay: index * 0.5 + 0.3,
      },
    },
  };

  return (
    <motion.div className="relative" style={{ x, y }}>
      {/* Glow echo layer — blurred duplicate behind each letter */}
      <motion.span
        variants={ghostVariants}
        className="absolute inset-0 text-[8vw] md:text-[9vw] font-serif italic font-normal uppercase tracking-tight leading-none text-vintage-gold blur-[4px]"
        aria-hidden="true"
      >
        {letter}
      </motion.span>

      {/* Primary letter with animated metallic gradient */}
      <motion.span
        variants={variants}
        className="relative text-[8vw] md:text-[9vw] font-serif italic font-normal uppercase tracking-tight leading-none brandmark-gradient-text"
      >
        {letter}
      </motion.span>
    </motion.div>
  );
};

// ── Main BrandMark Component ───────────────────────────────────────────
export const BrandMark = ({
  text = "IMAGINTA",
  className,
}: BrandMarkProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const letters = text.split("");

  // Mouse tracking for 3D depth parallax
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;
      mouseX.set((clientX / innerWidth - 0.5) * 2);
      mouseY.set((clientY / innerHeight - 0.5) * 2);
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  const smoothMouseX = useSpring(mouseX, { stiffness: 50, damping: 30 });
  const smoothMouseY = useSpring(mouseY, { stiffness: 50, damping: 30 });

  // Scroll parallax
  const { scrollYProgress } = useScroll();
  const scrollY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const smoothScrollY = useSpring(scrollY, { stiffness: 40, damping: 20 });

  // Deterministic ambient particles (no Math.random — avoids hydration mismatch)
  const particles = useMemo(
    () =>
      Array.from({ length: 14 }, (_, i) => ({
        delay: i * 1.1 + (((i * 7 + 3) % 11) / 11) * 2,
        duration: 3.5 + (((i * 13 + 5) % 9) / 9) * 3.5,
        x: `${8 + (((i * 17 + 11) % 23) / 23) * 84}%`,
        y: `${25 + (((i * 19 + 7) % 13) / 13) * 50}%`,
      })),
    []
  );

  return (
    <div
      ref={containerRef}
      className={cn(
        "pointer-events-none select-none overflow-hidden py-28 md:py-36 flex items-center justify-center relative",
        className
      )}
    >
      {/* ── Pulsing ambient radial glow ── */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        animate={{ opacity: [0.4, 0.7, 0.4] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[70%] h-[50%] bg-vintage-gold/[0.03] blur-[120px] rounded-full" />
      </motion.div>

      {/* ── Film grain texture overlay ── */}
      <div
        className="absolute inset-0 opacity-[0.025] mix-blend-overlay pointer-events-none z-30 bg-white/5"
      />

      {/* ── Horizontal accent rules ── */}
      <motion.div
        className="absolute left-0 top-1/2 -translate-y-1/2 h-px w-[12%] bg-gradient-to-r from-transparent to-vintage-gold/15"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 2.5, delay: 1.2 }}
        style={{ transformOrigin: "left center" }}
      />
      <motion.div
        className="absolute right-0 top-1/2 -translate-y-1/2 h-px w-[12%] bg-gradient-to-l from-transparent to-vintage-gold/15"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 2.5, delay: 1.2 }}
        style={{ transformOrigin: "right center" }}
      />

      {/* ── Floating ambient particles ── */}
      {particles.map((p, i) => (
        <AmbientParticle key={i} {...p} />
      ))}

      {/* ── Letter composition with parallax ── */}
      <motion.div
        style={{ y: smoothScrollY }}
        initial="hidden"
        animate="visible"
        className="relative flex items-center justify-center gap-3 md:gap-8 lg:gap-12 flex-wrap z-10"
      >
        {letters.map((letter, i) => (
          <ParallaxLetter
            key={`${letter}-${i}`}
            letter={letter}
            index={i}
            total={letters.length}
            mouseX={smoothMouseX}
            mouseY={smoothMouseY}
          />
        ))}
      </motion.div>

      {/* ── Bottom center ornament ── */}
      <motion.div
        className="absolute bottom-6 md:bottom-10 left-1/2 -translate-x-1/2 flex items-center gap-3"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3, duration: 2 }}
      >
        <motion.div
          className="w-8 h-px bg-vintage-gold/25"
          animate={{ scaleX: [0.5, 1, 0.5] }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="w-1.5 h-1.5 rounded-full bg-vintage-gold/30"
          animate={{
            opacity: [0.2, 0.7, 0.2],
            scale: [0.8, 1.2, 0.8],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="w-8 h-px bg-vintage-gold/25"
          animate={{ scaleX: [0.5, 1, 0.5] }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 0.5,
          }}
        />
      </motion.div>
    </div>
  );
};
