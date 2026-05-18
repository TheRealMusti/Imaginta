"use client";

import React from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";

interface AtmosphereControllerProps {
  children: React.ReactNode;
}

export const AtmosphereController: React.FC<AtmosphereControllerProps> = ({ children }) => {
  const { scrollYProgress } = useScroll();

  // Apply a luxurious physical spring filter to eliminate raw scroll jumps
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 45,
    damping: 24,
    restDelta: 0.001,
  });

  // Interpolate Hue smoothly through our curated desaturated HSL profile keyframes
  // 0.0 (Hero)         -> 270 (Warm Lavender)
  // 0.15 (About)       -> 40  (Gold Amber)
  // 0.35 (Services)    -> 125 (Jungle Green)
  // 0.55 (UseCases)    -> 355 (Strawberry Rose)
  // 0.75 (ClientVoices)-> 172 (Turquoise Blush)
  // 0.9 (TechStack)    -> 270 (Lavender Orchid)
  // 1.0 (Vision)       -> 352 (Warm Coral Pink)
  const hue = useTransform(
    smoothProgress,
    [0.0, 0.15, 0.35, 0.55, 0.75, 0.9, 1.0],
    [270, 40, 125, 355, 172, 270, 352]
  );
  
  // Interpolate Saturation matching our desaturated quiet-luxury profile
  const satVal = useTransform(
    smoothProgress,
    [0.0, 0.15, 0.35, 0.55, 0.75, 0.9, 1.0],
    [22, 48, 24, 35, 22, 22, 40]
  );
  const sat = useTransform(satVal, (v) => `${Math.round(v)}%`);

  // Interpolate Lightness matching our lightweight, eye-relaxing footprint
  const litVal = useTransform(
    smoothProgress,
    [0.0, 0.15, 0.35, 0.55, 0.75, 0.9, 1.0],
    [62, 62, 58, 65, 60, 62, 68]
  );
  const lit = useTransform(litVal, (v) => `${Math.round(v)}%`);

  return (
    <motion.div
      style={{
        "--hue-violet": hue,
        "--sat-violet": sat,
        "--lit-violet": lit,
      } as any}
      className="relative w-full"
    >
      {children}
    </motion.div>
  );
};
