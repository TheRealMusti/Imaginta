"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

interface StoryBlockProps {
  children: React.ReactNode;
  focus?: boolean;
}

/**
 * StoryBlock - A scroll-linked focus wrapper.
 * Dims and scales down content as it leaves the center of the viewport.
 */
export const StoryBlock = ({ children, focus = true }: StoryBlockProps) => {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "center center", "end start"],
  });

  // Focus effect: 1.0 when in center, 0.3 when at edges
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.3, 1, 0.3]);
  
  // Micro-scale effect: 1.0 when in center, 0.98 when at edges
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.98, 1, 0.98]);

  // Subtle Y-translation for vertical rhythm
  const y = useTransform(scrollYProgress, [0, 0.5, 1], [20, 0, -20]);

  return (
    <motion.div
      ref={containerRef}
      style={focus ? { opacity, scale, y } : {}}
      className="w-full relative will-change-transform"
    >
      {children}
    </motion.div>
  );
};
