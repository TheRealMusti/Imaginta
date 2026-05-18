"use client";

import React from "react";
import { motion } from "framer-motion";

/**
 * HorizonDivider - A subtle, high-fidelity separator.
 * Fades in and out to prevent hard edges, creating a "horizon" effect.
 */
export const HorizonDivider = () => {
  return (
    <div className="w-full flex justify-center py-12 relative overflow-hidden">
      <motion.div
        initial={{ scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
        className="h-px w-full max-w-5xl"
        style={{
          background: "linear-gradient(90deg, transparent 0%, rgba(37, 99, 235, 0.15) 50%, transparent 100%)",
        }}
      />
    </div>
  );
};
