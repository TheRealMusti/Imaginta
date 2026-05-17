"use client";

import React from "react";

/* ── Static SVG noise at 1.5% opacity — prevents color banding on pure Obsidian ── */
const NOISE_BG = `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`;

/**
 * GlobalEnvironment
 * 
 * The root atmospheric wrapper for the Imaginta universe. 
 * This component establishes the persistent design system tokens, 
 * architectural grid lines, and high-fidelity noise textures that 
 * ensure visual continuity across all sections.
 * 
 * @param children - The core page content or sections to be wrapped.
 * @role Architectural Backbone / Backdrop
 */
export const GlobalEnvironment = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="relative min-h-screen bg-[#09090B]">
      {/* ── Fixed Environment Layer ── */}
      <div className="fixed inset-0 z-[-1] pointer-events-none overflow-hidden">
        {/* Static noise layer — zero movement */}
        <div
          className="absolute inset-0 opacity-[0.015] mix-blend-overlay"
          style={{ backgroundImage: NOISE_BG, backgroundSize: "128px 128px" }}
        />

        {/* Architectural Grid — barely perceptible */}
        <div className="relative w-full h-full max-w-[1600px] mx-auto px-6 md:px-12 lg:px-20 grid grid-cols-12 pointer-events-none">
          <div className="col-start-1 h-full border-l border-white/[0.03]" />
          <div className="col-start-5 h-full border-l border-white/[0.03]" />
          <div className="col-start-9 h-full border-l border-white/[0.03]" />
          <div className="col-start-12 h-full border-l border-white/[0.03]" />
          <div className="col-start-13 h-full border-l border-white/[0.03]" />
        </div>
      </div>

      {/* ── Content Layer ── */}
      <div className="relative z-0">
        {children}
      </div>
    </div>
  );
};
