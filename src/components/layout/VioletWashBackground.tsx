// UNUSED — candidate for removal
"use client";

import React from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export const VioletWashBackground = () => {
  const { scrollYProgress } = useScroll();

  // Opacity: Fades in as the user scrolls
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [0, 0.5, 1]);

  // Y Position: Moves down the screen to simulate "washing" or "filling"
  const translateY = useTransform(scrollYProgress, [0, 1], ["-50%", "0%"]);

  return (
    <div className="fixed inset-0 z-[-2] pointer-events-none overflow-hidden bg-background">
      <motion.div
        style={{
          opacity,
          y: translateY,
          background: "linear-gradient(to bottom, #2563EB 0%, rgba(9, 9, 11, 0) 100%)",
        }}
        className="absolute top-0 left-0 w-full h-[200vh] blur-[150px]"
      />
    </div>
  );
};
