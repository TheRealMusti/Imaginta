"use client";

import { useRef } from "react";
import { motion, useInView, Variants } from "framer-motion";

// ─────────────────────────────────────────────────────────────────────────────
// <TextUnmask> — Cinematic text entrance animation. Text rises from the
// bottom of its bounding box, line by line. Now uses silky cubic-bezier
// instead of heavy spring physics for aerodynamic performance.
// ─────────────────────────────────────────────────────────────────────────────

const SILKY_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface TextUnmaskProps {
  children: React.ReactNode;
  as?: "h1" | "h2" | "h3" | "h4" | "p" | "span" | "div";
  delay?: number;
  duration?: number;
  stagger?: number;
  once?: boolean;
  margin?: string;
  className?: string;
}

export function TextUnmask({
  children,
  as = "div",
  delay = 0,
  duration = 0.8,
  stagger = 0.06,
  once = true,
  margin = "-15%",
  className = "",
}: TextUnmaskProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once, margin: margin as `${number}px` });

  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: stagger,
        delayChildren: delay,
      },
    },
  };

  const Component = motion[as] as typeof motion.div;

  return (
    <Component
      ref={ref}
      variants={containerVariants}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      className={className}
    >
      {children}
    </Component>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// <TextLine> — Individual line wrapper with overflow mask.
// ─────────────────────────────────────────────────────────────────────────────

interface TextLineProps {
  children: React.ReactNode;
  className?: string;
}

export function TextLine({ children, className = "" }: TextLineProps) {
  const lineVariants: Variants = {
    hidden: {
      y: "100%",
      opacity: 0,
    },
    visible: {
      y: "0%",
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: SILKY_EASE,
      },
    },
  };

  return (
    <span className={`block overflow-hidden ${className}`}>
      <motion.span
        variants={lineVariants}
        className="block will-change-transform"
      >
        {children}
      </motion.span>
    </span>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// <TextUnmaskAuto> — Auto-splits a string and applies unmask animation.
// ─────────────────────────────────────────────────────────────────────────────

interface TextUnmaskAutoProps {
  text: string;
  splitBy?: "words" | "lines" | "chars";
  as?: "h1" | "h2" | "h3" | "h4" | "p" | "span" | "div";
  delay?: number;
  duration?: number;
  stagger?: number;
  once?: boolean;
  margin?: string;
  className?: string;
  segmentClassName?: string;
}

export function TextUnmaskAuto({
  text,
  splitBy = "words",
  as = "div",
  delay = 0,
  duration = 0.8,
  stagger = 0.04,
  once = true,
  margin = "-15%",
  className = "",
  segmentClassName = "",
}: TextUnmaskAutoProps) {
  const segments =
    splitBy === "lines"
      ? text.split("\n")
      : splitBy === "chars"
        ? text.split("")
        : text.split(" ");

  return (
    <TextUnmask
      as={as}
      delay={delay}
      duration={duration}
      stagger={stagger}
      once={once}
      margin={margin}
      className={`${splitBy === "words" || splitBy === "chars" ? "flex flex-wrap" : ""} ${className}`}
    >
      {segments.map((segment, i) => (
        <TextLine key={i} className={segmentClassName}>
          {splitBy === "words" ? (
            <span className="inline-block mr-[0.25em]">{segment}</span>
          ) : (
            segment
          )}
        </TextLine>
      ))}
    </TextUnmask>
  );
}
