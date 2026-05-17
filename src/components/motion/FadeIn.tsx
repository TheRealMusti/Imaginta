"use client";

import React, { useRef } from "react";
import { motion, useInView, Variants } from "framer-motion";

/* ═══════════════════════════════════════════════════════════════════════════════
   <FadeIn> — Universal entrance animation wrapper.

   Uses a highly performant cubic-bezier ease (no springs, no physics).
   Elements drift up 20px while fading in. Silky, aerodynamic, effortless.

   Usage:
     <FadeIn>
       <h2>Your content</h2>
     </FadeIn>

     <FadeIn delay={0.2} direction="left">
       <p>Staggered content</p>
     </FadeIn>
   ═══════════════════════════════════════════════════════════════════════════════ */

const SILKY_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface FadeInProps {
  children: React.ReactNode;
  /** Delay before animation starts (seconds) */
  delay?: number;
  /** Animation duration (seconds) */
  duration?: number;
  /** Direction the element enters from */
  direction?: "up" | "down" | "left" | "right" | "none";
  /** Travel distance in pixels */
  distance?: number;
  /** Only animate once when entering viewport */
  once?: boolean;
  /** Viewport margin for trigger */
  margin?: string;
  /** Additional class names */
  className?: string;
  /** HTML tag to render */
  as?: "div" | "span" | "section" | "article" | "header" | "footer" | "p";
}

export function FadeIn({
  children,
  delay = 0,
  duration = 0.8,
  direction = "up",
  distance = 20,
  once = true,
  margin = "-10%",
  className = "",
  as = "div",
}: FadeInProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once, margin: margin as `${number}px` });

  const getInitialTransform = () => {
    switch (direction) {
      case "up": return { y: distance, x: 0 };
      case "down": return { y: -distance, x: 0 };
      case "left": return { x: distance, y: 0 };
      case "right": return { x: -distance, y: 0 };
      case "none": return { x: 0, y: 0 };
    }
  };

  const initial = getInitialTransform();

  const variants: Variants = {
    hidden: {
      opacity: 0,
      ...initial,
    },
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      transition: {
        duration,
        ease: SILKY_EASE,
        delay,
      },
    },
  };

  const Component = motion[as] as typeof motion.div;

  return (
    <Component
      ref={ref}
      variants={variants}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      className={className}
    >
      {children}
    </Component>
  );
}

/* ── FadeInGroup — Staggers children with sequential delays ── */

interface FadeInGroupProps {
  children: React.ReactNode;
  /** Base delay before first child animates */
  baseDelay?: number;
  /** Delay increment between each child */
  stagger?: number;
  /** Shared direction for all children */
  direction?: "up" | "down" | "left" | "right" | "none";
  /** Additional class names */
  className?: string;
}

export function FadeInGroup({
  children,
  baseDelay = 0,
  stagger = 0.1,
  direction = "up",
  className = "",
}: FadeInGroupProps) {
  return (
    <div className={className}>
      {React.Children.map(children, (child, i) => (
        <FadeIn delay={baseDelay + i * stagger} direction={direction}>
          {child}
        </FadeIn>
      ))}
    </div>
  );
}
